import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {sample} from '../public/engine.js'
import worker from '../dist/server/index.js'

function fixture(){
 const sqlite=new DatabaseSync(':memory:')
 function prepare(sql,params=[]){
  const statement=sqlite.prepare(sql)
  return {bind:(...p)=>prepare(sql,p),first:()=>statement.get(...params),run:()=>statement.run(...params)}
 }
 const DB={prepare,batch:queries=>queries.map(q=>q.run())}
 const request=(path,body)=>worker.fetch(new Request('https://example.org'+path,body?{
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
 }:{}),{DB})
 return {request,sqlite}
}

test('saved contact is private even when email transport is offline',async()=>{
 const {request,sqlite}=fixture()
 const contact={email:'buyer@example.org',company:'Private Labs',band:'Under $500',role:'CTO'}
 const response=await request('/api/service?action=lead',{lines:[sample],contact})
 const {url,message}=await response.json()
 assert.match(message,/Email unavailable/)
 assert.equal(sqlite.prepare('SELECT intent FROM leads').get().intent,'call')
 const html=await (await request(new URL(url).pathname)).text()
 assert.match(html,/twitter:card/)
 assert.doesNotMatch(html,/buyer@example.org|Private Labs/)
 const image=await request(new URL(url).pathname.replace('/r/','/card/'))
 assert.equal(image.headers.get('Content-Type'),'image/png')
})
test('fifth lead is throttled for the same IP and day',async()=>{
 const {request}=fixture()
 const submit=()=>request('/api/service?action=lead',{lines:[sample],contact:{email:'buyer@example.org',company:'',band:'',role:''}})
 for(let i=0;i<4;i++)assert.equal((await submit()).status,200)
 assert.equal((await submit()).status,429)
})
test('no credentials leaves AI disabled and manual app available',async()=>{
 const {request}=fixture()
 const failure=await request('/api/service?action=parse',{text:'Support bot'})
 assert.match((await failure.json()).error,/AI is off/)
 assert.equal((await request('/')).status,200)
})
