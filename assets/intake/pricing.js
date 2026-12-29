// Prices in the master and quote.total are always before tax.
export const taxPercent=10
export const tax='税込・消費税'+taxPercent+'%'
const taxAmount=net=>Math.floor(net*taxPercent/100)
export const gross=net=>net+taxAmount(net)
export const revision='2026-12-29'
export const packages={100:6000,200:7000,300:8000,500:10000,1000:14000}
export const included=['初回デザイン提案','デザイン修正2回まで','QRコード作成']
export const paper='高級紙の選定、カラー印刷、データ調整・入稿代行、当方への配送、仕上がり検品、資材・梱包、通常配送料込み'
export const custom='特殊サイズ・特殊紙、箔押し、エンボス、角丸などの特殊加工、特急印刷、複数箇所・標準外の配送、表にない枚数'
export const services=[
 ['single','名刺デザイン・片面',10000,'ひと目で伝わる一面に、連絡先を整理します。'],
 ['double','名刺デザイン・両面',15000,'裏面に事業やサービスの紹介を添えます。'],
 ['flyer','チラシ・ポスター制作',10000,'配布場所や見る距離に合わせた紙面設計。'],
 ['logo','ロゴデザイン',20000,'ブランドの想いを一つの印に。'],
 ['shop','ショップカード制作',10000,'お店の印象を持ち帰れる一枚に。'],
 ['book','パンフレット制作',null,'ページ構成からご相談ください。'],
 ['social','SNS投稿デザイン',5000,'タイムラインで目を引く投稿画像。','投稿'],
 ['lp','LP制作',50000,'商品紹介から申し込みまでの導線を設計。'],
 ['web','ホームページ制作',50000,'事業の顔となるサイトを設計・制作。'],
 ['consult','AI活用個別相談・60分',5000,'日々の業務から改善できる作業を探します。','回','REWIRE'],
 ['lesson','AI活用レクチャー',10000,'いつもの資料を題材に、使い方を実践。','回','REWIRE'],
 ['ai','AI活用業務改善プログラム',30000,'業務を棚卸しし、改善策を試して定着まで支援。','式','REWIRE'],
 ['system','業務自動化・システム構築',null,'転記や集計などの手作業を減らします。','式','REWIRE'],
 ['dx','継続的なDXサポート',null,'運用に合わせて業務の仕組みを見直します。','式','REWIRE']
].map(([id,name,price,description,unit='式',category='DESIGN',visible=true,minimum=true],order)=>
 ({id,name,price,description,unit,category,visible,minimum,order,revision,tax,
 includes:category==='DESIGN'?included:[description],custom: ['single','double'].includes(id)?custom:price===null?'内容に応じて個別見積もり':'仕様変更'}))
export const published=()=>services.filter(x=>x.visible).sort((a,b)=>a.order-b.order)
const money=n=>n.toLocaleString('ja-JP')+'円'
export const yen=net=>money(gross(net))
export const rate=x=>x.price===null?'個別見積もり':yen(x.price)+(x.minimum?'〜':'')+(x.unit==='式'?'':'／'+x.unit)
export const options={
 logo:{name:'ロゴデザイン',get price(){return published().find(x=>x.id==='logo')?.price??null}},
 extra:{name:'デザイン案の追加',price:5000},
 swap:{name:'氏名・連絡先差し替え',price:2000,unit:'名',repeat:true},
 edit:{name:'編集可能なIllustratorデータ納品',price:5000},
 rush:{name:'特急デザイン制作',percent:30},
 special:{name:'特殊紙・特殊加工',price:null,print:true,repeat:true},
 revision:{name:'3回目以降の修正',price:2000,unit:'回',manual:true},
 change:{name:'大幅なデザイン変更',price:null,manual:true},
 quick:{name:'特急印刷・配送',price:null,manual:true}
}
export const optionRate=o=>o.percent?'基本制作費の'+o.percent+'％加算':rate({...o,unit:o.unit||'式',minimum:true})
export const sides={single:'片面',double:'両面',repeat:'再印刷'}
export const counts=()=>['0',...Object.keys(packages),'other']
export const countLabel=n=>n==='0'?'データ納品のみ':n==='other'?'その他・相談したい':Number(n).toLocaleString('ja-JP')+'枚'
export const allowed=(k,side,count)=>Object.hasOwn(options,k)&&!options[k].manual&&(side!=='repeat'||options[k].repeat)&&(!options[k].print||count!=='0')&&(k!=='logo'||published().some(x=>x.id==='logo'))
export function quote({side,count,extras=[],people=1}){
 const base=side==='repeat'?0:published().find(x=>x.id===side)?.price
 if(!Object.hasOwn(sides,side)||base==null||!counts().includes(count)||side==='repeat'&&count==='0'||!Array.isArray(extras)||new Set(extras).size!==extras.length||!Number.isInteger(people)||people<1||people>999)throw Error('選択内容をご確認ください')
 const print=count==='other'?null:packages[count]??0
 const pending=print===null?['印刷枚数・配送']:[]
 let add=0
 const items=extras.map(k=>{
  if(typeof k!=='string'||!allowed(k,side,count))throw Error('オプションをご確認ください')
  const o=options[k], amount=o.percent?Math.round(base*o.percent/100):o.price
  if(amount===null)pending.push(o.name)
  else add+=amount*(k==='swap'?people:1)
  return o.name+(k==='swap'?' × '+people+'名':'')
 })
 const total=base+(print??0)+add
 const unknown=pending.length>0&&!total
 const rows=[['名刺制作',sides[side]+' ・ '+countLabel(count)],['基本デザイン（税込）',yen(base)],['印刷・検品・梱包・配送（税込）',print===null?'別途見積もり':yen(print)],['追加オプション',items.join('、')||'なし'],['追加料金（税込）',yen(add)+(pending.length?'（算出分）':'')],['別途見積もり',pending.join('、')||'なし'],...unknown?[]:[['税抜小計',money(total)],['消費税（'+taxPercent+'%）',money(taxAmount(total))]],[pending.length?'概算小計（税込・別途分を除く）':'概算合計（税込）',unknown?'要相談':yen(total)+'〜']]
 return {rows,total,taxAmount:taxAmount(total),grossTotal:unknown?null:gross(total),pending,text:rows.map(r=>r.join('　')).join('\n')+'\n'+tax}
}
