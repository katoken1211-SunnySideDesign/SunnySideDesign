import {teaser} from './intake.mjs'
// Static fragments shared by the homepage and /rewire/. Run node scripts/build-journal.mjs.
import { readFile, writeFile } from 'node:fs/promises';

const design = {
  name: 'DESIGN', label: 'デザイン制作・ブランディング',
  headline: '伝わる仕組みをデザインする。',
  copy: ['想いを、かたちに。<br>Web、グラフィック、ブランディングを通じて、ビジネスの価値が伝わるデザインを制作します。'],
  items: ['Web制作・Webデザイン','グラフィックデザイン','SNS・デジタルデザイン','ロゴ・ブランディング','資料・スライドデザイン'],
  links: [['/web-design/', 'Web制作の詳細を見る'], ['#works', '制作実績を見る']]
};
const rewire = {
  name: 'REWIRE', label: 'AI活用・業務改善支援',
  headline: '働く時間を、再設計する。',
  copy: ['情報を集める時間から、考える時間へ。<br>資料を作る時間から、意思決定する時間へ。',
    'AIを活用した市場分析、データ分析、資料作成の実践的なレクチャーを通じて、日々の業務プロセスの改善を支援します。'],
  items: ['市場調査・競合分析','データ分析・可視化','プレゼンテーション・資料作成','AI活用レクチャー','業務プロセスの改善'],
  links: [['/rewire/', 'REWIREの詳細を見る'], ['/rewire/#inquiry', '相談する']]
};

const artwork = `<svg class="report" viewBox="0 0 720 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse">
      <path d="M22 0H0V22" stroke="var(--chart-grid, #739aff)" stroke-width=".7" fill="none"/>
    </pattern>
  </defs>
  <path fill="var(--chart-sky, #194bb8)" d="M0 0h720v360H0z"/>
  <path fill="url(#grid)" d="M0 0h720v360H0z"/>
  <g transform="rotate(-9 390 175)">
    <path fill="#09265b" d="M245 40h420v310H245z"/>
    <path fill="#97d8ff" d="M229 25h420v310H229z"/>
    <path fill="#f4f8ff" d="M213 10h420v310H213z"/>
    <text x="242" y="58" font-family="Arial,sans-serif" font-size="28" font-weight="bold" fill="#102543">Market analysis</text>
    <path stroke="#a1b9d5" d="M242 80h360M242 234h360M242 182h212M242 130h212"/>
    <path stroke="#80bdff" stroke-width="18" d="M260 233v-38m32 38v-78m32 78v-48m32 48V124m32 109v-89m32 89V99"/>
    <path fill="none" stroke="#123fbd" stroke-width="5" d="M247 171l45 -37 32 26 32 -55 32 18 49 -38"/>
    <circle cx="538" cy="157" r="43" fill="none" stroke="#b7dbfa" stroke-width="23"/>
    <circle cx="538" cy="157" r="43" fill="none" stroke="#1749c5" stroke-width="23" stroke-dasharray="166 275" transform="rotate(-90 538 157)"/>
    <path stroke="#93aeca" stroke-width="5" d="M242 259h169m-169 15h144m-144 15h99m116 -30h144m-144 15h108"/>
  </g>
  <g class="wires" fill="none" stroke="var(--chart-wire, #acfcff)" stroke-width="3">
    <path pathLength="1" d="M25 80H95Q112 80 112 97V144Q112 160 130 160H240"/>
    <path pathLength="1" d="M25 160H240"/>
    <path pathLength="1" d="M25 240H95Q112 240 112 223V176Q112 160 130 160H240"/>
    <path pathLength="1" d="M596 148H668Q684 148 684 164V260H720"/>
  </g>
  <g fill="var(--chart-wire, #acfcff)"><circle cx="25" cy="80" r="6"/><circle cx="25" cy="160" r="6"/><circle cx="25" cy="240" r="6"/><circle cx="240" cy="160" r="7"/><circle cx="596" cy="148" r="7"/></g>
</svg>`;

function visual(ai) {
  return `<div class="svc-visual" data-reveal><div class="svc-track"><div class="svc-zoom">${ai ? artwork :
    '<img src="/assets/images/services/poster-1080.webp" srcset="/assets/images/services/poster-540.webp 540w, /assets/images/services/poster-1080.webp 1080w" sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 560px" alt="黄色いレモンと青い波模様を描いたポスターの掲出イメージ" width="1080" height="720" loading="lazy" decoding="async">'}
  </div></div>${ai ? '<small>分析資料のイメージ</small>' : ''}</div>`;
}

function link([href, text]) {
  return `<a class="svc-link" href="${href}">${text}<span aria-hidden="true">↗</span></a>`;
}

function column(data, number) {
  return `<article class="svc-column ${number === 2 ? 'ink' : ''}">
    <h3><span>${data.name}</span><small>${data.label}</small></h3>
    ${visual(number === 2)}
    <div class="svc-copy">
      <h4>${data.headline}</h4>
      ${data.copy.map(text => `<p>${text}</p>`).join('')}
    </div>
    <ul data-reveal>${data.items.map((name,i)=>`<li style="--i:${i}">${name}</li>`).join('')}</ul>
    <div class="svc-actions">${data.links.map(link).join('')}${teaser(data.name)}</div>
  </article>`;
}

export const services = `<div class="svc-intro" data-reveal>
  <div><span class="section-script">SERVICE</span>
  <h2 id="service-title"><span><b>伝わる仕組みを。</b></span><span><b>働く仕組みを。</b></span></h2></div>
  <p>デザインとAIで、<wbr>ビジネスの課題を解決します。</p>
</div>
<div class="svc-spread">${column(design,1)}${column(rewire,2)}</div>`;

export async function buildRewire(home) {
  const template = await readFile(new URL('./rewire.html',import.meta.url),'utf8');
  const contact = home.match(/href="(https:\/\/form\.run\/[^"]+)"/)[1] + '?_field_6=' + encodeURIComponent('【REWIRE】\n');
  const shared = tag => home.match(new RegExp('<'+tag+' class="site-'+tag+'"[^>]*>[\\s\\S]*?</'+tag+'>'))[0]
    .replaceAll('src="assets/', 'src="/assets/').replaceAll('href="#flow"', 'href="#process"').replaceAll('href="#contact"', 'href="#inquiry"')
    .replace(/href="#(home|about|works|service)"/g,'href="/#$1"')
    .replace(/href="https:\/\/form\.run\/[^"]+"/g, 'href="'+contact+'"');
  const page = template.replace('<!--header-->',shared('header')).replace('<!--footer-->',shared('footer'))
    .replace('<!--visual-->',visual(true)).replace('<!--contact-->',teaser('REWIRE')+link([contact,'REWIREについて問い合わせる']));
  await writeFile(new URL('../rewire/index.html',import.meta.url),page);
}
