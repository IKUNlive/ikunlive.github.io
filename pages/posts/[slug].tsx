import Head from 'next/head'
import { posts, type Post } from '../../lib/posts'

export function getStaticPaths() {
  return { paths: posts().map(({slug}) => ({params:{slug}})), fallback:false }
}
export function getStaticProps({params}: {params:{slug:string}}) {
  const post = posts().find(p => p.slug === params.slug)
  return post ? {props:{post}} : {notFound:true}
}
export default function Article({post}: {post:Post}) {
  return <article>
    <Head><title>{post.title + ' · Jay'}</title>
      <meta name="description" content={post.summary} key="desc"/></Head>
    <small>{post.date}　/　{post.topic}</small>
    <h1>{post.title}</h1>
    <div dangerouslySetInnerHTML={{__html:post.html}}/>
    <a className="back" href="/">← 全部文章</a>
  </article>
}
