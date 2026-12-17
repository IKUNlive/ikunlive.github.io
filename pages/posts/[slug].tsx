import Head from 'next/head'
import { getPost, entries, type Post } from '../../lib/posts'

export function getStaticPaths() {
  return { paths: entries().map(({slug}) => ({params:{slug}})), fallback:false }
}
export function getStaticProps({params}: {params:{slug:string}}) {
  const post = getPost(params.slug)
  return post ? {props:{post}} : {notFound:true}
}
export default function Article({post}: {post:Post}) {
  return <article lang={post.lang}>
    <Head>
      <title>{post.title + ' · Jay'}</title>
      <meta name="description" content={post.description} key="desc"/>
      <meta property="og:type" content="article"/>
      <meta property="og:title" content={post.title}/>
      <meta property="og:description" content={post.description}/>
      <meta property="article:published_time" content={post.date}/>
    </Head>
    <h1>{post.title}</h1>
    <p className="meta"><time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time>
      {post.tags.map(tag => <span key={tag}> · {tag}</span>)}</p>
    <div dangerouslySetInnerHTML={{__html:post.html}}/>
    <a lang="zh-Hans" className="back" href="/archive/">← 全部文章</a>
  </article>
}
