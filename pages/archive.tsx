import Head from 'next/head'
import Entries from '../components/Entries'
import { entries, type Entry } from '../lib/posts'

export function getStaticProps() {
  return { props: { entries: entries() } }
}

export default function Archive({entries}: {entries:Entry[]}) {
  const years = Array.from(new Set(entries.map(p => p.date.slice(0,4))))
  return <>
    <Head><title>文章归档 · Jay</title>
      <meta name="description" content="按年份浏览 Jay 的全部技术笔记和随笔。" key="desc"/></Head>
    <h1>归档</h1>
    {years.map(year => <section key={year}>
      <h2 className="year">{year}</h2>
      <Entries entries={entries.filter(p => p.date.startsWith(year))}/>
    </section>)}
  </>
}
