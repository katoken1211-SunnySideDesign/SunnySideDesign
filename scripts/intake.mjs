import {mkdir,writeFile} from 'node:fs/promises'
import {published,rate,packages,quote,yen,options,optionRate,included,paper,custom,tax,counts,countLabel} from '../assets/intake/pricing.js'
const list=category=>published().filter(s=>s.category===category)
export function teaser(category,id){
 const s=list(category).find(x=>!id||x.id===id)
 return s?`<a class="svc-link" href="/pricing/#${category.toLowerCase()}">${s.name} ${rate(s)}（${tax}）・料金一覧 ↗</a>`:''
}
const flow=[
 ['お問い合わせ','ホームページまたは公式LINEからご相談ください。'],
 ['概算見積もり・ご相談','ご依頼内容を確認し、費用と納期をご案内します。'],
 ['正式依頼・ヒアリング','ご依頼内容に合わせて、必要な情報やご希望を伺います。'],
 ['デザイン制作・修正','ご回答をもとに制作し、一緒に仕上がりを確認します。'],
 ['最終確認・お支払い','デザイン確定後、Squareのオンライン決済リンクをご案内します。'],
 ['印刷・検品・梱包','入金確認後に発注し、当方で仕上がりを検品して梱包します。'],
 ['配送・納品','匿名配送サービスでお届けします。データ納品のみの場合は印刷から配送までの工程を省きます。'],
 ['領収書発行・案件完了','必要に応じて領収書を発行し、制作データと取引情報を管理します。']]
const faq=[
 ['デザインデータだけの依頼はできますか？','はい。印刷を伴わないデータ納品にも対応しています。'],
 ['印刷費や送料は別途必要ですか？','名刺の標準パッケージは'+paper+'です。名刺以外の印刷・配送や特殊加工は個別にお見積もりします。'],
 ['どのような用紙を使用していますか？','デザインやブランドの印象に合わせて、高級紙から選びます。'],
 ['修正は何回まで可能ですか？',included[1]+'は基本料金に含みます。'+options.revision.name+'は'+optionRate(options.revision)+'、大幅な変更は個別見積もりです。'],
 ['ロゴがなくても依頼できますか？','はい。'+(published().some(x=>x.id==='logo')?'ロゴ制作も'+optionRate(options.logo)+'で承ります。':'')],
 ['QRコードを掲載できますか？',included[2]+'は基本料金に含みます。'],
 ['以前制作した名刺を再印刷できますか？','変更なしなら印刷パッケージ料金のみです。'+options.swap.name+'は別途'+optionRate(options.swap)+'です。'],
 ['納期はどのくらいですか？','制作内容と仕様によります。印刷会社の営業日、検品、梱包、再配送の期間を含めてご案内します。'],
 ['支払い方法は何がありますか？','Squareのオンライン決済をご利用いただけます。'],
 ['編集可能な制作データは受け取れますか？',optionRate(options.edit)+'で承ります。フォントや素材のライセンスにより提供できない場合があります。']]
const row=(title,value,desc='')=>`<div class="row"><div>${title}${desc&&'<small>'+desc+'</small>'}</div><strong>${value}</strong></div>`
const rates=cat=>list(cat).map(s=>row(s.name,rate(s),s.description)).join('')
const cards=['single','double'].filter(id=>published().some(s=>s.id===id))
const price=(side,count)=>yen(quote({side,count}).total)
const title=(en,ja)=>`<b class="eyebrow">${en}</b><h2>${ja}</h2>`
const pricing=`<p>表示価格はすべて${tax}です。ご希望の内容に合わせて正式なお見積もりをご用意します。</p>
<nav class="links"><a href="#design">DESIGN ↓</a><a href="#estimate">名刺の概算見積もり ↓</a><a href="#rewire">REWIRE ↓</a><a href="#faq">FAQ ↓</a></nav>
<section id="design">${title('01 / DESIGN','デザイン制作')}<p>基本料金はデザイン制作費です。名刺以外の印刷・配送費は仕様に応じて個別にお見積もりします。</p>${rates('DESIGN')}</section>
<section class="cream">${title('BUSINESS CARDS','紙の質感まで、デザインする。')}
<p>SunnySideDesignでは、デザインだけでなく、手に取ったときの質感や印象も大切にしています。</p>
<p>高級紙を使用した印刷を標準仕様とし、デザインやブランドイメージに合わせて用紙を選定します。印刷後は一度当方で仕上がりを確認し、丁寧に梱包したうえでお客様へお届けします。</p>
<div class="plans">${cards.map((id)=>`<article><b class="eyebrow">${id.toUpperCase()} SIDE</b><h3>${id==='single'?'片面':'両面'}名刺制作</h3><strong>${price(id,'100')}〜</strong><p>オリジナルデザイン・高級紙100枚印刷<br>${included[1]}・仕上がり検品<br>梱包・配送料込み</p>データ納品のみ　${price(id,'0')}〜</article>`).join('')}</div>
<h3>標準名刺 91×55mm ｜ カラー印刷</h3><table><thead><tr><th>納品</th><th>印刷一式</th>${cards.map(id=>'<th>'+(id==='single'?'片面':'両面')+'合計</th>').join('')}</tr></thead>
<tbody>${counts().filter(n=>n!=='other').map(n=>`<tr><th>${n==='0'?'データ':countLabel(n)}</th><td>${n==='0'?'—':yen(packages[n])}</td>${cards.map(id=>'<td>'+price(id,n)+'</td>').join('')}</tr>`).join('')}</tbody></table>
<p>印刷一式は${paper}です。変更のない再印刷は印刷一式のみで承ります。</p><p>個別見積もり　${custom}</p></section>
<section id="estimate">${title('ESTIMATE','名刺の概算見積もり')}<div id="sim"></div><p>表示金額は概算です。正式な制作料金はご依頼内容の確認後に確定いたします。</p></section>
<section id="rewire">${title('02 / REWIRE','AI活用・業務改善')}<p>時間がかかる作業を一緒に見つけ、現場で続けられる方法を考えます。</p>${rates('REWIRE')}</section>
<section>${title('OPTIONS','制作オプション')}<p>基本料金に含むもの　${included.join('・')}</p>
${Object.entries(options).filter(([k])=>k!=='logo').map(([,o])=>row(o.name,optionRate(o))).join('')}
<p>まとめていただいた修正指示を1回とし、当方の誤記・制作ミスは含めません。編集データは素材やフォントのライセンス条件により提供できない場合があります。</p></section>
<section id="flow">${title('FLOW','ご依頼から納品まで')}${flow.map(([h,p],i)=>row('0'+(i+1)+'　'+h,'',p)).join('')}</section>
<section id="faq">${title('FAQ','よくあるご質問')}${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
<a class="button" href="https://form.run/@katoken--DCLxp2OJVIQHwiocLk83">制作について相談する →</a>`
{
 const id='pricing', path='pricing/', h='料金のご案内'
 const desc='デザイン制作と業務改善の料金一覧。高級紙の名刺は印刷からお届けまでの概算をその場で確認できます。'
 const dir=new URL('../'+path,import.meta.url)
 await mkdir(dir,{recursive:true})
 await writeFile(new URL('index.html',dir),`<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer">
 <title>${h} | SunnySideDesign</title><meta name="description" content="${desc}">
 <meta property="og:title" content="${h} | SunnySideDesign"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="https://sunnyside-d.com/${path}"><meta property="og:image" content="https://sunnyside-d.com/assets/images/new-ogp.png">
 <link rel="stylesheet" href="/assets/css/style.css"><link rel="stylesheet" href="/assets/intake/style.css"><script type="module" src="/assets/intake/sim.js"></script></head>
 <body data-id="${id}"><header><a href="/"><img width="164" src="/assets/images/logo.png" alt="SunnySideDesign"></a><a href="/pricing/">料金</a><a href="https://form.run/@katoken--DCLxp2OJVIQHwiocLk83">お問い合わせ ↗</a></header>
 <main><nav aria-label="パンくず"><a href="/">HOME</a>　/　${h}</nav><div class="lead">${id==='pricing'?'<div class="stationery" aria-hidden="true"><div><img src="/assets/images/logo.png" alt=""><i>design for your sunnydays!</i></div></div>':''}<b class="eyebrow">PRICING</b><h1>${h}</h1><p>${desc}</p></div>
 ${pricing}</main>
 <footer><a href="/">SunnySideDesign</a><a href="/pricing/">料金</a><a href="/privacy/">プライバシーポリシー</a></footer></body></html>`)
}
export const homeFlow=flow.map(([h,p],i)=>`<div class="flow-card"><div class="flow-number">${i+1}</div><h3>${h}</h3><p>${p}</p></div>`).join('\n')
const web=new URL('../web-design/index.html',import.meta.url)
const {readFile}=await import('node:fs/promises')
await writeFile(web,(await readFile(web,'utf8')).replace(/<!--PRICE-->[\s\S]*?<!--ENDPRICE-->/,'<!--PRICE-->'+teaser('DESIGN','web')+'<!--ENDPRICE-->'))
