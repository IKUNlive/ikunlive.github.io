import Entries from '../components/Entries'
import { entries, type Entry } from '../lib/posts'

export function getStaticProps() {
  const all = entries()
  return { props: { entries: all.slice(0,12), more: all.length > 12 } }
}

export default function Home({entries,more}: {entries:Entry[],more:boolean}) {
  return <>
    <p className="intro">关于技术、思想与探索的个人记录。</p>
    <h1 className="list-title">文章</h1>
    <Entries entries={entries}/>
    {more && <a className="back" href="/archive/">查看全部文章 →</a>}
  </>
}
