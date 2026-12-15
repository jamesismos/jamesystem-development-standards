import Head from 'next/head'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { SECOES, type Idioma, type Item } from '../lib/catalogo'

const SITE = 'https://jamesystem.vercel.app'
const T = {
  pt: {
    titulo: 'Ferramentas para criar software',
    sub: (n: number) => `${n} ferramentas, APIs e cursos que separei para os meus projetos. Vários têm um guia rápido de uso.`,
    meta: 'Catálogo de ferramentas, APIs e cursos para criar software, com guias rápidos em português.',
    buscar: 'Buscar por nome ou assunto',
    exemplo: 'Ex.: backup, clima, currículo',
    todas: 'Tudo', gratis: 'Só gratuitos', achou: (n: number) => (n === 1 ? '1 resultado' : `${n} resultados`),
    nada: 'Nada encontrado. Tente outra palavra ou escolha Tudo.',
    comecar: 'Por onde começar', guia: 'com guia', pago: 'tem versão paga', abrir: 'Abrir site', fechar: 'Fechar', outro: 'English', outroLink: '/en', criado: 'Criado por', assunto: 'Assunto',
  },
  en: {
    titulo: 'Tools for building software',
    sub: (n: number) => `${n} tools, APIs and courses I picked for my own projects. Many come with a short guide.`,
    meta: 'A catalog of tools, APIs and courses for building software, with short guides in English.',
    buscar: 'Search by name or topic',
    exemplo: 'E.g. backup, weather, resume',
    todas: 'All', gratis: 'Free only', achou: (n: number) => (n === 1 ? '1 result' : `${n} results`),
    nada: 'Nothing found. Try another word or choose All.',
    comecar: 'Where to start', guia: 'has a guide', pago: 'has a paid plan', abrir: 'Open site', fechar: 'Close', outro: 'Português', outroLink: '/', criado: 'Made by', assunto: 'Topic',
  },
}
const COMECAR: [string, string, string][] = [
  ['callmebot', 'Receber avisos no WhatsApp', 'Get alerts on WhatsApp'],
  ['trellis', 'Fazer a IA lembrar do projeto', 'Make AI remember your project'],
  ['understand-anything', 'Entender um código grande', 'Understand a large codebase'],
  ['free-for-dev', 'Publicar sem gastar', 'Launch at no cost'],
  ['testing-jest', 'Testar um app Next.js', 'Test a Next.js app'],
]

const semAcento = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Negrito, código e links soltos dentro de uma linha. */
const emLinha = (t: string): ReactNode[] =>
  t.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:[^)]+\)|\*[^*\s][^*]*\*)/).map((p, i) => {
    const link = /^\[(.+)\]\((.+)\)$/.exec(p)
    if (link) return <a key={i} href={link[2].replace('http:', 'https:')} target="_blank" rel="noreferrer">{link[1]}</a>
    if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>
    if (p.startsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>
    if (/^\*.+\*$/.test(p)) return <em key={i}>{p.slice(1, -1)}</em>
    return p
  })

function Guia({ texto }: { texto: string }) {
  const saida: ReactNode[] = []
  let codigo: string[] | null = null
  let lista: { num: boolean; itens: ReactNode[] } | null = null
  const fechar = () => {
    if (lista) saida.push(lista.num ? <ol key={saida.length}>{lista.itens}</ol> : <ul key={saida.length}>{lista.itens}</ul>)
    lista = null
  }
  for (const l of texto.split('\n')) {
    if (l.trim().startsWith('```')) {
      if (codigo) saida.push(<pre key={saida.length} tabIndex={0}><code>{codigo.join('\n')}</code></pre>)
      else fechar()
      codigo = codigo ? null : []
      continue
    }
    if (codigo) {
      codigo.push(l)
      continue
    }
    const item = /^\s*(?:([*-])|(\d+)\.)\s+(.*)$/.exec(l)
    if (item) {
      const num = !!item[2]
      if (!lista || lista.num !== num) {
        fechar()
        lista = { num, itens: [] }
      }
      lista.itens.push(<li key={lista.itens.length} value={num ? Number(item[2]) : undefined}>{emLinha(item[3])}</li>)
      continue
    }
    fechar()
    const t = l.replace(/^>\s?(\[![A-Z]+\])?/, '').trim()
    if (!t) continue
    saida.push(/^#+ /.test(t) ? <h3 key={saida.length}>{emLinha(t.replace(/^#+ (\d+\. )?/, ''))}</h3> : <p key={saida.length}>{emLinha(t)}</p>)
  }
  fechar()
  return <div className="guia">{saida}</div>
}

export default function Catalogo({ idioma, itens }: { idioma: Idioma; itens: Item[] }) {
  const t = T[idioma]
  const col = idioma === 'en' ? 2 : 1
  const [q, setQ] = useState('')
  const [secao, setSecao] = useState('')
  const [gratis, setGratis] = useState(false)
  const [aberto, setAberto] = useState<Item | null>(null)
  const [pronto, setPronto] = useState(false)
  const dlg = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    document.documentElement.lang = idioma === 'en' ? 'en' : 'pt-BR'
    const p = new URLSearchParams(location.search)
    setQ(p.get('q') ?? '')
    const s = p.get('section') ?? ''
    setSecao(SECOES.some(([id]) => id === s) ? s : '')
    setAberto(itens.find((i) => i.id === p.get('item')) ?? null)
    setPronto(true)
  }, [idioma, itens])
  useEffect(() => {
    if (!pronto) return
    const p = new URLSearchParams()
    if (q.trim()) p.set('q', q.trim())
    if (secao) p.set('section', secao)
    if (aberto) p.set('item', aberto.id)
    const s = p.toString()
    history.replaceState(history.state, '', location.pathname + (s ? `?${s}` : ''))
  }, [q, secao, aberto, pronto])
  useEffect(() => {
    if (aberto && !dlg.current?.open) dlg.current?.showModal()
  }, [aberto])

  const indice = useMemo(() => itens.map((i) => semAcento(`${i.nome} ${i.desc} ${i.busca}`)), [itens])
  const achados = useMemo(() => {
    const ps = semAcento(q).split(/\s+/).filter(Boolean)
    return itens.filter((i, n) => (!secao || i.secao === secao) && (!gratis || !i.pago) && ps.every((p) => indice[n].includes(p)))
  }, [itens, indice, q, secao, gratis])

  const url = idioma === 'en' ? `${SITE}/en` : `${SITE}/`
  return (
    <>
      <Head>
        <title>{`${t.titulo} | Jamesystem`}</title>
        <meta name="description" content={t.meta} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="James Oliveira (@jamesoliveiramg)" />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="pt-BR" href={`${SITE}/`} />
        <link rel="alternate" hrefLang="en" href={`${SITE}/en`} />
        <link rel="alternate" hrefLang="x-default" href={`${SITE}/en`} />
        <meta property="og:title" content={t.titulo} />
        <meta property="og:description" content={t.meta} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </Head>
      <header className="topo">
        <div className="caixa">
          <strong>Jamesystem</strong>
          <a href={t.outroLink} hrefLang={idioma === 'en' ? 'pt-BR' : 'en'} lang={idioma === 'en' ? 'pt-BR' : 'en'}>{t.outro}</a>
        </div>
      </header>
      <main className="caixa">
        <h1>{t.titulo}</h1>
        <p className="sub">{t.sub(itens.length)}</p>

        <div className="filtros">
          <label className="campo">
            {t.buscar}
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.exemplo} />
          </label>
          <label className="campo">
            {t.assunto}
            <select value={secao} onChange={(e) => setSecao(e.target.value)}>
              <option value="">{t.todas}</option>
              {SECOES.map((s) => <option key={s[0]} value={s[0]}>{s[col]}</option>)}
            </select>
          </label>
          <label className="marcar"><input type="checkbox" checked={gratis} onChange={(e) => setGratis(e.target.checked)} /> {t.gratis}</label>
        </div>

        {!q && !secao && (
          <section className="comecar">
            <h2>{t.comecar}</h2>
            <ul>
              {COMECAR.map((c) => <li key={c[0]}><button onClick={() => setAberto(itens.find((i) => i.id === c[0]) ?? null)}>{c[col]}</button></li>)}
            </ul>
          </section>
        )}

        <p className="conta" role="status">{achados.length ? t.achou(achados.length) : t.nada}</p>
        {SECOES.map((s) => {
          const l = achados.filter((i) => i.secao === s[0])
          if (!l.length) return null
          return (
            <section key={s[0]} className="bloco">
              <h2>{s[col]} <span>{l.length}</span></h2>
              <ul className="lista">
                {l.map((i) => (
                  <li key={i.id}>
                    {i.guia ? <button className="nome" onClick={() => setAberto(i)}>{i.nome}</button> : <a className="nome" href={i.url} target="_blank" rel="noreferrer">{i.nome}</a>}
                    <p>{i.desc}</p>
                    {(i.guia || i.pago) && <p className="marca">{[i.guia && t.guia, i.pago && t.pago].filter(Boolean).join(', ')}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </main>
      <footer><div className="caixa">{t.criado} <a href="https://www.instagram.com/jamesoliveiramg/" target="_blank" rel="noreferrer">@jamesoliveiramg</a></div></footer>

      <dialog ref={dlg} onClose={() => setAberto(null)} onClick={(e) => e.target === dlg.current && dlg.current?.close()} aria-labelledby="dlg-nome">
        {aberto && (
          <div className="ficha">
            <h2 id="dlg-nome">{aberto.nome}</h2>
            <p>{aberto.desc}</p>
            {aberto.guia && <Guia texto={aberto.guia} />}
            <div className="acoes">
              <a className="cheio" href={aberto.url} target="_blank" rel="noreferrer">{t.abrir}</a>
              <button onClick={() => dlg.current?.close()}>{t.fechar}</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
