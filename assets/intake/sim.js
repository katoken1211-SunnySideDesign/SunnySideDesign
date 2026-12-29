import {published,counts,countLabel,sides,options,allowed,optionRate,quote} from './pricing.js'
const sim=document.querySelector('#sim')
const select=(id,label,array,fmt)=>`<label>${label}<select id="${id}">${array.map(k=>'<option value="'+k+'">'+fmt(k)+'</option>').join('')}</select></label>`
sim.innerHTML=`<form>${select('side','01　制作内容',Object.keys(sides).filter(k=>k==='repeat'||published().some(x=>x.id===k)),k=>sides[k])}
${select('count','02　納品方法・印刷枚数',counts(),countLabel)}
<fieldset><legend>03　追加オプション</legend>${Object.entries(options).filter(([,o])=>!o.manual).map(([k,o])=>`<label><input type="checkbox" value="${k}">${o.name}（${optionRate(o)}）</label>`).join('')}</fieldset>
<label hidden>差し替え人数<input type="number" value="1" min="1" max="999"></label></form>
<div class="bill"><div aria-live="polite" id="result"></div><button id="copy">見積もりをコピー</button><button id="reset">リセット</button><p role="status"></p>
<a class="button" id="ask">この内容で問い合わせる →</a><a href="https://lin.ee/PNf3214">公式LINEで相談する ↗</a></div>`
const el=s=>sim.querySelector(s),side=el('#side'),count=el('#count'),num=el('[type=number]'),ask=el('#ask')
let text
function update(){
 count.options[0].disabled=side.value==='repeat'
 if(count.options[0].disabled&&count.value==='0')count.selectedIndex=1
 const extras=[]
 for(const c of sim.querySelectorAll('[type=checkbox]')){
  c.parentElement.hidden=!allowed(c.value,side.value,count.value)
  if(c.parentElement.hidden)c.checked=false
  if(c.checked)extras.push(c.value)
 }
 num.parentElement.hidden=!extras.includes('swap')
 el('[role=status]').textContent=''
 const data={side:side.value,count:count.value,extras,people:num.parentElement.hidden?1:Number(num.value)}
 try{
  const q=quote(data)
  text=q.text
  el('#result').innerHTML=q.rows.map(([a,b])=>`<div class="row">${a}<strong>${b}</strong></div>`).join('')
  ask.href='https://form.run/@katoken--DCLxp2OJVIQHwiocLk83?_field_6='+encodeURIComponent('【名刺制作・概算見積もり】\n'+text+'\n\nご相談内容：\n')
  el('#copy').disabled=false
 }catch{
  el('#result').textContent='差し替え人数は1〜999の整数で指定してください。'
  ask.removeAttribute('href')
  el('#copy').disabled=true
 }
}
el('form').onsubmit=e=>e.preventDefault()
el('form').oninput=update
el('#reset').onclick=()=>{el('form').reset();update()}
el('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(text);el('[role=status]').textContent='コピーしました。'}
 catch{el('[role=status]').textContent='コピーできません。見積もり欄を選択してコピーしてください。'}
}
update()
