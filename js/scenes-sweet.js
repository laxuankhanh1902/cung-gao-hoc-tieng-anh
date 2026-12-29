// Xứ kẹo ngọt và Xứ băng giá: 12 cảnh nhiệm vụ, khung 360 x 200.
import {C,svg,kid} from './kids.js';
import {cat} from './art.js';

const S={rose:'#ff6f9c',pink:'#ff9dbd',soft:'#ffc4d9',pale:'#ffe4ee',mint:'#a8e6cf',mintD:'#7ccfae',lilac:'#c5b6f7',lilacD:'#a693ea',lilacL:'#e6defd',van:'#fff3d6',yel:'#ffd86b',org:'#ffb06b',choc:'#a9694b',chocD:'#8a5239',chocL:'#c98f70',waf:'#f3c98f',wafD:'#dca367',ice:'#e2f5fd',iceM:'#c2e8f7',iceD:'#96d0ea',snow:'#fff',snowD:'#e4effa'};
const TONE=[S.pink,S.yel,S.mint,S.lilac,S.org,'#9fd8f2',S.soft];
const DOTS='stroke-linecap="round" stroke-dasharray=".1 7"';
const item=(i,inner,x1,y1,x2=x1,y2=y1)=>`<g class="thing s0" data-i="${i}" style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px">${inner}</g>`;
const pic=(w,s=28)=>`<image href="img/${w.img}" x="${-s/2}" y="${-s/2}" width="${s}" height="${s}"/>`;
const child=(o,x,y,s=.32)=>`<g transform="translate(${x} ${y}) scale(${s})">${kid(o.kid,{wear:o.wear})}</g>`;
// Rải n món đều nhau từ a tới b; nhiều món thì vẽ nhỏ lại
const at=(i,n,a,b)=>n<2?(a+b)/2:+(a+(b-a)*i/(n-1)).toFixed(1);
const sz=n=>n>5?21:26;
// Chia món thành 3 tầng: tầng dưới, tầng giữa, chóp
const tiers=n=>{const m=Math.min(2,Math.floor((n-1)/2)), t=n?1:0; return [n-m-t,m,t]};
const tierAt=(i,n,cx,gap,ys)=>{let k=0,j=i; const t=tiers(n); while(k<2&&j>=t[k]) j-=t[k++]; return [cx+(j-(t[k]-1)/2)*Math.min(gap[k],k?99:126/t[k]),ys[k]]};
// Rắc rối: bay = tan đi, doi = đổi dáng, hien = hiện ra, khi cảnh có lớp saved
const bay=(inner,d='none')=>`<g class="sw-bay" style="--d:${d}">${inner}</g>`;
const doi=(inner,a,b='none')=>`<g class="sw-doi" style="--a:${a};--b:${b}">${inner}</g>`;
const hien=(inner,a='scale(1)')=>`<g class="sw-hien" style="--a:${a}">${inner}</g>`;
const turn=(r,x=110,y=310)=>`translate(${x}px,${y}px) rotate(${r}deg) translate(${-x}px,${-y}px)`;
const loop=(kind,x,y,inner)=>`<g class="sw-${kind}" style="transform-origin:${x}px ${y}px">${inner}</g>`;
// sau, truoc: món vẽ sau lưng và trước mặt bạn thú, theo khung 220 x 330
const mood=o=>`<g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g>`;
const pet=(o,x,y,s,truoc='',sau='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="pal">${sau}${mood(o)}${truoc}</g></g>`;
const LONG={vang:['#fffaf4','#fffaf4','#eed9c6','#fffaf4'],mimi:['#f3c98b','#54403f','#3a2b2c','#54403f'],cun:['#fffdf9','#fffdf9','#e6d2bd','#fffdf9']};
const sole=(o,k,x,y,r=0,s=1)=>{const f=LONG[o.who]||LONG.vang; return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="21" ry="18" fill="${f[k]}" stroke="${f[2]}" stroke-width="3"/><g fill="#ff9db0"><ellipse cy="5" rx="9" ry="7"/><circle cx="-11" cy="-4" r="4"/><circle cy="-8" r="4"/><circle cx="11" cy="-4" r="4"/></g></g>`};

const star=(x,y,s,c=S.yel)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 6.500 7 .8-5.200 4.700 1.500 7L0 5.500-6.300 9l1.500-7L-10-2.700l7-.8z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
const heart=(x,y,s,c=S.rose)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="${c}"/>`;
const spark=(x,y,s,c='#fff')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-8q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8z" fill="${c}"/>`;
const shine=(c=S.yel)=>`<g class="heal">${spark(12,-13,.7,c)}</g>`;
const cloud=(x,y,s=1,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse rx="26" ry="9"/><ellipse cx="14" cy="-7" rx="15" ry="9"/><ellipse cx="-7" cy="-6" rx="11" ry="8"/></g>`;
const eye=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="5" ry="6.500" fill="${C.ink}"/><circle cx="1.700" cy="-2.500" r="2" fill="#fff"/></g>`;
const cheek=(x,y,r=5)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.65}" fill="#ff7da3" opacity=".5"/>`;
const smile=(x,y,w=10)=>`<path d="M${x-w/2} ${y}q${w/2} ${w*.6} ${w} 0" fill="none" stroke="${C.ink}" stroke-width="${Math.min(2.2,w/4)}" stroke-linecap="round"/>`;
const sweat=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10q8 11 0 15-8-4 0-15z" fill="#8fd0f0"/>`;
const joy=(x,y)=>hien(heart(x,y,.55)+heart(x+17,y-9,.4,S.pink)+spark(x-13,y-6,.6,S.yel),'translate(0px,12px)');

// Kẹo mút: cánh xoáy quanh tâm
const lolly=(x,y,r,c,c2,len,rot=0)=>{
  const p=(a,k=1)=>`${(r*k*Math.cos(a)).toFixed(1)} ${(r*k*Math.sin(a)).toFixed(1)}`; let w='';
  for(let i=0;i<6;i++){const a=i*Math.PI/3,b=a+Math.PI/6; w+=`M0 0Q${p(a-.9,.6)} ${p(a)}A${r} ${r} 0 0 1 ${p(b)}Q${p(b-.9,.6)} 0 0z`}
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 ${r*.8}V${r+len}" stroke="#fff" stroke-width="${r*.24}" stroke-linecap="round"/><path d="M0 ${r*.8}V${r+len}" stroke="#efd3df" stroke-width="${r*.07}" stroke-linecap="round" transform="translate(${r*.07} 0)"/><circle r="${r}" fill="${c2}"/><path d="${w}" fill="${c}"/><circle r="${r}" fill="none" stroke="${c}" stroke-width="${r*.09}"/><path d="M${-r*.68} ${-r*.2}Q${-r*.6} ${-r*.6} ${-r*.2} ${-r*.7}" fill="none" stroke="#fff" stroke-width="${r*.13}" stroke-linecap="round" opacity=".85"/></g>`;
};
const cane=(d,w,c=S.rose)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${w*.55} ${w*.65}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w*.16}" stroke-linecap="round" opacity=".6"/>`;
const drop=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 8V0a12 12 0 0 1 24 0v8q-12 5-24 0z" fill="${c}"/><path d="M-6-2q1-5 5-6" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".8"/></g>`;
const puff=(x,y,r,c,d)=>`<g transform="translate(${x} ${y})"><g fill="${c}"><circle cx="${-r*.6}" cy="${r*.2}" r="${r*.62}"/><circle cx="${r*.6}" cy="${r*.2}" r="${r*.62}"/><circle cx="${-r*.3}" cy="${-r*.42}" r="${r*.62}"/><circle cx="${r*.36}" cy="${-r*.4}" r="${r*.58}"/><circle cy="${r*.4}" r="${r*.66}"/></g><path d="M${-r*.75} ${r*.3}q${r*.3} ${r*.45} ${r*.65} ${r*.12}M${r*.1} ${-r*.62}q${r*.5} 0 ${r*.5} ${r*.4}" fill="none" stroke="${d}" stroke-width="${r*.1}" stroke-linecap="round"/></g>`;
const cone=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12-14h24L0 18z" fill="${S.waf}"/><path d="M-9-14l13 22M-1-14l8 13M9-14L-4 8M1-14l-8 13" stroke="${S.wafD}" stroke-width="1.500"/><rect x="-14" y="-18" width="28" height="6" rx="3" fill="${S.wafD}"/></g>`;

const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="20" rx="20" ry="4" fill="#9fc3dd" opacity=".45"/><path d="M-3 12h6v9h-6z" fill="#c08a62"/><path d="M0-6l19 20q-19 6-38 0zM0-17l15 17q-15 5-30 0zM0-27l10 14q-10 4-20 0z" fill="#86c9a6" stroke="#86c9a6" stroke-width="2" stroke-linejoin="round"/><path d="M0-28l9 12q-4 4-6 0-3 4-6 0-3 3-6 0zM-13-3q6-2 9-8h8q3 6 9 8-4 5-7 1-3 4-6 0-3 4-6 0-4 4-7-1zM-17 11q8-3 12-9h10q4 6 12 9-4 5-8 1-4 4-9 0-5 4-9 0-4 4-8-1z" fill="#fff"/></g>`;
export const decos={
  candy:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="20" rx="17" ry="4" fill="#d8668f" opacity=".2"/>${cane('M-11 19V-1a6 6 0 0 1 12 0',5.5)}${lolly(7,-9,12,S.lilacD,S.lilacL,16,6)}<path d="M-2 21q-6 0-8-7 7 0 8 7 0-8 6-10 2 7-6 10z" fill="${S.mintD}"/></g>`,
  ice:pine
};
export const deco=decos.candy;

// Nền kẹo: trời hồng, đồi kem; nền tuyết: trời xanh, đồi tuyết
const candySky=(a='#ffe6f0',b='#d5f3e6',c='#ffd3e2')=>`<rect width="360" height="200" fill="${a}"/>${cloud(48,24,.8)}${cloud(300,20,.7)}<path d="M0 118q46-34 100-10 40-34 96-6 56-32 164 6v92H0z" fill="${b}"/><path d="M0 154q180-18 360 0v46H0z" fill="${c}"/><g fill="#fff" opacity=".7"><circle cx="22" cy="120" r="3"/><circle cx="62" cy="126" r="2.500"/><circle cx="110" cy="122" r="3"/><circle cx="214" cy="114" r="3"/><circle cx="256" cy="124" r="2.500"/><circle cx="340" cy="122" r="3"/></g>`;
const flakes=l=>`<g fill="#fff">${l.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${1.6+i%3*.6}"/>`).join('')}</g>`;
const SNOW=[[20,18],[74,40],[108,14],[150,30],[196,12],[238,34],[276,14],[330,36],[348,12],[52,66],[262,64]];
const snowSky=(a='#d3e9fb')=>`<rect width="360" height="200" fill="${a}"/><path d="M-10 126L50 58l44 46 40-58 58 66 46-44 52 48 38-34 52 54v70H-10z" fill="#bcd9f2"/><path d="M50 58l-18 20 10 2 8 7 9-8 12 1zM134 46l-19 27 11 1 9 9 9-10 14 1zM238 68l-17 16 9 3 8 6 8-7 10 1z" fill="#fff"/>${flakes(SNOW)}<path d="M0 132q90-26 180-10t180-6v84H0z" fill="#eaf4fd"/><path d="M0 158q180-14 360 0v42H0z" fill="#fff"/><path d="M0 158q180-14 360 0v6q-180-14-360 0z" fill="#dcebf8"/>`;
const mound=(x,y,w=17)=>`<ellipse cx="${x}" cy="${y+2}" rx="${w}" ry="5" fill="#cfe2f3"/><path d="M${x-w} ${y+2}q${w*.4}-10 ${w} -8 ${w*.7} -1 ${w} 8-${w} 5-${2*w} 0z" fill="#fff"/>`;

// Gấu dẻo ngồi ép má, tâm giữa bụng
const bear=(x,y,s,c,d,f=1)=>`<g transform="translate(${x} ${y}) scale(${s*f} ${s})"><g fill="${c}"><circle cx="-13" cy="-40" r="8"/><circle cx="13" cy="-40" r="8"/><circle cy="-26" r="21"/><ellipse cy="10" rx="21" ry="24"/><ellipse cx="-13" cy="31" rx="11" ry="8"/><ellipse cx="13" cy="31" rx="11" ry="8"/><path d="M16-4q16-6 20 2-2 10-18 8z"/></g><ellipse cy="12" rx="12" ry="14" fill="${d}"/><g fill="${d}"><circle cx="-13" cy="-40" r="4"/><circle cx="13" cy="-40" r="4"/><ellipse cx="2" cy="-19" rx="9" ry="7"/></g>${eye(-6,-29,.7)}${eye(10,-29,.7)}${cheek(-12,-20,4)}${cheek(16,-20,4)}<circle cx="2" cy="-22" r="2" fill="${C.ink}"/>${smile(2,-17,7)}<path d="M-14-36q3-6 8-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
const penguin=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="17" ry="4" fill="#9fc3dd" opacity=".5"/><path d="M-14-22q-8 8-6 16 6-2 8-8zM14-22q8 8 6 16-6-2-8-8z" fill="#5d7099"/><path d="M0-54q17 0 17 24 2 30-17 30t-17-30q0-24 17-24z" fill="#6f84b0"/><path d="M0-26q12 0 12 13 0 12-12 12t-12-12q0-13 12-13zM-6-45q6 0 6 5 0-5 6-5 7 1 7 9 0 9-13 10-13-1-13-10 0-8 7-9z" fill="#fff"/>${eye(-5.500,-37,.42)}${eye(5.500,-37,.42)}${cheek(-9,-31,3)}${cheek(9,-31,3)}<path d="M-4-34h8l-4 6z" fill="#ffb347"/><ellipse cx="-7" cy="0" rx="6" ry="2.800" fill="#ffb347"/><ellipse cx="7" cy="0" rx="6" ry="2.800" fill="#ffb347"/></g>`;
const icicles=(x,y,l,c=S.iceM)=>l.map((h,i)=>`<path d="M${x+i*9} ${y}h9q-1 ${h*.6}-4.500 ${h}-3.500-${h*.4}-4.500-${h}z" fill="${i%2?c:'#e9f8fe'}"/>`).join('');
const crys=(x,y,w,h,c,d)=>`<g transform="translate(${x} ${y})"><path d="M${-w/2} 0L${-w*.56} ${-h*.7} 0 ${-h} ${w*.56} ${-h*.7} ${w/2} 0q${-w/2} 5${-w} 0z" fill="${c}"/><path d="M0 ${-h}L${w*.56} ${-h*.7} ${w/2} 0q-${w*.12} 2-${w*.25} 2.500L${w*.27} ${-h*.66}z" fill="${d}" opacity=".7"/></g>`;

export const scenes={
  // Lưỡi bạn thú dính vào cây kẹo mút khổng lồ; đồ gắn lên cổng gậy kẹo
  candygate(round,o){
    const n=round.length, cx=158, spot=i=>{const a=at(i,n,-84,84)*Math.PI/180; return [+(cx+62*Math.sin(a)).toFixed(1),+(106-64*Math.cos(a)).toFixed(1)]};
    return svg(360,200,`${candySky()}
      ${lolly(24,84,17,S.lilacD,S.lilacL,40)}
      <g transform="translate(-6 0)"><path d="M116 162v-56a48 48 0 0 1 96 0v56z" fill="#fff6e2"/><path d="M146 162l12-34h12l12 34z" fill="#ffe0a8"/><g transform="translate(164 126)"><path d="M-22 0v-22h10v8h24v-8h10V0z" fill="${S.pink}"/><path d="M-24-22l7-13 7 13zM10-22l7-13 7 13zM-11-14L0-32l11 18z" fill="${S.lilacD}"/><path d="M-5 0v-6a5 5 0 0 1 10 0v6z" fill="#fff"/></g>
      ${doi(`<path d="M116 162v-56a48 48 0 0 1 48-48v104z" fill="${S.waf}"/><path d="M132 72v90M148 61v101M116 92h48M116 116h48M116 140h48" stroke="${S.wafD}" stroke-width="2"/>${drop(155,114,.4,S.rose)}`,'translateX(116px) scaleX(1) translateX(-116px)','translateX(116px) scaleX(.14) translateX(-116px)')}
      ${doi(`<path d="M212 162v-56a48 48 0 0 0-48-48v104z" fill="${S.waf}"/><path d="M196 72v90M180 61v101M164 92h48M164 116h48M164 140h48" stroke="${S.wafD}" stroke-width="2"/>${drop(173,114,.4,S.rose)}`,'translateX(212px) scaleX(1) translateX(-212px)','translateX(212px) scaleX(.14) translateX(-212px)')}
      ${cane('M102 164v-58a62 64 0 0 1 124 0v58',17)}
      ${drop(102,162,1.150,S.mint)}${drop(226,162,1.150,S.yel)}</g>
      ${round.map((_,i)=>`<g transform="translate(${spot(i).join(' ')})"><circle r="${n>5?14:16}" fill="#fff"/><circle r="${n>5?14:16}" fill="none" stroke="${TONE[i%7]}" stroke-width="3"/></g>`).join('')}
      ${child(o,-8,46)}
      ${pet(o,284,64,.345,bay(`<path d="M99 180Q40 204-44 146q-12 4-12 22 70 64 178 24 6-12-2-12z" fill="#ff8fa6"/><path d="M106 187Q36 212-44 160" fill="none" stroke="#e86f8c" stroke-width="4" stroke-linecap="round"/><path d="M-56 146q14 2 14 30" fill="none" stroke="#ff8fa6" stroke-width="16" stroke-linecap="round"/>`,'translate(110px,184px) scale(.05) translate(-110px,-184px)')+bay(sweat(196,92,1.700)+sweat(214,122,1.300),'translate(20px,20px)'),lolly(-90,150,62,S.rose,'#fff',96,-3))}
      ${joy(306,54)}
      ${round.map((_,i)=>`<g transform="translate(${at(i,n,108,226)} 185)" fill="${TONE[(i+2)%7]}"><path d="M-8-1l-6-5v10zM8-1l6-5v10z"/><ellipse rx="9.500" ry="5"/></g>`).join('')}
      ${round.map((w,i)=>item(i,pic(w,sz(n))+shine(),at(i,n,108,226),171,...spot(i))).join('')}`,'scene candygate','Cổng kẹo');
  },
  // Bạn thú ngồi dưới sông, sô-cô-la chảy kín đầu như viên kẹo; đồ lên thuyền bánh xốp
  choco(round,o){
    const n=round.length;
    return svg(360,200,`${candySky('#fff0dc','#ffdcd0','#f6dcc0')}
      <path d="M186 98q20-34 54-34h26q32 2 52 36l8 50H170z" fill="${S.waf}"/><path d="M228 64h50l10 80h-70z" fill="${S.choc}"/><path d="M238 64h7l-4 80h-9zM260 64h6l6 80h-8z" fill="${S.chocL}"/><path d="M222 64q30-10 62 0 4 8-4 9-8 10-15 1-8 9-15 0-8 10-14 0-10 7-14-2-4-3 0-8z" fill="#fff"/>
      <path d="M0 140h360v60H0z" fill="${S.choc}"/><path d="M0 140h360v5H0z" fill="${S.chocL}"/>
      <path d="M94 152q14-7 28 0M200 156q14-7 28 0M236 148q12-6 24 0" fill="none" stroke="${S.chocL}" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 146q70-8 92 18 10 24-4 36H0z" fill="${S.wafD}"/><path d="M0 146q70-8 92 18 4 9 3 14Q70 152 0 154z" fill="${S.waf}"/><g fill="${S.chocD}"><circle cx="16" cy="186" r="4"/><circle cx="76" cy="184" r="4"/><circle cx="50" cy="194" r="3"/></g>
      ${child(o,-6,40)}
      <path d="M175 132V62" stroke="${S.wafD}" stroke-width="5" stroke-linecap="round"/><path d="M179 62q32 14 40 42-22 6-40 2z" fill="#fff"/><path d="M179 62q32 14 40 42" fill="none" stroke="${S.soft}" stroke-width="3" stroke-linecap="round"/>${heart(193,92,.7)}<path d="M172 60l-16 5 16 6z" fill="${S.yel}"/>
      ${pet(o,276,54,.36,`${bay(`<path d="M24 306q86 40 172 0v60H24z" fill="${S.choc}"/><path d="M24 306q86 40 172 0" fill="none" stroke="${S.chocL}" stroke-width="7" stroke-linecap="round"/>`,'translateY(20px)')}
        ${bay(`<path d="M54 216q56 20 112 0 12 60 4 96-60 26-120 0-8-40 4-96z" fill="${S.choc}"/><path d="M80 246q14 6 14 26M140 240q10 10 6 30" fill="none" stroke="${S.chocL}" stroke-width="8" stroke-linecap="round"/><path d="M62 214q48 18 96 0" fill="none" stroke="${S.chocL}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`,'translateY(90px)')}
        ${bay(`<path d="M32 128Q28 72 110 72t78 56q2 40-8 58-10 6-13-6 0-34-5-46-4-10-12-8-8 20-16 4-8-10-16 0-4 24-15 0-8-10-16 0-8 12-16-2-10-2-12 8-4 20-3 50-6 14-15 4-11-24-9-62z" fill="${S.choc}"/><path d="M58 108q14-20 40-23" fill="none" stroke="${S.chocL}" stroke-width="9" stroke-linecap="round"/><ellipse cx="42" cy="206" rx="6" ry="9" fill="${S.choc}"/><ellipse cx="178" cy="204" rx="6" ry="10" fill="${S.choc}"/>`,'translateY(170px) scaleY(1.2)')}
        ${bay(`<path d="M88 58q0-22 22-20 24-2 22 20-4 24-22 32-18-8-22-32z" fill="#ff6b7d"/><path d="M92 42q8-10 18-4 10-6 18 4-8 8-18 4-10 4-18-4z" fill="${S.mintD}"/><g fill="#ffe28a"><circle cx="102" cy="58" r="2.500"/><circle cx="118" cy="58" r="2.500"/><circle cx="110" cy="70" r="2.500"/></g>`,'translate(80px,-70px) rotate(90deg)')}`,hien(`<path d="M16 310v34q94 40 188 0v-34z" fill="${S.pink}"/><ellipse cx="110" cy="310" rx="94" ry="24" fill="#ffe1eb"/><path d="M4 350q14-10 28 0t28 4 28 4 28 0 28-2 28-6 28 0" fill="none" stroke="${S.chocL}" stroke-width="8" stroke-linecap="round"/>`,'translateY(50px)'))}
      ${joy(318,46)}
      ${round.map((_,i)=>`<g transform="translate(${at(i,n,116,242)} 188)"><path d="M-12-4v8q12 6 24 0v-8z" fill="${i%2?S.soft:'#f7ecf2'}"/><ellipse cy="-4" rx="12" ry="4" fill="${i%2?'#ffdce8':'#fff'}"/></g>`).join('')}
      ${round.map((w,i)=>item(i,pic(w,sz(n))+shine(),at(i,n,116,242),172,at(i,n,115,235),126)).join('')}
      <path d="M92 134h166q-6 28-22 30H114q-16-2-22-30z" fill="${S.waf}"/><path d="M102 148h146M112 159h126M118 136l8 28M142 136l4 28M168 136v28M192 136l-4 28M216 136l-6 28M238 136l-10 28" stroke="${S.wafD}" stroke-width="1.800"/><path d="M90 131h170v7H90z" fill="${S.wafD}"/>
      <path d="M96 164q12-7 24 0t24 0 24 0 24 0 24 0 24 0" fill="none" stroke="${S.chocL}" stroke-width="3" stroke-linecap="round"/>`,'scene choco','Sông sô-cô-la');
  },
  // Kẹo bông quấn bạn thú thành cừu; đồ đậu lên ngọn cây kẹo bông
  cotton(round,o){
    const n=round.length, X=i=>at(i,n,114,240), Y=i=>i%2?88:46, r=n>5?18:22;
    const wool=[[52,232,-90,20],[84,244,-60,70],[118,250,0,90],[152,242,70,60],[172,226,100,10],[58,274,-80,60],[96,284,-30,90],[134,284,40,90],[166,268,90,40],[60,302,-70,50],[160,302,80,50]], hood=[[34,176,-100,10],[24,142,-110,-20],[34,108,-90,-60],[62,84,-60,-90],[92,72,-20,-100],[128,72,20,-100],[158,84,60,-90],[186,108,90,-60],[196,142,110,-20],[186,176,100,10]];
    const tuft=([x,y,a,b],i,s)=>bay(puff(x,y,s,i%2?S.soft:'#ffd6e5',S.pink),`translate(${a}px,${b}px) rotate(${a}deg)`);
    return svg(360,200,`${candySky('#e6f1ff','#e2d9fb','#cdeedd')}
      ${puff(20,92,26,'#d6cbf9',S.lilac)}${puff(346,88,28,'#d6cbf9',S.lilac)}${puff(92,104,18,'#d6cbf9',S.lilac)}${puff(262,100,18,'#d6cbf9',S.lilac)}
      ${[...round.keys()].sort((a,b)=>Y(a)-Y(b)).map(i=>`<path d="M${X(i)-4} ${Y(i)+10}h8l2 ${156-Y(i)}h-12z" fill="#fff"/><path d="M${X(i)-4} ${Y(i)+40}l9 5M${X(i)-5} ${Y(i)+58}l10 5" stroke="${S.soft}" stroke-width="3"/>${puff(X(i),Y(i),r*1.050,[S.soft,'#bfe3fa','#ffe3a8','#d6cbf9','#bdeed8','#ffcfae',S.soft][i%7],'#fff')}`).join('')}
      ${child(o,-8,46)}
      ${pet(o,268,58,.36,`${wool.map((w,i)=>tuft(w,i,30)).join('')}${hood.map((w,i)=>tuft(w,i,24)).join('')}${bay(`<path d="M68 220q42 16 84 0" fill="none" stroke="${S.lilacD}" stroke-width="8" stroke-linecap="round"/><path d="M98 226q0-14 12-14t12 14l5 11H93z" fill="${S.yel}" stroke="#d9a32c" stroke-width="2"/><circle cx="110" cy="240" r="4" fill="#d9a32c"/>`,'translate(0px,80px) rotate(30deg)')}`)}
      ${joy(300,52)}
      ${round.map((_,i)=>`<g transform="translate(${at(i,n,112,240)} 184)"><ellipse rx="15" ry="4.500" fill="#a5dcc0"/><path d="M-12-1q2-7 7-3 5-6 9 0 6-3 8 3-12 5-24 0z" fill="${i%2?'#bfe3fa':S.soft}"/></g>`).join('')}
      ${round.map((w,i)=>item(i,pic(w,n>5?20:25)+shine(),at(i,n,112,240),170,X(i),Y(i))).join('')}`,'scene cotton','Rừng kẹo bông');
  },
  // Bạn thú đội cái bát úp, trắng xóa bột; đồ gắn lên từng tầng bánh kem
  bakery(round,o){
    const n=round.length, cx=176, cream=(x,y,w,c)=>`<path d="M${x-w/2} ${y}h${w}v5q-${w/16} 11-${w/8} 0-${w/16} 8-${w/8} 0-${w/16} 13-${w/8} 0-${w/16} 8-${w/8} 0-${w/16} 11-${w/8} 0-${w/16} 8-${w/8} 0-${w/16} 13-${w/8} 0-${w/16} 8-${w/8} 0z" fill="${c}"/>`;
    const loaf=(x,y,c)=>`<path d="M${x-13} ${y}q-3-13 13-13t13 13z" fill="${c}"/><path d="M${x-6} ${y-10}l3 6M${x} ${y-11}l3 6M${x+6} ${y-10}l2 5" stroke="#fff3d6" stroke-width="2" stroke-linecap="round"/>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#fff1dc"/><g fill="#ffe6c8">${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${i*40+20} 0h20v150h-20z"/>`).join('')}</g>
      <path d="M0 0h360v14q-22 20-45 0-22 20-45 0-22 20-45 0-22 20-45 0-22 20-45 0-22 20-45 0-22 20-45 0-22 20-45 0z" fill="${S.pink}"/><path d="M45 0h45v14q-22 20-45 0zM135 0h45v14q-22 20-45 0zM225 0h45v14q-22 20-45 0zM315 0h45v14q-22 20-45 0z" fill="#fff"/>
      <path d="M8 62h84v6H8zM262 56h92v6h-92z" fill="${S.wafD}"/>${loaf(24,62,'#e8a862')}${loaf(54,62,'#f0bf80')}${loaf(338,56,'#e8a862')}
      <path d="M0 152h360v48H0z" fill="#f2c9a0"/><path d="M0 152h360v5H0z" fill="#fff"/>
      <path d="M84 156h184v44H84z" fill="${S.mint}"/><path d="M78 150h196q4 0 4 5t-4 5H78q-4 0-4-5t4-5z" fill="#fff"/><path d="M96 170h160v24H96z" fill="#c4f0de"/>
      <path d="M160 142h32l7 10h-46z" fill="${S.lilac}"/><ellipse cx="${cx}" cy="142" rx="82" ry="6" fill="${S.lilacL}"/><ellipse cx="${cx}" cy="140" rx="82" ry="5" fill="#fff"/>
      <rect x="106" y="102" width="140" height="38" rx="7" fill="${S.pink}"/>${cream(cx,101,140,'#fff')}<rect x="127" y="66" width="98" height="37" rx="7" fill="#ffe9a8"/>${cream(cx,65,98,S.soft)}<rect x="149" y="32" width="54" height="35" rx="7" fill="#c4f0de"/>${cream(cx,31,54,'#fff')}
      <circle cx="${cx}" cy="25" r="7" fill="#ff6b7d"/><path d="M${cx} 19q1-8 8-10" fill="none" stroke="${S.mintD}" stroke-width="2.200" stroke-linecap="round"/><circle cx="${cx-2}" cy="22.500" r="1.800" fill="#fff" opacity=".8"/>
      ${child(o,-8,46)}
      ${pet(o,272,62,.36,`
        ${bay(`<g fill="#fff" stroke="#eadfe8" stroke-width="2"><path d="M56 214q54 22 108 0 14 50 6 88-60 30-120 0-8-40 6-88z" opacity=".92"/><circle cx="52" cy="176" r="15"/><circle cx="170" cy="172" r="13"/><circle cx="110" cy="166" r="11"/><ellipse cx="112" cy="128" rx="17" ry="8"/></g><g fill="#eadfe8"><circle cx="82" cy="250" r="4"/><circle cx="134" cy="240" r="3"/><circle cx="110" cy="280" r="4"/><circle cx="50" cy="178" r="3"/><circle cx="172" cy="170" r="3"/></g>`,'translateY(50px)')}
        ${bay(`<path d="M16 114Q14 34 110 34t94 80z" fill="#9fd8f2"/><path d="M20 90q90 18 180 0l3 12q-92 18-186 0z" fill="#fff" opacity=".85"/><path d="M42 74q14-24 42-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/><rect x="8" y="108" width="204" height="14" rx="7" fill="#7cc2e2"/><rect x="84" y="24" width="52" height="13" rx="6" fill="#7cc2e2"/>`,'translate(90px,-120px) rotate(50deg)')}
        ${bay(`${puff(18,300,26,'#fff','#eadfe8')}${puff(202,304,28,'#fff','#eadfe8')}<g fill="#fff"><circle cx="-4" cy="222" r="8"/><circle cx="14" cy="246" r="5"/><circle cx="216" cy="230" r="7"/><circle cx="208" cy="204" r="4"/></g>`,'translate(110px,300px) scale(1.5) translate(-110px,-300px)')}`)}
      ${joy(302,54)}
      <path d="M94 180h164l-6 14H100z" fill="#c9bfe0"/><path d="M90 177h172v5H90z" fill="#e2dbf2"/>
      ${round.map((w,i)=>item(i,`<g class="heal"><circle r="${n>5?12:15}" fill="#fff" opacity=".9"/></g>${pic(w,sz(n))}`,at(i,n,110,242),167,...tierAt(i,n,cx,[42,44,0],[122,86,51]))).join('')}`,'scene bakery','Tiệm bánh');
  },
  // Bạn thú kẹt giữa hai gấu dẻo; mỗi toa tàu chở một món
  jellytrain(round,o){
    const n=round.length, X=i=>at(i,n,158,336), w0=Math.min(34,n>1?178/(n-1)-4:34);
    return svg(360,200,`${candySky('#e3f5ff','#ffe0b8','#d6cbf9')}
      <path d="M104 118V74h128v44z" fill="#fff6e2"/><path d="M96 76q6-26 34-28 14-22 38-22t38 22q28 2 34 28-9 8-18 0-9 8-18 0-9 8-18 0-9 8-18 0-9 8-18 0-9 8-18 0-9 8-18 0-9 8-18 0z" fill="${S.mint}" opacity=".95"/><path d="M122 62q14-10 24-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="168" cy="49" r="12" fill="#fff" stroke="${S.rose}" stroke-width="3"/><path d="M168 42v7l5 3" fill="none" stroke="${C.ink}" stroke-width="2.200" stroke-linecap="round"/>
      <path d="M102 114h132q4 0 4 4t-4 4H102q-4 0-4-4t4-4z" fill="${S.pink}"/><path d="M108 122h120v16H108z" fill="#ffe0ea"/>
      <path d="M236 132h124v26H236z" fill="#ffe0ea"/><path d="M232 128h128v8H232z" fill="${S.pink}"/>
      ${pet(o,264,32,.31)}
      ${doi(bear(262,98,.82,'#ff9aa8','#ffc0c8'),'translate(0px,0px) rotate(0deg)','translate(-13px,1px)')}${doi(bear(334,98,.82,'#93dba8','#c0f0cc',-1),'translate(0px,0px)','translate(7px,1px)')}
      ${bay(`<path d="M284 40l-6-10M298 34v-12M312 40l6-10" stroke="${S.rose}" stroke-width="3.500" stroke-linecap="round"/>`,'translateY(-14px)')}
      ${joy(298,34)}
      ${child(o,-10,40)}
      <path d="M0 190h360" stroke="#fff" stroke-width="4"/><path d="M6 195h354" stroke="${S.lilacD}" stroke-width="5" stroke-dasharray="6 14"/>
      <path d="M124 178h${X(n-1)-124}" stroke="${S.wafD}" stroke-width="4"/>
      <g><path d="M98 184v-22q0-6 6-6h12v-14h24q4 0 4 4v38z" fill="${S.rose}"/><path d="M121 147h17v12h-17z" fill="#fff6e2"/><path d="M103 156v-11h-4l3-6h9l3 6h-4v11z" fill="${S.yel}"/><path d="M103 164q1-4 6-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${eye(106,170,.5)}${cheek(112,176,3)}<path d="M90 184l8-8v8z" fill="${S.yel}"/><path d="M96 182h50v5H96z" fill="${S.yel}"/><g fill="${S.lilacD}"><circle cx="107" cy="187" r="7"/><circle cx="133" cy="187" r="7"/></g><g fill="#fff"><circle cx="107" cy="187" r="2.500"/><circle cx="133" cy="187" r="2.500"/></g></g>
      ${hien(`<g fill="#fff"><circle cx="106" cy="130" r="5"/><circle cx="114" cy="122" r="6"/><circle cx="125" cy="117" r="4.500"/></g>`,'translateY(10px)')}
      ${round.map((w,i)=>item(i,pic(w,sz(n))+shine(),at(i,n,112,226),101,X(i),155)).join('')}
      ${round.map((_,i)=>`<g transform="translate(${X(i)} 0)"><path d="M${-w0/2} 163h${w0}l-2 18q-1 4-4 4H${-w0/2+6}q-3 0-4-4z" fill="${TONE[(i+1)%7]}"/><path d="M${-w0/2-1.500} 161h${w0+3}v5h${-w0-3}z" fill="#fff" opacity=".85"/><path d="M${-w0/2+6} 171q0 5 3 7" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".7"/><g fill="${S.lilacD}"><circle cx="${-w0/4}" cy="187" r="5"/><circle cx="${w0/4}" cy="187" r="5"/></g><g fill="#fff"><circle cx="${-w0/4}" cy="187" r="1.800"/><circle cx="${w0/4}" cy="187" r="1.800"/></g></g>`).join('')}`,'scene jellytrain','Tàu kẹo dẻo');
  },
  // Bạn thú cắm đầu vào núi kem, chân vẫy trên trời; đồ đặt lên ốc quế
  icecream(round,o){
    const n=round.length;
    return svg(360,200,`${candySky('#dff3ff','#ffe3ef','#fff0cf')}
      ${lolly(110,104,11,S.lilacD,S.lilacL,30)}
      <g transform="translate(256 -8) scale(.31)">${doi(loop('dap',110,250,`<g class="pal">${mood(o)}</g>`),'translate(110px,292px) rotate(180deg) translate(-110px,-190px)','translate(110px,190px) rotate(0deg) translate(-110px,-190px)')}</g>
      <path d="M196 176q-6-34 24-42 4-40 40-50 14-14 30-12 20-2 32 12 32 12 34 50 14 10 14 42z" fill="${S.soft}"/><path d="M196 176q-6-34 24-42 30 16 60 2 40 16 76-2 14 12 12 42z" fill="#bdeed8"/><path d="M220 134q6 14 16 8 8 14 20 4 10 10 24-10 10 16 22 8 12 10 24 0 14 8 30-10-30-14-70-4-40-8-66 4z" fill="${S.soft}"/>
      <path d="M260 84q10-12 30-12t32 12q10 10 4 18-8 6-12-3-6 20-15 5-7 12-15-2-8 16-15-1-8 7-13-3-1-8 4-14z" fill="${S.choc}"/><path d="M270 84q6-5 14-6" fill="none" stroke="${S.chocL}" stroke-width="3.500" stroke-linecap="round"/>
      <g stroke-width="3" stroke-linecap="round"><path d="M240 118l5 4M334 116l5-3M262 128l5-2" stroke="${S.yel}"/><path d="M318 122l5 3M232 158l5 2M346 156l4-4" stroke="${S.rose}"/><path d="M290 116l5-3M270 158l5 2M318 154l5-3" stroke="${S.lilacD}"/></g>
      ${bay(`<g fill="${S.soft}"><circle cx="262" cy="76" r="5"/><circle cx="254" cy="68" r="3"/><circle cx="326" cy="74" r="5"/><circle cx="336" cy="66" r="3"/></g><path d="M250 50q-6 6-2 14M334 46q7 6 3 14" fill="none" stroke="${S.rose}" stroke-width="3" stroke-linecap="round"/>`,'translateY(16px)')}
      ${joy(334,34)}
      ${child(o,-8,40)}
      <path d="M100 64h128v7H100z" fill="${S.wafD}"/><path d="M100 64h128v3H100z" fill="${S.waf}"/><path d="M112 71v7q8-1 9-7zM216 71v7q-8-1-9-7z" fill="${S.wafD}"/>
      ${round.map((_,i)=>cone(at(i,n,120,336),176,n>5?.95:1.100)).join('')}
      <path d="M98 180h258v16q0 4-4 4H102q-4 0-4-4z" fill="${S.lilac}"/><path d="M96 177h262v6H96z" fill="${S.lilacL}"/>
      ${round.map((w,i)=>item(i,`<g class="heal"><path d="M-17 13q-2-9 5-11 3-14 12-14t12 14q7 2 5 11z" fill="${['#fff','#ffd6e5','#fff3d6'][i%3]}"/></g>${pic(w,sz(n))}${shine()}`,at(i,n,113,215),51,at(i,n,120,336),146)).join('')}`,'scene icecream','Núi kem');
  },
  // Bạn thú lăn thành quả cầu tuyết; đồ treo lên cây thông
  snowvil(round,o){
    const n=round.length, cx=176, hut=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0v-26h48V0z" fill="${c}"/><path d="M-32-24L0-52l32 28q-4 7-10 2-5 7-11 0-5 7-11 0-6 7-11 0-6 6-11 0-7 4-10-2z" fill="#fff"/><path d="M-5 0v-12a5 5 0 0 1 10 0V0z" fill="${S.wafD}"/><rect x="-19" y="-19" width="10" height="10" rx="2" fill="#ffe08a"/><rect x="10" y="-19" width="10" height="10" rx="2" fill="#ffe08a"/></g>`;
    const half=f=>`<path d="M110 196a88 88 0 0 ${f} 0 176l-10-36 18-36-18-36 18-36z" fill="#fff" stroke="#fff"/><path d="M110 196a88 88 0 0 ${f} 0 176" fill="none" stroke="#c3d9ee" stroke-width="4"/>`;
    return svg(360,200,`${snowSky()}${hut(34,136,.9,'#ffc9b0')}${hut(110,130,.62,S.lilac)}${hut(262,132,.8,'#ffd98f')}${hut(332,130,.62,S.pink)}
      <path d="M168 146h16v28h-16z" fill="#c08a62"/><ellipse cx="176" cy="175" rx="20" ry="4" fill="#dcebf8"/><g fill="#7fc4a0" stroke="#7fc4a0" stroke-width="4" stroke-linejoin="round"><path d="M176 74l76 76q-76 14-152 0z"/><path d="M176 44l56 62q-56 12-112 0z"/><path d="M176 14l38 50q-38 10-76 0z"/></g>
      <g fill="#fff"><path d="M176 12l16 21q-6 7-11 1-5 6-10 0-5 5-11-1zM138 64q6 6 14 0 8 8 16 0 8 7 16 0 8 7 16 0 8 6 14 0-8 11-38 11t-38-11zM120 106q8 6 16 0 8 8 18 0 8 8 18 0 10 9 20 0 8 8 18 0 8 6 22 0-10 12-56 12t-56-12zM100 150q10 6 20 0 8 8 20 0 10 8 22 0 10 9 24 0 12 8 22 0 10 8 22 0 10 6 22 0-10 9-76 9t-76-9z"/></g>${star(176,12,1)}
      ${child(o,-8,46)}
      ${doi(pet(o,268,42,.36,`${bay(`<g fill="#fff" stroke="#cfe2f3" stroke-width="2.500"><path d="M58 92q8-26 52-26t52 26q-10 10-20 1-12 12-22 0-10 9-20 0-12 12-22-1-10 9-20 0z"/></g>`,'translate(30px,-50px) rotate(30deg)')}
        ${bay(half(0)+sole(o,0,26,262,-70)+sole(o,0,76,340)+`<path d="M46 300q-4 26 14 44M60 236q14 4 22 0" fill="none" stroke="#dcebf8" stroke-width="7" stroke-linecap="round"/>`,'translate(-120px,60px) rotate(-30deg)')}
        ${bay(half(1)+sole(o,1,144,340)+`<path d="M176 292q0 30-16 48M136 232q14 8 26 4" fill="none" stroke="#dcebf8" stroke-width="7" stroke-linecap="round"/>`,'translate(120px,10px) rotate(24deg)')}`,
        bay(`<ellipse cx="110" cy="376" rx="86" ry="12" fill="#cfe2f3"/>`)),'translateY(0px)','translateY(16px)')}
      ${joy(300,48)}
      ${round.map((_,i)=>mound(at(i,n,112,240),186,n>5?12:15)).join('')}
      ${round.map((w,i)=>item(i,`<g class="heal"><path d="M0-10v-8" stroke="#d9a32c" stroke-width="2" stroke-linecap="round"/><circle r="${n>5?12:15}" fill="#fff" opacity=".92"/><circle r="${n>5?12:15}" fill="none" stroke="${TONE[i%7]}" stroke-width="2.500"/></g>${pic(w,n>5?19:22)}`,at(i,n,112,240),170,...tierAt(i,n,cx,[42,46,0],[132,90,50]))).join('')}`,'scene snowvil','Làng tuyết');
  },
  // Bạn thú trượt xoạc bốn chân, sao bay quanh đầu; đồ xếp lên xe trượt dài
  icelake(round,o){
    const n=round.length, f=LONG[o.who]||LONG.vang, leg=(d,k)=>`<path d="${d}" fill="none" stroke="${f[2]}" stroke-width="32" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f[k]}" stroke-width="27" stroke-linecap="round"/>`;
    return svg(360,200,`${snowSky()}${pine(22,112,1)}${pine(338,108,1.100)}${pine(312,116,.7)}
      <path d="M-20 170q10-34 120-36 160-6 260 14v52H-20z" fill="${S.iceM}"/><path d="M-20 170q10-34 120-36 160-6 260 14v6q-120-18-260-12-104 4-120 40z" fill="#fff"/>
      <g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M112 156l14-8M120 160l22-12M246 196l16-8M150 194l20-6"/></g>
      ${child(o,-8,46)}
      ${pet(o,268,64,.34,`${bay(`<ellipse cx="110" cy="298" rx="62" ry="27" fill="${f[3]}" stroke="${f[2]}" stroke-width="2.500"/>${leg('M74 300Q24 300-6 318',0)}${leg('M146 300q50 0 80 18',1)}${sole(o,0,-16,320,-60)}${sole(o,1,236,320,60)}`,'translate(110px,300px) scale(.4) translate(-110px,-300px)')}
        ${bay(loop('lac',110,140,`${star(40,48,1.500)}${star(82,26,1.900,'#ffb06b')}${star(134,24,1.900)}${star(178,48,1.500,'#ffb06b')}<path d="M34 72q76-60 152 0" fill="none" stroke="#fff" stroke-width="6" ${DOTS.replace('7','14')}/>`),'translateY(-60px)')}`,
        bay(`${leg('M70 262Q30 258-8 236',1)}${leg('M150 262q40-4 78-26',0)}${sole(o,1,-18,232,-40)}${sole(o,0,238,232,40)}`,'translate(110px,280px) scale(.4) translate(-110px,-280px)'))}
      ${joy(302,64)}
      <path d="M104 146v12M136 146v12M196 146v12M224 146v12" stroke="${S.wafD}" stroke-width="5"/><path d="M92 160h142q16 0 14-16-2-9-10-6" fill="none" stroke="${S.rose}" stroke-width="5" stroke-linecap="round"/><rect x="90" y="138" width="146" height="9" rx="4.500" fill="${S.org}"/><rect x="90" y="138" width="146" height="4" rx="2" fill="#ffd0a3"/>
      ${round.map((_,i)=>`<g transform="translate(${at(i,n,108,226)} 188)"><path d="M-14-2l8-4H8l6 3-5 6H-9z" fill="${S.iceD}"/><path d="M-14-3l8-4H8l6 3-7 4H-8z" fill="#f3fbff"/></g>`).join('')}
      ${round.map((w,i)=>item(i,pic(w,sz(n))+shine(),at(i,n,108,226),174,at(i,n,104,222),124)).join('')}`,'scene icelake','Hồ băng');
  },
  // Cánh cụt quấn cho bạn thú tận năm cái khăn; đồ đội trên đầu cánh cụt
  igloo(round,o){
    const n=round.length, scarf=(y,w,c,d,to,k)=>bay(`<path d="M${110-w} ${y}q${w} 26 ${2*w} 0" fill="none" stroke="${c}" stroke-width="25" stroke-linecap="round"/><path d="M${110-w} ${y}q${w} 26 ${2*w} 0" fill="none" stroke="${d}" stroke-width="25" stroke-dasharray="7 17"/>${k?`<path d="M${110+k*w} ${y+4}l${k*22} 34" stroke="${c}" stroke-width="20"/><path d="M${110+k*(w+12)} ${y+23}l${k*5} 8" stroke="${d}" stroke-width="20"/><path d="M${110+k*(w+16)} ${y+42}l${k*4} 10M${110+k*(w+26)} ${y+36}l${k*5} 9" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`:''}`,to);
    return svg(360,200,`${snowSky('#dcecfd')}
      <path d="M106 146q0-104 72-104t72 104z" fill="${S.ice}"/><path d="M106 146q0-104 72-104t72 104z" fill="none" stroke="${S.iceD}" stroke-width="3"/><path d="M110 112h136M118 82h120M142 54h72M178 42v12M154 54v28M202 54v28M134 82v30M222 82v30M178 82v8" stroke="${S.iceD}" stroke-width="2.500"/><path d="M148 146v-24a30 32 0 0 1 60 0v24z" fill="#fff" stroke="${S.iceD}" stroke-width="3"/><path d="M157 146v-22a21 24 0 0 1 42 0v22z" fill="#8fb4dc"/>
      <path d="M178 42V24" stroke="${S.wafD}" stroke-width="3"/><path d="M179 22l18 6-18 6z" fill="${S.rose}"/>
      ${child(o,-8,46)}
      ${pet(o,270,58,.36,`${bay(`<g fill="#ff7d6b" opacity=".45"><ellipse cx="60" cy="168" rx="19" ry="13"/><ellipse cx="160" cy="168" rx="19" ry="13"/></g>`)}${scarf(292,58,'#9fd8f2','#6fb8dc','translate(-150px,20px)')}${scarf(270,62,S.yel,'#ffb84d','translate(150px,10px)',1)}${scarf(246,62,S.mint,S.mintD,'translate(-160px,0px)')}${scarf(222,60,S.lilac,S.lilacD,'translate(150px,-10px)',-1)}
        ${bay(`<path d="M42 118Q50 66 110 66t68 52" fill="none" stroke="${S.pink}" stroke-width="25" stroke-linecap="round"/><path d="M42 118Q50 66 110 66t68 52" fill="none" stroke="${S.rose}" stroke-width="25" stroke-dasharray="7 17"/><path d="M110 58q-34-34-42-10 2 20 42 10 34-34 42-10-2 20-42 10z" fill="${S.pink}"/><circle cx="110" cy="58" r="9" fill="${S.rose}"/>`,'translate(40px,-110px) rotate(30deg)')}
        ${bay(sweat(24,120,1.800)+sweat(200,132,1.700)+sweat(206,96,1.200),'translateY(40px)')}`)}
      ${joy(302,46)}
      ${round.map((_,i)=>penguin(at(i,n,112,244),164,n>5?.72:.9)).join('')}
      ${round.map((_,i)=>`<g transform="translate(${at(i,n,112,244)} 190)"><path d="M-13-3l5-3H8l5 3-3 6h-20z" fill="${S.iceD}"/><path d="M-13-3l5-3H8l5 3-5 2H-8z" fill="#f3fbff"/></g>`).join('')}
      ${round.map((w,i)=>item(i,pic(w,sz(n))+shine(),at(i,n,112,244),177,at(i,n,112,244),n>5?116:103)).join('')}`,'scene igloo','Nhà cánh cụt');
  },
  // Đuôi bạn thú đông cứng trong khối băng; đồ nằm giữa các cột pha lê sáng
  crystal(round,o){
    const n=round.length, X=i=>at(i,n,114,242), H=i=>i%2?74:104, c=[['#bfeaf7','#8fd3ea'],['#ffd0e6','#ffa9d0'],['#d9cffb','#b9a7f0'],['#c4f3e2','#93dfc3'],['#ffeab0','#ffd57a']];
    return svg(360,200,`
      <rect width="360" height="200" fill="#6f86c4"/><path d="M14 200Q-6 60 90 22q90-32 184 2 92 40 74 176z" fill="#8ea6dc"/><path d="M52 176q-8-92 66-120 62-18 124 0 76 30 66 120z" fill="#a9bfea"/>
      <path d="M0 0h360v12l-18 26-14-24-16 14-16-20-28 10-34-12-48 8-44-8-36 10-28-8-16 22-16-14-14 26L0 18z" fill="#5a70ae"/>${icicles(120,6,[16,26,14])}${icicles(214,8,[14,24,16])}${icicles(296,14,[14,22])}
      <g class="glow">${crys(18,112,16,40,...c[1])}${crys(344,104,16,38,...c[3])}<ellipse cx="178" cy="112" rx="92" ry="58" fill="#e6f0ff" opacity=".45"/></g>
      <path d="M0 164q180-16 360 0v36H0z" fill="#7d94d0"/><path d="M0 164q180-16 360 0v5q-180-15-360 0z" fill="#b9ccf2"/>
      ${[...round.keys()].sort((a,b)=>H(b)-H(a)).map(i=>crys(X(i),164,n>5?27:32,H(i),...c[i%5])).join('')}
      ${spark(80,52,.7)}${spark(262,66,.6)}${spark(52,92,.5)}
      ${child(o,-8,46)}
      ${pet(o,262,56,.36,`${bay(`<path d="M150 214l12-14h92l10 14v90l-10 12h-94l-10-12z" fill="#c9eefb" opacity=".62"/><path d="M150 214h104v102h-94l-10-12z" fill="#e6f8ff" opacity=".4"/><path d="M150 214l12-14h92l10 14v90l-10 12h-94l-10-12z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M168 236v34M182 230v18" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M242 214v96" stroke="#fff" stroke-width="3" opacity=".7"/>`,'translate(30px,20px) scale(1.04)')}
        ${hien(`<g fill="#d9f4ff" stroke="#fff" stroke-width="3"><path d="M206 300l18-10 12 18-20 8z"/><path d="M176 312l12-10 10 12z"/><path d="M240 318l12-14 10 14z"/></g>`,'translateY(-30px)')}
        ${bay(`<path d="M20 214l-20-6M22 236l-24 4M26 258l-20 14" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,'translateX(-20px)')}${bay(sweat(24,112,1.700)+sweat(14,146,1.200),'translateY(20px)')}`)}
      ${joy(294,50)}
      ${round.map((_,i)=>`<ellipse cx="${at(i,n,112,244)}" cy="188" rx="${n>5?11:15}" ry="4.500" fill="#b9ccf2"/>`).join('')}
      ${round.map((w,i)=>item(i,`<g class="heal"><circle r="${n>5?12:15.500}" fill="#fff" opacity=".85"/></g>${pic(w,n>5?19:24)}`,at(i,n,112,244),175,X(i),164-H(i)*.62)).join('')}
      ${round.map((_,i)=>`<path d="M${X(i)-9} ${160}v-${H(i)*.28}M${X(i)-(n>5?10:12)} ${164-H(i)*.7}l7-${H(i)*.16}" stroke="#fff" stroke-width="2.800" stroke-linecap="round" opacity=".8"/>`).join('')}`,'scene crystal','Hang pha lê');
  },
  // Xe trượt chở bạn thú chực lao dốc; đồ thành cờ cắm dọc đường, xong thì trượt êm xuống
  slope(round,o){
    const n=round.length, X=i=>at(i,n,98,196), Y=x=>88+(x-74)*.52, hi=i=>i%2?58:32;
    return svg(360,200,`${snowSky()}
      ${pine(226,122,1)}${pine(338,116,1.100)}
      <path d="M0 94q50-6 80 0 26 8 76 40 60 34 204 34v32H0z" fill="#dcebf8"/><path d="M0 98q50-6 78 0 26 8 76 40 60 34 206 34v28H0z" fill="#fff"/>
      <g fill="none" stroke="#dcebf8" stroke-width="3.500" stroke-linecap="round"><path d="M14 124q30-4 54 8M20 146q44-4 84 20M92 128q26 18 50 28"/></g>
      ${round.map((_,i)=>`<path d="M${X(i)} ${Y(X(i))+8}V${Y(X(i))-hi(i)-12}" stroke="${TONE[i%7]}" stroke-width="4" stroke-linecap="round"/><ellipse cx="${X(i)}" cy="${Y(X(i))+9}" rx="8" ry="3" fill="#cfe2f3"/><rect x="${X(i)-(n>5?11:14)}" y="${Y(X(i))-hi(i)-(n>5?12:15)}" width="${n>5?22:28}" height="${n>5?24:30}" rx="6" fill="#fff" stroke="${TONE[i%7]}" stroke-width="2.500"/>`).join('')}
      ${child(o,271,54,.3)}
      ${round.map((_,i)=>mound(at(i,n,30,166),188,n>5?11:14)).join('')}
      ${round.map((w,i)=>item(i,pic(w,n>5?18:23),at(i,n,30,166),173,X(i),Y(X(i))-hi(i))).join('')}
      ${doi(`<g transform="translate(8 0) scale(.3)"><g class="pal">${loop('lac',110,330,`${mood(o)}${bay(`<path d="M60 74q-30-30-50-20M154 70q26-34 50-26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${sweat(6,120,2)}${sweat(214,116,2)}${sweat(224,150,1.500)}`,'translateY(-30px)')}<path d="M26 296v32M194 296v32" stroke="${S.wafD}" stroke-width="12"/><rect x="0" y="286" width="220" height="24" rx="12" fill="${S.rose}"/><rect x="0" y="286" width="220" height="9" rx="4.500" fill="${S.pink}"/><path d="M-6 332h210q44 0 38-46-6-16-24-10" fill="none" stroke="${S.org}" stroke-width="13" stroke-linecap="round"/><path d="M218 280Q190 236 172 214" fill="none" stroke="${S.lilacD}" stroke-width="6" stroke-linecap="round"/>`)}</g></g>`,'translate(18px,-8px) rotate(9deg)','translate(201px,85px) rotate(0deg)')}
      ${bay(`<path d="M2 62h-14M6 46h-16M4 78h-18" stroke="#fff" stroke-width="4" stroke-linecap="round" transform="translate(16 0)"/>`,'translateX(-20px)')}
      ${joy(240,84)}`,'scene slope','Dốc tuyết');
  },
  // Bạn thú run cầm cập trên ngai quá khổ, râu băng dài; đồ đặt lên cột băng
  icecastle(round,o){
    const n=round.length, X=i=>at(i,n,112,236), T=i=>n<2?84:Math.round(68+38*Math.abs(2*i/(n-1)-1)), w=n>5?17:22;
    const win=x=>`<path d="M${x-20} 112V54q0-26 20-38 20 12 20 38v58z" fill="#fff"/><path d="M${x-15} 108V56q0-20 15-31 15 11 15 31v52z" fill="#9cc7f0"/><path d="M${x} 26v82M${x-15} 72h30" stroke="#fff" stroke-width="2.500"/>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#d6e6fb"/><g fill="#e3eefd"><path d="M0 0h40v150H0zM80 0h40v150H80zM160 0h40v150h-40zM240 0h40v150h-40z"/></g>${win(50)}${win(136)}${win(212)}
      <path d="M0 0h360v10H0z" fill="#fff"/>${icicles(0,9,[14,22,12,18,26,12,16,10,22,14,12,18,24,12,16,20,10,16,24,12,14,22,12,18,26,14,10,20,14,24,12,18,22,14,12,20,16,24,12,18])}
      <path d="M0 150h360v50H0z" fill="#bcd8f3"/><path d="M0 150h360v5H0z" fill="#fff"/><g fill="#cfe4f8"><path d="M30 155h50l-30 45H-10zM130 155h50l-6 45h-62zM230 155h50l22 45h-64z"/></g>
      <path d="M264 188V50q-12-16-4-30l16 12 14-26 18 18 18-18 14 26 16-12q8 14-4 30v138z" fill="${S.iceD}"/><path d="M274 150V58q4-20 34-22 30 2 34 22v92z" fill="${S.lilac}"/><path d="M280 146V62q4-16 28-18 24 2 28 18v84z" fill="none" stroke="#e6defd" stroke-width="3" ${DOTS}/><circle cx="308" cy="22" r="6" fill="${S.rose}"/><circle cx="306" cy="20" r="2" fill="#fff"/>
      ${loop('run',0,0,pet(o,277,56,.285,`
        ${bay(`<g stroke="#a9dcf0" stroke-width="2" stroke-linejoin="round">${[[62,176,46],[78,186,72],[94,196,96],[110,198,122],[126,196,98],[142,186,70],[158,176,44]].map(([x,y,h],i)=>`<path d="M${x-9} ${y}q9 8 18 0q-1 ${h*.6}-9 ${h}q-8-${h*.4}-9-${h}z" fill="${i%2?'#cdeffb':'#f1fbff'}"/>`).join('')}</g>`,'translateY(80px) rotate(8deg)')}
        ${bay(`<path d="M46 108q18-32 64-32t64 32q-8 10-18 0-12 14-24 0-12 10-22 0-12 14-24-1-10 11-22 1-8 9-18 0z" fill="#fff" stroke="#cfe2f3" stroke-width="2.500"/>`,'translateY(-60px)')}
        ${hien(`<path d="M52 214q58 30 116 0 24 50 14 92-72 22-144 0-10-42 14-92z" fill="${S.rose}"/><path d="M52 214q58 30 116 0" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/>${heart(110,276,2,'#fff')}`,'translateY(40px)')}`))}
      ${bay(`<path d="M280 92q-6 5 0 10t0 10M340 92q6 5 0 10t0 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`)}
      <path d="M262 146h92v12h-92z" fill="${S.lilacD}"/><path d="M258 156h100v34H258z" fill="${S.iceD}"/><path d="M258 156h100v6H258z" fill="#e9f8fe"/><path d="M252 128q0-8 9-8t9 8v62h-18zM346 128q0-8 9-8t9 8v62h-18z" fill="${S.iceM}"/><circle cx="261" cy="126" r="7" fill="#f1fbff"/><circle cx="355" cy="126" r="7" fill="#f1fbff"/>${icicles(272,162,[12,18,12,20,12,18,12,14],'#d6effa')}
      ${joy(300,60)}
      ${child(o,-8,46)}
      ${round.map((_,i)=>`<g transform="translate(${X(i)} 0)"><path d="M${-w/2+2} ${T(i)+4}h${w-4}V164h${-w+4}z" fill="${S.iceM}"/><path d="M${-w/4} ${T(i)+10}V160M${w/6} ${T(i)+10}V160" stroke="#f1fbff" stroke-width="2.800" stroke-linecap="round"/><rect x="${-w/2-1}" y="${T(i)}" width="${w+2}" height="7" rx="3" fill="#fff"/><rect x="${-w/2-1}" y="160" width="${w+2}" height="8" rx="3" fill="#fff"/><path d="M${-w/2+2} ${T(i)+7}h${w-4}v3h${-w+4}z" fill="${S.iceD}"/></g>`).join('')}
      <path d="M96 182h160l8 14H88z" fill="${S.pink}"/><path d="M96 182h160l2 4H94z" fill="${S.soft}"/>
      ${round.map((v,i)=>item(i,pic(v,sz(n))+shine('#fff6b8'),at(i,n,112,240),177,X(i),T(i)-(n>5?10:12))).join('')}`,'scene icecastle','Lâu đài băng');
  }
};

const ALL=`:is(${Object.keys(scenes).map(k=>'.'+k).join()})`;
export const css=`${ALL} :is(.sw-bay,.sw-doi,.sw-hien){transition:transform 1s ease-in-out .45s,opacity .9s ease-in .45s}
${ALL} .sw-doi{transform:var(--a)}${ALL} .sw-hien{opacity:0;transform:var(--a)}
${ALL}.saved .sw-bay{opacity:0;transform:var(--d)}${ALL}.saved .sw-doi{transform:var(--b)}${ALL}.saved .sw-hien{opacity:1;transform:none}
${ALL} .sw-lac{animation:sw-lac .8s infinite alternate ease-in-out}${ALL} .sw-dap{animation:sw-dap .32s infinite alternate ease-in-out}${ALL} .sw-run{animation:sw-run .13s infinite alternate linear}
${ALL}.saved :is(.sw-lac,.sw-dap,.sw-run){animation:none}
.icecream :is(.mood,.cho)>ellipse:first-child,.snowvil:not(.saved) :is(.mood,.cho)>ellipse:first-child{opacity:0}
.crystal:not(.saved) .duoi{animation:none}
@keyframes sw-lac{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
@keyframes sw-dap{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@keyframes sw-run{from{transform:translateX(-.8px)}to{transform:translateX(.8px)}}`;

// Địa điểm trên bản đồ, khung 100 x 84
const base=(c,rx=44)=>`<ellipse cx="50" cy="78" rx="${rx}" ry="6" fill="${c}"/>`;
export const place={
  candygate:`${base(S.soft)}<path d="M28 78V46a22 22 0 0 1 44 0v32z" fill="#fff6e2"/><path d="M50 78l-9 0 5-20h8l5 20z" fill="#ffe0a8"/>${`<path d="M24 76V44a26 28 0 0 1 52 0v32" fill="none" stroke="${S.pink}" stroke-width="15"/>`+cane('M24 76V44a26 28 0 0 1 52 0v32',12)}${drop(24,72,.9,S.mint)}${drop(76,72,.9,S.yel)}${lolly(50,17,14,S.lilacD,S.lilacL,10)}${heart(50,54,1.100)}`,
  choco:`${base(S.chocD)}<ellipse cx="50" cy="74" rx="44" ry="9" fill="${S.choc}"/><path d="M50 54V14" stroke="${S.wafD}" stroke-width="4" stroke-linecap="round"/><path d="M53 14q24 10 28 32-14 5-28 2z" fill="#fff" stroke="${S.soft}" stroke-width="2"/><path d="M47 20q-18 8-22 26 12 4 22 2z" fill="${S.soft}"/>${heart(65,38,.8)}<path d="M12 52h76q-4 20-16 21H28q-12-1-16-21z" fill="${S.waf}"/><path d="M18 62h64M28 53l6 19M42 53l3 19M58 53l-3 19M72 53l-6 19" stroke="${S.wafD}" stroke-width="2"/><rect x="9" y="49" width="82" height="6" rx="3" fill="${S.wafD}"/><path d="M8 74q7-5 14 0t14 0 14 0 14 0 14 0 14 0" fill="none" stroke="${S.chocL}" stroke-width="3" stroke-linecap="round"/>`,
  cotton:`${base('#bfe6cf')}<path d="M22 40h6l1 38h-8zM74 44h6l1 34h-8zM47 40h7l2 38H45z" fill="#fff" stroke="#ecd9e6" stroke-width="1"/>${puff(24,34,18,'#bfe3fa','#fff')}${puff(77,38,17,'#d6cbf9','#fff')}${puff(50,26,25,S.soft,'#fff')}${eye(43,27,.7)}${eye(57,27,.7)}${cheek(37,34,4)}${cheek(63,34,4)}${smile(50,33,8)}`,
  bakery:`${base(S.waf)}<rect x="16" y="54" width="68" height="23" rx="5" fill="${S.pink}"/><path d="M16 56q0-4 4-4h60q4 0 4 4-4 9-9 1-4 8-9 0-4 10-9 0-4 7-8 0-4 10-9 0-4 8-9 0-5 8-9 0-4 6-6-1z" fill="#fff"/><rect x="27" y="33" width="46" height="21" rx="5" fill="#ffe9a8"/><path d="M27 35q0-4 4-4h38q4 0 4 4-4 8-8 1-4 8-8 0-4 9-8 0-4 8-8 0-4 8-7 0-5 6-7-1z" fill="${S.soft}"/><rect x="37" y="15" width="26" height="18" rx="4" fill="#bdeed8"/><path d="M37 17q0-3 3-3h20q3 0 3 3-3 7-7 1-3 7-6 0-4 7-7 0-3 5-6-1z" fill="#fff"/><circle cx="50" cy="8" r="6" fill="#ff6b7d"/><path d="M50 4q0-3 6-3" fill="none" stroke="${S.mintD}" stroke-width="2" stroke-linecap="round"/>${heart(50,69,.6,'#fff')}${heart(30,69,.5,'#fff')}${heart(70,69,.5,'#fff')}`,
  jellytrain:`${base(S.lilac)}<path d="M4 74h92" stroke="#fff" stroke-width="3"/><path d="M10 72V44q0-8 8-8h12V20h22q5 0 5 5v47z" fill="${S.rose}"/><path d="M35 26h16v15H35z" fill="#fff6e2"/><path d="M16 36V22h-5l4-7h12l4 7h-5v14z" fill="${S.yel}"/>${eye(20,52,.8)}${cheek(28,60,4)}${smile(20,61,8)}<path d="M55 64h10" stroke="${S.wafD}" stroke-width="4"/><path d="M62 46h32l-3 26H65z" fill="${S.mint}"/><path d="M60 43h36v6H60z" fill="#d9f6e9"/><g transform="translate(78 30) scale(.5)"><g fill="#ffb06b"><circle cx="-13" cy="-14" r="8"/><circle cx="13" cy="-14" r="8"/><circle r="21"/><path d="M-18 14h36v14h-36z"/></g>${eye(-8,-3,.9)}${eye(8,-3,.9)}${smile(0,6,10)}</g><g fill="${S.lilacD}"><circle cx="22" cy="74" r="8"/><circle cx="45" cy="74" r="8"/><circle cx="70" cy="74" r="6"/><circle cx="86" cy="74" r="6"/></g><g fill="#fff"><circle cx="22" cy="74" r="3"/><circle cx="45" cy="74" r="3"/><circle cx="70" cy="74" r="2.200"/><circle cx="86" cy="74" r="2.200"/></g>`,
  icecream:`${base('#ffe3a8')}<path d="M10 78q-4-24 16-30 0-20 16-28 8-10 16 0 16 8 16 28 20 6 16 30z" fill="${S.soft}"/><path d="M10 78q-4-24 16-30 12 9 24 1 14 9 24-1 20 6 16 30z" fill="#bdeed8"/><path d="M36 24q6-10 14-10t14 10q8 8 4 14-6 4-9-2-4 12-10 1-6 9-10-1-5 7-9 0-2-6 6-12z" fill="${S.choc}"/><circle cx="50" cy="10" r="6.500" fill="#ff6b7d"/><path d="M50 5q0-4 6-4" fill="none" stroke="${S.mintD}" stroke-width="2.200" stroke-linecap="round"/>${eye(41,59,.9)}${eye(59,59,.9)}${cheek(32,66,5)}${cheek(68,66,5)}${smile(50,66,9)}<g stroke-width="3" stroke-linecap="round"><path d="M20 62l4 3M80 64l4-3" stroke="${S.rose}"/><path d="M34 42l4 2M68 43l3-3" stroke="${S.yel}"/></g>`,
  snowvil:`${base('#d3e6f6')}<path d="M18 78V46h42v32z" fill="#ffc9b0"/><path d="M10 48L39 18l29 30q-4 8-9 2-5 8-10 0-5 8-10 0-6 8-10 0-6 7-10 0-6 5-9-2z" fill="#fff" stroke="#cfe2f3" stroke-width="2" stroke-linejoin="round"/><path d="M33 78V65a6 6 0 0 1 12 0v13z" fill="${S.wafD}"/><rect x="21" y="56" width="9" height="9" rx="2" fill="#ffe08a"/><rect x="48" y="56" width="9" height="9" rx="2" fill="#ffe08a"/><path d="M50 26v-14h8v22z" fill="#e8a48a"/><path d="M48 13q0-4 6-4t6 4z" fill="#fff" stroke="#cfe2f3" stroke-width="1"/>${pine(80,55,1.050)}`,
  icelake:`${base('#d3e6f6')}<ellipse cx="50" cy="72" rx="43" ry="10" fill="${S.iceD}"/><ellipse cx="50" cy="70" rx="43" ry="10" fill="${S.ice}" stroke="#fff" stroke-width="2.500"/><path d="M20 70l10-4M70 76l12-5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${pine(18,42,.95)}${pine(84,40,.8)}<g transform="translate(52 62)"><path d="M-16-42h19l2 17q18 2 18 14v7h-39z" fill="${S.pink}"/><path d="M-18-45h23v9h-23z" fill="#fff" stroke="${S.soft}" stroke-width="1.500"/><path d="M6-24l-6 4M10-20l-6 4" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><path d="M-12-4v7M14-4v7" stroke="#8aa6c8" stroke-width="4"/><path d="M-20 5h40q7 0 6-7" fill="none" stroke="#8aa6c8" stroke-width="4" stroke-linecap="round"/></g>`,
  igloo:`${base('#d3e6f6')}<path d="M8 76q0-56 40-56t40 56z" fill="${S.ice}" stroke="${S.iceD}" stroke-width="3" stroke-linejoin="round"/><path d="M12 56h72M20 38h56M48 20v18M32 38v18M64 38v18" stroke="${S.iceD}" stroke-width="2.500"/><path d="M22 77V62a16 17 0 0 1 32 0v15z" fill="#fff" stroke="${S.iceD}" stroke-width="3"/><path d="M28 77V63a10 11 0 0 1 20 0v14z" fill="#8fb4dc"/><path d="M48 20V6" stroke="${S.wafD}" stroke-width="3" stroke-linecap="round"/><path d="M49 4l14 5-14 5z" fill="${S.rose}"/>${penguin(76,78,.86)}`,
  crystal:`${base('#bccbee')}<path d="M6 78Q2 42 24 26 38 8 60 14q26 6 32 32 6 16 2 32z" fill="#8ea6dc"/><path d="M18 78q-4-46 32-48 36 2 32 48z" fill="#5a70ae"/>${crys(33,78,15,34,'#ffd0e6','#ffa9d0')}${crys(67,78,15,32,'#c4f3e2','#93dfc3')}${crys(50,79,20,48,'#bfeaf7','#8fd3ea')}<path d="M44 70V52" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>${spark(26,34,.8)}${spark(74,36,.7)}`,
  slope:`${base('#d3e6f6')}<path d="M6 78V30q14-10 26 0 14 26 60 36 6 4 2 12z" fill="#fff" stroke="#cfe2f3" stroke-width="2.500" stroke-linejoin="round"/><path d="M14 52q14 4 26 14M14 66q12 0 20 6" fill="none" stroke="#dcebf8" stroke-width="3" stroke-linecap="round"/>${[[16,30,S.rose],[84,64,S.yel]].map(([x,y,c])=>`<path d="M${x} ${y}V${y-24}" stroke="${S.wafD}" stroke-width="3" stroke-linecap="round"/><path d="M${x+1} ${y-25}l15 5-15 6z" fill="${c}"/>`).join('')}<g transform="translate(51 49) rotate(31)"><path d="M-14-4v8M12-4v8" stroke="${S.wafD}" stroke-width="3.500"/><path d="M-20 5h36q9 0 7-12" fill="none" stroke="${S.lilacD}" stroke-width="4" stroke-linecap="round"/><rect x="-19" y="-9" width="36" height="7" rx="3.500" fill="${S.rose}"/></g>`,
  icecastle:`${base('#d3e6f6')}<path d="M14 78V40h16v38zM70 78V40h16v38z" fill="${S.iceM}"/><path d="M30 78V50h40v28z" fill="${S.ice}"/><path d="M36 60V32h28v28z" fill="${S.iceM}"/><path d="M10 42l12-28 12 28zM66 42l12-28 12 28z" fill="${S.lilac}"/><path d="M32 34L50 2l18 32z" fill="${S.lilacD}"/><path d="M22 14l-4 10h8zM78 14l-4 10h8zM50 2l-6 11h12z" fill="#fff"/><path d="M30 50h40v4q-3 8-5 0-3 10-6 0-3 7-6 0-3 11-6 0-3 7-6 0-3 10-6 0-3 6-5 0z" fill="#fff"/><path d="M41 78V68a9 9 0 0 1 18 0v10z" fill="#7da7dc"/><g fill="#fff"><path d="M19 58v-6a3 3 0 0 1 6 0v6zM75 58v-6a3 3 0 0 1 6 0v6zM46 46v-6a4 4 0 0 1 8 0v6z"/></g>${spark(8,30,.7,S.iceD)}${spark(92,28,.7,S.iceD)}`
};
