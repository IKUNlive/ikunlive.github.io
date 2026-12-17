import Head from 'next/head'

export default function About() {
  return <article>
    <Head><title>关于 · Jay</title>
      <meta name="description" content="我是 Jay，在这里记录编程、机器学习和机器人实验。" key="desc"/></Head>
    <h1>关于我</h1>
    <p>你好，我是 Jay。我用 Python 和 TypeScript 做小工具，也在学习机器学习和机器人控制。</p>
    <p>写下这些笔记，是为了让几个月后的自己还能重现一次实验，记得当时卡在哪里，又是怎么找到答案的。</p>
    <p>你可以通过 <a href="/rss.xml">RSS</a> 订阅新文章，或在 <a href="/archive/">归档</a> 里翻看过去的记录。</p>
  </article>
}
