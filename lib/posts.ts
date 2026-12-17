import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import { marked } from 'marked'

const dir = join(process.cwd(), 'content')
export function posts() {
  return readdirSync(dir).filter(f => f.endsWith('.md')).map(file => {
    const slug = file.slice(0, -3)
    const raw = readFileSync(join(dir, file), 'utf8').replace(/\r\n/g, '\n')
    const match = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(raw)
    if (!match || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw Error(file)
    const { title, date, topic, summary } = parse(match[1])
    if (![title,date,topic,summary].every(s => typeof s === 'string' && s.trim())
      || !/^\d{4}-\d\d-\d\d$/.test(date)
      || new Date(date).toISOString().slice(0,10) !== date || !match[2].trim())
      throw Error('請檢查文章日期、標題、分類、摘要和正文 ' + file)
    return { slug, title: String(title), date: String(date), topic: String(topic),
      summary: String(summary), html: marked.parse(match[2], { async: false }) }
  }).sort((a,b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}
export type Post = ReturnType<typeof posts>[number]
