"""Gera src/moleculas/estudo/atomos.js: os orbitais de valência dos 118 elementos.

Uso (precisa de numpy, scipy, rdkit e openbabel-wheel): python scripts/gerar-atomos.py

Cada átomo é resolvido por DFT (LDA: Slater e VWN5) com o efeito relativístico
escalar (ZORA), em uma base de gaussianas. Para cada camada de valência saem:
- a energia de ionização, pelo estado de transição de Slater (meio elétron a menos),
  e a dureza, que é quanto ela muda com a carga;
- o raio do orbital, ajustado a quatro gaussianas sem os nós internos.
Da UFF (pelo Open Babel) vem a carga efetiva Z*, usada nas vibrações; ela vai até o Lr,
e os elementos seguintes usam a do elemento logo acima na tabela.
"""
import json, os, sys
os.environ.setdefault("OMP_NUM_THREADS", "1")  # um processo por átomo já ocupa o computador
os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from scipy.linalg import eigh
from scipy.optimize import least_squares

C = 137.035999
EV = 27.211386
r = np.exp(np.linspace(np.log(1e-7), np.log(80), 4000))
dr = np.gradient(np.log(r)) * r  # pesos do trapézio na grade logarítmica
L = 'spdf'
ORDEM = [(1,0),(2,0),(2,1),(3,0),(3,1),(4,0),(3,2),(4,1),(5,0),(4,2),(5,1),(6,0),(4,3),(5,2),(6,1),(7,0),(5,3),(6,2),(7,1)]
EXCECOES = {24:{(3,2):5,(4,0):1},29:{(3,2):10,(4,0):1},41:{(4,2):4,(5,0):1},42:{(4,2):5,(5,0):1},44:{(4,2):7,(5,0):1},45:{(4,2):8,(5,0):1},
 46:{(4,2):10,(5,0):0},47:{(4,2):10,(5,0):1},57:{(4,3):0,(5,2):1},58:{(4,3):1,(5,2):1},64:{(4,3):7,(5,2):1},78:{(5,2):9,(6,0):1},79:{(5,2):10,(6,0):1},
 89:{(5,3):0,(6,2):1},90:{(5,3):0,(6,2):2},91:{(5,3):2,(6,2):1},92:{(5,3):3,(6,2):1},93:{(5,3):4,(6,2):1},96:{(5,3):7,(6,2):1},103:{(5,3):14,(6,2):0,(7,1):1}}

def configuracao(z):
    cfg, resto = {}, z
    for nl in ORDEM:
        n = min(resto, 4 * nl[1] + 2)
        if n: cfg[nl] = n
        resto -= n
    cfg.update(EXCECOES.get(z, {}))
    cfg = {k: v for k, v in cfg.items() if v}
    assert sum(cfg.values()) == z, z
    return cfg

def base(l, z):
    a = 0.004 * 1.75 ** np.arange(60)
    a = a[a < (4e3 * z * z if l == 0 else 300 * z * z if l == 1 else 30 * z * z)]
    f = r ** l * np.exp(-np.outer(a, r * r))
    df = (l / r - 2 * a[:, None] * r) * f
    nrm = np.sqrt((f * f * r * r * dr).sum(1))[:, None]
    return f / nrm, df / nrm

def vxc(rho):
    rho = np.maximum(rho, 1e-30)
    vx = -(3 * rho / np.pi) ** (1 / 3)
    rs = (3 / (4 * np.pi * rho)) ** (1 / 3)
    A, x0, b, c = 0.0310907, -0.10498, 3.72744, 12.9352
    x = np.sqrt(rs); X = x * x + b * x + c; Q = np.sqrt(4 * c - b * b); X0 = x0 * x0 + b * x0 + c
    at = np.arctan(Q / (2 * x + b))
    ec = A * (np.log(x * x / X) + 2 * b / Q * at - b * x0 / X0 * (np.log((x - x0) ** 2 / X) + 2 * (b + 2 * x0) / Q * at))
    dec = A * (2 / x - (2 * x + b) / X - 4 * b / (Q * Q + (2 * x + b) ** 2) - b * x0 / X0 * (2 / (x - x0) - (2 * x + b) / X - 4 * (b + 2 * x0) / (Q * Q + (2 * x + b) ** 2)))
    return vx + ec - x / 6 * dec

def hartree(rho):
    q = np.cumsum(4 * np.pi * rho * r * r * dr)
    fora = np.cumsum((4 * np.pi * rho * r * dr)[::-1])[::-1]
    return q / r + fora - 4 * np.pi * rho * r * dr

def resolver(z, cfg, partida=None, extras=()):
    """Energias (hartree) e orbitais radiais {(n, l): (e, R)} da configuração dada."""
    ls = sorted({l for _, l in [*cfg, *extras]})
    bases = {l: base(l, z) for l in ls}
    S = {l: (bases[l][0] * r * r * dr) @ bases[l][0].T for l in ls}
    v = partida if partida is not None else -z / r * (0.1 + 0.9 * np.exp(-r * z ** (1 / 3)))
    historia = []
    for volta in range(400):
        K = 1 / (1 - v / (2 * C * C))
        rho = np.zeros_like(r); saida = {}
        for l in ls:
            f, df = bases[l]
            H = 0.5 * ((df * K * r * r * dr) @ df.T + l * (l + 1) * (f * K * dr) @ f.T) + (f * v * r * r * dr) @ f.T
            e, c = eigh(H, S[l])
            for n, ll in {*cfg, *extras}:
                if ll != l: continue
                R = c[:, n - l - 1] @ f
                saida[(n, l)] = (e[n - l - 1], R)
                rho += cfg.get((n, l), 0) * R * R / (4 * np.pi)
        novo = -z / r + hartree(rho) + vxc(rho)
        erro = np.abs((novo - v) * r).max()
        if erro < 1e-6: return saida, v
        historia = [*historia[-6:], (v, novo - v)]
        if len(historia) > 2 and volta > 8:  # DIIS
            m = len(historia); B = -np.ones((m + 1, m + 1)); B[m, m] = 0
            for i in range(m):
                for j in range(m): B[i, j] = (historia[i][1] * historia[j][1] * r * r * dr).sum()
            B[:m, :m] /= np.abs(B[:m, :m]).max()
            try:
                w = np.linalg.solve(B, np.r_[np.zeros(m), -1])[:m]
                if np.abs(w).max() < 20: v = sum(wi * (a + 0.4 * d) for wi, (a, d) in zip(w, historia)); continue
            except np.linalg.LinAlgError: pass
        v = v + 0.25 * (novo - v)
    if erro > 1e-3: print('não convergiu', z, cfg, erro, file=sys.stderr)
    return saida, v

def ajustar(R, l, quantas=4):
    """Quatro gaussianas que repetem o orbital do último máximo para fora, sem os nós internos."""
    P = np.abs(R) * r; topo = np.argmax(P)
    sinal = np.sign(R[topo])
    zeros = np.where(np.diff(np.sign(R[:topo])) != 0)[0]
    zeros = zeros[P[:topo].cumsum()[zeros] > 0] if len(zeros) else zeros
    corte = r[zeros[-1]] + 0.35 * (r[topo] - r[zeros[-1]]) if len(zeros) else 0
    m = (r > corte) & (r < 60)
    w = r[m] * np.sqrt(dr[m]); alvo = sinal * R[m] * w
    forma = lambda a: r[m] ** l * np.exp(-np.outer(a, r[m] ** 2)) * w
    def residuo(p):
        F = forma(np.exp(p)); F = F / np.linalg.norm(F, axis=1)[:, None]
        c, *_ = np.linalg.lstsq(np.vstack([F.T, 0.01 * np.eye(quantas)]), np.r_[alvo, np.zeros(quantas)], rcond=None)
        return np.r_[c @ F - alvo, 0.01 * c]
    a0 = (l + 1) / (2 * r[topo] ** 2)
    # Com nós, uma gaussiana muito fechada só criaria um pico falso junto do núcleo.
    teto = 5 if len(zeros) else 300
    melhor = min((least_squares(residuo, np.log(a0 * np.array(k)), bounds=(np.log(a0 / 30), np.log(a0 * teto))) for k in ([.15, .4, 1, 2.5], [.25, .6, 1.4, 3.5], [.1, .3, .8, 2])), key=lambda s: s.cost)
    a = np.sort(np.exp(melhor.x))
    F = forma(a); nf = np.linalg.norm(F, axis=1); F = F / nf[:, None]
    c, *_ = np.linalg.lstsq(np.vstack([F.T, 0.01 * np.eye(quantas)]), np.r_[alvo, np.zeros(quantas)], rcond=None)
    c = c / nf
    todo = (c[:, None] * r ** l * np.exp(-np.outer(a, r * r))).sum(0)
    c /= np.sqrt((todo ** 2 * r * r * dr).sum())
    todo = (c[:, None] * r ** l * np.exp(-np.outer(a, r * r))).sum(0)
    fora = r > r[topo]
    return a, c, np.abs((sinal * R - todo) * r)[fora].max() / P[topo]

def camadas(z):
    """[(n, l)...] da valência e a camada interna mais externa."""
    n = max(k[0] for k in configuracao(z))
    if z in (46,): n = 5
    if z <= 2: return [(1, 0)], None
    if z in (3, 4): return [(2, 0), (2, 1)], (1, 0)
    grupo_p = {2: (5, 10), 3: (13, 18), 4: (31, 36), 5: (49, 54), 6: (81, 86), 7: (113, 118)}[n]
    if grupo_p[0] <= z <= grupo_p[1]: return [(n, 0), (n, 1)], (1, 0) if n == 2 else (2, 1) if n == 3 else (n - 1, 2)
    v = [(n, 0), (n, 1)]
    if n >= 4 and z not in (19, 20, 37, 38, 55, 56, 87, 88): v = [(n - 1, 2), *v]
    if 57 <= z <= 70 or 89 <= z <= 102: v = [(n - 2, 3), *v]
    return v, (n - 1, 1)

def atomo(z):
    cfg = configuracao(z); val, interna = camadas(z)
    todas = ([interna] if interna else []) + val
    neutro, v = resolver(z, cfg)
    externa = max((k for k in val if cfg.get(k)), key=lambda k: neutro[k][0])
    linhas = []
    for nl in todas:
        c2 = dict(cfg)
        if c2.get(nl): c2[nl] -= 0.5
        else: c2[externa] -= 1; c2[nl] = 0.5
        s, _ = resolver(z, c2, v)
        # Dureza: quanto a energia da camada sobe com mais um elétron nela.
        if cfg.get(nl): outra, passo = neutro, 0.5
        else:
            c2[nl] = 0; outra, _ = resolver(z, c2, v); passo = -0.5
        dureza = (outra[nl][0] - s[nl][0]) / passo
        a, c, erro = ajustar(neutro[nl][1] if cfg.get(nl) else s[nl][1], nl[1])
        linhas.append([f'{nl[0]}{L[nl[1]]}', cfg.get(nl, 0), s[nl][0] * EV, dureza * EV, a, c, erro])
    return z, linhas

def uff():
    """Z* de cada elemento, da tabela da UFF distribuída com o Open Babel (pip install openbabel-wheel)."""
    import openbabel, pathlib
    arquivo = next(pathlib.Path(openbabel.__file__).parent.rglob('UFF.prm'))
    from rdkit.Chem import GetPeriodicTable
    tabela = GetPeriodicTable(); z2 = {}
    for linha in arquivo.read_text().splitlines():
        if not linha.startswith('param'): continue
        _, tipo, *v = linha.split()
        simbolo = {'Lw': 'Lr'}.get(tipo[:2].rstrip('_'), tipo[:2].rstrip('_')).rstrip('0123456789')
        if simbolo in ('Du', 'D'): continue
        z2.setdefault(tabela.GetAtomicNumber(simbolo), float(v[5]))
    # A UFF só descreve os gases nobres soltos. Nos compostos deles, o valor foi acertado
    # pela frequência medida do XeF2 (515 cm⁻¹, estiramento simétrico).
    for z in (36, 54, 86): z2[z] = 1.9
    return z2

if __name__ == '__main__':
    zs = [int(x) for x in sys.argv[1:]] or range(1, 119)
    with ProcessPoolExecutor() as ex: atomos = list(ex.map(atomo, zs))
    if sys.argv[1:]:
        for z, ls in atomos:
            print(z, [(n, o, round(float(e), 2), round(float(u), 2), round(float(er), 3)) for n, o, e, u, a, c, er in ls])
        sys.exit()
    Z2 = uff()
    print('sem UFF:', [z for z, v in Z2.items() if not v], 'pior ajuste:', sorted(((round(float(l[6]), 3), z, l[0]) for z, ls in atomos for l in ls), reverse=True)[:12])
    n4 = lambda x: float(f'{x:.4g}')
    linhas = []
    for z, ls in atomos:
        linhas.append(f'  [{n4(Z2.get(z) or Z2.get(z - 32))}, ' + json.dumps([[n, o, n4(e), n4(u), [n4(x) for x in a], [n4(x) for x in c]] for n, o, e, u, a, c, _ in ls], separators=(',', ':')) + f'], // {z}')
    with open('src/moleculas/estudo/atomos.js', 'w') as f:
        f.write('// Orbitais atômicos dos 118 elementos. Arquivo gerado: ver scripts/gerar-atomos.py.\n'
                '// Uma linha por elemento: [Z* da UFF, camadas]. Cada camada:\n'
                '// [nome, elétrons no átomo neutro, energia (eV), dureza (eV), expoentes, coeficientes das gaussianas (bohr)].\n'
                '// Fora do H e do He, a primeira é a camada interna mais externa.\nexport const ATOMOS = [\n' + '\n'.join(linhas) + '\n];\n')
