import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
const home = readFileSync('out/index.html','utf8')
const pages = ['index.html','about/index.html','404.html']
if (existsSync('out/404/index.html')) pages.push('404/index.html')
for (const file of readdirSync('content').filter(f=>f.endsWith('.md'))) {
  const path = 'posts/'+file.slice(0,-3)+'/'
  assert(home.includes('href="/'+path+'"'), file)
  pages.push(path+'index.html')
}
for (const file of pages) {
  const html = readFileSync(join('out',file),'utf8')
  assert(!/<script\b/i.test(html), file)
  for (const [,url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const path = decodeURIComponent(url.split(/[?#]/)[0])
    assert(existsSync(join('out',path,path.endsWith('/')?'index.html':'')), file+' → '+path)
  }
}
console.log(pages.length+' pages checked')


