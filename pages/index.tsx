import { posts, type Post } from '../lib/posts'

export function getStaticProps() {
  return { props: { entries: posts().map(({html, ...meta}) => meta) } }
}

export default function Home({entries}: {entries: Omit<Post,'html'>[]}) {
  return <>
    <section>
      <small>JAY / FIELD NOTES</small>
      <h1>工程筆記</h1>
      <p>我是 Jay，這裡記錄我對人工智慧、程式設計與機器人的探索。</p>
    </section>
    <div className="label">全部文章 <span>{String(entries.length).padStart(2,'0')}</span></div>
    {entries.map(p => <a className="row" key={p.slug} href={'/posts/'+p.slug+'/'}>
      <time dateTime={p.date}>{p.date.replaceAll('-', '.')}</time>
      <div><h2>{p.title}</h2><p>{p.summary}</p></div>
      <span>{p.topic}</span>
    </a>)}
  </>
}
