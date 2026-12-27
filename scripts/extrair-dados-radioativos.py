"""Extrai do 3MF dos Dados Radioativos as malhas usadas no visualizador de montagem.

O arquivo de impressão tem ~80 mil triângulos por dado. Aqui cada peça plana é
separada nas suas 6 partes (uma por face do dado), simplificada e gravada em um
binário pequeno, lido por src/components/dados/pecasDado.js.

Uso (só é preciso rodar de novo se o modelo do dado mudar):
    pip install numpy scipy trimesh networkx fast-simplification
    python scripts/extrair-dados-radioativos.py

Formato do binário (little-endian):
    uint32  tamanho do cabeçalho em bytes
    JSON    {"escala": mm por unidade, "malhas": [{nome, vertices, corpo, simbolo}]}
            completado com espaços até um múltiplo de 4
    para cada malha: int16 x,y,z por vértice, depois uint16 dos índices
            (primeiro os triângulos do corpo, depois os do símbolo),
            completados com zeros até um múltiplo de 4
"""
import json
import struct
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

import fast_simplification
import numpy as np
import trimesh

RAIZ = Path(__file__).resolve().parent.parent
ENTRADA = RAIZ / 'public/downloads/dados-radioativos/dados-radioativos-multicor.3mf'
SAIDA = RAIZ / 'src/assets/dados-radioativos.bin'

NS = '{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
ESCALA_NA_MESA = 1.0204   # escala aplicada às peças planas nas placas do 3MF
LADO = 12.25              # lado de cada face na peça plana, antes da escala
ESCALA = 0.001            # mm por unidade do int16
TRIANGULOS_POR_PARTE = 2200

# Partes da peça plana: canto inferior esquerdo de cada quadrado, em lados.
PARTES = {
    'base': (-0.5, 0),
    'fundo': (-0.5, 1),
    'esquerda': (-1.5, 0),
    'direita': (0.5, 0),
    'frente': (-0.5, -1),
    'tampa': (-0.5, -2),
}


def ler_peca(pacote, nome):
    """Malha da peça plana com o nome dado (procurado no model_settings.config)."""
    config = ET.fromstring(pacote.read('Metadata/model_settings.config'))
    alvo = next(o.get('id') for o in config.iter('object')
                if any(m.get('value') == nome for m in o.findall('metadata')))
    modelo = ET.fromstring(pacote.read('3D/3dmodel.model'))
    componente = next(o for o in modelo.iter(f'{NS}object') if o.get('id') == alvo).find(f'.//{NS}component')
    caminho = next(v for k, v in componente.attrib.items() if k.endswith('}path')).lstrip('/')
    arquivo = ET.fromstring(pacote.read(caminho))
    objeto = next(o for o in arquivo.iter(f'{NS}object') if o.get('id') == componente.get('objectid'))
    vertices = [[float(v.get(e)) for e in 'xyz'] for v in objeto.iter(f'{NS}vertex')]
    faces = [[int(t.get(k)) for k in ('v1', 'v2', 'v3')] for t in objeto.iter(f'{NS}triangle')]
    return trimesh.Trimesh(vertices, faces)


def recortar(malha, canto):
    x0, y0 = canto[0] * LADO, canto[1] * LADO
    for origem, normal in (((x0, 0, 0), (1, 0, 0)), ((x0 + LADO, 0, 0), (-1, 0, 0)),
                           ((0, y0, 0), (0, 1, 0)), ((0, y0 + LADO, 0), (0, -1, 0))):
        malha = malha.slice_plane(origem, normal)
    malha.merge_vertices()
    return malha


def simplificar(malha):
    v, f = fast_simplification.simplify(
        malha.vertices.astype(np.float32), malha.faces, target_count=TRIANGULOS_POR_PARTE, agg=3)
    m = trimesh.Trimesh(v, f)
    m.update_faces(m.nondegenerate_faces())
    m.remove_unreferenced_vertices()
    return m


def faces_do_simbolo(malha, canto, z_externo):
    """Fundo e paredes do rebaixo do símbolo, na face de fora do dado."""
    centro = np.array([(canto[0] + .5) * LADO, (canto[1] + .5) * LADO])
    tri = malha.triangles
    dentro = np.linalg.norm(tri[:, :, :2] - centro, axis=2).max(axis=1) < 0.47 * LADO
    raso = (tri[:, :, 2] < z_externo + 0.85).all(axis=1)
    face_de_fora = (tri[:, :, 2] < z_externo + 0.02).all(axis=1)
    return dentro & raso & ~face_de_fora


def main():
    with zipfile.ZipFile(ENTRADA) as pacote:
        lisa = ler_peca(pacote, 'Dado Radioativo Plano 0 lado.stl')
        marcada = ler_peca(pacote, 'Dado Radioativo Plano 5 lado.stl')

    cabecalho, blocos = [], []
    for tipo, peca in (('lisa', lisa), ('marcada', marcada)):
        z_externo = peca.bounds[0][2]
        for parte, canto in PARTES.items():
            if tipo == 'marcada' and parte == 'frente':
                continue  # a face da frente nunca leva símbolo (o máximo são 5)
            original = recortar(peca, canto)
            m = simplificar(original)
            simbolo = faces_do_simbolo(m, canto, z_externo) if tipo == 'marcada' else np.zeros(len(m.faces), bool)
            # Face de fora em z = 0 e medidas reais da peça impressa.
            v = np.round((m.vertices - [0, 0, z_externo]) * ESCALA_NA_MESA / ESCALA).astype('<i2')
            f = np.concatenate([m.faces[~simbolo], m.faces[simbolo]]).astype('<u2')
            cabecalho.append({'nome': f'{parte}-{tipo}', 'vertices': len(v),
                              'corpo': int((~simbolo).sum()), 'simbolo': int(simbolo.sum())})
            dados = v.tobytes() + f.tobytes()
            blocos.append(dados + b'\0' * (-len(dados) % 4))
            print(cabecalho[-1], f'{len(original.faces)} -> {len(m.faces)} triângulos')

    texto = json.dumps({'escala': ESCALA, 'malhas': cabecalho}, separators=(',', ':')).encode()
    texto += b' ' * (-len(texto) % 4)
    SAIDA.write_bytes(struct.pack('<I', len(texto)) + texto + b''.join(blocos))
    print(SAIDA.relative_to(RAIZ), SAIDA.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
