import type { AppProps } from 'next/app'
import Head from 'next/head'
import { site } from '../lib/site'
import '../styles/site.css'

export default function App({Component, pageProps, router}: AppProps) {
  const path = router.asPath.split(/[?#]/)[0].replace(/\/?$/, '/')
  const url = site + path
  const links = [['/', '首页'], ['/archive/', '归档'], ['/about/', '关于']]
  return <div className="shell">
    <Head>
      <title>Jay 的个人博客</title>
      <meta name="description" content="关于技术、思想与探索的个人记录。" key="desc"/>
      {router.pathname !== '/404' && <link rel="canonical" href={url}/>}
      <link rel="alternate" type="application/rss+xml" title="Jay 的个人博客" href="/rss.xml"/>
      <link rel="icon" href="/mark.svg"/>
    </Head>
    <header>
      <a className="brand" href="/">Jay</a>
      <nav aria-label="主导航">{links.map(([href,label]) =>
        <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>
      )}</nav>
    </header>
    <main><Component {...pageProps}/></main>
    <footer>© {new Date().getUTCFullYear()} Jay · <a href="/rss.xml">RSS</a> · <a href="https://github.com/IKUNlive">GitHub</a></footer>
  </div>
}
