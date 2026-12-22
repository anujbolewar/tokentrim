import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8')
const files=Object.fromEntries(['index.html','style.css','app.js','engine.js'].map(x=>['/'+x,read('public/'+x)]))
const source=read('api/service.js')
const prompt=source.split('\n').find(l=>l.startsWith('const prompt='))
const extract=source.slice(source.indexOf('async function extract'),source.indexOf('async function render')).replace('extract(text)','extract(text,env)')
mkdirSync('dist/server',{recursive:true})
writeFileSync('dist/server/index.js',[
 'const files='+JSON.stringify(files),files['/engine.js'].replaceAll('export ',''),
 prompt,extract,read('worker/card.js'),read('worker/server.js')].join('\n'))
