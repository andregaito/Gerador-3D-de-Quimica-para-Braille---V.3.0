import { lazy } from 'react';

// ============================================================================
// FONTE ÚNICA DAS PÁGINAS DO SITE
// Cada item gera, ao mesmo tempo, a rota (URL) em App.jsx e o item do menu em
// Navigation.jsx. Para adicionar/remover/reordenar uma página, edite só aqui.
//
// - path:      URL da página, sem a barra inicial
// - label:     texto do menu e do título da aba do navegador
// - pagina:    componente carregado sob demanda (code splitting: cada página
//              só é baixada quando o visitante abre a página)
// - grupo:     id do submenu onde a página aparece (ex.: 'materiais')
// - noMenu:    true = a página existe, mas não aparece no menu (ex.: cartas
//              do QuimiCards, acessadas pelo QR code da carta física)
// ============================================================================

const GeradorBrailleTab = lazy(() => import('../tabs/GeradorBrailleTab'));
const BlocosIonicosTab = lazy(() => import('../tabs/BlocosIonicosTab'));
const SobreProjetoTab = lazy(() => import('../tabs/SobreProjetoTab'));
const InstrucoesTab = lazy(() => import('../tabs/InstrucoesTab'));
const SaibaMaisTab = lazy(() => import('../tabs/SaibaMaisTab'));
const ParceriasTab = lazy(() => import('../tabs/ParceriasTab'));
const EquipeTab = lazy(() => import('../tabs/EquipeTab'));
const BugTab = lazy(() => import('../tabs/BugTab'));

const DadosRadioativosTab = lazy(() => import('../tabs/materiais-didaticos/DadosRadioativosTab'));
const GiroscopiosTab = lazy(() => import('../tabs/materiais-didaticos/GiroscopiosTab'));
const DadosIonicosTab = lazy(() => import('../tabs/materiais-didaticos/DadosIonicosTab'));
const ReguasQuimicasTab = lazy(() => import('../tabs/materiais-didaticos/ReguasQuimicasTab'));
const GeometriaMolecularTab = lazy(() => import('../tabs/materiais-didaticos/GeometriaMolecularTab'));
const CarimbosAtomicosTab = lazy(() => import('../tabs/materiais-didaticos/CarimbosAtomicosTab'));
const SpinnerElementarTab = lazy(() => import('../tabs/materiais-didaticos/SpinnerElementarTab'));

const QuimiCardsTab = lazy(() => import('../tabs/QuimiCards/QuimiCardsTab'));
const BlindagemDeChumboTab = lazy(() => import('../tabs/QuimiCards/blindagem-de-chumbo'));
const HibridizacaoTab = lazy(() => import('../tabs/QuimiCards/hibridizacao'));
const LigacaoCovalenteTab = lazy(() => import('../tabs/QuimiCards/ligacao-covalente'));
const MudancaPhTab = lazy(() => import('../tabs/QuimiCards/mudanca-ph'));

export const GRUPOS_MENU = {
  materiais: { label: 'Materiais Didáticos', posicao: 1 }
};

export const ROTAS = [
  { path: 'gerador', label: 'Gerador Braille', pagina: GeradorBrailleTab },

  { path: 'ionicos', label: 'Blocos Iônicos', pagina: BlocosIonicosTab, grupo: 'materiais' },
  { path: 'dados-radioativos', label: 'Dados Radioativos', pagina: DadosRadioativosTab, grupo: 'materiais' },
  { path: 'giroscopios', label: 'Giroscópios Atômicos', pagina: GiroscopiosTab, grupo: 'materiais' },
  { path: 'dados-ionicos', label: 'Dados Iônicos', pagina: DadosIonicosTab, grupo: 'materiais' },
  { path: 'reguas', label: 'Réguas Químicas', pagina: ReguasQuimicasTab, grupo: 'materiais' },
  { path: 'geometria', label: 'Kit Geometria Molecular', pagina: GeometriaMolecularTab, grupo: 'materiais' },
  { path: 'carimbos', label: 'Carimbos Atômicos', pagina: CarimbosAtomicosTab, grupo: 'materiais' },
  { path: 'spinner', label: 'Spinner Elementar', pagina: SpinnerElementarTab, grupo: 'materiais' },

  { path: 'sobre', label: 'Sobre o Projeto', pagina: SobreProjetoTab },
  { path: 'instrucoes', label: 'Instruções', pagina: InstrucoesTab },
  { path: 'saiba-mais', label: 'Saiba Mais', pagina: SaibaMaisTab },
  { path: 'parcerias', label: 'Parcerias', pagina: ParceriasTab },
  { path: 'equipe', label: 'Equipe', pagina: EquipeTab },
  { path: 'bug', label: 'Achou um Bug?', pagina: BugTab },

  // QuimiCards: fora do menu por enquanto (acessadas pelas cartas físicas)
  { path: 'quimicards', label: 'QuimiCards', pagina: QuimiCardsTab, noMenu: true },
  { path: 'quimicards/blindagem-de-chumbo', label: 'Carta Blindagem de Chumbo', pagina: BlindagemDeChumboTab, noMenu: true },
  { path: 'quimicards/hibridizacao', label: 'Carta Hibridização', pagina: HibridizacaoTab, noMenu: true },
  { path: 'quimicards/ligacao-covalente', label: 'Carta Ligação Covalente', pagina: LigacaoCovalenteTab, noMenu: true },
  { path: 'quimicards/mudanca-ph', label: 'Carta Mudança de pH', pagina: MudancaPhTab, noMenu: true }
];

// Endereços antigos que continuam funcionando (redirecionam para o novo)
export const REDIRECIONAMENTOS = [
  { de: 'quimicards/escudo-de-chumbo', para: '/quimicards/blindagem-de-chumbo' }
];

// Monta a estrutura do menu (itens simples + submenus) a partir de ROTAS.
export const montarMenu = () => {
  const menu = [];
  ROTAS.filter(r => !r.noMenu).forEach(rota => {
    if (!rota.grupo) { menu.push({ id: rota.path, label: rota.label }); return; }
    let grupo = menu.find(item => item.id === rota.grupo);
    if (!grupo) {
      grupo = { id: rota.grupo, label: GRUPOS_MENU[rota.grupo].label, subItems: [] };
      menu.splice(GRUPOS_MENU[rota.grupo].posicao, 0, grupo);
    }
    grupo.subItems.push({ id: rota.path, label: rota.label });
  });
  return menu;
};

export const tituloDaRota = (pathname) => {
  const caminho = pathname.replace(/^\/+|\/+$/g, '');
  const rota = ROTAS.find(r => r.path === caminho);
  return rota ? rota.label : null;
};
