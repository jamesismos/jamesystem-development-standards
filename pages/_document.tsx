import { Head, Html, Main, NextScript, type DocumentProps } from 'next/document'

export default function Documento({ __NEXT_DATA__ }: DocumentProps) {
  return (
    <Html lang={__NEXT_DATA__.page === '/en' ? 'en' : 'pt-BR'}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
