import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { entries } from '../lib/posts.ts'
import { site } from '../lib/site.ts'

const read = path => readFileSync(join('out',path),'utf8')
const pages = readdirSync('out',{recursive:true}).filter(f=>f.endsWith('.html'))
const archive = read('archive/index.html')
const feed = read('rss.xml')
const sitemap = read('sitemap.xml')
const published = entries()
assert.equal(feed.split('<item>').length-1,published.length)
assert.equal(sitemap.split('<url>').length-1,published.length+3)
for (const post of published) {
  const path = '/posts/'+post.slug+'/'
  assert(archive.includes('href="'+path+'"'), path)
  assert(feed.includes('<link>'+site+path+'</link>'),path)
  assert(sitemap.includes('<loc>'+site+path+'</loc>'),path)
}
for (const name of readdirSync('content').filter(n=>n.endsWith('.md'))) {
  const slug = name.slice(0,-3)
  if (!published.some(p=>p.slug===slug)) {
    assert(!existsSync(join('out','posts',slug)), 'Draft was exported: '+slug)
    assert(!feed.includes('/posts/'+slug+'/') && !sitemap.includes('/posts/'+slug+'/'))
  }
}
for (const file of pages) {
  const html = read(file)
  assert(!/<script\b/i.test(html), file)
  const path = '/'+file.replaceAll('\\','/').replace(/index\.html$/,'')
  if (!path.startsWith('/404')) {
    assert(html.includes('href="'+site+path+'"'), 'Canonical URL: '+path)
  }
  for (const [,url] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const resource = decodeURIComponent(url.split(/[?#]/)[0])
    assert(existsSync(join('out',resource,resource.endsWith('/')?'index.html':'')), file+' → '+resource)
  }
}
console.log(pages.length+' pages checked, '+published.length+' posts. RSS, sitemap, canonical URLs, links and zero scripts verified.')
console.log('Homepage HTML bytes: '+Buffer.byteLength(read('index.html')))
