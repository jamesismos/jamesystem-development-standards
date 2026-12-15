// Lista pública do site. A base completa continua em data/references.ts.
import { references, type Reference } from '../data/references'
import en from '../data/en.json'

export type Idioma = 'pt' | 'en'
export interface Item {
  id: string
  nome: string
  url: string
  secao: string
  desc: string
  busca: string
  pago: boolean
  guia?: string
}

const textos = en as Record<string, { desc: string; guide?: string }>

/** Ficam só na base interna: pirataria, contas em massa e projetos sem página pública. */
const FORA = new Set(['gmail-infinity', 'spotiflac', 'adobe-downloader', 'sci-hub', 'sci-bot', 'ai-cloner', 'jiruhub'])
const PAGOS = new Set(['claude-api', 'anthropic-claude-api', 'xai-grok-api', 'grok-api'])

export const SECOES: [string, string, string][] = [
  ['MEUS', 'Meus projetos', 'My projects'],
  ['CORE', 'Fundamentos', 'Foundations'],
  ['IA', 'Inteligência artificial', 'Artificial intelligence'],
  ['MEMORIA', 'Memória para IA', 'AI memory'],
  ['UX', 'Design e interface', 'Design and interface'],
  ['ERP', 'Gestão empresarial', 'Business systems'],
  ['DADOS', 'Dados', 'Data'],
  ['INFRAESTRUTURA', 'Infraestrutura', 'Infrastructure'],
  ['SEGURANCA', 'Segurança', 'Security'],
  ['SEO', 'SEO e divulgação', 'SEO and marketing'],
  ['MIDIA', 'Áudio, vídeo e imagem', 'Audio, video and image'],
  ['OPEN-SOURCE', 'Código aberto', 'Open source'],
  ['ESPECIALIZADOS', 'APIs e especializados', 'APIs and specialized tools'],
]

const MEUS: [string, string, string, string, string][] = [
  ['respira', 'Respira', 'https://respirabr.vercel.app', 'Ajuda quem quer parar de fumar.', 'Helps people quit smoking. In Portuguese.'],
  ['travessia', 'Travessia', 'https://apptravessia.vercel.app', 'Estudo de Direito com questões oficiais da OAB.', 'Law study with official Brazilian bar exam questions. In Portuguese.'],
  ['vereda', 'Vereda', 'https://appvereda.vercel.app', 'Estudo para o vestibular da UEMG.', 'Study app for a Brazilian university entrance exam. In Portuguese.'],
  ['timerbjj', 'TimerBJJ', 'https://timerbjj.vercel.app', 'Timer e placar de Jiu-Jitsu para academias.', 'Jiu-Jitsu timer and scoreboard for gyms, in five languages.'],
  ['ponto-facill', 'Ponto Fácill', 'https://pontofacill-app.vercel.app', 'Controle de ponto com PIN e relatório em Excel.', 'Time clock with PIN and Excel reports. In Portuguese.'],
  ['james-tech', 'James Tech', 'https://jamestechbr.vercel.app', 'Suporte de informática, remoto e em Guanhães.', 'Computer support in Brazil, remote and on site.'],
]

// A base foi escrita sem acento em parte dos textos
const ACENTOS: Record<string, string> = Object.fromEntries(
  `segurança memória recuperação gestão finanças relatórios integrações verificação reutilizáveis aplicação orquestração métricas automação análise jurídica monetização geolocalização notificações comunicação animações conteúdo médica médicas simulação documentação eletrônico combustível preços serviços governança currículo emissão comunitário geração vídeos vídeo integração investigação precisão geocodificação astronômicas previsão poluição notícias conversão horários horário verão definições pronúncias sinônimos visão áudio classificações estatísticas cartões crédito públicas armazém resiliência exposição diagnóstico clínicos coleção produção compêndio móveis princípios tópicos grátis auxílio domínio experimentação avaliação operações`
    .split(' ')
    .map((p) => [p.normalize('NFD').replace(/[̀-ͯ]/g, ''), p]),
)
const acentuar = (t: string) =>
  t.replace(/[A-Za-z]+/g, (p) => {
    const c = ACENTOS[p.toLowerCase()]
    return !c ? p : p[0] === p[0].toUpperCase() ? c[0].toUpperCase() + c.slice(1) : c
  })
const limpar = (t: string) =>
  acentuar(t)
    .replace(/\s*\((🟢|🟠)[^)]*\)\.?/gu, '')
    .replace(/\s+[—–]\s+/g, ': ')
    .replace(/\s+-\s+/g, ', ')
    .trim()

const pago = (r: Reference) => r.cost === 'paid' || r.description.includes('🟠') || PAGOS.has(r.id)

export function catalogo(idioma: Idioma): Item[] {
  const unicos = new Map(references.map((r) => [r.id, r])) // repetido: vale o último, que é o mais completo
  const itens = [...unicos.values()]
    .filter((r) => !FORA.has(r.id) && r.section !== 'JAMESYSTEM' && (r.section !== 'JAMESTECH' || r.id === 'deploy-your-own-saas') && !r.url.includes('github.com/jamesismos/'))
    .map((r): Item => {
      const t = textos[r.id]
      const guia = idioma === 'en' ? t?.guide : r.manual?.replace(/^### .*\n+/, '').replace(/\s+[—–]\s+/g, ': ')
      return {
        id: r.id,
        nome: r.name,
        url: r.url,
        secao: r.section === 'JAMESTECH' ? 'INFRAESTRUTURA' : r.section,
        desc: idioma === 'en' ? (t?.desc ?? limpar(r.description)) : limpar(r.description),
        busca: [...r.tags, ...r.keywords, r.category].join(' '),
        pago: pago(r),
        ...(guia ? { guia } : {}),
      }
    })
  const meus = MEUS.map(([id, nome, url, pt, ing]): Item => ({ id, nome, url, secao: 'MEUS', desc: idioma === 'en' ? ing : pt, busca: 'jamesystem james', pago: false }))
  return [...meus, ...itens]
}
