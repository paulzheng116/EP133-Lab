// Build a single offline file without a package manager.
import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const html=read('index.html')
 .replace('src="brand.svg"',()=> 'src="data:image/svg+xml;base64,'+Buffer.from(read('brand.svg')).toString('base64')+'"')
 .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,file)=>'<style>'+read(file)+'</style>')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>'<script>\n'+read(file)+'\n</script>')
 .replace('</body>',()=> '<!--\n'+read('icons-license.txt')+'\nDannyDesert/EP133-skill · drum patterns\n'+read('beats-license.txt')+'\n-->\n</body>')
writeFileSync(new URL('EP133.html',import.meta.url),html)

// Keep Pocket Operator usable as a standalone file too.
const po=read('PO.html').replace(/<style id="theme">[\s\S]*?<\/style>/,()=>'<style id="theme">\n'+read('theme.css')+'</style>')
writeFileSync(new URL('PO.html',import.meta.url),po)
