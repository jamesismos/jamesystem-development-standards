import Catalogo from '../components/Catalogo'
import { catalogo, type Item } from '../lib/catalogo'

export const getStaticProps = () => ({ props: { itens: catalogo('en') } })
export default function Page({ itens }: { itens: Item[] }) {
  return <Catalogo idioma="en" itens={itens} />
}
