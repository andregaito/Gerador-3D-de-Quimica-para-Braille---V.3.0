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


# Fósforo roxo (violeta de Hittorf), medido por Thurn & Krebs (Acta Cryst. B 25, 125, 1969),
# arquivo 2107377 do Crystallography Open Database. São 21 átomos na unidade assimétrica,
# grupo espacial P 1 2/c 1, e deles sai o cristal inteiro.
ROXO_CELULA = (9.21, 9.15, 22.6, 106.1)
ROXO_ATOMOS = [
    (-0.74959, -0.59445, 0.0442), (0.17387, 0.03262, 0.11695), (-0.2514, -0.09081, 0.04464),
    (-0.40394, -0.17616, 0.1694), (-0.49167, -0.35276, 0.03304), (-0.58144, -0.35419, 0.16732),
    (-0.21153, 0.13878, 0.07346), (0.05014, -0.05231, 0.18035), (0.146, 0.38905, 0.17219),
    (0.30089, 0.20127, 0.18147), (-0.57576, -0.72259, 0.11672), (-0.31537, -0.48468, 0.10402),
    (-0.46426, -0.12736, 0.06842), (-0.13962, 0.10055, 0.17357), (-0.43399, -0.55068, 0.17224),
    (-0.07589, -0.21901, 0.11634), (-0.20537, -0.32128, 0.1738), (-0.00092, 0.15881, 0.04497),
    (-0.69485, -0.36285, 0.06617), (-0.05418, 0.32296, 0.2006), (0.0412, 0.39067, 0.07245),
]


def fosforo_roxo(periodos=2):
    """Trecho de um tubo do fósforo roxo: gaiolas de 8 e de 9 átomos emendadas por pares P₂.

    No cristal os tubos correm na direção [1 -1 0], com 21 átomos a cada 12,98 Å, e tubos
    vizinhos se cruzam em ângulo reto. Aqui sai um tubo só, com `periodos` repetições.
    """
    a, b, c, beta = ROXO_CELULA
    beta = math.radians(beta)
    base = [(a, 0, 0), (0, b, 0), (c * math.cos(beta), 0, c * math.sin(beta))]
    def xyz(f):
        return tuple(sum(f[k] * base[k][e] for k in range(3)) for e in range(3))
    simetria = [lambda v: (v[0], v[1], v[2]), lambda v: (-v[0], v[1], -v[2] + 0.5),
                lambda v: (-v[0], -v[1], -v[2]), lambda v: (v[0], -v[1], v[2] - 0.5)]
    celula = []
    for f in ROXO_ATOMOS:
        for op in simetria:
            g = tuple(x % 1.0 for x in op(f))
            if not any(all(min(abs(x - y), 1 - abs(x - y)) < 1e-3 for x, y in zip(g, h)) for h in celula):
                celula.append(g)
    n = 3  # células de cada lado, o bastante para o tubo do meio ficar inteiro
    pontos = [xyz((f[0] + i, f[1] + j, f[2] + k)) for i in range(-n, n + 1)
              for j in range(-n, n + 1) for k in range(-n, n + 1) for f in celula]
    meio = [sum(p[e] for p in pontos) / len(pontos) for e in range(3)]
    inicio = min(range(len(pontos)), key=lambda i: math.dist(pontos[i], meio))
    eixo = [e / math.hypot(a, b) for e in (a, -b, 0)]  # direção [1 -1 0]
    def ao_longo(i):
        return sum((pontos[i][e] - pontos[inicio][e]) * eixo[e] for e in range(3))
    def distancia_do_eixo(i):
        t = ao_longo(i)
        return math.dist(pontos[i], tuple(pontos[inicio][e] + t * eixo[e] for e in range(3)))
    vizinhos = {}
    for i in range(len(pontos)):
        vizinhos[i] = [j for j in range(len(pontos)) if j != i and math.dist(pontos[i], pontos[j]) < 2.6]
    tubo, fila = {inicio}, [inicio]
    while fila:  # o tubo é o que se alcança sem sair de um cilindro de 5 Å
        i = fila.pop()
        for j in vizinhos[i]:
            if j not in tubo and distancia_do_eixo(j) < 5.0:
                tubo.add(j); fila.append(j)
    passo = math.hypot(a, b)
    corte = sorted(ao_longo(i) for i in tubo)[len(tubo) // 2] - periodos * passo / 2
    dentro = [i for i in tubo if corte <= ao_longo(i) <= corte + periodos * passo]
    maior, vistos = [], set()
    for s in dentro:  # fica só o pedaço inteiriço
        if s in vistos: continue
        grupo, fila = [], [s]; vistos.add(s)
        while fila:
            x = fila.pop(); grupo.append(x)
            for y in vizinhos[x]:
                if y in dentro and y not in vistos: vistos.add(y); fila.append(y)
        if len(grupo) > len(maior): maior = grupo
    maior.sort(key=ao_longo)
    lugar = {a: k for k, a in enumerate(maior)}
    ligacoes = [(lugar[i], lugar[j]) for i in maior for j in vizinhos[i] if j in lugar and lugar[i] < lugar[j]]
    return [pontos[i] for i in maior], ligacoes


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
    # Fósforo e enxofre têm par isolado: o hidrogênio da ponta sai do plano das outras
    # duas ligações, para os ângulos ficarem perto de 97°, e não nos 130° que o RDKit dá.
    for h in com_h.GetAtoms():
        if h.GetSymbol() != 'H': continue
        pesado = h.GetNeighbors()[0]
        if pesado.GetSymbol() not in ('P', 'S'): continue
        outros = [v.GetIdx() for v in pesado.GetNeighbors() if v.GetSymbol() != 'H']
        if len(outros) != 2: continue
        c = pos[pesado.GetIdx()]
        u = [[(pos[o][e] - c[e]) / math.dist(pos[o], c) for e in range(3)] for o in outros]
        soma = [u[0][e] + u[1][e] for e in range(3)]
        normal = [u[0][(e + 1) % 3] * u[1][(e + 2) % 3] - u[0][(e + 2) % 3] * u[1][(e + 1) % 3] for e in range(3)]
        tam = math.hypot(*normal)
        if tam < 1e-6: continue
        normal = [x / tam for x in normal]
        alfa = math.cos(math.radians(97)) / (1 + sum(u[0][e] * u[1][e] for e in range(3)))
        beta = math.sqrt(max(0.0, 1 - alfa ** 2 * (2 + 2 * sum(u[0][e] * u[1][e] for e in range(3)))))
        v = [alfa * soma[e] + beta * normal[e] for e in range(3)]
        meio = [sum(q[e] for q in pos[:len(pontos)]) / len(pontos) for e in range(3)]
        if sum(v[e] * (c[e] - meio[e]) for e in range(3)) < 0: v = [alfa * soma[e] - beta * normal[e] for e in range(3)]
        pos[h.GetIdx()] = [c[e] + v[e] * XH[pesado.GetSymbol()] for e in range(3)]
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
pontos, ligacoes = fosforo_roxo()
guardar('fosforo-roxo', pontos, 'P', PP, ligacoes=ligacoes)
guardar('enxofre-s6', anel_de_enxofre(6), 'S', SS)

if '--posicoes' in sys.argv:
    json.dump({k: [list(p) for p in v['pontos']] for k, v in MODELOS.items()}, sys.stdout)
else:
    for id, m in MODELOS.items():
        print(f"{id}: {m['pesados']} átomos, {m['total']} com hidrogênios\n  '{m['smiles']}'")
