import Catalogo from '../components/Catalogo'
import { catalogo, type Item } from '../lib/catalogo'

export const getStaticProps = () => ({ props: { itens: catalogo('pt') } })
export default function Pagina({ itens }: { itens: Item[] }) {
  return <Catalogo idioma="pt" itens={itens} />
}
