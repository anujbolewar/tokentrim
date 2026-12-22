import http from 'node:http'
import {readFile} from 'node:fs/promises'
import service from './api/service.js'
http.createServer(async(req,res)=>{
 const u=new URL(req.url,'http://localhost')
 if(u.pathname.startsWith('/r/')||u.pathname==='/api/service'){
  req.query=u.pathname.startsWith('/r/')?{action:'report',id:u.pathname.slice(3)}:Object.fromEntries(u.searchParams)
  res.status=n=>{res.statusCode=n;return res}
  res.json=v=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(v))}
  let body=''
  for await(const chunk of req){body+=chunk;if(body.length>6000)return res.status(413).end()}
  try{req.body=JSON.parse(body||'{}')}catch{return res.status(400).end()}
  return service(req,res)
 }
 const file=u.pathname==='/'?'index.html':u.pathname.slice(1)
 if(!['index.html','app.js','engine.js','style.css'].includes(file)){res.statusCode=404;return res.end()}
 res.setHeader('Content-Type',({'html':'text/html','js':'text/javascript','css':'text/css'})[file.split('.')[1]]+'; charset=utf-8')
 res.end(await readFile('public/'+file))
}).listen(3000)
