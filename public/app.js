import {models,tasks,quality,tiers,limits,sources,sample,validate,report} from './engine.js'
const $=id=>document.getElementById(id)
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
let lines=[{...sample}],marks=[]
try{
 const saved=JSON.parse(localStorage.getItem('trim'))
 lines=validate(saved.lines)
 marks=Array.isArray(saved.marks)?saved.marks:[]
}catch{ /* Start with the example. */ }
function save(){
 try{localStorage.setItem('trim',JSON.stringify({lines,marks}))}catch{ $('error').textContent='Browser storage unavailable.' }
}
function draw(){
 $('lines').innerHTML=lines.map((l,i)=>{
  function label(k,title,control,wide=false){
   return `<label class="${wide?'wide':''}">${title} ${marks[i]?.includes(k)?'<mark>Inferred</mark>':''}<br>${control}</label>`
  }
  function select(k,title,choices){
   return label(k,title,`<select name="${k}">${choices.map((v,j)=>{
    const value=k==='model'?models[j].name:j
    return `<option value="${value}" ${value===l[k]?'selected':''}>${v}</option>`
   }).join('')}</select>`,true)
  }
  function num(k,title){
   return label(k,title,`<input required name="${k}" type="number" min="${limits[k][0]}" max="${limits[k][1]}" value="${l[k]??''}">`)
  }
  return `<section class="panel" data-i="${i}"><div class="row"><small>WORKLOAD 0${i+1}</small>${lines.length>1?'<button type="button">Remove</button>':''}</div><div class="grid">
  ${select('model','Provider & model',models.map(m=>m.provider+' · '+m.name))}
  ${select('task','Task',tasks)}${select('quality','Required quality',quality)}
  ${num('requests','Requests / month')}${num('input','Input tokens / request')}${num('output','Output tokens / request')}${num('prefix','Repeated prefix (%)')}${num('batch','Can wait 24h (%)')}</div></section>`
 }).join('')
 $('add').disabled=lines.length>=8
}
$('lines').oninput=({target:t})=>{
 const i=t.closest('section').dataset.i
 lines[i][t.name]=t.name==='model'?t.value:t.value===''?null:Number(t.value)
 marks[i]=(marks[i]||[]).filter(k=>k!==t.name)
 t.closest('label').querySelector('mark')?.remove()
 save()
}
$('lines').onclick=({target:t})=>{
 if(t.tagName!=='BUTTON')return
 const i=Number(t.closest('section').dataset.i)
 lines.splice(i,1);marks.splice(i,1);save();draw()
}
$('add').onclick=()=>{lines.push({...sample});save();draw();$('lines').lastElementChild.querySelector('select').focus()}
$('example').onclick=()=>{lines=[{...sample}];marks=[];draw();save();$('work').scrollIntoView()}
$('clear').onclick=()=>{localStorage.removeItem('trim');location.href='/'}
$('demo').textContent=usd(report([sample]).saved)
$('prices').innerHTML=models.map(m=>`<div class="option"><a href="${sources[m.provider]}">${m.name}</a> · ${usd(m.input)} in / ${usd(m.output)} out · cache ${m.read??'—'} · ${100*m.batch}% batch</div>`).join('')
async function api(action,data){
 const r=await fetch('/api/service?action='+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(16000)})
 const v=await r.json()
 if(!r.ok)throw Error(v.error||'Service unavailable.')
 return v
}
$('parse').onclick=async()=>{
 $('parse').disabled=true
 $('status').textContent='Reading description…'
 try{
  const v=await api('parse',{text:$('prompt').value})
  lines=validate(v.lines);marks=v.marks;draw();save()
  $('status').textContent='Review inferred values below before calculating.'
 }catch(e){$('status').textContent=e.message+' Use the manual form below.'}
 finally{$('parse').disabled=false}
}
function results(data,publicView=false){
 const r=report(data)
 const low=r.saved<50||r.rows.every(x=>x.subtotal>=x.now.base-0.01)
 $('edit').hidden=true
 $('result').hidden=false
 $('result').innerHTML=`<div class="row"><small>MONTHLY REPORT • USD</small><button id="back">${publicView?'Start your own':'Edit inputs'}</button></div>
 <h1>Save <em>${usd(r.annual)}</em> a year</h1><p>Illustrative estimate with a 20% commitment. Check current provider rates and test quality before switching.</p>
 <section class="panel money grid">${[['Today',r.cost],['Before commitment',r.total/0.8],['Optimised',r.total],['Monthly savings',r.saved]].map(([k,v])=>`<div>${k}<strong>${usd(v)}</strong></div>`).join('')}</section>
 <section class="panel"><h2>Where savings come from</h2>${r.levers.map(l=>`<div class="chart">${l.key}<i style="width:${Math.min(100,Math.abs(l.value)/r.saved*100)}%;background:${l.value<0?'#b55020':''}"></i>${usd(l.value)}</div>`).join('')}<a href="#rates">How we calculate this ↓</a></section>
 ${r.rows.map((x,i)=>`<section class="panel"><small>0${i+1} / ${tasks[data[i].task]} • ${data[i].requests.toLocaleString()} REQUESTS</small>
 <h2>${x.now.m.name} → ${x.easy?'30% to '+x.easy:x.chosen.m.name}</h2>
 <h3>${usd(x.now.base)} → ${usd(x.total)} · Save ${usd(x.saved)}/mo</h3>
 <p>${x.easy?'Routing routine traffic wins while keeping the current model for harder requests.':x.now===x.chosen?'No eligible replacement beats the current model after discounts.':'Lowest estimated cost among eligible replacements after batching and caching.'}
 ${x.chosen.tier<data[i].quality?'Current model falls below your requested tier. Review the options below.':''}</p>
 <b>Top alternatives · monthly before commitment</b>
 ${x.options.map(o=>`<div class="option">${o.m.name} · ${usd(o.net)} · ${tiers[o.tier]}<br>${['Check ambiguous inputs carefully.','Test multi-step accuracy on real examples.','Higher capability target, with fewer low-price options.'][o.tier]} ${o.m.provider!==x.now.m.provider?'Requires a provider migration.':''}</div>`).join('')}</section>`).join('')}
 ${publicView?'':`<section class="panel"><h2>${low?'Your setup is efficient or savings are modest. Get price alerts.':r.saved>1000?'Talk to Meterline about your savings':'Keep your estimate'}</h2>
 <p>Sharing or emailing creates a public link containing workload details. Contact information stays private. Estimates update with the catalog.</p>
 <button id="share">Create public link ↗</button> <output id="url"></output>
 <form id="lead"><div class="grid"><label>Email<input required type="email" maxlength="254" name="email"></label><label>Company (optional)<input name="company" maxlength="80"></label><label>Role (optional)<input name="role" maxlength="80"></label><label>Spend / month<select name="band"><option>Undisclosed</option><option>Under $500</option><option>$500–5k</option><option>Over $5k</option></select></label></div>
 <button class="primary">${low?'Notify me of price drops + email report':r.saved>1000?'Request a call + email report':'Email my report'}</button></form><output id="message"></output></section>`}`
 window.scrollTo(0,0)
 $('back').onclick=()=>{if(publicView)location.href='/';else{$('edit').hidden=false;$('result').hidden=true;$('work').scrollIntoView()}}
 if(publicView)return
 async function send(contact){
  $('message').textContent='Saving…'
  try{
   const v=await api(contact?'lead':'share',{lines:data,contact})
   const link=document.createElement('a')
   link.href=v.url;link.textContent="Open saved report ↗";const copy=document.createElement('button')
   copy.type='button';copy.textContent='Copy link'
   copy.onclick=async()=>{try{await navigator.clipboard.writeText(v.url);copy.textContent='Copied'}catch{$('message').textContent=v.url}}
   $('url').replaceChildren(link,' ',copy)
   $('message').textContent=v.message
  }catch(e){$('message').textContent=e.message}
 }
 $('share').onclick=()=>send()
 $('lead').onsubmit=e=>{e.preventDefault();send(Object.fromEntries(new FormData(e.target)))}
}
$('work').onsubmit=e=>{e.preventDefault();try{results(lines)}catch(err){$('error').textContent=err.message}}
draw()
const shared=document.querySelector('meta[name=workloads]')
if(shared)results(validate(JSON.parse(shared.content)),true)
