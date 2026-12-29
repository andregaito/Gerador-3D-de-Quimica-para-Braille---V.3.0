import { expect, test } from 'vitest';
import { elemento } from '../elementos';
import { MODELOS } from '../listaModelos';
import { montarModelo } from '../modelos';

// Fórmula de cada modelo da v4.4.0, escrita à parte do SMILES: um átomo a mais ou a menos na lista aparece aqui.
const FORMULAS = `
acido-fluoridrico:HF acido-bromidrico:HBr acido-iodidrico:HI acido-cianidrico:CHN acido-hipocloroso:HClO acido-cloroso:HClO2 acido-clorico:HClO3 acido-perclorico:HClO4
acido-nitroso:HNO2 acido-sulfuroso:H2O3S acido-fosforoso:H3O3P acido-hipofosforoso:H3O2P acido-borico:BH3O3 acido-cromico:CrH2O4 hidroxido-potassio:HKO
hidroxido-litio:HLiO hidroxido-calcio:CaH2O2 hidroxido-magnesio:H2MgO2 hidroxido-bario:BaH2O2 hidroxido-aluminio:AlH3O3 hidroxido-ferro:FeH3O3 hidrazina:H4N2
cloreto-sodio:ClNa cloreto-potassio:ClK fluoreto-sodio:FNa iodeto-potassio:IK cloreto-prata:AgCl cloreto-magnesio:Cl2Mg cloreto-calcio:CaCl2 cloreto-aluminio:AlCl3
cloreto-ferro:Cl3Fe bicarbonato-sodio:CHNaO3 carbonato-sodio:CNa2O3 carbonato-calcio:CCaO3 sulfato-calcio:CaO4S sulfato-bario:BaO4S sulfato-cobre:CuO4S nitrato-sodio:NNaO3
nitrato-potassio:KNO3 nitrato-prata:AgNO3 hipoclorito-sodio:ClNaO permanganato-potassio:KMnO4 dicromato-potassio:Cr2K2O7 estearato-sodio:C18H35NaO2 monoxido-nitrogenio:NO
dioxido-nitrogenio:NO2 oxido-nitroso:N2O tetroxido-dinitrogenio:N2O4 oxido-calcio:CaO oxido-magnesio:MgO oxido-sodio:Na2O peroxido-sodio:Na2O2 dioxido-silicio:O2Si
dioxido-titanio:O2Ti oxido-aluminio:Al2O3 oxido-ferro:Fe2O3 decaoxido-tetrafosforo:O10P4 heptoxido-dicloro:Cl2O7 fluor:F2 bromo:Br2 iodo:I2 neonio:Ne argonio:Ar
criptonio:Kr xenonio:Xe radonio:Rn fosfina:H3P dissulfeto-carbono:CS2 hidreto-litio:HLi hidronio:H3O+ hidroxido:HO- nitrato:NO3- carbonato:CO3-2 sulfato:O4S-2
fosfato:O4P-3 cianeto:CN- cloreto-berilio:BeCl2 difluoreto-xenonio:F2Xe trifluoreto-nitrogenio:F3N pentafluoreto-bromo:BrF5 heptafluoreto-iodo:F7I fosforo-branco:P4
enxofre:S8 ferroceno:C10H10Fe ferrocianeto:C6FeN6-4 tetraamincobre:CuH12N4+2 diaminprata:AgH6N2+ cisplatina:Cl2H6N2Pt tetracarbonilniquel:C4NiO4 hexaamincobalto:CoH18N6+3
pentano:C5H12 hexano:C6H14 metilpropano:C4H10 neopentano:C5H12 isoctano:C8H18 propeno:C3H6 cis-but-2-eno:C4H8 trans-but-2-eno:C4H8 butadieno:C4H6 isopreno:C5H8
propino:C3H4 ciclopropano:C3H6 ciclopentano:C5H10 estireno:C8H8 o-xileno:C8H10 m-xileno:C8H10 p-xileno:C8H10 antraceno:C14H10 fenantreno:C14H10 benzopireno:C20H12
limoneno:C10H16 betacaroteno:C40H56 isopropanol:C3H8O etilenoglicol:C2H6O2 eter-dimetilico:C2H6O acetaldeido:C2H4O benzaldeido:C7H6O cinamaldeido:C9H8O butanona:C4H8O
acido-butanoico:C4H8O2 acido-benzoico:C7H6O2 acido-oxalico:C2H2O4 acido-latico:C3H6O3 acido-maleico:C4H4O4 acido-fumarico:C4H4O4 acido-tartarico:C4H6O6
acido-estearico:C18H36O2 acido-oleico:C18H34O2 acetato-isoamila:C7H14O2 butanoato-etila:C6H12O2 salicilato-metila:C8H8O3 anilina:C6H7N trimetilamina:C3H9N piridina:C5H5N
pirrol:C4H5N furano:C4H4O nitrobenzeno:C6H5NO2 tetracloreto-carbono:CCl4 cloreto-vinila:C2H3Cl freon-12:CCl2F2 eugenol:C10H12O2 mentol:C10H20O canfora:C10H16O
ibuprofeno:C13H18O2 diclofenaco:C14H11Cl2NO2 dipirona:C13H16N3NaO4S penicilina-g:C16H18N2O4S amoxicilina:C16H19N3O5S morfina:C17H19NO3 lidocaina:C14H22N2O
benzocaina:C9H11NO2 fluoxetina:C17H18F3NO sulfanilamida:C6H8N2O2S talidomida:C13H10N2O4 metformina:C4H11N5 diazepam:C16H13ClN2O omeprazol:C17H19N3O3S alanina:C3H7NO2
cisteina:C3H7NO2S fenilalanina:C9H11NO2 triptofano:C11H12N2O2 acido-glutamico:C5H9NO4 glicose:C6H12O6 glicose-aberta:C6H12O6 frutose:C6H12O6 sacarose:C12H22O11
lactose:C12H22O11 desoxirribose:C5H10O4 vitamina-c:C6H8O6 vitamina-a:C20H30O colesterol:C27H46O testosterona:C19H28O2 estradiol:C18H24O2 adrenalina:C9H13NO3
serotonina:C10H12N2O nicotina:C10H14N2 capsaicina:C18H27NO3 glifosato:C3H8NO5P acido-24-d:C8H6Cl2O3 atrazina:C8H14ClN5 paraquat:C12H14N2+2 diuron:C9H10Cl2N2O
trifluralina:C13H16F3N3O4 carbaril:C12H11NO2 carbofurano:C12H15NO3 malationa:C10H19O6PS2 parationa:C10H14NO5PS clorpirifos:C9H11Cl3NO3PS acefato:C4H10NO3PS lindano:C6H6Cl6
aldrin:C12H8Cl6 imidacloprido:C9H10ClN5O2 fipronil:C12H4Cl2F6N4OS baquelite:C27H24O4 polietileno:C10H22 polipropileno:C12H26 pvc:C8H14Cl4 poliestireno:C24H26
teflon:C8H2F16 acrilico:C15H26O6 poliacrilonitrila:C9H11N3 borracha-natural:C15H26 neopreno:C8H12Cl2 nylon-66:C12H24N2O3 kevlar:C14H12N2O3 pla:C9H14O7
policarbonato:C16H16O4 silicone:C6H20O4Si3 celulose:C12H22O11 amido:C12H22O11 poliacetileno:C8H10
nanotubo-c60:C60H10 nanotubo-c120:C120H10 ciclocarbono-18:C18 grafite:C72H36 fosforo-preto:P24H14 fosforo-roxo:P42H8 fosforo-vermelho:P20H2 enxofre-s6:S6
fosgenio:CCl2O gas-mostarda:C4H8Cl2S cloropicrina:CCl3NO2 gas-cs:C10H5ClN2 lewisita:C2H2AsCl3 acido-245-t:C8H5Cl3O3 dioxina-tcdd:C12H4Cl4O2`.trim().split(/\s+/).map(l => l.split(':'));

const contar = (pares) => { const t = {}; pares.forEach(([s, n]) => { t[s] = (t[s] ?? 0) + n; }); return Object.fromEntries(Object.entries(t).sort()); };

test('fórmula de cada modelo', () => {
  FORMULAS.forEach(([id, formula]) => {
    const esperada = contar([...formula.replace(/[+-].*/, '').matchAll(/([A-Z][a-z]?)(\d*)/g)].map(([, s, n]) => [s, Number(n || 1)]));
    expect(contar(montarModelo(id).atomos.map(a => [elemento(a.z).simbolo, 1])), id).toEqual(esperada);
  });
  expect(new Set(FORMULAS.map(([id]) => id)).size).toBeLessThanOrEqual(MODELOS.length);
}, 30_000);
