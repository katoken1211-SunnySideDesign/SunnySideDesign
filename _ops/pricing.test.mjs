import assert from 'node:assert/strict'
import {test} from 'node:test'
import {quote,packages,services} from '../assets/intake/pricing.js'
const cases=[
 ['single',0,10000],['double',0,15000],['single',100,16000],['double',100,21000],
 ['double',200,22000],['double',300,23000],['double',500,25000],['double',1000,29000],
 ['repeat',100,6000],['double',100,41000,'logo'],['double',100,26000,'edit'],['double',100,25500,'rush']]
for(const [side,n,total,...extras] of cases)test([side,n,...extras].join(' '),()=>assert.equal(quote({side,count:String(n),extras}).total,total))
test('不正組み合わせ・別途見積もり・改定',()=>{
 const repeat={side:'repeat',count:'100'}
 for(const x of [{count:'0'},{extras:['rush']},{count:'999'},{extras:['swap','swap']},{people:0}])assert.throws(()=>quote({...repeat,...x}))
 assert.equal(quote({...repeat,extras:['swap'],people:2}).total,10000)
 assert.equal(quote({...repeat,count:'other',extras:['special']}).pending.length,2)
 packages[100]+=100
 assert.equal(quote(repeat).total,6100)
 packages[100]-=100
 services[0].visible=false
 assert.throws(()=>quote({...repeat,side:'single'}))
 services[0].visible=true
})

test('税抜マスターから税込総額を一度だけ計算',()=>{
 const expected=[11000,16500,17600,23100,24200,25300,27500,31900,6600,45100,28600,28050]
 cases.forEach(([side,count,net,...extras],i)=>{
  const q=quote({side,count:String(count),extras})
  assert.equal(q.total,net)
  assert.equal(q.taxAmount,expected[i]-net)
  assert.equal(q.grossTotal,expected[i])
  assert.match(q.text,/税込/)
  assert(q.rows.at(-1)[1].includes(expected[i].toLocaleString('ja-JP')))
 })
 assert.equal(quote({side:'repeat',count:'other'}).grossTotal,null)
})
