import test from 'node:test'
import assert from 'node:assert/strict'
import {estimate,report,validate,intake,sample,models} from '../public/engine.js'
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7)
const check=(changes={})=>estimate({...sample,...changes})
test('list cost uses both token rates',()=>near(check().now.base,2656))
test('annual savings are twelve months',()=>near(report([sample,sample]).annual,24*check().saved))
test('fully batched requests do not also cache',()=>{
 const x=check({batch:100,quality:2})
 near(x.chosen.cache,0)
 near(x.chosen.batch,x.chosen.base/2)
})
test('prefix below threshold gets no discount',()=>near(check({prefix:1}).now.cache,0))
test('misses pay Anthropic write premium',()=>near(check({model:'Claude Sonnet 5.6',input:4096,prefix:100,batch:0,requests:10}).now.cache,4096*(8*1.9-2*0.5)/1e6))
test('frontier blocks easy route',()=>assert.equal(check({quality:2}).easy,null))
test('no double counting across provider and quality grid',()=>{
 for(const m of models)for(const quality of [0,1,2])for(let task=0;task<6;task++){
  const x=check({model:m.name,quality,task})
  near(Object.values(x.levers).reduce((a,b)=>a+b,0),x.saved)
  near(x.total,0.8*x.subtotal)
  assert.ok(x.total>=0&&x.saved>=0&&x.options.length===3)
  assert.ok(x.options.every(o=>o.tier>=quality))
  if(x.easy)assert.equal(x.chosen,x.now)
 }
})
test('public data rejects private fields',()=>assert.throws(()=>validate([{...sample,email:'x@y.test'}])))
const parse=overrides=>intake({items:[{...sample,inferred:['input'],...overrides}]})
test('inference flags survive review',()=>assert.equal(parse({}).marks[0][0],'input'))
test('unknown model rejected',()=>assert.throws(()=>parse({model:'invented'})))
test('inferred field names restricted',()=>assert.throws(()=>parse({inferred:['password']})))
test('percentages bounded',()=>assert.throws(()=>parse({prefix:101})))
test('numeric strings rejected',()=>assert.throws(()=>parse({requests:'500'})))
