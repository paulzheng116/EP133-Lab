// Build a single offline file without a package manager.
import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const brand='src="data:image/svg+xml;base64,'+Buffer.from(read('brand.svg')).toString('base64')+'"'
const html=read('index.html')
 .replace('src="brand.svg"',()=>brand)
 .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,file)=>'<style>'+read(file)+'</style>')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>'<script>\n'+read(file)+'\n</script>')
 .replace('</body>',()=> '<!--\n'+read('icons-license.txt')+'\nDannyDesert/EP133-skill · drum patterns\n'+read('beats-license.txt')+'\n-->\n</body>')
writeFileSync(new URL('EP133.html',import.meta.url),html)

// Keep Pocket Operator usable as a standalone file too.
const [github]=html.match(/<a id="github"[^>]*>.*?<\/a>/)
const po=read('PO.html')
 .replace(/<a id="github"[^>]*>.*?<\/a>/,()=>github)
 .replace(/(<img alt="TE Simulator" )src="[^"]+"/,'$1'+brand)
 .replace(/<style id="theme">[\s\S]*?<\/style>/,()=>'<style id="theme">\n'+read('theme.css')+'</style>')
 .replace(/<script id="productMenu">[\s\S]*?<\/script>/,()=>'<script id="productMenu">\n'+read('products.js')+'</script>')
writeFileSync(new URL('PO.html',import.meta.url),po)
