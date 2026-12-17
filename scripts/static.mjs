import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// All navigation uses plain anchors. Remove framework scripts only after export.
for (const file of readdirSync('out', {recursive:true})) {
  if (!file.endsWith('.html')) continue
  const path = join('out',file)
  const html = readFileSync(path,'utf8')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
    .replace(/<link\b[^>]*\bas="script"[^>]*>/gi,'')
  writeFileSync(path,html)
}
