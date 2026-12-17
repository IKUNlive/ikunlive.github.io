import { writeFileSync } from 'node:fs'
import { entries } from '../lib/posts.ts'
import { site } from '../lib/site.ts'

const posts = entries()
const xml = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const url = p => site + '/posts/' + p.slug + '/'
const version = '<?xml version="1.0" encoding="UTF-8"?>'
const items = posts.map(p => `<item>
  <title>${xml(p.title)}</title><description>${xml(p.description)}</description>
  <link>${url(p)}</link><guid>${url(p)}</guid>
  <pubDate>${new Date(p.date).toUTCString()}</pubDate>
  ${p.tags.map(t=>'<category>'+xml(t)+'</category>').join('')}
</item>`).join('\n')
writeFileSync('public/rss.xml', `${version}
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Jay 的个人博客</title><link>${site}/</link>
<atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml"/>
<description>关于技术、思想与探索的个人记录。</description>
<language>zh-CN</language>
${items}
</channel></rss>`)

const urls = [site+'/',site+'/archive/',site+'/about/',...posts.map(url)]
writeFileSync('public/sitemap.xml', version+'\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  urls.map(u=>'<url><loc>'+xml(u)+'</loc></url>').join('\n')+'\n</urlset>')
writeFileSync('public/robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n')
