// Đồ của Mimi, Hạt Tiêu và Cún. Vẽ đè lên bạn nhỏ đã vẽ xong, khung 220 x 330.
import {bowAt} from './kids.js';
import {PETWEAR2} from './gifts2.js';

const flip=s=>s+`<g transform="translate(220 0) scale(-1 1)">${s}</g>`;
const GOLD='fill="#ffd45c" stroke="#d9a32c" stroke-width="2.500" stroke-linejoin="round"';
const dots=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1))).join('');
// Điểm trên đường vòng cổ M72 204 q38 18 76 0
const onNeck=t=>[(72+76*t).toFixed(1),(204+36*t*(1-t)).toFixed(1)];

const crown=`<path d="M78 96l-6-36 20 15 18-29 18 29 20-15-6 36q-32 9-64 0z" ${GOLD}/><path d="M80 88q30 9 60 0" fill="none" stroke="#fff1b8" stroke-width="4" stroke-linecap="round"/>
  <circle cx="72" cy="59" r="5" fill="#ff8fb8"/><circle cx="110" cy="45" r="6" fill="#ff8fb8"/><circle cx="148" cy="59" r="5" fill="#ff8fb8"/><path d="M110 67l8 9-8 10-8-10z" fill="#ff5f95"/><circle cx="89" cy="81" r="3.500" fill="#a693ea"/><circle cx="131" cy="81" r="3.500" fill="#a693ea"/>`;

const tutu=`<path d="M66 246q-26 18-36 42 8 10 18 3 6 11 18 4 8 10 20 3 10 9 24 1 14 8 24-1 12 7 20-3 12 7 18-4 10 7 18-3-10-24-36-42z" fill="#ffc2da" stroke="#f090b6" stroke-width="2.500" stroke-linejoin="round"/>
  <path d="M66 244q-18 14-24 32 8 8 16 2 7 9 17 3 8 8 18 2 8 7 17 0 9 7 17 0 10 6 18-2 10 6 17-3 8 6 16-2-6-18-24-32z" fill="#ffdcea"/>
  <path d="M78 256l-12 20M96 260l-4 20M124 260l4 20M142 256l12 20" stroke="#f7a9c8" stroke-width="2.500" stroke-linecap="round"/>
  <path d="M59 240q51 18 102 0l2 12q-53 18-106 0z" fill="#f0719f"/>${bowAt(110,255,.62,0,'#e83e7c')}
  <circle cx="56" cy="277" r="2.600" fill="#fff"/><circle cx="82" cy="282" r="2.600" fill="#fff"/><circle cx="138" cy="282" r="2.600" fill="#fff"/><circle cx="164" cy="277" r="2.600" fill="#fff"/>`;

const pearls=dots(11,(i,t)=>{const [x,y]=onNeck(t);return `<circle cx="${x}" cy="${y}" r="5.600" fill="#fffaf6" stroke="#dcc3d3" stroke-width="1.800"/><circle cx="${(x-1.6).toFixed(1)}" cy="${(y-1.8).toFixed(1)}" r="1.500" fill="#fff"/>`;})
  +`<path d="M110 236c-12-8-15-13-15-18 0-9 11-11 15-3 4-8 15-6 15 3 0 5-3 10-15 18z" fill="#ff7fab" stroke="#e0517f" stroke-width="2.200" stroke-linejoin="round"/><path d="M101 216q1-4 5-3" fill="none" stroke="#ffd9e6" stroke-width="2.500" stroke-linecap="round"/>`;

const pirate=`<path d="M46 101c4-20 14-30 24-40 12-13 26-21 40-21s28 8 40 21c10 10 20 20 24 40-20-10-42-14-64-14s-44 4-64 14z" fill="#4d4568" stroke="#38314f" stroke-width="2.500" stroke-linejoin="round"/>
  <path d="M47 101q63-27 126 0" fill="none" stroke="#ffd45c" stroke-width="6" stroke-linecap="round"/>
  <g transform="translate(110 66)" fill="#fffaf4"><ellipse cy="5" rx="9" ry="7.500"/><circle cx="-11" cy="-2" r="4"/><circle cx="-4" cy="-8" r="4.200"/><circle cx="4" cy="-8" r="4.200"/><circle cx="11" cy="-2" r="4"/></g>`;

const capeSide=`<path d="M66 214C44 232 28 268 22 300q9 7 17 0 7 8 17 1 8 5 14-1-14-14-16-34c-1-18 4-36 12-52z" fill="#e2495b" stroke="#c23549" stroke-width="2.500" stroke-linejoin="round"/><path d="M52 242q-12 24-15 48" fill="none" stroke="#f47a86" stroke-width="4" stroke-linecap="round"/>`;
const capeRight=`<path d="M160 232c16 14 31 42 38 68q-9 7-17 0-7 8-17 1-8 5-14-1 14-14 16-34c1-13-2-24-6-34z" fill="#e2495b" stroke="#c23549" stroke-width="2.500" stroke-linejoin="round"/><path d="M172 256q8 16 11 34" fill="none" stroke="#f47a86" stroke-width="4" stroke-linecap="round"/>`;
const star=(x,y,r)=>`<path d="M${Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;return `${(x+q*Math.cos(a)).toFixed(1)} ${(y+q*Math.sin(a)).toFixed(1)}`;}).join('L')}z" ${GOLD}/>`;
const cape=capeSide+capeRight+`<path d="M68 199q42 20 84 0l3 13q-20 15-45 15t-45-15z" fill="#e2495b" stroke="#c23549" stroke-width="2.500" stroke-linejoin="round"/>${star(110,220,12)}`;
const capeIcon=`<path d="M82 200q28 12 56 0c22 26 38 64 44 100q-12 9-24 0-12 10-24 1-12 9-24 0-12 9-24-1-12 9-24 0-12 9-24 0c6-36 22-74 44-100z" fill="#e2495b" stroke="#c23549" stroke-width="3" stroke-linejoin="round"/><path d="M80 236q-14 26-18 52M110 240v50M140 236q14 26 18 52" fill="none" stroke="#f47a86" stroke-width="5" stroke-linecap="round"/><path d="M80 201q30 16 60 0" fill="none" stroke="#c23549" stroke-width="11" stroke-linecap="round"/>${star(110,212,15)}`;

const tie=`<path d="M110 215C96 199 78 199 76 204q-4 12 0 24c2 5 20 4 34-13 14 17 32 18 34 13q4-12 0-24c-2-5-20-5-34 11z" fill="#3f9fd6" stroke="#2c7fb3" stroke-width="2.500" stroke-linejoin="round"/>
  <g fill="#fff"><circle cx="85" cy="209" r="2.800"/><circle cx="84" cy="221" r="2.800"/><circle cx="95" cy="215" r="2.800"/><circle cx="135" cy="209" r="2.800"/><circle cx="136" cy="221" r="2.800"/><circle cx="125" cy="215" r="2.800"/></g><rect x="102" y="206" width="16" height="18" rx="6" fill="#ffd45c" stroke="#d9a32c" stroke-width="2.500"/>`;

const lens=`<path d="M55 130q25-7 46 1 4 2 3 10-2 25-24 25-23 0-27-26-1-8 2-10z" fill="#3c3357" fill-opacity=".86" stroke="#ff6f9c" stroke-width="5" stroke-linejoin="round"/><path d="M64 139l-3 9M75 138l-7 18" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
const glasses=`<path d="M54 135l-15-5M166 135l15-5" stroke="#ff6f9c" stroke-width="5" stroke-linecap="round"/><path d="M103 138q7-6 14 0" fill="none" stroke="#ff6f9c" stroke-width="5" stroke-linecap="round"/>${lens}<g transform="translate(62 0)">${lens}</g>`;

const deer=`<path d="M56 102c0-38 24-60 54-60s54 22 54 60q-54-20-108 0z" fill="#c78d57" stroke="#9c6636" stroke-width="2.500" stroke-linejoin="round"/>
  <path d="M110 42q-22 18-24 49M110 42q22 18 24 49M64 74q46-18 92 0" fill="none" stroke="#e6b98a" stroke-width="4" stroke-linecap="round"/><path d="M110 42v46" stroke="#9c6636" stroke-width="2.500"/>
  <path d="M48 106q-3-12 12-17 50-14 100 0 15 5 12 17-62-22-124 0z" fill="#a96f3d" stroke="#85522a" stroke-width="2.500" stroke-linejoin="round"/>${bowAt(110,42,.6,0,'#d9574f')}`;

const scarf=`<g transform="translate(0 60) scale(1 .72)"><path d="M94 214l-7 50 9 4 4-5 6 7 5-6 7 5 5-6 7 1 1-50z" fill="#f0584f" stroke="#c93f3a" stroke-width="2.500" stroke-linejoin="round"/><path d="M93 236l36 3M90 251l38 3" stroke="#ffe08a" stroke-width="7"/></g>
  <path d="M66 198q44 20 88 0 7 9 2 18-46 24-92 0-5-9 2-18z" fill="#f0584f" stroke="#c93f3a" stroke-width="2.500" stroke-linejoin="round"/><path d="M80 206l-3 15M140 206l3 15" stroke="#ffe08a" stroke-width="6"/>
  <rect x="94" y="203" width="33" height="27" rx="10" fill="#ff7a6c" stroke="#c93f3a" stroke-width="2.500"/>`;

const wing=`<path d="M62 228C48 208 26 198 6 204c-3 8 1 15 7 18-7 2-9 9-6 15 3 5 8 7 13 7-5 4-5 10-1 14 5 5 12 5 17 2-1 6 3 10 9 10 7 0 11-5 13-11z" fill="#eaf6ff" stroke="#9fcdec" stroke-width="2.500" stroke-linejoin="round"/><path d="M16 213q22 0 36 18M20 236q16-3 30 4M32 254q10-5 20-4" fill="none" stroke="#bfe0f5" stroke-width="3.500" stroke-linecap="round"/>`;
const wings=flip(`<g transform="translate(0 32)">${wing}</g>`)+`<path d="M60 254q50 22 100 0" fill="none" stroke="#7cc4ee" stroke-width="7" stroke-linecap="round"/>${star(110,265,11)}`;
const wingsIcon=flip(`<g transform="translate(38 0)">${wing}</g>`)+star(110,236,15);

const goldBone=`<path d="M72 205q38 18 76 0" fill="none" stroke="#d9a32c" stroke-width="12" stroke-linecap="round"/><path d="M72 205q38 18 76 0" fill="none" stroke="#ffd45c" stroke-width="7.500" stroke-linecap="round"/>
  <g transform="translate(110 228) scale(2)"><path d="M-7-4a5 5 0 1 0-6 4 5 5 0 1 0 6 4H7a5 5 0 1 0 6-4 5 5 0 1 0-6-4z" fill="#ffcb3d" stroke="#c98d1c" stroke-width="1.500" stroke-linejoin="round"/><path d="M-12-4.500q2-2 4 0M-6-1.500H4" fill="none" stroke="#fff3bf" stroke-width="1.800" stroke-linecap="round"/></g>`;

// ---- Bộ đồ hóa trang: thân áo, mũ trùm hở mặt, tay áo và đuôi. Tay và đuôi dùng class tay/duoi để chuyển động cùng bạn nhỏ.
const line=(d,w=2.5)=>`stroke="${d}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const suit=(c,d)=>`<path d="M68 199C54 214 48 244 50 270c1 16 3 25 6 32q24-14 47 2v11h14v-11q23-16 47-2c4-10 6-22 6-34 0-26-6-54-18-69q-42 20-84 0z" fill="${c}" ${line(d)}/>`;
const PAW={mimi:['#e39a4a','#3a2b2c'],vang:['#fffaf4','#eed9c6'],cun:['#fffdf9','#e6d2bd']};
const bareArm=who=>`<path d="M150 232q34-2 40-30 2-18-14-20-14 0-18 18l-14 14" fill="${PAW[who][0]}" ${line(PAW[who][1])}/>`;
const sleeve=(c,d,cuff)=>`<path d="M144 237c30 3 49-10 50-33l-38-7q-3 12-17 19z" fill="${c}" ${line(d)}/><path d="M159 199l31 6" stroke="${cuff}" stroke-width="6.500" stroke-linecap="round"/>`;
const arm=(who,...a)=>`<g class="tay">${bareArm(who)}${sleeve(...a)}</g>`;
// Mũ trùm: mèo có vành quanh mặt (tai ló ra ngoài), cún có chỏm mũ và cổ áo (tai rủ ra ngoài)
const HOLE='M48 155a62 52.500 0 1 0 124 0a62 52.500 0 1 0-124 0z';
const hood=(dog,c,d,top=48)=>dog?`<path d="M40 124C40 88 54 ${top} 110 ${top}s70 ${76-top+12} 70 76q-9 7-18 0c-10-16-30-22-52-22s-42 6-52 22q-9 7-18 0z" fill="${c}" ${line(d)}/>`
  :`<path fill-rule="evenodd" d="M110 ${top}c36 0 50 ${(92-top)*.5} 58 ${92-top}c20 14 27 40 24 66-4 34-36 62-82 62s-78-28-82-62c-3-26 4-52 24-66 8-${(92-top)*.5} 22-${92-top} 58-${92-top}z${HOLE}" fill="${c}" ${line(d)}/>`;
// Hàng răng trắng dọc mép trên của mũ
const band=(c,d)=>`<path d="M60 195q50 26 100 0l8 11q-58 34-116 0z" fill="${c}" ${line(d)}/>`;
const at=(dy,i)=>`<g transform="translate(0 ${dy})">${i}</g>`;
const teeth=(n,h=7.5)=>dots(n,(i,t)=>{const p=a=>[110+58*Math.cos(a),154-51*Math.sin(a)],a=2.5-1.86*t,w=.075,[x1,y1]=p(a+w),[x2,y2]=p(a-w),[x,y]=p(a);
  return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x.toFixed(1)} ${(y+h).toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}z" fill="#fff" stroke="#cdbfd2" stroke-width="1.500" stroke-linejoin="round"/>`;});
// Đuôi cún to hơn đuôi mèo nên áo của cún có đuôi mập hơn để che kín
const tailFat='M156 302c44 12 66-22 60-56-3-24-16-38-32-42-14 6-24 18-26 40z';
const tailPath='M156 302c44 12 66-22 60-56-3-24-16-38-32-42-8 8-10 20-5 30 9 22 1 42-23 40z';

const LIME='#c3e04a', LIMED='#9dbd2c', GREEN='#2c7a5b', GREEND='#1d5a43';
const spike=(x,y,r,k=1)=>`<path d="M-10 6Q-6-8 0-15 6-8 10 6z" transform="translate(${x} ${y}) rotate(${r}) scale(${k})" fill="${LIME}" ${line(LIMED)}/>`;
const dinoTail=dog=>`<g class="duoi"><path d="${dog?tailFat:tailPath}" fill="${GREEN}" ${line(GREEND)}/>${spike(198,227,58,.8)}${spike(204,252,86,.8)}${spike(196,278,122,.8)}</g>`;
const dinoBody=dog=>`${dinoTail(dog)}${suit(GREEN,GREEND)}<path d="M78 210q32 16 64 0c14 30 10 66-32 82-42-16-46-52-32-82z" fill="${LIME}"/><path d="M75 240q35 12 70 0M78 262q32 12 64 0" fill="none" ${line(LIMED,3)}/><circle cx="110" cy="233" r="3.500" fill="${GREEN}"/><circle cx="110" cy="256" r="3.500" fill="${GREEN}"/>${dog?band(GREEN,GREEND):''}`;
const dinoHood=dog=>`${spike(110,44,0,1.25)}${spike(78,54,-28,1.05)}${spike(142,54,28,1.05)}${dog?'':spike(56,82,-48,.8)+spike(164,82,48,.8)}${hood(dog,GREEN,GREEND,44)}
  <path d="M56 121q14-20 54-20t54 20" fill="none" stroke="#e5626a" stroke-width="5" stroke-linecap="round"/>${teeth(9)}
  <g fill="#fff"><circle cx="84" cy="73" r="10"/><circle cx="136" cy="73" r="10"/></g><g fill="#4a2338"><circle cx="86" cy="75" r="5.500"/><circle cx="134" cy="75" r="5.500"/></g><path d="M72 63l20 5M148 63l-20 5" ${line(GREEND,5)}/><g fill="${GREEND}"><ellipse cx="101" cy="88" rx="3.500" ry="2.500"/><ellipse cx="119" cy="88" rx="3.500" ry="2.500"/></g>`;

const dino=(dog,dy=dog?-9:0)=>dinoBody(dog)+at(dy,dinoHood(dog));

const flake=(x,y,r,c='#fff',w=2.4)=>`<path d="${[0,60,120].map(a=>{const q=a*Math.PI/180,u=(r*Math.cos(q)).toFixed(1),v=(r*Math.sin(q)).toFixed(1);return `M${x} ${y}m${u} ${v}L${(x-u).toFixed(1)} ${(y-v).toFixed(1)}`;}).join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${(r*.3).toFixed(1)}" fill="${c}"/>`;
const iceCape=`<path d="M66 208C40 228 22 268 14 304q12-2 18-8 7 9 18 3 7 8 18 1V214zM154 208c26 20 44 60 52 96q-12-2-18-8-7 9-18 3-7 8-18 1V214z" fill="#d9f1ff" stroke="#9ccfee" stroke-width="2.500" stroke-linejoin="round"/>${flake(38,274,8,'#8cc8ee')}${flake(184,274,8,'#8cc8ee')}${flake(48,242,5,'#8cc8ee',2)}${flake(174,246,5,'#8cc8ee',2)}`;
const ice=`${iceCape}<path d="M70 238q-22 26-28 58l16 9 14-8 16 11 22-9 22 9 16-11 14 8 16-9q-6-32-28-58z" fill="#8fd0f5" ${line('#5fb0e0')}/>
  <path d="M70 238q-16 18-20 42l15 7 13-10 16 12 16-10 16 10 16-12 13 10 15-7q-4-24-20-42z" fill="#b9e4fb"/><path d="M70 238q-10 11-13 26l15 4 12-9 13 11 13-9 13 9 13-11 12 9 15-4q-3-15-13-26z" fill="#e3f6ff"/>
  <path d="M68 199c-8 12-10 26-2 41q44 16 88 0c8-15 6-29-2-41q-42 20-84 0z" fill="#74c0ee" ${line('#5fb0e0')}/><path d="M80 208l30 34 30-34q-30 11-60 0z" fill="#d9f1ff"/><path d="M66 239q44 16 88 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${flake(110,221,8,'#5fb0e0')}
  <g fill="#fff"><circle cx="70" cy="272" r="2.500"/><circle cx="96" cy="279" r="2.500"/><circle cx="124" cy="279" r="2.500"/><circle cx="150" cy="272" r="2.500"/></g>`;
const iceCrown=`<path d="M84 94l-5-21 12 8 5-20 9 15 5-27 5 27 9-15 5 20 12-8-5 21q-26-8-52 0z" fill="#c9ecff" ${line('#6ab8e6')}/><path d="M110 64l5 9-5 10-5-10z" fill="#fff"/><circle cx="92" cy="86" r="2.500" fill="#fff"/><circle cx="128" cy="86" r="2.500" fill="#fff"/>`;

const YEL='#ffd34f', YELD='#dfa52a', BEE='#5b3a35';
const bee=`${flip(`<g transform="translate(12 66) scale(.8)">${wing}</g>`)}${suit(YEL,YELD)}<path d="M53 238q57 24 114 0M52 262q58 24 116 0M56 285q26-8 48 5M164 285q-26-8-48 5" fill="none" stroke="${BEE}" stroke-width="11"/>
  <path d="M88 62Q84 38 68 32M132 62q4-24 20-30" fill="none" ${line(BEE,5)}/><circle cx="67" cy="31" r="8" fill="${BEE}"/><circle cx="153" cy="31" r="8" fill="${BEE}"/><circle cx="65" cy="29" r="2.500" fill="#a87b70"/><circle cx="151" cy="29" r="2.500" fill="#a87b70"/>
  ${hood(false,YEL,YELD,56)}<path d="M74 80q36-16 72 0" fill="none" ${line(BEE,9)}/><path d="${HOLE}" fill="none" stroke="#fff1bd" stroke-width="5"/>${bowAt(110,216,.62,0,BEE)}`;

const NIGHT='#5a5fb8', NIGHTD='#40438f', LILAC='#b9b4f0';
const batSide=`<path d="M68 208C40 220 14 250 8 292q10-9 19 1 8-9 17 1 9-9 22 2z" fill="#494c9f" ${line(NIGHTD)}/><path d="M56 226Q32 254 27 293M62 236q-14 28-18 58" fill="none" ${line('#7377cc',3)}/>`;
const bat=`${flip(batSide)}${suit(NIGHT,NIGHTD)}<path d="M80 214q30 14 60 0c12 28 8 58-30 72-38-14-42-44-30-72z" fill="${LILAC}"/>
  <path d="M121 236a17 17 0 1 0 3 25 14 14 0 0 1-3-25z" fill="#ffe06b" ${line('#e0b23a',2)}/><g fill="#ffe06b"><circle cx="129" cy="240" r="2.500"/><circle cx="134" cy="252" r="1.800"/></g>
  ${flip(`<path d="M42 122C28 84 28 52 40 36c22 6 42 28 54 56z" fill="${NIGHT}" ${line(NIGHTD)}/><path d="M50 100C42 78 40 62 44 52c12 8 22 20 30 36z" fill="#f5b3cf"/>`)}
  ${hood(false,NIGHT,NIGHTD,72)}<path d="${HOLE}" fill="none" stroke="${LILAC}" stroke-width="4"/><g fill="#ffe06b"><circle cx="92" cy="88" r="2.500"/><circle cx="128" cy="88" r="2.500"/><circle cx="110" cy="83" r="3.200"/></g>`;

const tufts=(n,rx,ry,k,c,d)=>{const p=Array.from({length:n},(_,i)=>{const a=-Math.PI/2+(i+.5)*2*Math.PI/n;return [110+rx*Math.cos(a),145+ry*Math.sin(a)];}),q=v=>v.map(z=>z.toFixed(1)).join(' ');
  return `<path fill-rule="evenodd" d="M${q(p[0])}${p.map((_,i)=>{const b=p[(i+1)%n],a=-Math.PI/2+(i+1.15)*2*Math.PI/n;return `Q${q([110+rx*k*Math.cos(a),145+ry*k*Math.sin(a)])} ${q(b)}`;}).join('')}z${HOLE}" fill="${c}" ${line(d)}/>`;};
const mane=tufts(17,86,72,1.32,'#c8683a','#a9512a')+tufts(17,74,63,1.3,'#eb9440','#c8683a')+`<path d="M96 92q2-22 14-30-2 9 3 13 4-10 13-12-4 14-3 29" fill="#f7b45c" ${line('#c8683a')}/>`;

const heroCape=`<path d="M66 208C42 228 24 268 16 300q10 8 19 0 8 8 18 1l15-3V214zM154 208c24 20 42 60 50 92q-10 8-19 0-8 8-18 1l-15-3V214z" fill="#ffb03b" ${line('#e08d1c')}/><path d="M48 240q-12 26-15 50M172 240q12 26 15 50" fill="none" ${line('#ffd07d',4)}/>`;
const hero=`${heroCape}${suit('#27b3a6','#178a80')}<path d="M52 256q58 24 116 0l2 13q-60 24-120 0z" fill="#ffd45c" ${line('#d9a32c')}/><rect x="98" y="261" width="24" height="18" rx="6" fill="#fff3bf" ${line('#d9a32c')}/>
  <path d="M66 198q44 22 88 0l6 10q-50 28-100 0z" fill="#ffb03b" ${line('#e08d1c')}/><path d="M110 217c20 0 31 5 31 14 0 13-15 22-31 27-16-5-31-14-31-27 0-9 11-14 31-14z" fill="#fff" ${line('#178a80')}/>
  <g transform="translate(110 234) rotate(-14) scale(1.350)"><path d="M-7-4a5 5 0 1 0-6 4 5 5 0 1 0 6 4H7a5 5 0 1 0 6-4 5 5 0 1 0-6-4z" fill="#ff7a5c" stroke="#d9553a" stroke-width="1.800" stroke-linejoin="round"/></g>`;

const SEA='#6fa9d6', SEAD='#4a83b3';
const sharkBody=`<g class="duoi"><path d="${tailFat}" fill="${SEA}" ${line(SEAD)}/><path d="M176 226c-8-14-10-30-4-42 10 4 17 11 21 20 7-6 15-8 24-7 2 14-4 27-15 35z" fill="${SEA}" ${line(SEAD)}/></g>${suit(SEA,SEAD)}<path d="M78 210q32 16 64 0c14 30 10 66-32 84-42-18-46-54-32-84z" fill="#f7fbff"/>
  <path d="M57 244l9 5M56 254l9 4M57 264l9 3M163 244l-9 5M164 254l-9 4M163 264l-9 3" ${line(SEAD,3)}/>${band(SEA,SEAD)}`;
const sharkHood=`<path d="M94 54C98 34 108 20 128 12c-3 16 0 30 10 44z" fill="${SEA}" ${line(SEAD)}/>${hood(true,SEA,SEAD,46)}<path d="M56 121q14-20 54-20t54 20" fill="none" stroke="#f07f8c" stroke-width="6" stroke-linecap="round"/>${teeth(9)}
  <g fill="#4a2338"><circle cx="78" cy="77" r="7"/><circle cx="142" cy="77" r="7"/></g><g fill="#fff"><circle cx="80.500" cy="74.500" r="2.600"/><circle cx="144.500" cy="74.500" r="2.600"/></g><g fill="#ff9db0" opacity=".7"><ellipse cx="66" cy="93" rx="7" ry="4"/><ellipse cx="154" cy="93" rx="7" ry="4"/></g><g fill="${SEAD}"><circle cx="103" cy="86" r="2.500"/><circle cx="117" cy="86" r="2.500"/></g>`;
const DINO_S=[GREEN,GREEND,LIME], ICE_S=['#b9e4fb','#5fb0e0','#fff'], BEE_S=[YEL,YELD,BEE], BAT_S=[NIGHT,NIGHTD,LILAC], HERO_S=['#27b3a6','#178a80','#ffb03b'], SEA_S=[SEA,SEAD,'#f7fbff'];

// [bạn, chỗ mặc, hình, tâm x, tâm y, tỉ lệ khi làm biểu tượng, hình riêng cho biểu tượng, tay vẽ sau cùng]
const full=(who,art,s,y=172,k=.33,own)=>[who,'body',art,112,y,k,(own||art)+sleeve(...s),arm(who,...s)];
const ITEMS={
  bow:['mimi','head',bowAt(152,94,.95,16,'#e83e7c'),152,94,1.5],
  mimicrown:['mimi','head',crown,110,70,1],
  mimitutu:['mimi','body',tutu,110,270,.58],
  mimipearl:['mimi','neck',pearls,110,217,1],
  vanghat:['vang','head',pirate,110,70,.68],
  vangcape:['vang','body',cape,110,252,.64,capeIcon],
  vangtie:['vang','neck',tie,110,215,1.2],
  vangglasses:['vang','head',glasses,110,147,.62],
  cunhat:['cun','head',deer,110,70,.7],
  cunscarf:['cun','neck',scarf,110,225,1],
  cunwings:['cun','body',wings,110,236,.7,wingsIcon],
  cunbone:['cun','neck',goldBone,110,222,1.05],
  mimidino:full('mimi',dino(false),DINO_S),
  vangdino:full('vang',dino(false),DINO_S),
  cundino:full('cun',dino(true),DINO_S,204,.41,dino(true,68)),
  mimiice:full('mimi',ice+iceCrown,ICE_S,232,.47,ice+at(98,iceCrown)),
  mimibee:full('mimi',bee,BEE_S),
  vangbat:full('vang',bat,BAT_S,176),
  vanglion:['vang','head',mane,110,145,.46,,`<g class="tay">${bareArm('vang')}</g>`],
  cunhero:full('cun',hero,HERO_S,250,.48),
  cunshark:full('cun',sharkBody+at(-9,sharkHood),SEA_S,198,.38,sharkBody+at(68,sharkHood)),
  ...PETWEAR2
};
const ORDER={body:0,neck:1,head:2};
export function petWear(who,ids){
  const on=(Array.isArray(ids)?[...new Set(ids)]:[]).filter(id=>Object.hasOwn(ITEMS,id)&&ITEMS[id][0]===who).map(id=>ITEMS[id]).sort((a,b)=>ORDER[a[1]]-ORDER[b[1]]);
  return on.map(x=>x[2]).join('')+(on.find(x=>x[7])?.[7]||'');
}
export function petIcon(id){
  const [,,art='',x=0,y=0,s=1,own]=Object.hasOwn(ITEMS,id)?ITEMS[id]:[];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(50 50) scale(${s}) translate(${-x} ${-y})">${own||art}</g></svg>`;
}
