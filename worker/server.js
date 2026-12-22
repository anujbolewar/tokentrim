async function handle(request,env){
 const url=new URL(request.url)
 const path=url.pathname==='/'?'/index.html':url.pathname
 if(Object.hasOwn(files,path)){
  const type=path.endsWith('html')?'text/html':path.endsWith('js')?'text/javascript':'text/css'
  return new Response(files[path],{headers:{'Content-Type':type+'; charset=utf-8'}})
 }
 const fail=(error,status=400)=>Response.json({error},{status})
 const db=env.DB
 if(request.method==='GET'&&/^\/(r|card)\/[a-f0-9-]{36}$/.test(path)){
  const id=path.split('/')[2]
  const data=await db.prepare('SELECT lines FROM reports WHERE id=?').bind(id).first()
  if(!data)return new Response('Unknown report',{status:404})
  const lines=validate(JSON.parse(data.lines))
  const annual=report(lines).annual
  if(path.startsWith('/card/'))return card(annual)
  const image=url.origin+'/card/'+id
  const html=files['/index.html'].replace('</head>',`<meta name="robots" content="noindex"><meta name="workloads" content='${JSON.stringify(lines)}'><meta property="og:title" content="Save $${annual.toFixed(2)} a year • TokenTrim"><meta property="og:type" content="website"><meta property="og:url" content="${url.origin}/r/${id}"><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${image}"></head>`)
  return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}})
 }
 const action=url.searchParams.get('action')
 if(path!=='/api/service'||request.method!=='POST'||!['lead','share','parse'].includes(action))return fail('Unknown request',404)
 if(!request.headers.get('Content-Type')?.startsWith('application/json')||Number(request.headers.get('Content-Length'))>6000)return fail('Invalid content')
 const raw=await request.text()
 if(raw.length>6000)return fail('Input too large')
 const {lines,contact,text}=JSON.parse(raw)
 if(action==='parse'&&!env.OPENAI_API_KEY)return fail('AI is off.')
 if(action!=='parse')validate(lines)
 if(action==='lead'&&(!contact||!['email','company','role','band'].every(k=>typeof contact[k]==='string'&&contact[k].length<=(k==='email'?254:80))||Object.keys(contact).length!==4||!/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(contact.email)))return fail('Check contact details.')
 await db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS reports(id TEXT PRIMARY KEY,lines TEXT NOT NULL,created TEXT DEFAULT CURRENT_TIMESTAMP)'),
  db.prepare('CREATE TABLE IF NOT EXISTS leads(report_id TEXT PRIMARY KEY,contact TEXT NOT NULL,intent TEXT)'),
  db.prepare('CREATE TABLE IF NOT EXISTS counts(k TEXT PRIMARY KEY,n INTEGER)')
 ])
 const day=new Date().toISOString().slice(0,10)
 const ip=request.headers.get('CF-Connecting-IP')||'unknown'
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(day+ip)))).join('.')
 const reserve=async(k,n)=>!!(await db.prepare('INSERT INTO counts VALUES(?,1) ON CONFLICT(k) DO UPDATE SET n=n+1 WHERE n<? RETURNING n').bind(day+k,n).first())
 if(!await reserve(action+hash,{lead:4,share:30,parse:8}[action]))return fail('Daily limit reached.',429)
 if(action==='parse'){
  if(typeof text!=='string'||!text.trim()||new TextEncoder().encode(text).length>1400)return fail('Describe the workload in 1–1400 bytes.')
  if(!await reserve('global',100))return fail('Daily AI limit reached.',429)
  return Response.json(await extract(text,env))
 }
 const id=crypto.randomUUID()
 const link=url.origin+'/r/'+id
 const save=db.prepare('INSERT INTO reports(id,lines) VALUES(?,?)').bind(id,JSON.stringify(lines))
 if(action==='share'){
  await save.run()
  return Response.json({url:link,message:'Anyone with this link can view the estimate.'})
 }
 const r=report(lines)
 const intent=r.saved<50||r.rows.every(x=>x.subtotal>=x.now.base-0.01)?'alerts':r.saved>1000?'call':'report'
 await db.batch([save,db.prepare('INSERT INTO leads VALUES(?,?,?)').bind(id,JSON.stringify(contact),intent)])
 let ok=false
 if(env.RESEND_API_KEY&&env.MAIL_FROM){
  try{
   ok=(await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.MAIL_FROM,to:[contact.email],subject:'Your TokenTrim report',text:'View your public estimate: '+link}),signal:AbortSignal.timeout(4000)})).ok
  }catch{ /* The saved link remains accessible. */ }
 }
 return Response.json({url:link,message:ok?'Email queued.':'Request saved. Email unavailable, copy the link above.'})
}
export default {async fetch(request,env){
 try{return await handle(request,env)}catch{return Response.json({error:'Service unavailable or invalid input.'},{status:503})}
}}
