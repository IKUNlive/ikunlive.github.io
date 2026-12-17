import Head from 'next/head'

export default function Missing() {
  return <article>
    <Head><title>页面未找到 · Jay</title><meta name="robots" content="noindex"/></Head>
    <h1>找不到这一页</h1><a href="/">← 返回首页</a>
  </article>
}
