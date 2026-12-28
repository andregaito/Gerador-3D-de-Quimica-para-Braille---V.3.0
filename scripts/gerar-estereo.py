"""Posições de partida dos modelos prontos que têm isomeria (cis/trans e centros quirais) ou cadeias emaranhadas.

O site não lê as marcas @, / e \\ do SMILES. Aqui o RDKit (pip install rdkit) monta o
isômero certo, e a geometria do site é acertada a partir dele:

    python scripts/gerar-estereo.py > /tmp/estereo.json
    ESTEREO=/tmp/estereo.json ATUALIZAR_POSICOES=1 npx vitest run posicoes
    python scripts/gerar-estereo.py --conferir

`--conferir` lê o isômero de volta nas posições guardadas e compara com o SMILES.
"""
import json, re, sys
from pathlib import Path
from rdkit import Chem, Geometry
from rdkit.Chem import AllChem

RAIZ = Path(__file__).resolve().parent.parent / 'src/moleculas'
LINHA = re.compile(r"^  \['([^']+)', (?:'[^']*'|\"[^\"]*\"), '[^']+', '([^']+)'", re.M)
# Cadeias em que a partida do site prende um hidrogênio entre dois anéis.
EMARANHADOS = {'baquelite', 'poliestireno'}
modelos = {i: s.replace('\\\\', '\\') for i, s in LINHA.findall((RAIZ / 'listaModelos.js').read_text()) if i in EMARANHADOS or re.search(r'[@/\\]', s)}

def com_hidrogenios(smiles):
    return Chem.AddHs(Chem.MolFromSmiles(smiles))

if '--conferir' in sys.argv:
    guardadas = dict(re.findall(r"^  '([^']+)': \[([^\]]+)\]", (RAIZ / 'posicoesModelos.js').read_text(), re.M))
    erros = 0
    for i, smiles in modelos.items():
        if i in EMARANHADOS: continue
        m = com_hidrogenios(smiles)
        x = [int(v) / 1000 for v in guardadas[i].split(',')]
        assert len(x) == 3 * m.GetNumAtoms(), i
        c = Chem.Conformer(m.GetNumAtoms())
        for a in range(m.GetNumAtoms()): c.SetAtomPosition(a, Geometry.Point3D(*x[a * 3:a * 3 + 3]))
        certo = Chem.MolToSmiles(Chem.RemoveHs(m))
        m.RemoveAllConformers(); m.AddConformer(c)
        Chem.AssignStereochemistryFrom3D(m)
        if Chem.MolToSmiles(Chem.RemoveHs(m)) != certo: erros += 1; print('isômero trocado:', i, certo, Chem.MolToSmiles(Chem.RemoveHs(m)))
    print(f'{len(modelos) - len(EMARANHADOS)} modelos conferidos, {erros} com erro')
    sys.exit(bool(erros))

saida = {}
for i, smiles in modelos.items():
    m = com_hidrogenios(smiles)
    ids = AllChem.EmbedMultipleConfs(m, 10, randomSeed=7)
    r = AllChem.MMFFOptimizeMoleculeConfs(m, maxIters=2000) if AllChem.MMFFHasAllMoleculeParams(m) else AllChem.UFFOptimizeMoleculeConfs(m, maxIters=2000)
    melhor = min(ids, key=lambda k: r[k][1])
    saida[i] = [list(p) for p in m.GetConformer(melhor).GetPositions().round(4).tolist()]
json.dump(saida, sys.stdout)
