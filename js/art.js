// Toàn bộ hình vẽ SVG của game.
import {C,nid,bowAt,svg,kid} from './kids.js';
import {dog,dogBack} from './dog.js';
import {petWear} from './petwear.js';
export {svg};

const catMouth={
  happy:`<path d="M110 168v5q-7 9-14 2M110 173q7 9 14 2" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
  sad:`<path d="M99 183q11-10 22 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
  think:`<path d="M103 179h14" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
  yay:`<path d="M97 172h26q-1 17-13 17t-13-17z" fill="#c43d62"/><path d="M103 184q7-5 14 0-3 5-7 5t-7-5z" fill="#ff9db0"/>`
};

// Mèo Hạt Tiêu (trắng cam) và Mimi (tam thể), khung 220 x 330
const FUR={
  vang:{base:'#f2a65a',dark:'#d9853b',body:'#fffaf4',ear:'#ffc3b0',muzzle:'#fffaf4',brow:C.ink,edge:'#eed9c6',paws:['#fffaf4','#fffaf4'],collar:'#ff6f9c'},
  mimi:{base:'#54403f',dark:'#3a2b2c',body:'#54403f',ear:'#b98a86',muzzle:'#f0dcc8',brow:'#f7e3c8',edge:'#3a2b2c',paws:['#f3c98b','#54403f'],collar:'#a693ea'}
};
const catEye=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="12.500" fill="#f6cf4f" stroke="${C.ink}" stroke-width="2.500"/><ellipse cx="${x}" cy="${y}" rx="6.500" ry="10" fill="${C.ink}"/><circle cx="${x+3}" cy="${y-4}" r="3.200" fill="#fff"/>`;
// Cả ba bạn thú: 'vang' là Hạt Tiêu, 'mimi', 'cun' là cún con. bow: danh sách món đồ đang mặc.
export function cat(who,{mood='happy',bow=[]}={}){
  const wear=petWear(who,bow||[]);
  if(who==='cun') return `<g class="cho">${dog({mood})}</g>${wear}`;
  const f=FUR[who], u=nid(), v=who==='vang';
  const patch=v?`<path d="M108 80q-2 44-28 70-16 32 10 62h40q26-30 10-62-26-26-28-70z" fill="#fffaf4"/><path d="M76 96l5 18M92 90l3 18M130 90l-4 18M146 96l-6 18" stroke="${f.dark}" stroke-width="5" stroke-linecap="round"/>`
    :`<path d="M30 80h52q8 30-12 48-20 10-44-2z" fill="#e39a4a"/><path d="M112 84q12 30 4 68" fill="none" stroke="#efac58" stroke-width="12" stroke-linecap="round"/><path d="M190 150q-26-6-38 14-6 24 12 44h36z" fill="#8d746c"/><path d="M150 84q20 6 24 24l14-8-10-26z" fill="#e39a4a"/>`;
  const body=v?`<path d="M150 200q28 40 14 100l-20 10q12-60-8-104z" fill="${f.base}"/><path d="M56 268q14 4 16 20l-18 8z" fill="${f.base}"/>`
    :`<path d="M54 236q26-6 34 18 2 24-18 34l-18-8z" fill="#e39a4a"/><path d="M132 206q30 10 34 46l-22 6q-16-20-12-52z" fill="#e39a4a"/><path d="M94 262q22-10 38 8 2 30-20 40-20-12-18-48z" fill="#8d746c"/>`;
  const eyes=mood==='yay'?`<path d="M68 149q11-14 22 0M130 149q11-14 22 0" fill="none" stroke="${f.brow}" stroke-width="5" stroke-linecap="round"/>`
    :mood==='think'?catEye(84,143)+catEye(144,143):catEye(79,146)+catEye(141,146)+(mood==='sad'?`<path d="M62 129l20-8M158 129l-20-8" stroke="${f.brow}" stroke-width="4" stroke-linecap="round"/>`:'');
  return `<ellipse cx="110" cy="318" rx="70" ry="9" fill="#d8668f" opacity=".25"/>
  <g class="duoi"><path d="M152 298q52 0 44-46-4-20-16-26" fill="none" stroke="${f.base}" stroke-width="19" stroke-linecap="round"/><path d="M186 288l-10-14M204 262l-18-3M196 236l-14 6" stroke="${v?f.dark:'#e39a4a'}" stroke-width="6" stroke-linecap="round"/></g>
  <clipPath id="than${u}"><path d="M110 190c40 0 58 40 56 78-2 32-24 46-56 46s-54-14-56-46c-2-38 16-78 56-78z"/></clipPath>
  <path d="M110 190c40 0 58 40 56 78-2 32-24 46-56 46s-54-14-56-46c-2-38 16-78 56-78z" fill="${f.body}" stroke="${f.edge}" stroke-width="2.500"/><g clip-path="url(#than${u})">${body}</g>
  <ellipse cx="80" cy="309" rx="23" ry="12" fill="${f.paws[0]}" stroke="${f.edge}" stroke-width="2.500"/><ellipse cx="140" cy="309" rx="23" ry="12" fill="${f.paws[1]}" stroke="${f.edge}" stroke-width="2.500"/>
  <g class="tay"><path d="M150 232q34-2 40-30 2-18-14-20-14 0-18 18l-14 14" fill="${v?'#fffaf4':'#e39a4a'}" stroke="${f.edge}" stroke-width="2.5"/></g>
  <g stroke="${f.base}" stroke-width="7" stroke-linejoin="round"><path d="M46 120L42 56l50 38zM174 120l4-64-50 38z" fill="${f.base}"/></g><path d="M54 104l-4-34 28 22zM166 104l4-34-28 22z" fill="${f.ear}"/>
  <clipPath id="dau${u}"><ellipse cx="110" cy="148" rx="74" ry="60"/></clipPath>
  <ellipse cx="110" cy="148" rx="74" ry="60" fill="${f.base}"/><g clip-path="url(#dau${u})">${patch}<ellipse cx="110" cy="176" rx="31" ry="23" fill="${f.muzzle}"/></g>
  <g class="mat">${eyes}</g>
  <ellipse cx="56" cy="170" rx="11" ry="7" fill="#ff7da3" opacity=".5"/><ellipse cx="164" cy="170" rx="11" ry="7" fill="#ff7da3" opacity=".5"/>
  <path d="M70 172l-34-6M70 180l-32 6M150 172l34-6M150 180l32 6" stroke="${v?'#c9a78c':'#fff3e2'}" stroke-width="2.500" stroke-linecap="round"/>
  <path d="M102 160h16l-8 9z" fill="#f08a9c"/>${catMouth[mood]}
  <path d="M72 204q38 18 76 0" fill="none" stroke="${f.collar}" stroke-width="9" stroke-linecap="round"/><circle cx="110" cy="217" r="9" fill="#ffd45c" stroke="#d9a32c" stroke-width="2"/><path d="M110 217v6" stroke="#8a6210" stroke-width="2.500" stroke-linecap="round"/>
  ${wear}`;
}
export const catSvg=(who,o={},cls='')=>svg(220,330,cat(who,o),cls,{vang:'Mèo Hạt Tiêu',mimi:'Mèo Mimi',cun:'Mimi cún'}[who]);
// Mèo quay lưng, để hích mông
export const catBack=who=>{
  if(who==='cun') return svg(220,330,dogBack());
  const f=FUR[who], v=who==='vang', p=v?f.dark:'#e39a4a';
  return svg(220,330,`<ellipse cx="110" cy="318" rx="70" ry="9" fill="#d8668f" opacity=".25"/>
  <g stroke="${f.base}" stroke-width="7" stroke-linejoin="round"><path d="M50 116L44 52l50 38zM170 116l6-64-50 38z" fill="${f.base}"/></g>
  <ellipse cx="110" cy="140" rx="72" ry="58" fill="${f.base}"/><path d="M92 86l3 20M110 82v22M128 86l-3 20" stroke="${p}" stroke-width="6" stroke-linecap="round"/>
  <path d="M110 186c56 0 86 40 84 82-2 34-32 48-84 48s-82-14-84-48c-2-42 28-82 84-82z" fill="${v?f.base:f.body}" stroke="${f.edge}" stroke-width="2.5"/>
  ${v?'<ellipse cx="66" cy="270" rx="34" ry="36" fill="#fffaf4"/><ellipse cx="154" cy="270" rx="34" ry="36" fill="#fffaf4"/>':'<ellipse cx="64" cy="262" rx="28" ry="32" fill="#e39a4a"/><ellipse cx="156" cy="272" rx="30" ry="30" fill="#8d746c"/>'}
  <path d="M110 250v56" stroke="${f.edge}" stroke-width="5" stroke-linecap="round"/>
  <g class="duoi"><path d="M110 246q-6-46 26-60 22-6 24 16" fill="none" stroke="${f.base}" stroke-width="19" stroke-linecap="round"/><path d="M112 214l16 4M130 188l8 13" stroke="${p}" stroke-width="6" stroke-linecap="round"/></g>
  <ellipse cx="72" cy="311" rx="25" ry="12" fill="${f.paws[0]}" stroke="${f.edge}" stroke-width="2.5"/><ellipse cx="148" cy="311" rx="25" ry="12" fill="${f.paws[1]}" stroke="${f.edge}" stroke-width="2.5"/>`)};
export const catHead=(who,mood='happy')=>`<svg viewBox="26 40 168 176" aria-hidden="true">${cat(who,{mood})}</svg>`;

// Hộp pate, tâm ở (0,0), rộng 32
const canArt=`<path d="M-16-6v12q0 6 16 6t16-6V-6z" fill="#ff8fb5"/><path d="M-16-6v3q0 6 16 6t16-6v-3z" fill="#e5e1ee"/><ellipse cy="-6" rx="16" ry="5.500" fill="#f7f5fb" stroke="#c9c2d8" stroke-width="1.500"/><ellipse cy="-6" rx="10" ry="3" fill="#c98a6a"/><g fill="#fff"><circle cy="8" r="2.600"/><circle cx="-3.600" cy="4.800" r="1.400"/><circle cy="3.800" r="1.400"/><circle cx="3.600" cy="4.800" r="1.400"/></g>`;
export const canIcon=`<svg class="can" viewBox="-18 -14 36 28" aria-hidden="true">${canArt}</svg>`;

const heart=(x,y,s,c='#ff5f8f')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="${c}"/>`;
const flower=(x,y,s,c='#ff9dbd')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cy="-6" r="5"/><circle cx="5.700" cy="-1.900" r="5"/><circle cx="3.500" cy="4.900" r="5"/><circle cx="-3.500" cy="4.900" r="5"/><circle cx="-5.700" cy="-1.900" r="5"/><circle r="3.200" fill="#ffd86b"/></g>`;

// Cảnh nhiệm vụ, khung 360 x 200. Mỗi vật có trạng thái s0 (chưa làm), s1 (xong trắc nghiệm), s2 (xong ghép chữ).
const SPOT={ear:[54,84,1],eye:[79,146,.8],nose:[110,162,.6],mouth:[110,188,.6],hand:[178,200,1]};
const item=(i,inner,x1,y1,x2=x1,y2=y1)=>`<g class="thing s0" data-i="${i}" style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px">${inner}</g>`;

// Chỗ đúng của từng món trong nhà: [x lúc lộn xộn, y, x đúng chỗ, y, cỡ, độ nghiêng lúc lộn xộn]
const ROOM={window:[30,170,98,54,46,24],door:[122,44,30,111,72,-32],bed:[56,44,90,150,62,160],desk:[84,168,143,142,44,-24],chair:[224,32,136,176,34,150]};
const yarn=`<g fill="none" stroke="#ff5f8f" stroke-width="7" stroke-linecap="round"><path d="M40 128q60 34 142 4M36 160q70 40 148-8M54 236q50 34 112 4M56 262q54 30 110-6M58 214q46 60 106 66"/><path d="M160 268q60 30 40 44-30 14 26 6"/></g><g transform="translate(228 300)"><circle r="24" fill="#ff8fb5"/><path d="M-20-10q20 8 34 30M-10-20q20 12 30 36M-23 4q14 4 24 18M4-23q12 12 19 28" fill="none" stroke="#ff5f8f" stroke-width="4" stroke-linecap="round"/></g><path d="M84 92q-6-34 14-26 14-22 26 0 20-6 12 26" fill="none" stroke="#ff5f8f" stroke-width="7" stroke-linecap="round"/>`;

export const scenes={
  home(round,o){
    const boy=o.kid==='bap', wall=boy?['#d3eefa','#bfe4f5','#8fd0a5']:['#ffe3ec','#ffd0e0','#ff9dbd'], spot=(w,i)=>ROOM[w.en]??Object.values(ROOM)[i%5];
    return svg(360,200,`
      <rect width="360" height="200" fill="${wall[0]}"/><path d="${Array.from({length:10},(_,i)=>`M${i*40} 0h18v150h-18z`).join('')}" fill="${wall[1]}" opacity=".5"/>
      <path d="M0 146h360v54H0z" fill="#efc79a"/><path d="M0 164h360M0 182h360" stroke="#deb181" stroke-width="2"/><path d="M0 142h360v7H0z" fill="#fff"/>
      <ellipse cx="206" cy="184" rx="92" ry="13" fill="#fff"/><ellipse cx="206" cy="184" rx="80" ry="9.500" fill="${wall[2]}" opacity=".6"/>
      <rect x="180" y="22" width="44" height="40" rx="6" fill="#fff"/><rect x="185" y="27" width="34" height="30" rx="3" fill="${wall[2]}"/>${boy?`<path d="M202 32l3 7h8l-6 5 2 8-7-4-7 4 2-8-6-5h8z" fill="#ffd86b"/>`:heart(202,43,.9,"#fff")}
      <g transform="translate(160 82) scale(.36)"><g class="pal"><g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g><g class="yarn">${yarn}</g></g></g>
      <g transform="translate(256 34) scale(.36)">${kid(o.kid,{wear:o.wear})}</g>
      ${round.map((w,i)=>{const [x1,y1,x2,y2,k,turn]=spot(w,i); return item(i,`<g class="mess" style="--turn:${turn}deg"><image href="img/${w.img}" x="${-k/2}" y="${-k/2}" width="${k}" height="${k}"/></g>`,x1,y1,x2,y2)}).join('')}`,'scene house','Nhà mình');
  },
  clinic(round,o){
    return svg(360,200,`
      <rect width="360" height="200" fill="#e9e2ff"/><path d="M0 0h360v24H0z" fill="#d9cffb"/>
      <g fill="#fff"><rect x="18" y="44" width="66" height="84" rx="10"/></g><path d="M18 86h66" stroke="#d9cffb" stroke-width="4"/>
      <rect x="28" y="60" width="12" height="22" rx="4" fill="#ff9dbd"/><rect x="45" y="66" width="12" height="16" rx="4" fill="#8fd0c0"/><rect x="62" y="56" width="12" height="26" rx="4" fill="#ffd86b"/>
      <rect x="28" y="100" width="20" height="16" rx="4" fill="#c5b6f7"/>${heart(66,109,.9)}
      <path d="M0 176h360v24H0z" fill="#cabdf3"/>
      <g transform="translate(101 2) scale(.72)"><g class="pal"><g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g></g></g>
      <path d="M84 178q96-16 192 0v22H84z" fill="#fff"/><path d="M84 184q96-16 192 0" fill="none" stroke="#ff9dbd" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>
      <g transform="translate(256 34) scale(.36)">${kid(o.kid,{wear:o.wear,doctor:true})}</g>
      ${round.map((w,i)=>{const [x,y,k]=round.every(v=>SPOT[v.en])?SPOT[w.en]:Object.values(SPOT)[i%5]; return item(i,`<g transform="scale(${k})">
        <g class="ouch"><circle r="11" fill="#ff3f6c" opacity=".35"/><path d="M0-14v5M0 9v5M-14 0h5M9 0h5M-10-10l3 3M10-10l-3 3M-10 10l3-3M10 10l-3-3" stroke="#e8265a" stroke-width="2.500" stroke-linecap="round"/></g>
        <g class="heal"><rect x="-13" y="-6" width="26" height="12" rx="6" fill="#ffe0b8" stroke="#e9b57c" stroke-width="1.500" transform="rotate(-24)"/>${heart(0,1,.55)}</g></g>`,101+x*.72,2+y*.72)}).join('')}`,'scene clinic','Bệnh viện');
  },
  kitchen(round,o){
    const at=(n,cx,y)=>i=>{const top=Math.ceil(n/2), up=i<top, k=up?i:i-top, c=up?top:n-top; return [cx+(k-(c-1)/2)*27,up?y-20:y]};
    const b=at(round.length,136,140), p=at(round.length,234,146);
    return svg(360,200,`
      <rect width="360" height="200" fill="#ffe9d6"/>
      <g fill="#ffdcc0"><path d="M0 0h360v20H0zM0 60h360v3H0zM0 100h360v3H0z"/><path d="M60 20h3v40h-3zM180 20h3v40h-3zM300 20h3v40h-3zM120 63h3v37h-3zM240 63h3v37h-3z"/></g>
      <path d="M0 0q22 26 45 0 22 26 45 0 22 26 45 0 22 26 45 0 22 26 45 0 22 26 45 0 22 26 45 0 22 26 45 0z" fill="#ff9dbd"/>
      <rect x="112" y="40" width="136" height="7" rx="3" fill="#d99a72"/><path d="M126 40v-11h16v11zM150 40v-15h13v15z" fill="#fff"/><path d="M196 40q-2-16 12-16t12 16z" fill="#8fd0c0"/><rect x="172" y="28" width="14" height="12" rx="3" fill="#ffd86b"/>
      <g transform="translate(-6 28) scale(.35)">${kid(o.kid,{wear:o.wear})}</g>
      <g transform="translate(262 24) scale(.46)"><g class="pal"><g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g></g></g>
      <path d="M0 156h360v44H0z" fill="#ff8fb5"/><path d="M0 156h360v9H0z" fill="#ffb7cf"/><path d="M0 182h360" stroke="#ffb7cf" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>
      <path d="M92 132q44-62 88 0" fill="none" stroke="#b97b4e" stroke-width="6"/>
      <ellipse cx="234" cy="158" rx="50" ry="10" fill="#fff"/><ellipse cx="234" cy="156" rx="38" ry="6" fill="#ffe4ee"/>
      ${round.map((w,i)=>item(i,`<image href="img/${w.img}" x="-15" y="-15" width="30" height="30"/>`,...b(i),...p(i))).join('')}
      <path d="M84 140h104l-11 42q-41 10-82 0z" fill="#d99a72"/><path d="M88 152h96M92 166h88M110 141l5 43M136 141v45M162 141l-5 43" stroke="#b97b4e" stroke-width="3"/>`,'scene kitchen','Bếp nhà bà Ngoại');
  }
  ,forest(round,o){
    const rung=i=>172-i*17;
    return svg(360,200,`
      <rect width="360" height="200" fill="#d9f0ff"/><g fill="#fff"><ellipse cx="250" cy="34" rx="26" ry="9"/><ellipse cx="268" cy="27" rx="17" ry="9"/></g>
      <ellipse cx="290" cy="186" rx="170" ry="46" fill="#c4e8b8"/><path d="M0 166q180-18 360 0v34H0z" fill="#a9dca0"/>
      <path d="M52 176q14-50 8-110h30q-4 60 8 110z" fill="#b57f5f"/><path d="M78 106q60-14 150-6" fill="none" stroke="#b57f5f" stroke-width="10" stroke-linecap="round"/>
      <g fill="#7cc48a"><circle cx="30" cy="42" r="36"/><circle cx="78" cy="22" r="42"/><circle cx="120" cy="36" r="24"/><circle cx="64" cy="58" r="28"/></g>${flower(38,34,1)}${flower(82,18,1.200)}${flower(66,58,.9)}
      <path d="M176 98l-4 88M206 98l4 88" stroke="#e0a05c" stroke-width="5" stroke-linecap="round"/>
      <g class="down"><g transform="translate(118 6) scale(.29)"><g class="pal"><g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g></g></g></g>
      <g transform="translate(256 42) scale(.34)">${kid(o.kid,{wear:o.wear})}</g>
      ${round.map((w,i)=>item(i,`<g class="heal"><rect x="${i%2?-44:12}" y="-3" width="32" height="6" rx="3" fill="#e0a05c"/></g><image href="img/${w.img}" x="-14" y="-14" width="28" height="28"/>`,20+i*29,184,i%2?219:163,rung(i))).join('')}`,'scene forest','Mắc kẹt trên cây');
  },
  garden(round,o){
    const x=i=>28+i*(150/Math.max(1,round.length-1));
    return svg(360,200,`
      <rect width="360" height="200" fill="#ffe8f0"/><circle cx="44" cy="34" r="17" fill="#ffd86b"/><g fill="#fff"><ellipse cx="180" cy="34" rx="28" ry="9"/><ellipse cx="198" cy="27" rx="17" ry="9"/></g>
      <ellipse cx="120" cy="150" rx="260" ry="50" fill="#c4e8b8"/><path d="M0 150q180-16 360 0v50H0z" fill="#a9dca0"/>
      <g transform="translate(296 82) scale(.31)">${cat(o.who==='mimi'?'cun':'mimi',{bow:o.bow})}</g><g transform="translate(176 92) scale(.31)"><g class="pal"><g class="mood">${cat(o.who??'vang',{mood:'sad',bow:o.bow})}</g></g></g>
      <g transform="translate(222 40) scale(.33)">${kid(o.kid,{wear:o.wear})}</g>
      ${round.map((_,i)=>item(i,`<g transform="scale(1.050)">${canArt}</g>`,x(i),84,24+i*36,184)).join('')}
      ${round.map((_,i)=>`<g transform="translate(${x(i)} 122)"><g fill="#7cc48a"><circle cx="-12" cy="4" r="14"/><circle cx="12" cy="4" r="14"/><circle cy="-8" r="16"/></g>${flower(-9,-2,.9,['#ff8fb5','#a693ea','#ffb06b'][i%3])}${flower(9,4,.9,'#fff')}${flower(2,-15,.8,['#ffb06b','#ff8fb5','#a693ea'][i%3])}</g>`).join('')}`,'scene garden','Vườn nhà bà Nội');
  }
};

export const box=c=>svg(120,120,`<path d="M16 50h88v58q0 6-6 6H22q-6 0-6-6z" fill="${c[0]}"/><path d="M52 50h16v64H52z" fill="${c[1]}"/><g class="lid"><rect x="10" y="34" width="100" height="22" rx="6" fill="${c[0]}"/><rect x="52" y="34" width="16" height="22" fill="${c[1]}"/>${bowAt(60,30,.95,0,c[1])}</g>`);

// Địa điểm trên bản đồ, khung 100 x 84
const house=(wall,roof,extra)=>`<path d="M18 40h64v38q0 4-4 4H22q-4 0-4-4z" fill="${wall}"/><path d="M8 44L46 12q4-4 8 0l38 32q-4 6-10 4L50 22 18 48q-6 2-10-4z" fill="${roof}"/><path d="M18 46L50 20l32 26z" fill="${wall}"/><path d="M42 82V64q0-8 8-8t8 8v18z" fill="${roof}"/>${extra}`;
const tree=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0h6v18h-6z" fill="#a9705a"/><circle cy="-8" r="14" fill="${c}"/><circle cx="-10" cy="0" r="10" fill="${c}"/><circle cx="10" cy="0" r="10" fill="${c}"/></g>`;
export const place={
  home:house('#fff','#ff6f9c',heart(50,42,1)),
  clinic:house('#fff','#8d78e0',`<path d="M46 32h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="#ff5f8f"/>`),
  kitchen:house('#fff4dc','#ff9a5c',`<path d="M70 12h9v20l-9-8z" fill="#d9774a"/><path d="M74 6q-6-6 2-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M38 38h24v8q0 6-6 6H44q-6 0-6-6z" fill="#8a6ad0"/><path d="M36 38h28" stroke="#5c43a0" stroke-width="4" stroke-linecap="round"/>`),
  garden:house('#fff7e0','#6bb36a',`${flower(14,74,1.2,'#ff8fb5')}${flower(30,79,1,'#a693ea')}${flower(70,79,1,'#ffb06b')}${flower(86,74,1.2,'#ff8fb5')}`),
  forest:`${tree(88,46,1.5,'#5fb37a')}<g transform="translate(-6 0)">${house('#fff','#4f8fd0',heart(50,42,.9,'#ffb06b'))}</g>`,
  toys:`<ellipse cx="50" cy="78" rx="40" ry="6" fill="#ffc1d6"/><path d="M50 38L30 78M50 38l20 40" stroke="#8d78e0" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="38" r="29" fill="none" stroke="#ff6f9c" stroke-width="5"/><path d="M50 9v58M21 38h58M30 18l40 40M70 18L30 58" stroke="#ff9dbd" stroke-width="3"/>${[[50,9],[79,38],[50,67],[21,38],[30,18],[70,18],[70,58],[30,58]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${['#ffd86b','#4fb3c8','#a693ea','#ffb06b'][i%4]}"/>`).join('')}`,
  school:house('#ffe2ea','#c0506e',`<path d="M50 18V-2" stroke="#8a5a4a" stroke-width="3"/><path d="M51-2l18 6-18 6z" fill="#ffd86b"/><circle cx="50" cy="40" r="8" fill="#fff" stroke="#c0506e" stroke-width="3"/><path d="M50 36v4h4" fill="none" stroke="#c0506e" stroke-width="2"/>`),
  tea:house('#ffe9f0','#b98ad8',`<path d="M40 34h16v8q0 7-8 7t-8-7z" fill="#fff" stroke="#b98ad8" stroke-width="2"/><path d="M56 36q7 0 6 5t-7 4" fill="none" stroke="#b98ad8" stroke-width="2.5"/>`),
  stage:`<path d="M8 74h84v8H8z" fill="#a9705a"/><path d="M12 16h76v58H12z" fill="#5c3a72"/><path d="M12 16q20 30 6 58h-6zM88 16q-20 30-6 58h6z" fill="#ff5f8f"/><path d="M8 12h84v10q-10 10-21 0-10 10-21 0-10 10-21 0-10 10-21 0z" fill="#ff6f9c"/><path d="M50 36l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#ffd86b"/>`,
  newhouse:house('#fff','#f0a63c',bowAt(50,40,.6,0,'#ff6f9c'))
};
export const cherry=(x,y,s)=>tree(x,y,s,'#ffb3cd');
