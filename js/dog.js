// Cún con lông trắng xù, đuôi vàng. Cùng khung 220 x 330 và dáng ngồi với hai bạn mèo trong art.js.
import {C,nid} from './kids.js';

const F={fur:'#fffdf9',shade:'#f3e6d8',edge:'#e6d2bd',gold:'#f0b64e',goldD:'#d9952f',goldL:'#ffd98a',collar:'#5fbdf0',collarD:'#3f9fd6'};
const EDGE=`stroke="${F.edge}" stroke-width="2.500" stroke-linejoin="round"`;
// Viền lông xù: các cung tròn nối nhau quanh hình bầu dục
const fluff=(cx,cy,rx,ry,n,k=.72,a0=0)=>{
  const p=Array.from({length:n},(_,i)=>{const a=a0+i*2*Math.PI/n;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)];});
  return `M${p[0].map(v=>v.toFixed(1)).join(' ')}`+p.map((q,i)=>{const b=p[(i+1)%n],r=(Math.hypot(b[0]-q[0],b[1]-q[1])*k).toFixed(1);return `A${r} ${r} 0 0 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;}).join('')+'z';
};
const bone=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7-4a5 5 0 1 0-6 4 5 5 0 1 0 6 4H7a5 5 0 1 0 6-4 5 5 0 1 0-6-4z" fill="${c}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/></g>`;
const eye=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="11.500" ry="13" fill="${C.ink}"/><circle cx="${x+4}" cy="${y-5}" r="4.200" fill="#fff"/><circle cx="${x-4}" cy="${y+5}" r="2.200" fill="#fff"/>`;
const smile=`<path d="M110 173v5q-9 11-18 2M110 178q9 11 18 2" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const mouth={
  happy:`<path d="M102 183q8 3 16 0v9q0 8-8 8t-8-8z" fill="#ff8fa6"/><path d="M110 185v7" stroke="#e56a87" stroke-width="2" stroke-linecap="round"/>${smile}`,
  sad:`<path d="M110 173v6M99 188q11-11 22 0" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
  think:`<path d="M110 173v7M101 183q10 1 18-4" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
  yay:`<path d="M93 178q17 7 34 0-1 20-17 20t-17-20z" fill="#c43d62"/><path d="M101 189q9-6 18 0v7q0 9-9 9t-9-9z" fill="#ff9db0"/><path d="M110 191v7" stroke="#e56a87" stroke-width="2" stroke-linecap="round"/>`
};
const paw=(x,y,rx=24)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="12.500" fill="${F.fur}" ${EDGE}/><path d="M${x-7} ${y+3}v6M${x+7} ${y+3}v6" stroke="${F.edge}" stroke-width="2.500" stroke-linecap="round"/>`;
const BODY='M110 190c40 0 58 40 56 78-2 32-24 46-56 46s-54-14-56-46c-2-38 16-78 56-78z';

export function dog({mood='happy'}={}){
  const u=nid(), m=mouth[mood]?mood:'happy';
  const eyes=m==='yay'?`<path d="M67 149q12-15 24 0M129 149q12-15 24 0" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`
    :m==='think'?eye(84,142)+eye(146,142)+`<path d="M70 121q10-7 20-3M136 116q11-5 20 3" fill="none" stroke="${F.goldD}" stroke-width="4" stroke-linecap="round"/>`
    :eye(79,146)+eye(141,146)+(m==='sad'?`<path d="M62 128l20-9M158 128l-20-9" stroke="${F.goldD}" stroke-width="4" stroke-linecap="round"/>`:'');
  const ear=`<path d="M58 98C36 84 18 104 15 134c-3 28 2 52 17 55 17 3 25-20 29-42 3-18 7-34-3-49z" fill="${F.gold}" stroke="${F.goldD}" stroke-width="2.500" stroke-linejoin="round"/><path d="M46 106c-12 2-18 18-19 34-1 14 1 28 7 30" fill="none" stroke="${F.goldL}" stroke-width="7" stroke-linecap="round"/>`;
  return `<ellipse cx="110" cy="318" rx="70" ry="9" fill="#d8668f" opacity=".25"/>
  <g class="duoi"><path d="M150 304c34 4 62-14 60-48-1-22-12-38-24-42-3 7-2 11 0 16-7-3-12-2-16 2 6 4 9 9 9 15-7 0-11 3-13 8 7 2 9 7 6 13-4 8-14 10-24 10z" fill="${F.gold}" stroke="${F.goldD}" stroke-width="2.500" stroke-linejoin="round"/><path d="M164 292c20-2 32-16 31-36" fill="none" stroke="${F.goldL}" stroke-width="7" stroke-linecap="round"/></g>
  <clipPath id="cun${u}"><path d="${BODY}"/></clipPath>
  <path d="${BODY}" fill="${F.fur}" ${EDGE}/><g clip-path="url(#cun${u})"><path d="M54 262q22 6 24 50H50zM166 262q-22 6-24 50h28z" fill="${F.shade}"/></g>
  <path d="M84 236q6 10 13 4 5 12 13 5 8 7 13-5 7 6 13-4" fill="none" ${EDGE} stroke-linecap="round"/>
  ${paw(80,308)}${paw(140,308)}
  <g class="tay"><path d="M150 232q34-2 40-30 2-18-14-20-14 0-18 18l-14 14" fill="${F.fur}" ${EDGE}/></g>
  <path d="${fluff(110,148,72,58,18)}" fill="${F.fur}" ${EDGE}/>
  <path d="M92 98q-2-18 10-22-1 6 3 9 3-12 14-13-3 7 1 11 7-5 13-1-7 5-6 16" fill="${F.fur}" ${EDGE} stroke-linecap="round"/><ellipse cx="111" cy="102" rx="21" ry="8" fill="${F.fur}"/>
  ${ear}<g transform="translate(220 0) scale(-1 1)">${ear}</g>
  <ellipse cx="110" cy="179" rx="35" ry="23" fill="${F.shade}"/>
  <g class="mat">${eyes}</g>
  <ellipse cx="62" cy="174" rx="11" ry="7" fill="#ff7da3" opacity=".45"/><ellipse cx="158" cy="174" rx="11" ry="7" fill="#ff7da3" opacity=".45"/>
  ${mouth[m]}<path d="M110 157c10 0 15 3 15 8 0 6-8 11-15 11s-15-5-15-11c0-5 5-8 15-8z" fill="${C.ink}"/><ellipse cx="105" cy="162" rx="5" ry="2.400" fill="#fff" opacity=".75"/>
  <path d="M72 205q38 18 76 0" fill="none" stroke="${F.collar}" stroke-width="9" stroke-linecap="round"/><circle cx="110" cy="217" r="3.500" fill="${F.collarD}"/>${bone(110,226,1.05,'#ffd45c','#d9a32c')}`;
}

// Cún quay lưng, để hích mông
export function dogBack(){
  const ear=`<path d="M56 96C34 84 18 104 15 132c-3 26 2 48 16 51 16 3 24-18 28-40 3-18 7-32-3-47z" fill="${F.gold}" stroke="${F.goldD}" stroke-width="2.500" stroke-linejoin="round"/>`;
  return `<ellipse cx="110" cy="318" rx="70" ry="9" fill="#d8668f" opacity=".25"/>
  <path d="${fluff(110,140,71,57,18)}" fill="${F.fur}" ${EDGE}/>${ear}<g transform="translate(220 0) scale(-1 1)">${ear}</g>
  <path d="M96 98q4 9 9 2 4 10 10 0 5 7 9-2" fill="none" ${EDGE} stroke-linecap="round"/>
  <path d="M110 186c56 0 86 40 84 82-2 34-32 48-84 48s-82-14-84-48c-2-42 28-82 84-82z" fill="${F.fur}" ${EDGE}/>
  <path d="M66 198q44 18 88 0" fill="none" stroke="${F.collar}" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="66" cy="272" rx="34" ry="35" fill="${F.shade}"/><ellipse cx="154" cy="272" rx="34" ry="35" fill="${F.shade}"/>
  <path d="M110 256v50" stroke="${F.edge}" stroke-width="5" stroke-linecap="round"/>
  <g class="duoi"><path d="M98 250c-10-34 2-68 32-78 26-8 48 4 50 24-7-4-13-3-17 1 5 3 7 8 6 14-6-4-12-3-16 1 4 4 5 9 3 14-6-2-11 0-14 4-4 6-6 13-10 20-7 12-29 12-34 0z" fill="${F.gold}" stroke="${F.goldD}" stroke-width="2.500" stroke-linejoin="round"/><path d="M111 240c-4-26 6-46 26-52" fill="none" stroke="${F.goldL}" stroke-width="8" stroke-linecap="round"/></g>
  ${paw(72,310,26)}${paw(148,310,26)}`;
}
