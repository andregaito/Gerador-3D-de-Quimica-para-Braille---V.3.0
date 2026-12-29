"""SMILES e posições dos alótropos que são pedaços de um sólido (nanotubos, grafite, fósforo, enxofre).

Essas formas não se desenham à mão: aqui as posições saem da geometria do cristal e o
SMILES sai do RDKit (pip install rdkit), na mesma ordem de átomos que o site usa.

    python scripts/gerar-alotropos.py            # mostra o SMILES e o tamanho de cada um
    python scripts/gerar-alotropos.py --posicoes > /tmp/alotropos.json
    ESTEREO=/tmp/alotropos.json ATUALIZAR_POSICOES=1 npx vitest run posicoes

O site parte dessas posições e ainda passa o ajuste de geometria dele por cima.
"""
import json, math, sys
from rdkit import Chem, Geometry

CC = 1.42  # Å, ligação C–C do grafeno
XH = {'C': 1.09, 'P': 1.42, 'S': 1.34}  # ligações com hidrogênio, como na tabela do site
A = CC * math.sqrt(3)  # 2,46 Å, período do grafeno na direção "armchair"
CAMADA = 3.35  # Å entre as camadas do grafite
PP = 2.22  # Å, ligação P–P
SS = 2.06  # Å, ligação S–S

# Células do grafeno: retângulo A × 3·CC com quatro átomos.
CELULA = [(0, 0), (A / 2, CC / 2), (A / 2, CC * 1.5), (0, CC * 2)]


def folha(nx, ny):
    """Grafeno no plano xy: `nx` células na horizontal e `ny` na vertical."""
    return [(x + i * A, y + j * CC * 3) for j in range(ny) for i in range(nx) for x, y in CELULA]


def nanotubo(celulas):
    """Nanotubo armchair (5,5) com as pontas abertas: a folha enrolada em cinco células."""
    n = 5
    raio = n * A / (2 * math.pi)
    pontos = []
    for x, y in folha(n, celulas):
        ang = 2 * math.pi * x / (n * A)
        pontos.append((raio * math.cos(ang), raio * math.sin(ang), y))
    return pontos


def coroneno():
    """Pedaço hexagonal de grafeno com 24 carbonos (coroneno), centrado na origem."""
    pontos = folha(5, 4)
    cx = sum(p[0] for p in pontos) / len(pontos); cy = sum(p[1] for p in pontos) / len(pontos)
    pontos = [(p[0] - cx, p[1] - cy) for p in pontos]
    return sorted(pontos, key=lambda p: math.hypot(*p))[:24]


def ciclocarbono(n=18):
    """Ciclo[18]carbono: anel plano com triplas (1,21 Å) e simples (1,34 Å) alternadas."""
    raio = (n / 2) * (1.21 + 1.34) / (2 * math.pi)
    volta, pontos = 0.0, []
    for k in range(n):
        pontos.append((raio * math.cos(volta), raio * math.sin(volta), 0.0))
        volta += (1.21 if k % 2 == 0 else 1.34) / raio
    return pontos


def fosforo_preto(nx=3, ny=2):
    """Uma camada do fósforo preto (fosforeno): favos de mel amassados, em dois níveis.

    Medidas da camada: ligação de 2,22 Å dentro de cada nível, 2,24 Å entre os níveis,
    que ficam 2,11 Å um acima do outro.
    """
    d1, d2, alto = 2.224, 2.244, 2.11
    ax = 3.3136
    dy1 = math.sqrt(d1 ** 2 - (ax / 2) ** 2)
    dy2 = math.sqrt(d2 ** 2 - alto ** 2)
    ay = 2 * (dy1 + dy2)
    base = [(0.0, 0.0, alto), (ax / 2, dy1, alto), (ax / 2, dy1 + dy2, 0.0), (0.0, 2 * dy1 + dy2, 0.0)]
    return [(i * ax + x, j * ay + y, z) for j in range(ny) for i in range(nx) for x, y, z in base]


def anel_de_enxofre(n):
    """Anel de enxofre em coroa (S₈) ou em cadeira (S₆)."""
    raio = SS * 0.92 / (2 * math.sin(math.pi / n))
    return [(raio * math.cos(2 * math.pi * k / n), raio * math.sin(2 * math.pi * k / n), 0.5 * (k % 2)) for k in range(n)]


def fosforo_vermelho(n=5):
    """Trecho da cadeia do fósforo vermelho, como nos livros: tetraedros P₄ abertos e emendados.

    Em cada tetraedro uma aresta se abre, e as duas pontas se ligam às unidades vizinhas:
    todo fósforo fica com três ligações, como no P₄.
    """
    pontos, ligacoes = [], []
    for k in range(n):
        a = len(pontos)
        z = k * 3.9
        pontos += [(0.0, 0.0, z), (PP, 0.3, z + 0.9), (0.6 * PP, 1.9, z + 0.6), (0.5 * PP, 0.4, z + 2.2)]
        ligacoes += [(a, a + 1), (a, a + 2), (a, a + 3), (a + 1, a + 2), (a + 1, a + 3)]  # falta só a aresta entre os dois últimos
        if k: ligacoes.append((a - 2, a + 3))  # terceiro da unidade anterior com o quarto desta
    return pontos, ligacoes


def montar(simbolo, pontos, ligacoes, ordens=None, sp2=False):
    """Molécula do RDKit nas posições dadas. Com `sp2`, as ligações entram como aromáticas
    e o próprio RDKit acha onde ficam as duplas (como no grafeno)."""
    m = Chem.RWMol()
    for _ in pontos: m.AddAtom(Chem.Atom(simbolo))
    for k, (i, j) in enumerate(ligacoes):
        tipo = Chem.BondType.AROMATIC if sp2 else [None, Chem.BondType.SINGLE, Chem.BondType.DOUBLE, Chem.BondType.TRIPLE][(ordens or {}).get(k, 1)]
        m.AddBond(i, j, tipo)
    if sp2:
        for a in m.GetAtoms(): a.SetIsAromatic(True)
    c = Chem.Conformer(len(pontos))
    for i, p in enumerate(pontos): c.SetAtomPosition(i, Geometry.Point3D(*[float(x) for x in p]))
    m.AddConformer(c)
    mol = m.GetMol()
    Chem.SanitizeMol(mol)
    return mol


def ligacoes_perto(pontos, d, folga=0.3):
    return [(i, j) for i in range(len(pontos)) for j in range(i + 1, len(pontos)) if math.dist(pontos[i], pontos[j]) < d + folga]


MODELOS = {}


def guardar(id, pontos, simbolo, d, ordens=None, ligacoes=None, sp2=False):
    pontos = [tuple(float(x) for x in (list(p) + [0.0])[:3]) for p in pontos]
    mol = montar(simbolo, pontos, ligacoes if ligacoes is not None else ligacoes_perto(pontos, d), ordens, sp2)
    Chem.Kekulize(mol, clearAromaticFlags=True)
    smiles = Chem.MolToSmiles(mol, canonical=False, kekuleSmiles=True)
    ordem = [int(i) for i in mol.GetProp('_smilesAtomOutputOrder').strip('[]').split(',') if i.strip() != '']
    assert len(ordem) == len(pontos), (id, len(ordem), len(pontos))
    # O site lê o SMILES e põe os hidrogênios na ordem dos átomos: aqui é a mesma ordem.
    lido = Chem.MolFromSmiles(smiles)
    c = Chem.Conformer(lido.GetNumAtoms())
    for i, k in enumerate(ordem): c.SetAtomPosition(i, Geometry.Point3D(*pontos[k]))
    lido.AddConformer(c)
    com_h = Chem.AddHs(lido, addCoords=True)
    pos = com_h.GetConformer().GetPositions().tolist()
    # O RDKit põe o hidrogênio mais perto do que o site espera: a distância vira a da tabela dele.
    for h in com_h.GetAtoms():
        if h.GetSymbol() != 'H': continue
        i, j = h.GetIdx(), h.GetNeighbors()[0].GetIdx()
        d = XH[h.GetNeighbors()[0].GetSymbol()] / math.dist(pos[i], pos[j])
        pos[i] = [pos[j][e] + (pos[i][e] - pos[j][e]) * d for e in range(3)]
    pos = [[round(x, 4) for x in p] for p in pos]
    MODELOS[id] = {'smiles': smiles, 'pontos': pos, 'pesados': len(pontos), 'total': com_h.GetNumAtoms()}


guardar('nanotubo-c60', nanotubo(3), 'C', CC, sp2=True)
guardar('nanotubo-c120', nanotubo(6), 'C', CC, sp2=True)
guardar('ciclocarbono-18', ciclocarbono(), 'C', 2.0, ordens={k: (3 if k % 2 == 0 else 1) for k in range(18)},
        ligacoes=[(k, (k + 1) % 18) for k in range(18)])
# Grafite: três camadas no empilhamento ABA, a do meio deslocada de uma ligação.
grafite = [(x + (CC if k == 1 else 0), y, k * CAMADA) for k in range(3) for x, y in coroneno()]
guardar('grafite', grafite, 'C', CC, sp2=True)
guardar('fosforo-preto', fosforo_preto(), 'P', 2.24)
pontos, ligacoes = fosforo_vermelho()
guardar('fosforo-vermelho', pontos, 'P', PP, ligacoes=ligacoes)
guardar('enxofre-s6', anel_de_enxofre(6), 'S', SS)

if '--posicoes' in sys.argv:
    json.dump({k: [list(p) for p in v['pontos']] for k, v in MODELOS.items()}, sys.stdout)
else:
    for id, m in MODELOS.items():
        print(f"{id}: {m['pesados']} átomos, {m['total']} com hidrogênios\n  '{m['smiles']}'")
