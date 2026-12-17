import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import { Marked } from 'marked'
import hljs from 'highlight.js'

const dir = join(process.cwd(), 'content')
const markdown = new Marked({
  renderer: {
    code(token) {
      const language = token.lang?.split(/\s/)[0]
      if (!language || !hljs.getLanguage(language)) return false
      const { value } = hljs.highlight(token.text, { language })
      return '<pre><code>' + value + '</code></pre>\n'
    }
  }
})

function readPosts() {
  return readdirSync(dir).filter(f => f.endsWith('.md')).flatMap(file => {
    const slug = file.slice(0, -3)
    const raw = readFileSync(join(dir, file), 'utf8').replace(/\r\n/g, '\n')
    const match = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(raw)
    if (!match || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw Error(file)
    const meta = parse(match[1])
    if (meta.draft === true) return []
    const { title, pubDate:date = meta.date, description = meta.summary,
      tags = meta.topic ? [meta.topic] : [], lang = 'zh-Hans' } = meta
    if ((meta.draft !== undefined && meta.draft !== false) ||
      !Array.isArray(tags) || ![title,date,description,lang,...tags].every(s => typeof s === 'string' && s.trim())
      || !/^\d{4}-\d\d-\d\d$/.test(date)
      || new Date(date).toISOString().slice(0,10) !== date || !match[2].trim())
      throw Error('请检查文章元数据或正文 ' + file)
    return [{ slug, title:String(title), date:String(date), description:String(description),
      tags:tags.map(String), lang:String(lang), body:match[2] }]
  }).sort((a,b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

export function entries() {
  return readPosts().map(({body,...meta}) => meta)
}

export function getPost(slug:string) {
  const item = readPosts().find(p => p.slug === slug)
  if (!item) return
  const { body, ...meta } = item
  return { ...meta, html:markdown.parse(body,{async:false}) }
}
export type Entry = ReturnType<typeof entries>[number]
export type Post = NonNullable<ReturnType<typeof getPost>>
