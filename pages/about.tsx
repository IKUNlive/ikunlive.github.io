import Head from 'next/head'

export default function About() {
  return <article>
    <Head><title>關於 · Jay</title></Head>
    <small>ABOUT</small><h1>你好，我是 Jay。</h1>
    <p>我喜歡用 Python 和 TypeScript 做小工具，也在學習機器學習與機器人控制。</p>
    <p>寫下這些筆記，是為了讓幾個月後的自己還能重現一次實驗，記得當時卡在哪裡，又是怎麼找到答案的。</p>
    <a className="back" href="/">← 閱讀筆記</a>
  </article>
}
