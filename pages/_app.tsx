import type { AppProps } from 'next/app'
import Head from 'next/head'
import '../styles/site.css'

export default function App({Component, pageProps, router}: AppProps) {
  return <>
    <Head>
      <title>Jay 的工程筆記</title>
      <meta name="description" content="記錄人工智慧、軟體開發與機器人實驗。" key="desc"/>
      <link rel="icon" href="/mark.svg"/>
    </Head>
    <header>
      <a className="brand" href="/"><img src="/mark.svg" alt="" width="32" height="32"/>Jay</a>
      <nav><a aria-current={router.pathname === '/about' ? undefined : 'page'} href="/">文章</a>
      <a aria-current={router.pathname === '/about' ? 'page' : undefined} href="/about/">關於</a></nav>
    </header>
    <main><Component {...pageProps}/></main>
    <footer>© Jay<a href="https://github.com/IKUNlive">GitHub ↗</a></footer>
  </>
}
