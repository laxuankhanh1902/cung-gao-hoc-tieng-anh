// Phòng của Gạo và phòng của Bắp, khung 360 x 420. Nền vẽ rộng hơn khung để không hở mép.
import {svg,kid,roomItem,dinoAt,heart,flower} from './kids.js';
import {cat} from './art.js';
import {ROOM_PUT2} from './gifts2.js';

const glow='<g class="glow"><circle cy="2" r="62" fill="#fff2b8" opacity=".55"/></g>';
const table=c=>`<path d="M-34 50h68v8h-68zM-26 58h7v44h-7zM19 58h7v44h-7z" fill="${c}"/>`;
const pet=(who,x,y,bow,cls)=>`<g class="bob ${cls}"><g transform="translate(${x} ${y}) scale(.43)"><g class="meo">${cat(who,{bow})}</g></g></g>`;
const people=(who,wear,bed,bow)=>`
  <g class="bob"><g transform="translate(52 130) scale(.57)">${kid(who,{wear})}</g></g>
  ${bed?`<g transform="translate(43 395) scale(.86)">${bed}</g>`:''}
  ${pet('vang',-6,254,bow,'b2')}${pet('mimi',264,250,bow,'')}${pet('cun',188,270,bow,'b2')}`;
const dots=f=>Array.from({length:160},(_,i)=>f(-380+(i%20)*60+(Math.floor(i/20)%2)*30,228-Math.floor(i/20)*66,i)).join('');
const put=(on,id,x,y,s=1)=>on.includes(id)?`<g transform="translate(${x} ${y}) scale(${s})">${roomItem[id]}</g>`:'';
// Đồ chung của hai phòng, vẽ theo lớp: tuong, sau, truoc
const more=(who,on,lop)=>ROOM_PUT2.filter(r=>r.lop===lop).map(r=>put(on,r.id,...r[who])).join('');

const gaoRoom=({wear,on,bow})=>`
  <rect x="-400" y="-600" width="1160" height="910" fill="#ffd0e0"/>
  <g fill="#ffdeea">${dots((x,y)=>`<circle cx="${x}" cy="${y}" r="7"/>`)}</g>
  <path d="M-400 262h1160v50H-400z" fill="#fff"/><path d="M-400 268h1160" stroke="#ffc1d6" stroke-width="3"/>
  <path d="M-400 310h1160v160H-400z" fill="#f3b3bf"/><path d="M-400 342h1160M-400 380h1160" stroke="#e99fae" stroke-width="3"/>
  <rect x="116" y="30" width="128" height="120" rx="62" fill="#fff"/><rect x="125" y="39" width="110" height="102" rx="52" fill="#bfe0ff"/>
  <ellipse cx="180" cy="142" rx="48" ry="16" fill="#a5d9a0"/><path d="M126 60q40 6 62 34" fill="none" stroke="#9c6a5c" stroke-width="5" stroke-linecap="round"/>
  ${flower(140,62,1.1)}${flower(160,72,1.3)}${flower(180,88,1.1)}${flower(150,84,.8,'#ffc4d9')}
  <path d="M180 34v110M122 94h116" stroke="#fff" stroke-width="5"/>
  <path d="M100 26h160" stroke="#f7cf73" stroke-width="7" stroke-linecap="round"/><path d="M104 28q44 50 8 134-14 4-22 0 6-80 0-134zM256 28q-44 50-8 134 14 4 22 0-6-80 0-134z" fill="#ff8fb5"/>
  <g transform="translate(286 ${on.includes('dollhouse')?74:176})"><rect x="-6" y="40" width="86" height="8" rx="4" fill="#d99a72"/><rect x="0" y="6" width="12" height="34" rx="2" fill="#a693ea"/><rect x="14" y="0" width="12" height="40" rx="2" fill="#ffd86b"/><rect x="28" y="10" width="12" height="30" rx="2" fill="#ff6f9c"/><path d="M52 40q-4-24 10-24t10 24z" fill="#fff"/>${flower(62,8,1)}</g>
  ${more('gao',on,'tuong')}
  <ellipse cx="180" cy="386" rx="150" ry="28" fill="#fff"/><ellipse cx="180" cy="386" rx="128" ry="21" fill="#ffdeea"/>
  ${put(on,'dollhouse',290,318,1.05)}${put(on,'vanity',46,350)}
  <g transform="translate(46 246)">${on.includes('vanity')?'':table('#d99a72')}${on.includes('heartlamp')?glow+roomItem.heartlamp:''}</g>
  ${more('gao',on,'sau')}
  ${people('gao',wear,on.includes('catbed')?roomItem.catbed:'',bow)}
  ${more('gao',on,'truoc')}`;

const foot='<ellipse cy="3" rx="6" ry="5.500"/><circle cx="-6" cy="-5" r="2.600"/><circle cy="-7.500" r="2.600"/><circle cx="6" cy="-5" r="2.600"/>';
const shine=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10Q1.500-1.500 10 0 1.500 1.500 0 10-1.500 1.500-10 0-1.500-1.500 0-10z" fill="#ffe28a"/>`;
const car='<path d="M304 180v-9q0-4 5-4h6l6-9h14l7 9h5q5 0 5 5v8z" fill="#e8453f"/><path d="M318 167l5-6h9l5 6z" fill="#dff1ff"/><circle cx="315" cy="181" r="7" fill="#4a3a4a"/><circle cx="341" cy="181" r="7" fill="#4a3a4a"/><circle cx="315" cy="181" r="2.500" fill="#fff"/><circle cx="341" cy="181" r="2.500" fill="#fff"/>';
const bapRoom=({wear,on,bow})=>`
  <rect x="-400" y="-600" width="1200" height="910" fill="#bfe4f5"/>
  <g fill="#d3eefa">${dots((x,y,i)=>`<g transform="translate(${x} ${y}) rotate(${i%2?18:-18})">${foot}</g>`)}</g>
  <path d="M-400 262${'l15-13 15 13'.repeat(40)}v50H-400z" fill="#8fd0a5"/><path d="M-400 304h1200v8H-400z" fill="#fff"/>
  <path d="M-400 310h1200v160H-400z" fill="#e6c08e"/><path d="M-400 342h1200M-400 380h1200" stroke="#d6ab74" stroke-width="3"/>
  <circle cx="180" cy="90" r="66" fill="#fff"/><circle cx="180" cy="90" r="56" fill="#3b4f94"/><path d="M129 113a56 56 0 0 0 102 0q-24-14-48-4-28-12-54 4z" fill="#5aa67a"/>
  ${shine(150,62,.7)}${shine(222,78,.6)}${shine(140,94,.5)}${shine(166,46,.5)}<path d="M206 50a15 15 0 1 0 8 24 13 13 0 0 1-8-24z" fill="#ffe9a8"/><path d="M180 30v120M122 90h116" stroke="#fff" stroke-width="5"/>
  <path d="M42-600V66M318-600V34M88-600V24" stroke="#fff" stroke-width="2"/>
  <g transform="translate(42 88) rotate(-16)"><circle r="23" fill="#ffb06b"/><path d="M-21 8q21 8 42 0" fill="none" stroke="#f28f45" stroke-width="5" stroke-linecap="round"/><path d="M-22-4Q-44 0-36 7-20 15 0 15t36-8Q44 0 22-4" fill="none" stroke="#ffe28a" stroke-width="5" stroke-linecap="round"/></g>
  <circle cx="88" cy="34" r="11" fill="#b9a2ea"/><circle cx="85" cy="31" r="3" fill="#a088dc"/><circle cx="92" cy="38" r="2" fill="#a088dc"/>
  <circle cx="318" cy="52" r="19" fill="#5cb8d8"/><path d="M302 44q8-10 18-8 2 8-6 10-2 8-12 6zM322 54q10-4 14 2-2 10-12 12-6-6-2-14z" fill="#8fd68a"/>
  <path d="M250 188h108v9H250z" fill="#c98a55"/><path d="M262 197v14h7v-14zM340 197v14h7v-14z" fill="#b07442"/>
  <rect x="256" y="170" width="18" height="18" rx="3" fill="#ff7a59"/><rect x="275" y="170" width="18" height="18" rx="3" fill="#ffd23f"/><rect x="265" y="151" width="18" height="18" rx="3" fill="#4a86dc"/>${dinoAt(275,140,.55,'#4ba55c')}
  ${on.includes('rocket')?put(on,'rocket',326,188):car}
  ${on.includes('trainset')?`<path d="M-4 184h96v8H-4z" fill="#c98a55"/>${put(on,'trainset',46,183)}`:''}
  <ellipse cx="180" cy="386" rx="150" ry="28" fill="#6fbf86"/><ellipse cx="180" cy="386" rx="128" ry="21" fill="#a9e0b0"/>
  ${more('bap',on,'tuong')}
  ${put(on,'volcanotoy',292,322)}
  <g transform="translate(46 246)">${table('#c98a55')}${on.includes('dinolamp')?glow+roomItem.dinolamp:''}</g>
  ${more('bap',on,'sau')}
  ${people('bap',wear,on.includes('catbed2')?roomItem.catbed2:'',bow)}
  ${more('bap',on,'truoc')}`;

export function room(who,{wear,on,bow}={}){
  const o={wear:wear||{},on:on||[],bow:Array.isArray(bow)?bow:bow?['bow']:[]};
  return svg(360,420,who==='bap'?bapRoom(o):gaoRoom(o),'room',who==='bap'?'Phòng của bé Bắp':'Phòng của bé Gạo');
}
