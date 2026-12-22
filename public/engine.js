export const sources={
 OpenAI:'https://openai.com/api/pricing/',
 Anthropic:'https://docs.anthropic.com/en/docs/about-claude/pricing',
 Google:'https://ai.google.dev/gemini-api/docs/pricing',
 Mistral:'https://mistral.ai/pricing',
 DeepSeek:'https://api-docs.deepseek.com/quick_start/pricing',
 Groq:'https://groq.com/pricing'
}
export const tasks=['Chat','Classification / extraction','Summarisation','Code generation','RAG / Q&A','Agentic / multi-step']
export const quality=['Cheapest that works','Good enough is fine','Must stay frontier']
export const tiers=['Light','Balanced','Frontier']
function model(provider,name,input,output,ranks,read=null,batch=0,min=1024,write=input){
 return {provider,name,input,output,ranks,read,batch,min,write}
}
export const models=[
 model('OpenAI','GPT-4.1',2,8,'333333',0.5,0.5),
 model('OpenAI','GPT-4.1 mini',0.4,1.6,'222222',0.1,0.5),
 model('OpenAI','GPT-4.1 nano',0.1,0.4,'121111',0.025,0.5),
 model('Anthropic','Claude Opus 4.1',15,75,'333333',1.5,0.5,1024,18.75),
 model('Anthropic','Claude Sonnet 4',3,15,'333333',0.3,0.5,1024,3.75),
 model('Anthropic','Claude Haiku 3.5',0.8,4,'222121',0.08,0.5,2048,1),
 model('Google','Gemini 2.5 Pro',1.25,10,'333333',0.125,0.5,4096),
 model('Google','Gemini 2.5 Flash',0.3,2.5,'222222',0.03,0.5),
 model('Google','Gemini 2.5 Flash-Lite',0.1,0.4,'121111',0.01,0.5),
 model('Mistral','Mistral Large 2',2,6,'222222',null,0.5),
 model('Mistral','Mistral Medium 3',0.4,2,'222221',null,0.5),
 model('Mistral','Mistral Small 3.1',0.1,0.3,'121111',null,0.5),
 model('DeepSeek','DeepSeek V3.2 Chat',0.28,0.42,'222222',0.028,0,64),
 model('DeepSeek','DeepSeek V3.2 Reasoner',0.28,0.42,'222323',0.028,0,64),
 model('Groq','Llama 3.3 70B',0.59,0.79,'222122'),
 model('Groq','Llama 4 Scout',0.11,0.34,'122121'),
 model('Groq','Llama 3.1 8B',0.05,0.08,'111111')
]
export const sample={model:'GPT-4.1',requests:80000,input:2400,output:350,task:0,quality:1,prefix:50,batch:20}
export const limits={requests:[1,1000000000],input:[1,100000],output:[1,8000],task:[0,5],quality:[0,2],prefix:[0,100],batch:[0,100]}
export const fields=Object.keys(sample)
/** @typedef {typeof sample} Line */
/** @returns {Line[]} */
export function validate(lines){
 if(!Array.isArray(lines)||!lines.length||lines.length>8) throw Error('Use 1–8 workloads.')
 for(const l of lines){
  if(!l||Object.keys(l).length!==fields.length||!models.some(m=>m.name===l.model)) throw Error('Check model and fields.')
  for(const [k,[min,max]] of Object.entries(limits))
   if(!Number.isInteger(l[k])||l[k]<min||l[k]>max) throw Error('Check '+k+' ('+min+'–'+max+').')
 }
 return lines
}
export function intake(data){
 if(!data||Object.keys(data).length!==1||!Array.isArray(data.items)) throw Error('Invalid response')
 const lines=data.items.map(item=>{
  const {inferred,...line}=item
  if(!Array.isArray(inferred)||inferred.some(k=>!fields.includes(k))) throw Error('Invalid inference')
  return line
 })
 return {lines:validate(lines),marks:data.items.map(i=>i.inferred)}
}
/** @param {Line} l */
export function estimate(l){
 validate([l])
 const current=models.find(m=>m.name===l.model)
 function quote(m){
  const base=l.requests*(l.input*m.input+l.output*m.output)/1e6
  const batch=base*l.batch/100*m.batch
  const prefix=Math.floor(l.input*l.prefix/100/64)*64
  const live=l.requests*(m.batch?1-l.batch/100:1)
  const hits=Math.floor(live*0.8)
  const cache=m.read===null||prefix<m.min?0:
   Math.max(0,prefix*(hits*(m.input-m.read)-(live-hits)*(m.write-m.input))/1e6)
  return {m,base,batch,cache,net:base-batch-cache,tier:Number(m.ranks[l.task])-1}
 }
 const now=quote(current)
 const sorted=models.map(quote).sort((a,b)=>a.net-b.net)
 const options=sorted.filter(q=>q.tier>=l.quality)
 const best=options[0]
 const easy=sorted.find(q=>q.tier===0)
 const routed=l.quality===1&&now.tier>=1&&[0,1,2].includes(l.task)&&easy?Math.max(0,(now.net-easy.net)*0.3):0
 const useRoute=routed>0&&now.net-routed<best.net
 const chosen=useRoute||now.net<=best.net?now:best
 const route=useRoute?routed:0
 const subtotal=chosen.net-route
 const levers={'Model switch':now.base-chosen.base,'Batch':chosen.batch,'Caching':chosen.cache,'Routing':route,'Commitment':subtotal*0.2}
 const total=subtotal*0.8
 return {now,chosen,options:options.slice(0,3),easy:useRoute?easy.m.name:null,levers,total,saved:now.base-total,subtotal}
}
export function report(lines){
 const rows=validate(lines).map(estimate)
 const sum=fn=>rows.reduce((s,r)=>s+fn(r),0)
 const cost=sum(r=>r.now.base),total=sum(r=>r.total)
 return {rows,cost,total,saved:cost-total,annual:(cost-total)*12,levers:Object.keys(rows[0].levers).map(k=>({key:k,value:sum(r=>r.levers[k])}))}
}
