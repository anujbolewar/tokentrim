export const sources={
 OpenAI:'https://developers.openai.com/api/docs/pricing',
 Anthropic:'https://platform.claude.com/docs/en/docs/about-claude/pricing',
 Google:'https://ai.google.dev/gemini-api/docs/pricing',
 Mistral:'https://mistral.ai/pricing',
 DeepSeek:'https://api-docs.deepseek.com/quick_start/pricing',
 Together:'https://www.together.ai/pricing'
}
export const tasks=['Chat','Classification / extraction','Summarisation','Code generation','RAG / Q&A','Agentic / multi-step']
export const quality=['Cheapest that works','Good enough is fine','Must stay frontier']
export const tiers=['Light','Balanced','Frontier']
function model(provider,name,input,output,ranks,read=null,batch=0,min=1024,write=input){
 return {provider,name,input,output,ranks,read,batch,min,write}
}
export const models=[
 model('OpenAI','GPT-6.3 Astra',8,40,'333333',0.4,0.5),
 model('OpenAI','GPT-6.2 Sol',2,10,'233332',0.1,0.5),
 model('OpenAI','GPT-6 Luna',0.1,0.5,'121111',0.01,0.5),
 model('Anthropic','Claude Fable 5.2',8,40,'333333',0.2,0.5,4096,10),
 model('Anthropic','Claude Opus 5.6',4,20,'333333',0.2,0.5,4096,5),
 model('Anthropic','Claude Sonnet 5.6',2,10,'223333',0.1,0.5,4096,2.5),
 model('Anthropic','Claude Haiku 5.5',0.1,0.5,'121111',0.01,0.5,4096,0.125),
 model('Google','Gemini Carbon',4,20,'333333',0.2,0.5,4096),
 model('Google','Gemini Hydrogen',1.5,7.5,'222222',0.075,0.5,4096),
 model('Google','Gemini Helium',1.5,7.5,'222221',0.075,0.5,4096),
 model('Mistral','Mistral Large 4',0.7,2.1,'222222',0.07,0.5),
 model('Mistral','Mistral Small 4',0.15,0.6,'122121',null,0.5),
 model('Mistral','Ministral 3 3B',0.1,0.1,'111111',null,0.5),
 model('DeepSeek','DeepSeek V4 Pro · peak',1.32,3.96,'222323',0.044,0,64),
 model('DeepSeek','DeepSeek V4.1 Flash · peak',0.3,1.2,'222222',0.006,0,64),
 model('Together','Kimi K3',3,15,'222323',0.3),
 model('Together','GLM-5.2',1.4,4.4,'222222',0.26),
 model('Together','Qwen3.5 9B',0.17,0.25,'121111')
]
export const sample={model:'GPT-6.3 Astra',requests:80000,input:2400,output:350,task:0,quality:1,prefix:50,batch:20}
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
