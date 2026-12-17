import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return <Html lang="zh-Hans">
    <Head />
    <body><Main />{process.env.NODE_ENV === 'development' && <NextScript />}</body>
  </Html>
}
