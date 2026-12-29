import {petIcon} from './petwear.js';
import {COSTUMES,costumeIcon} from './costumes.js';
import {DRESS2,G_HEAD2,NECK2,G_HAND2,B_HEAD2,B_NECK2,B_HAND2,SUIT_HAND2,ROOM2,ICON2} from './gifts2.js';
// Hai bé Gạo và Bắp cùng quần áo, phụ kiện. Khung vẽ của mỗi bé là 320 x 460.
export const svg=(w,h,inner,cls='',label='')=>`<svg class="${cls}" preserveAspectRatio="${cls==='room'?'xMidYMax meet':'xMidYMid meet'}" viewBox="0 0 ${w} ${h}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${inner}</svg>`;
let uid=0;
export const nid=()=>++uid;
export const C={pink:'#f9b4cd',pinkD:'#ec8fb1',pinkL:'#ffd3e2',skin:'#ffe3d1',skinD:'#f6c3ab',hair:'#3b2430',ink:'#4a2338',lens:'#e59aa9'};

const eyes={
  happy:`<g fill="${C.ink}"><ellipse cx="129" cy="152" rx="9" ry="11.5"/><ellipse cx="191" cy="152" rx="9" ry="11.5"/></g>
    <g fill="#fff"><circle cx="132.500" cy="147.500" r="3.600"/><circle cx="194.500" cy="147.500" r="3.600"/><circle cx="126" cy="157" r="1.800"/><circle cx="188" cy="157" r="1.800"/></g>`,
  think:`<g fill="${C.ink}"><ellipse cx="134" cy="149" rx="9" ry="11.500"/><ellipse cx="196" cy="149" rx="9" ry="11.500"/></g>
    <g fill="#fff"><circle cx="138" cy="144" r="3.600"/><circle cx="200" cy="144" r="3.600"/></g>`,
  yay:`<g fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"><path d="M119 155q10-13 20 0"/><path d="M181 155q10-13 20 0"/></g>`
};
const mouths={
  happy:`<path d="M149 181q11 11 22 0" fill="none" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/>`,
  think:`<path d="M153 185q7-5 14 0" fill="none" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/>`,
  yay:`<path d="M146 178h28q-2 18-14 18t-14-18z" fill="#c43d62"/><path d="M152 191q8-6 16 0-3 5-8 5t-8-5z" fill="#ff9db0"/>`
};

const face=(m,u)=>`
  <clipPath id="face${u}"><ellipse cx="160" cy="152" rx="72" ry="65"/></clipPath>
  <g clip-path="url(#face${u})">
    <rect x="80" y="80" width="160" height="150" fill="${C.skin}"/>
    <path d="M80 80h160v140h-18q8-30 2-62-4-22-12-34-24 9-52 9t-52-9q-8 12-12 34-6 32 2 62H80z" fill="${C.hair}"/>
    <path d="M132 104q-4 14-3 26M160 102v30M188 104q4 14 3 26" fill="none" stroke="#5d3d4d" stroke-width="2.500" stroke-linecap="round"/>
    <ellipse cx="117" cy="180" rx="12" ry="8" fill="#ff9fb4" opacity=".65"/>
    <ellipse cx="203" cy="180" rx="12" ry="8" fill="#ff9fb4" opacity=".65"/>
  </g>
  ${eyes[m]}
  <path d="M157 168q3 3 6 0" fill="none" stroke="${C.skinD}" stroke-width="3" stroke-linecap="round"/>
  ${mouths[m]}
  <g fill="#fff" fill-opacity=".2" stroke="${C.lens}" stroke-width="4"><circle cx="129" cy="152" r="25"/><circle cx="191" cy="152" r="25"/></g>
  <path d="M154 149q6-5 12 0M104 148l-14-5M216 148l14-5" fill="none" stroke="${C.lens}" stroke-width="4" stroke-linecap="round"/>
  <g stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".8"><path d="M113 141l5-6M175 141l5-6"/></g>
`;
const hoodBack=`
  <path d="M160 22C98 22 62 78 64 142c1 52 40 86 96 86s95-34 96-86c2-64-34-120-96-120z" fill="${C.pink}"/>
  <path d="M160 22c-9 8-13 20-13 34h26c0-14-4-26-13-34z" fill="${C.pinkD}" opacity=".35"/>
  <ellipse cx="160" cy="149" rx="79" ry="71" fill="${C.pinkD}"/>
`;
const hoodFront=`
  <path d="M112 42C74 34 42 74 38 128c-2 28 4 52 16 52 16 0 22-28 32-58 8-24 24-44 40-60z" fill="${C.pink}"/>
  <path d="M100 56C74 58 54 90 51 130c-1 18 1 32 5 32 7 0 12-22 20-46 6-20 16-38 30-52z" fill="${C.pinkL}"/>
  <path d="M208 42c38-8 70 32 74 86 2 28-4 52-16 52-16 0-22-28-32-58-8-24-24-44-40-60z" fill="${C.pink}"/>
  <path d="M220 56c26 2 46 34 49 74 1 18-1 32-5 32-7 0-12-22-20-46-6-20-16-38-30-52z" fill="${C.pinkL}"/>`;
export function bowAt(x,y,s,r=0,c='#ff6f9c'){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-10-16-28-16-28 0s18 16 28 0C10-16 28-16 28 0S10 16 0 0z" fill="${c}"/><circle r="6.500" fill="#ffd0df"/></g>`;}
const hairBack=`
  <path d="M84 120q-46 16-42 74 4 34 24 34 24-2 28-50zM236 120q46 16 42 74-4 34-24 34-24-2-28-50z" fill="${C.hair}"/>
  <ellipse cx="160" cy="136" rx="86" ry="84" fill="${C.hair}"/>`;
const iceCream=`<g transform="translate(262 262) rotate(8)">
    <path d="M-15-4h30L0 48z" fill="#f2b56b"/><path d="M-10 6l16 20M-2-4l12 16M10 6L-6 26M2-4l-12 16" stroke="#d8924a" stroke-width="2"/>
    <path d="M-19-4q-3-16 9-18 2-14 12-13 11 0 11 13 10 3 6 18z" fill="#fff4f0"/><path d="M-13-20q8 8 24 1" fill="none" stroke="#ffb3c8" stroke-width="5" stroke-linecap="round"/>
  </g>`;
const hoodie=(u,hold)=>`  <defs><pattern id="caro${u}" width="16" height="16" patternUnits="userSpaceOnUse">
    <rect width="16" height="16" fill="#fdf9ff"/><rect width="8" height="16" fill="#b9a2ea" opacity=".5"/><rect width="16" height="8" fill="#b9a2ea" opacity=".5"/></pattern></defs>
  <path d="M112 432q-14 0-14 10h50q2-10-10-10zM208 432q14 0 14 10h-50q-2-10 10-10z" fill="#ff8fb0"/>
  <path d="M108 318h104l12 116h-54l-10-70-10 70H96z" fill="url(#caro${u})" stroke="#a78fdc" stroke-width="2.500" stroke-linejoin="round"/>
  <path d="M116 216h88q18 6 20 34l6 80q-70 14-140 0l6-80q2-28 20-34z" fill="${C.pink}"/>
  <path d="M91 318q69 14 138 0l1 12q-70 14-140 0z" fill="${C.pinkD}"/>
  <path d="M160 222v112" stroke="#fff" stroke-width="4"/><path d="M160 222v112" stroke="${C.pinkD}" stroke-width="2" stroke-dasharray="3 4"/>
  <path d="M148 326q-10 24-4 34M172 326q10 22 6 32" fill="none" stroke="#ff8fb0" stroke-width="4" stroke-linecap="round"/>
  <g transform="translate(133 268)"><circle r="14" fill="#fff6f9"/><path d="M-5-3h10L0 10z" fill="#ff9a4d"/><path d="M0-3q-5-5-4-8M0-3v-8M0-3q5-5 4-8" fill="none" stroke="#6bbf6b" stroke-width="2.500" stroke-linecap="round"/></g>
  <path d="M104 226q-26 18-34 62-2 14 10 18t18-8l20-46z" fill="${C.pink}" stroke="${C.pinkD}" stroke-width="2.500"/>
  <path d="M69 292q14 12 30 8" fill="none" stroke="${C.pinkD}" stroke-width="6" stroke-linecap="round"/>
  <circle cx="81" cy="313" r="12" fill="${C.skin}"/>
  <path d="M216 226q34 16 40 44 2 16-12 22-10 4-20-2l-26-22z" fill="${C.pink}" stroke="${C.pinkD}" stroke-width="2.500"/>
  ${hold||iceCream}
  <circle cx="254" cy="279" r="12" fill="${C.skin}"/>
  <path d="M234 292q12-2 18-14" fill="none" stroke="${C.pinkD}" stroke-width="6" stroke-linecap="round"/>
`;
const legs=`<path d="M134 400h16v34h-16zM170 400h16v34h-16z" fill="${C.skin}"/>`;
const arms=`<path d="M108 238L82 306M212 238l28 60" stroke="${C.skin}" stroke-width="17" stroke-linecap="round"/>`;
const princess=ic=>`
  ${ic?'':legs}
  <path d="M130 430q-4 12 4 12h20v-12zM190 430q4 12-4 12h-20v-12z" fill="#ff6f9c"/>
  <path d="M128 286h64q50 52 62 116-94 34-188 0 12-64 62-116z" fill="#ffc4d9"/>
  <path d="M132 290q-26 54-32 118M160 290v128M188 290q26 54 32 118" fill="none" stroke="#f79dbd" stroke-width="3" opacity=".7"/>
  <path d="M66 402q12 14 24 4 12 14 24 4 12 13 23 4 12 13 23 3 11 10 23-3 11 9 23-4 12 10 24-4 12 10 24-4l-5-20q-84 30-178 0z" fill="#fff" stroke="#ffd3e2" stroke-width="2"/>
  <path d="M124 216h72l-2 74q-34 12-68 0z" fill="#ff8fb5"/>
  <path d="M124 216q36 26 72 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 9"/>
  <path d="M126 284q34 12 68 0v10q-34 12-68 0z" fill="#f7cf73"/><path d="M160 282l4 7 8 1-6 6 1 8-7-4-7 4 1-8-6-6 8-1z" fill="#fff3c4"/>
  ${ic?'':arms}
  <path d="M126 216q-34-2-34 26 10 12 28 4zM194 216q34-2 34 26-10 12-28 4z" fill="#ffc4d9" stroke="#f79dbd" stroke-width="2.500"/>`;

// Hoa văn nhỏ dùng chung, tâm ở (0,0)
const at=(x,y,s,inner,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
const star=(x,y,s,c='#ffd86b',r=0)=>at(x,y,s,`<path d="M0-12l3.600 7.600 8.400 1.100-6.100 5.800 1.500 8.300L0 6.800l-7.400 4 1.500-8.300-6.100-5.800 8.400-1.100z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`,r);
const twinkle=(x,y,s,c='#fff')=>at(x,y,s,`<path d="M0-10Q1.500-1.500 10 0 1.500 1.500 0 10-1.500 1.500-10 0-1.500-1.500 0-10z" fill="${c}"/>`);
export const heart=(x,y,s,c='#ff5f8f')=>at(x,y,s,`<path d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="${c}"/>`);
export const flower=(x,y,s,c='#ff9dbd',m='#ffd86b')=>at(x,y,s,`<g fill="${c}"><circle cy="-6" r="5"/><circle cx="5.700" cy="-1.900" r="5"/><circle cx="3.500" cy="4.900" r="5"/><circle cx="-3.500" cy="4.900" r="5"/><circle cx="-5.700" cy="-1.900" r="5"/></g><circle r="3.200" fill="${m}"/>`);
const flake=(x,y,s,c='#fff')=>at(x,y,s,`<path d="M0-12V12M-10.400-6l20.800 12M-10.400 6l20.800-12M-3.500-10.500L0-7l3.500-3.500M-3.500 10.500L0 7l3.500 3.500M-11-2l4.500-1.500L-7.500-8M11 2L6.500 3.500 7.500 8M-11 2l4.500 1.500L-7.500 8M11-2L6.500-3.500 7.500-8" fill="none" stroke="${c}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`);
const boltAt=(x,y,s,c='#ffd23f')=>at(x,y,s,`<path d="M4-20L-13 3h10L-6 20 13-5H3z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`);
const rose=(x,y,s,c='#ff6f9c',d='#e8487c')=>at(x,y,s,`<circle r="11" fill="${c}"/><path d="M-6-3q6-7 12 0 1 8-6 8-6-1-4-6 4-3 6 1M-10 3q3 8 11 7" fill="none" stroke="${d}" stroke-width="2.200" stroke-linecap="round"/>`);
export const dinoAt=(x,y,s,c='#3f9b5f',spike='#ffb347')=>at(x,y,s,`<g fill="${spike}"><path d="M-19 5l-3-9 9 3zM-9-3l0-10 8 6zM2-8l3-9 6 8z"/></g><path d="M-30 13q12-1 17-10 7-11 20-10 3-1 4-9 1-11 12-11 11 1 10 9-1 7-10 7-2 0-3 1 0 13-6 20v9H5v-6H-4v6h-9v-9q-9 3-17-7z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="-19" r="2.200" fill="${C.ink}"/>`);
const shoes=(c,sole='')=>`<path d="M146 442h-32q-8 0-7-9 2-14 18-15h21zM174 442h32q8 0 7-9-2-14-18-15h-21z" fill="${c}"/>${sole?`<path d="M107 436h39v6h-32q-7 0-7-6zM213 436h-39v6h32q7 0 7-6z" fill="${sole}"/>`:''}`;

/* ---------- Váy áo của Gạo. ic=true là vẽ cho biểu tượng, không có tay chân ---------- */
const flats=c=>`<path d="M130 430q-4 12 4 12h20v-12zM190 430q4 12-4 12h-20v-12z" fill="${c}"/>`;
const sleeves=(a,b)=>`<path d="M126 216q-34-2-34 26 10 12 28 4zM194 216q34-2 34 26-10 12-28 4z" fill="${a}" stroke="${b}" stroke-width="2.500"/>`;
const GOWN='M128 284h64q44 50 56 124-88 32-176 0 12-74 56-124z';
const top=(c,neck)=>`<path d="M124 216h72l-2 74q-34 12-68 0z" fill="${c}"/>${neck?`<path d="M124 216h72l-1 11q-35 22-70 0z" fill="${neck}"/>`:''}`;
const sash=(c,y=282,h=9)=>`<path d="M126 ${y}q34 12 68 0v${h}q-34 12-68 0z" fill="${c}"/>`;
const hem=(c,edge)=>`<path d="M72 400q12-8 22 2 12-6 22 4 12-6 22 3 11-5 22 1 11-6 22-1 10-9 22-3 10-10 22-4 10-10 22-2 6 8 0 14-88 34-176 0-6-6 0-14z" fill="${c}"${edge?` stroke="${edge}" stroke-width="2"`:''}/>`;
const longArms=(c,cuff,ic,w=23)=>`<path d="M134 228L109 241 83 301M186 228l25 13 28 53" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="M73 298l21 9M228 298l21-11" stroke="${cuff}" stroke-width="6" stroke-linecap="round"/>${ic?'':`<circle cx="79" cy="312" r="9.500" fill="${C.skin}"/><circle cx="243" cy="303" r="9.500" fill="${C.skin}"/>`}`;

const mermaid=(ic,u)=>`
  <defs><pattern id="vay${u}" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#5fc9c4"/><path d="M-10 0a10 10 0 0 0 20 0a10 10 0 0 0 20 0M0 10a10 10 0 0 0 20 0" fill="#7fdcd2" stroke="#3fb0b3" stroke-width="1.500"/></pattern></defs>
  <path d="M146 372Q98 384 70 428q-4 12 8 12 18-14 34-2 14 9 26-2 12-8 22 4 10-12 22-4 12 11 26 2 16-12 34 2 12 0 8-12-28-44-76-56z" fill="#b79cf0"/>
  <path d="M148 384q-34 16-52 46M156 388q-14 20-18 42M172 384q34 16 52 46M164 388q14 20 18 42" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  <path d="M126 282h68q22 26 14 56-6 28-24 46-24 12-48 0-18-18-24-46-8-30 14-56z" fill="url(#vay${u})"/>
  <path d="M134 376q26 16 52 0l6 10q-32 20-64 0z" fill="#ffd9f0"/>
  <path d="M126 222h68l-1 62q-33 14-66 0z" fill="#a8ece2"/>
  <path d="M160 252q-10-30-30-28-14 4-10 22 6 20 24 22 12 0 16-16zM160 252q10-30 30-28 14 4 10 22-6 20-24 22-12 0-16-16z" fill="#c9a4f5" stroke="#a67fe0" stroke-width="2.500"/>
  <path d="M152 254q-8-14-20-20M150 260q-12-8-24-12M168 254q8-14 20-20M170 260q12-8 24-12" fill="none" stroke="#a67fe0" stroke-width="2" stroke-linecap="round"/>
  <path d="M124 280q36 16 72 0l3 10q-39 18-78 0z" fill="#ffe08a"/>${star(160,292,.85,'#ff9dbd')}
  <g fill="#fff"><circle cx="134" cy="289" r="3.500"/><circle cx="186" cy="289" r="3.500"/><circle cx="146" cy="293" r="3"/><circle cx="174" cy="293" r="3"/></g>
  ${ic?'':arms}${sleeves('#a8ece2','#5fc9c4')}${twinkle(136,330,.8)}${twinkle(186,350,.6)}`;
const aodai=ic=>`
  <path d="M130 330h28v104h-32zM162 330h28l4 104h-32z" fill="#fff" stroke="#f3dbe4" stroke-width="2"/>${flats('#e8638f')}
  <path d="M126 216h68q8 30 2 66 24 60 28 128-62 20-128 0 4-68 28-128-6-36 2-66z" fill="#ff9cbd"/>
  <path d="M124 284q-18 58-20 120M196 284q18 58 20 120" fill="none" stroke="#ee7ba3" stroke-width="2.500" opacity=".7"/>
  <path d="M96 402q64 20 128 0v8q-62 20-128 0z" fill="#ffe08a"/>
  ${longArms('#ff9cbd','#ffe08a',ic)}
  <path d="M138 212h44v17q-22 9-44 0z" fill="#ffb7cf" stroke="#ee7ba3" stroke-width="2.500"/><path d="M162 232q28 10 34 40" fill="none" stroke="#ee7ba3" stroke-width="2.500"/><g fill="#ffe08a"><circle cx="162" cy="232" r="3.500"/><circle cx="178" cy="240" r="3.500"/><circle cx="190" cy="254" r="3.500"/></g>
  <path d="M132 396q-4-40 22-62 18-18 12-44M142 356q-14-4-18-18M156 332q16 2 24-12" fill="none" stroke="#8cc98f" stroke-width="3" stroke-linecap="round"/>
  ${flower(132,392,1.3,'#fff')}${flower(122,340,1,'#fff')}${flower(154,340,1.4,'#fff')}${flower(182,318,1.1,'#fff')}${flower(166,290,.9,'#fff')}${flower(188,376,1.2,'#ffd9e6')}`;
const ballet=ic=>`
  ${ic?'':`<path d="M130 320h24v106h-20zM166 320h24l-4 106h-20z" fill="#ffeadf"/>`}
  <path d="M132 418h22v24h-16q-9 0-8-10zM188 418h-22v24h16q9 0 8-10z" fill="#ff9dbd"/><path d="M133 414l20-12M133 402l20 12M187 414l-20-12M187 402l-20 12M134 392l18-2M186 392l-18-2" stroke="#ff9dbd" stroke-width="3.500" stroke-linecap="round"/>
  <path d="M130 284Q72 296 44 334q4 14 18 8 8 14 22 4 10 13 24 3 12 11 26 1 14 9 26 0 12 9 26 0 14 10 26-1 14 10 24-3 14 10 22-4 14 6 18-8-28-38-86-50z" fill="#ffb3cf"/>
  <path d="M130 284Q84 290 60 318q6 12 18 5 10 12 22 3 12 10 24 1 12 9 24 1 12 8 24 0 12 8 24-1 12 9 24-1 12 9 22-3 12 7 18-5-24-28-70-34z" fill="#ffd3e4"/>
  <path d="M130 284Q96 288 78 304q8 10 18 3 12 9 22 1 10 8 21 1 11 8 21 0 10 8 21 0 11 7 21-1 10 8 22-1 10 7 18-3-18-16-52-20z" fill="#fff"/>
  ${ic?'':`<path d="M128 214h64v24h-64z" fill="${C.skin}"/>`}<path d="M126 218l6 14q28 20 56 0l6-14 2 66q-36 14-72 0z" fill="#ff8fb5"/><path d="M132 232q28 20 56 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path d="M160 246v42M146 242l6 46M174 242l-6 46" fill="none" stroke="#f0739f" stroke-width="2" opacity=".8"/>
  ${ic?'':arms}<path d="M124 222q-26 0-30 16 10 8 16 2 6 6 14-2zM196 222q26 0 30 16-10 8-16 2-6 6-14-2z" fill="#fff" stroke="#ffd3e2" stroke-width="2"/>
  ${sash('#ffe08a',278)}${flower(160,284,1.2,'#fff')}${twinkle(92,322,.6,'#ff7fab')}${twinkle(228,322,.6,'#ff7fab')}${twinkle(132,304,.5,'#ffd86b')}${twinkle(192,304,.5,'#ffd86b')}`;
const snow=ic=>`
  ${ic?'':legs}${flats('#86c5ee')}
  <path d="${GOWN}" fill="#a9d9f7"/>
  <path d="M146 288q-10 60-14 130h56q-4-70-14-130z" fill="#d3eeff"/><path d="M146 290q-10 60-14 128M174 290q10 60 14 128" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/>
  ${hem('#fff')}${top('#7dbdec')}${longArms('#cbe9ff','#fff',ic,21)}
  <path d="M100 236q-6-14 8-20 52 34 104 0 14 6 8 20-10 12-22 8-38 24-76 0-12 4-22-8z" fill="#fff" stroke="#dceefb" stroke-width="2"/>
  ${sash('#fff')}${flake(160,270,1.05)}<circle cx="160" cy="246" r="6" fill="#5b9fe0" stroke="#fff" stroke-width="2.500"/>
  ${flake(104,372,1.1)}${flake(160,352,1.2)}${flake(216,372,1.1)}${flake(126,326,.7)}${flake(194,326,.7)}${twinkle(160,392,.8)}`;
const snowBack=`<path d="M112 220Q64 320 40 424q60 20 120 14 60 6 120-14-24-104-72-204z" fill="#e6f5ff" stroke="#c4e3f8" stroke-width="2.500"/>${flake(62,396,.9,'#b4dbf5')}${flake(258,396,.9,'#b4dbf5')}`;
const uniHead=(x,y,s)=>at(x,y,s,`<path d="M4-20L13-46l5 28z" fill="#ffd86b" stroke="#f0b93a" stroke-width="1.500" stroke-linejoin="round"/><path d="M6-20q-20-10-27 8-5 14-1 30 14 4 20-6z" fill="#ff9dc4"/><path d="M2-14q-16-2-18 14-2 12 2 20 10 0 14-8z" fill="#a693ea"/><path d="M-5 20Q-14-2 0-17l1-10 9 6q18 4 22 22 2 13-9 15-8 1-13-6l-2 10z" fill="#fff" stroke="#d9c5f2" stroke-width="2"/><path d="M12-19q-10-4-14 6 8 6 16 2z" fill="#7fd6e0"/><path d="M9-2q4 4 8 0" fill="none" stroke="${C.ink}" stroke-width="2.500" stroke-linecap="round"/><circle cx="26" cy="6" r="1.500" fill="${C.ink}"/><circle cx="14" cy="6" r="3.500" fill="#ffb3c8"/>`);
const tier=(y,x,c)=>`<path d="M${160-x*.62} ${y-44}h${x*1.24}L${160+x} ${y}${`q${-x/8} 13 ${-x/4} 0`.repeat(8)}z" fill="${c}"/>`;
const unicorn=ic=>`${ic?'':legs}${flats('#a693ea')}
  ${tier(412,96,'#c4b1f5')}${tier(390,86,'#a8e4ea')}${tier(367,76,'#c5efbf')}${tier(344,64,'#ffeda8')}${tier(321,51,'#ffc6dc')}
  ${top('#fff','#e6dbff')}${ic?'':arms}${sleeves('#e6dbff','#c4b1f5')}${sash('#ffd86b')}${uniHead(155,266,.74)}
  ${star(116,384,.55,'#fff')}${star(160,396,.6,'#fff')}${star(204,384,.55,'#fff')}${star(138,358,.5,'#fff')}${star(182,358,.5,'#fff')}`;
const unicornBack=`<path d="M206 320q52-4 62 34 6 34 32 34-22 24-52 8-22-12-42-40z" fill="#ff9dc4"/><path d="M206 332q38 4 44 36 6 22 26 28-28 12-46-10z" fill="#ffe08a"/><path d="M206 346q24 6 28 34 4 16 18 24-28 2-40-24z" fill="#8fdce4"/>`;
const puff=(y,n,r,x,c)=>Array.from({length:n},(_,i)=>`<circle cx="${(160-x+2*x*i/(n-1)).toFixed(1)}" cy="${(y+6*Math.sin(Math.PI*i/(n-1))).toFixed(1)}" r="${r}" fill="${c}"/>`).join('');
const cupcake=ic=>`${ic?'':legs}${flats('#ff6f9c')}
  <path d="M80 352h160l-18 58q-62 18-124 0z" fill="#8fdcc9"/><path d="M98 354l12 60M118 354l8 64M139 354l4 67M160 354v68M181 354l-4 67M202 354l-8 64M222 354l-12 60" stroke="#6cc4b0" stroke-width="4"/>
  <path d="M100 332h120v26H100z" fill="#ff9dc0"/>${puff(350,6,20,74,'#ff9dc0')}<path d="M112 306h96v24h-96z" fill="#ffc0d6"/>${puff(328,5,19,56,'#ffc0d6')}${puff(304,4,17,36,'#fff0f5')}
  ${[[96,352,20,'#ffd86b'],[126,362,-30,'#8fd0f5'],[158,358,40,'#fff'],[192,364,-20,'#ffd86b'],[222,350,30,'#8fd0f5'],[112,328,-40,'#ff6f9c'],[142,336,25,'#a693ea'],[176,334,-35,'#ffd86b'],[206,328,20,'#ff6f9c']].map(([x,y,r,c])=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-5 0h10" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join('')}
  ${top('#ff8fb5','#fff')}${ic?'':arms}${sleeves('#fff0f5','#ffc0d6')}
  ${sash('#8fdcc9')}<path d="M160 274q2-14 14-17" fill="none" stroke="#6bb36a" stroke-width="3.500" stroke-linecap="round"/><circle cx="160" cy="284" r="13" fill="#e83e5f"/><path d="M152 281q2-6 7-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
const sak=(x,y,s,c='#ff9dbd',r=0)=>at(x,y,s,[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0 0C-8-5-7-14-3-16L0-13l3-3C7-14 8-5 0 0z" fill="${c}"/>`).join('')+'<circle r="3" fill="#ffe08a"/>',r);
const sakura=ic=>`${ic?'':legs}${flats('#ff8fb5')}
  <g fill="#ffd3e2" stroke="#ffb3cd" stroke-width="2.500">${[-52,-26,26,52,0].map(r=>`<path transform="rotate(${-r*.72} 160 270)" d="M142 276q-46 70-28 126 12 18 34 12l12-10 12 10q22 6 34-12 18-56-28-126z"/>`).join('')}</g>
  <path d="M112 392q32-6 34-46 4-28 26-50" fill="none" stroke="#b98a7a" stroke-width="4" stroke-linecap="round"/><path d="M146 348q16 4 30-10M136 374q-14-6-18-20" fill="none" stroke="#b98a7a" stroke-width="3" stroke-linecap="round"/>
  ${sak(112,390,.9,'#ff7fab')}${sak(120,350,.8,'#fff',20)}${sak(146,344,1,'#ff7fab',10)}${sak(180,336,.9,'#fff',30)}${sak(172,304,.8,'#ff7fab')}${sak(200,384,.9,'#ff7fab',40)}${sak(166,384,.7,'#fff')}${sak(76,378,.7,'#ff9dbd')}${sak(240,364,.7,'#ff9dbd',15)}
  ${top('#ffb3cd','#fff')}${ic?'':arms}${sleeves('#ffd3e2','#ffb3cd')}${sash('#d6496f',280,12)}<path d="M160 292l-14 30 10-3 4 8 4-8 10 3z" fill="#d6496f"/>${sak(160,290,1.1,'#fff')}`;
const wing=`<path d="M170 262q34-86 112-76 40 8 26 54-12 40-66 52 48 4 50 44-2 44-46 40-48-10-76-74z" fill="#8f7be6"/><path d="M182 262q34-66 92-62 26 6 16 38-16 34-76 38zM184 290q46 0 82 22 20 26-12 48-38 2-70-46z" fill="#7fd6ee"/><path d="M206 254q26-36 62-38 16 6 6 24-20 18-58 20zM212 304q26 0 42 18 4 20-10 24-22-8-36-30z" fill="#ffc6e6"/><g fill="#fff"><circle cx="290" cy="204" r="5"/><circle cx="300" cy="224" r="4"/><circle cx="272" cy="194" r="4"/><circle cx="282" cy="344" r="5"/><circle cx="268" cy="360" r="4"/></g>`;
const wings=`${wing}<g transform="matrix(-1 0 0 1 320 0)">${wing}</g>`;
const flutter=(x,y,s,c,r=0)=>at(x,y,s,`<g fill="${c}"><circle cx="-7" cy="-5" r="7"/><circle cx="7" cy="-5" r="7"/><circle cx="-5" cy="6" r="5"/><circle cx="5" cy="6" r="5"/></g><path d="M0-8V8" stroke="#7d5fc4" stroke-width="3" stroke-linecap="round"/>`,r);
const butterfly=ic=>`${ic?'':`<path d="M134 370h16v64h-16zM170 370h16v64h-16z" fill="${C.skin}"/>`}${flats('#8f7be6')}
  <path d="M128 284h64q30 40 40 88l-14 14-16-10-14 16-14-12-14 14-14-14-14 12-14-16-16 10-14-14q10-48 40-88z" fill="#8f7be6"/>
  <path d="M130 284h60q24 32 32 70l-14 10-14-8-12 12-12-10-10 12-10-12-12 10-12-12-14 8-14-10q8-38 36-70z" fill="#cdbcff"/>
  <path d="M132 290q-20 28-26 60M160 292v66M188 290q20 28 26 60" fill="none" stroke="#ab95f2" stroke-width="2.500"/>
  ${top('#a58ff0','#7fd6ee')}${ic?'':arms}${sleeves('#cdbcff','#8f7be6')}${sash('#ffe08a')}${flutter(160,264,1.25,'#ffb3d9')}${flutter(128,334,.7,'#fff',-15)}${flutter(192,330,.7,'#fff',15)}${twinkle(160,340,.7)}`;
const rainbow=(ic,u)=>`${ic?'':legs}${flats('#ff8fb5')}
  <clipPath id="cv${u}"><path d="${GOWN}"/></clipPath><g clip-path="url(#cv${u})">${[['#ff8fa8',170],['#ffb47a',142],['#ffe07a',124],['#9fe0a0',106],['#8fd0f5',88],['#b6a2f2',70],['#ffd3e6',52]].map(([c,r])=>`<circle cx="160" cy="270" r="${r}" fill="${c}"/>`).join('')}</g>
  <g fill="#fff">${[78,98,120,142,164,186,206,226,243].map((x,i)=>`<circle cx="${x}" cy="${412+[0,6,10,12,13,12,8,5,-1][i]}" r="${i%2?14:12}"/>`).join('')}</g>
  ${top('#fff','#bfe6fb')}${ic?'':arms}${sleeves('#fff','#cfeaff')}${sash('#ffe08a')}<g fill="none" stroke-width="4.500"><path d="M142 270a18 18 0 0 1 36 0" stroke="#ff8fa8"/><path d="M146.500 270a13.500 13.500 0 0 1 27 0" stroke="#ffd35c"/><path d="M151 270a9 9 0 0 1 18 0" stroke="#7cc4f2"/></g><g fill="#dff1ff"><circle cx="143" cy="271" r="6"/><circle cx="150" cy="272" r="5"/><circle cx="177" cy="271" r="6"/><circle cx="170" cy="272" r="5"/></g>${twinkle(110,372,.8)}${twinkle(206,356,.8)}${twinkle(160,384,.7)}`;
const starlight=(ic,u)=>`${ic?'':legs}${flats('#ffd86b')}
  <defs><linearGradient id="dem${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4ab0"/><stop offset=".6" stop-color="#8466d6"/><stop offset="1" stop-color="#f29ad0"/></linearGradient></defs>
  <path d="M126 284h68q56 46 70 124-104 36-208 0 14-78 70-124z" fill="url(#dem${u})"/>
  <path d="M130 288q-40 50-48 126M150 290q-14 60-16 132M170 290q14 60 16 132M190 288q40 50 48 126" fill="none" stroke="#fff" stroke-width="2.500" opacity=".25"/>
  <path d="M56 404q104 36 208 0" fill="none" stroke="#ffe28a" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>
  ${[[108,356,.9],[160,340,1],[212,356,.9],[132,390,.8],[188,390,.8],[84,390,.6],[236,390,.6]].map(a=>star(...a,'#ffe28a')).join('')}${[[134,320,.6],[184,316,.6],[160,372,.6],[100,330,.5],[222,326,.5],[160,402,.6],[110,398,.5],[210,400,.5]].map(a=>twinkle(...a)).join('')}
  ${top('#5a4ab0')}<path d="M124 216q36 26 72 0" fill="none" stroke="#ffe28a" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 9"/>${ic?'':arms}${sleeves('#a48ae8','#5a4ab0')}${twinkle(106,232,.5)}${twinkle(214,232,.5)}
  ${sash('#ffe28a')}<path d="M166 246a14 14 0 1 0 6 20 11 11 0 0 1-6-20z" fill="#ffe28a"/>${twinkle(172,254,.5)}`;
const baba=ic=>`<path d="M122 318h76l4 108h-34l-8-74-8 74h-34z" fill="#6a4a78"/><path d="M118 420h34M202 420h-34" stroke="#8a68a0" stroke-width="4" stroke-linecap="round"/>
  ${ic?'':`<ellipse cx="136" cy="432" rx="14" ry="7" fill="${C.skin}"/><ellipse cx="184" cy="432" rx="14" ry="7" fill="${C.skin}"/>`}<path d="M118 434h36v5q0 3-3 3h-30q-3 0-3-3zM166 434h36v5q0 3-3 3h-30q-3 0-3-3z" fill="#ff8fb5"/><path d="M126 435q10-14 20 0M174 435q10-14 20 0" fill="none" stroke="#ff8fb5" stroke-width="4.500"/>
  <path d="M126 216h68q8 34 6 62 8 26 12 60-20 8-40 6l-12-10-12 10q-20 2-40-6 4-34 12-60-2-28 6-62z" fill="#ff9cbd"/><path d="M160 226v108" stroke="#ee7ba3" stroke-width="2.500"/><g fill="#fff"><circle cx="160" cy="246" r="3.500"/><circle cx="160" cy="266" r="3.500"/><circle cx="160" cy="286" r="3.500"/><circle cx="160" cy="306" r="3.500"/></g>
  <path d="M121 298h28v24q-14 6-30 2zM199 298h-28v24q14 6 30 2z" fill="#ffb7cf" stroke="#ee7ba3" stroke-width="2"/>${flower(135,310,.75,'#fff')}${flower(185,310,.75,'#fff')}
  <path d="M136 214q24 28 48 0l4 6q-26 32-56 0z" fill="#ffd3e2"/>${longArms('#ff9cbd','#ffd3e2',ic,25)}
  ${flower(138,268,.9,'#ffd9e6')}${flower(182,260,.9,'#ffd9e6')}`;
const GAO={
  princess:{draw:princess,bows:'#ff6f9c'}, mermaid:{draw:mermaid,bows:'#a67fe0'}, aodai:{draw:aodai,bows:'#ff6f9c'},
  ballet:{draw:ballet,bows:'#ff9dbd'}, snow:{draw:snow,bows:'#7dbdec',back:snowBack}, unicorn:{draw:unicorn,bows:'#a693ea',back:unicornBack},
  cupcake:{draw:cupcake,bows:'#6cc4b0'}, sakura:{draw:sakura,bows:'#ff7fab'}, butterfly:{draw:butterfly,bows:'#8f7be6',back:wings},
  rainbow:{draw:rainbow,bows:'#ffb47a'}, starlight:{draw:starlight,bows:'#ffd35c'}, baba:{draw:baba,bows:'#ff7fab'},...DRESS2
};

/* ---------- Phụ kiện của Gạo. Món cầm tay vẽ quanh bàn tay ở (0,0) ---------- */
const flowerband=`<path d="M88 116Q104 68 160 66t72 50" fill="none" stroke="#8cc98f" stroke-width="7" stroke-linecap="round"/>
  <g fill="#6bb36a"><ellipse cx="106" cy="80" rx="9" ry="5" transform="rotate(-50 106 80)"/><ellipse cx="146" cy="58" rx="9" ry="5" transform="rotate(-20 146 58)"/><ellipse cx="178" cy="59" rx="9" ry="5" transform="rotate(20 178 59)"/><ellipse cx="216" cy="82" rx="9" ry="5" transform="rotate(50 216 82)"/></g>
  ${flower(90,108,1.3,'#ffe1ec')}${flower(106,86,1.5,'#ffb06b')}${flower(130,71,1.7,'#ffe1ec')}${flower(160,65,2,'#ff7fab')}${flower(190,71,1.7,'#ffe1ec')}${flower(214,86,1.5,'#b9a2ea')}${flower(230,108,1.3,'#ffe1ec')}`;
const crownArt=(gem,g2)=>`<path d="M112 84L102 36l25 20 14-34 19 24 19-24 14 34 25-20-10 48q-48-16-96 0z" fill="#ffd45c" stroke="#efb534" stroke-width="3" stroke-linejoin="round"/>
  <path d="M112 84q48-16 96 0l-2 9q-46-15-92 0z" fill="#ffe9a8" stroke="#efb534" stroke-width="2.500" stroke-linejoin="round"/><circle cx="130" cy="69" r="4.500" fill="${g2}"/><circle cx="190" cy="69" r="4.500" fill="${g2}"/>${gem}`;
const crown=crownArt(`<g fill="#fff"><circle cx="102" cy="35" r="5"/><circle cx="141" cy="21" r="5"/><circle cx="179" cy="21" r="5"/><circle cx="218" cy="35" r="5"/></g>${heart(160,63,1.1,'#ff5f8f')}${twinkle(120,54,.6)}${twinkle(204,54,.5)}`,'#8fd0f5');
const bigbow=`<path d="M152 70l-24 34 16-3 6 12 14-38zM168 70l24 34-16-3-6 12-14-38z" fill="#f2487f"/>${bowAt(160,62,1.9,0,'#ff6f9c')}<path d="M136 62q-14-10-22-2M184 62q14-10 22-2" fill="none" stroke="#f2487f" stroke-width="3" stroke-linecap="round"/><circle cx="160" cy="62" r="7" fill="#fff" opacity=".6"/>`;
const gemP=(x,y,s,c,l)=>at(x,y,s,`<path d="M0-12q11 10 11 17A11 11 0 0 1-11 5q0-7 11-17z" fill="${c}" stroke="#fff" stroke-width="2.500"/><path d="M-4 4q0-5 4-8" fill="none" stroke="${l}" stroke-width="3" stroke-linecap="round"/>`);
const tiara=`<path d="M94 104Q106 72 132 66q12-6 28-34 16 28 28 34 26 6 38 38-30-26-66-26t-66 26z" fill="#eaf1fb" stroke="#b7c6de" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96 103q26-30 64-30t64 30" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 9"/>${gemP(160,56,1.15,'#ff5f9c','#ffc3da')}${gemP(131,76,.7,'#6fb8f2','#d8efff')}${gemP(189,76,.7,'#6fb8f2','#d8efff')}${gemP(110,89,.52,'#a67fe0','#e5d5ff')}${gemP(210,89,.52,'#a67fe0','#e5d5ff')}<circle cx="160" cy="29" r="5" fill="#fff" stroke="#b7c6de" stroke-width="2"/>${twinkle(182,44,.8,'#ffe28a')}${twinkle(134,46,.6,'#ffe28a')}`;
const catears=`<path d="M86 116Q104 60 160 60t74 56" fill="none" stroke="#5a4460" stroke-width="7" stroke-linecap="round"/><g stroke-linejoin="round"><path d="M92 86L90 26l48 34q-30 4-46 26zM228 86l2-60-48 34q30 4 46 26z" fill="#5a4460" stroke="#5a4460" stroke-width="6"/><path d="M100 70l-2-28 24 18q-13 2-22 10zM220 70l2-28-24 18q13 2 22 10z" fill="#ffb3cd" stroke="#ffb3cd" stroke-width="3"/></g>${bowAt(202,72,.62,20,'#ff6f9c')}`;
const clip=`<path d="M194 92l36 26" stroke="#f0b93a" stroke-width="7" stroke-linecap="round"/>${star(206,92,2.2,'#f0b93a')}${star(206,92,1.8,'#ffe28a')}${star(230,116,1.2,'#ff7fab')}${star(180,78,1,'#8fd0f5')}<path d="M197 90q3-8 9-10" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>`;
const starclip=clip+star(112,96,1.3,'#ffe28a',-15)+star(96,114,.9,'#ff7fab');
const nonla=`<path d="M46 100Q104 56 160 8q56 48 114 92 2 6-6 8-108 20-216 0-8-2-6-8z" fill="#f7e3b0" stroke="#dcbf7c" stroke-width="3" stroke-linejoin="round"/><path d="M84 74q76 20 152 0M112 51q48 14 96 0M136 30q24 8 48 0M58 94q102 24 204 0" fill="none" stroke="#dcbf7c" stroke-width="2.500"/><path d="M160 10L120 110M160 10l40 100M160 10L80 104M160 10l80 94M160 10v103" stroke="#e9cf95" stroke-width="1.800"/>${flower(112,84,1.2,'#ff9dbd')}${flower(130,92,.9,'#fff')}${flower(96,92,.8,'#ffb06b')}`;
const pearl=Array.from({length:13},(_,i)=>{const a=Math.PI*(.08+.84*i/12); return `<circle cx="${(160-46*Math.cos(a)).toFixed(1)}" cy="${(212+32*Math.sin(a)).toFixed(1)}" r="${i===6?7.5:5.2}" fill="#fffdf8" stroke="#d3b9cc" stroke-width="1.800"/>`}).join('');
const chain=(c='#f0b93a')=>`<path d="M118 216q8 32 42 36 34-4 42-36" fill="none" stroke="${c}" stroke-width="3.500" stroke-linecap="round"/>`;
const heartneck=`${chain()}<circle cx="160" cy="252" r="4" fill="#f0b93a"/>${heart(160,267,1.6,'#fff')}${heart(160,266.5,1.25,'#ff3f7c')}<circle cx="154.500" cy="259" r="2.200" fill="#fff"/>`;
const ruby=`${chain()}<g fill="#ff8fa8" stroke="#f0b93a" stroke-width="2"><circle cx="126" cy="236" r="5"/><circle cx="194" cy="236" r="5"/><circle cx="140" cy="247" r="5.500"/><circle cx="180" cy="247" r="5.500"/></g><path d="M160 246l15 12-5 18h-20l-5-18z" fill="#e0214f" stroke="#ffd45c" stroke-width="4" stroke-linejoin="round"/><path d="M152 259l8-7 8 7-8 12z" fill="#ff7b96"/><circle cx="154" cy="258" r="2" fill="#fff"/>`;
const starneck=`${chain('#c9b8ee')}${star(132,242,.55,'#ffe28a')}${star(188,242,.55,'#ffe28a')}${star(160,264,1.6,'#f0b93a')}${star(160,264,1.25,'#ffe28a')}<circle cx="156" cy="260" r="2" fill="#fff"/>`;
const ribbon=`<path d="M118 218q42 30 84 0l2 11q-44 32-88 0z" fill="#ff5f8f"/><path d="M154 246l-14 32 12-3 6 9 6-36zM166 246l14 32-12-3-6 9-6-36z" fill="#e8487c"/>${bowAt(160,242,1.05,0,'#ff6f9c')}`;
const wand=`<path d="M0 22V-62" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M0 20V-60" stroke="#c79bf0" stroke-width="7" stroke-dasharray="6 7"/><path d="M0-52q-16 6-14 26M0-52q14 8 10 30" fill="none" stroke="#ff8fb5" stroke-width="4" stroke-linecap="round"/>${star(0,-72,2.1,'#f0b93a')}${star(0,-72,1.7,'#ffe28a')}${heart(0,-71,.55,'#ff6f9c')}${twinkle(-25,-88,.8,'#ffd86b')}${twinkle(23,-96,.6,'#ff9dbd')}`;
const bag=`<path d="M-15 24Q-15-9 0-9t15 33" fill="none" stroke="#f0b93a" stroke-width="4.500"/><path d="M-20 18h40q5 0 6 5l3 30q0 9-9 9h-40q-9 0-9-9l3-30q1-5 6-5z" fill="#ff5f8f" stroke="#fff" stroke-width="2"/><path d="M-26 22q26 34 52 0 0-4-6-4h-40q-6 0-6 4z" fill="#ffb3cd"/>${bowAt(0,38,.5,0,'#fff')}<circle cy="38" r="4" fill="#f0b93a"/>`;
const bouquet=`<path d="M-6-4L-30-46h60L6-4l8 34q-14 6-28 0z" fill="#fff1d6" stroke="#ffb3cd" stroke-width="2.500" stroke-linejoin="round"/><g fill="#7cc48a"><circle cx="-26" cy="-46" r="9"/><circle cx="26" cy="-46" r="9"/><circle cx="0" cy="-76" r="9"/><circle cx="-20" cy="-68" r="8"/><circle cx="20" cy="-68" r="8"/></g>${rose(-18,-50,1.05)}${rose(18,-50,1.05)}${rose(0,-42,1.1,'#ffb3cd','#ff8fb5')}${rose(-9,-66,1,'#ffb3cd','#ff8fb5')}${rose(10,-66,1)}`;
const fanArt=`<path d="M0 6L-52-28A62 62 0 0 1 52-28z" fill="#ffc6da" stroke="#ff8fb5" stroke-width="3" stroke-linejoin="round"/><path d="M0 4L-34-46M0 4L-12-56M0 4L12-56M0 4L34-46" stroke="#ff9dbd" stroke-width="2.500"/><path d="M-52-28A62 62 0 0 1 52-28" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 10"/>${flower(-24,-32,1,'#fff')}${flower(0,-42,1.25,'#ff6f9c')}${flower(24,-32,1,'#fff')}<path d="M0 4v18" stroke="#c98a55" stroke-width="7" stroke-linecap="round"/><path d="M0 22q-4 10 0 18" fill="none" stroke="#ff6f9c" stroke-width="3.500" stroke-linecap="round"/>`;
// Ô che sau lưng, tâm tán ô ở (0,0) bán kính 96
const canopy=`<g fill="#fff" stroke="#ffc6da" stroke-width="2">${Array.from({length:16},(_,i)=>`<circle cx="${(90*Math.cos(i*Math.PI/8)).toFixed(1)}" cy="${(90*Math.sin(i*Math.PI/8)).toFixed(1)}" r="17"/>`).join('')}</g><circle r="92" fill="#ffc0d8"/>${[0,2,4,6].map(i=>`<path transform="rotate(${i*45})" d="M0 0L85-35.200A92 92 0 0 1 85 35.200z" fill="#ffdbe8"/>`).join('')}<circle r="74" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>${Array.from({length:8},(_,i)=>flower(Math.round(56*Math.cos(i*Math.PI/4+.4)),Math.round(56*Math.sin(i*Math.PI/4+.4)),.9,'#ff8fb5')).join('')}<circle r="7" fill="#f0b93a"/>`;
const crook='<path d="M0-30V34q0 12 9 12t9-10" fill="none" stroke="#c98a55" stroke-width="6" stroke-linecap="round"/>';
const bangle=(x,y,r)=>at(x,y,1,`<ellipse rx="13" ry="5.500" fill="none" stroke="#f0b93a" stroke-width="4.500"/><g stroke="#fff" stroke-width="1.200"><circle cx="-9" cy="4" r="4" fill="#ff5f8f"/><circle cx="0" cy="6" r="4.500" fill="#8fd0f5"/><circle cx="9" cy="4" r="4" fill="#c9a4f5"/></g>`,r);
const G_HEAD={flowerband,crown,tiara,catears,starclip,nonla,bigbow,...G_HEAD2}, NECK={pearl,heartneck,ruby,starneck,ribbon,...NECK2};
// [hình, góc xoay khi mặc hoodie, góc xoay khi mặc váy]
const G_HAND={wand:[wand,20,34],bag:[bag,0,0],bouquet:[bouquet,6,14],fan:[fanArt,14,22],parasol:[crook,-9,-9],...G_HAND2};
// Màu găng tay của vài bộ hoá trang
const SUIT_HAND={snowman:'#ff6b7f',santa:'#4fa765',icequeen:'#94a6d6',herogirl:'#ffd45c',...SUIT_HAND2};
const pick=(o,k)=>Object.hasOwn(o,k)?o[k]:null;
const steth=`<path d="M122 232q2 44 38 44t38-44" fill="none" stroke="#7d6bd0" stroke-width="7" stroke-linecap="round"/><circle cx="160" cy="284" r="12" fill="#f7cf73" stroke="#7d6bd0" stroke-width="5"/>`;

// Bé Gạo, khung 320 x 460
function gao({mood='happy',wear,doctor=false}={}){
  const u=++uid, w=wear||{}, suit=pick(COSTUMES,w.outfit), d=suit||pick(GAO,w.outfit), held=pick(G_HAND,w.hand), head=pick(G_HEAD,w.head), neck=pick(NECK,w.neck)||'';
  const hx=d?241:254, hy=d?299:279, bows=bowAt(72,132,.9,-24,d?.bows)+bowAt(248,132,.9,24,d?.bows);
  return `<ellipse cx="160" cy="446" rx="92" ry="10" fill="#d8668f" opacity=".25"/>
  ${w.hand==='parasol'?`<path d="M${hx} ${hy}L214 126" stroke="#c98a55" stroke-width="6"/>${at(212,126,.98,canopy,12)}`:''}${suit?`${suit.back('gao')}${suit.hood?'':hairBack}${face(mood,u)}${suit.hood?'':bows}${suit.body('gao')}${head&&!suit.hood?'':suit.front('gao')}${neck}`
  :`${d?(d.back||'')+hairBack:''}${d?d.draw(false,u):hoodie(u,held?' ':'')}
  ${d?'':hoodBack}${neck}${face(mood,u)}${d?bows:hoodFront}`}
  ${head?(w.head==='bigbow'&&!d?at(16,6,.9,head):head):''}
  ${doctor?steth:''}${w.hand==='bracelet'?(d?bangle(233,284,-26)+bangle(89,289,22):bangle(243,287,-48)+bangle(84,297,16)):''}
  ${held?`${at(hx,hy,1,held[0],held[d?2:1])}<circle cx="${hx}" cy="${hy}" r="${d?10:12}" fill="${SUIT_HAND[w.outfit]||C.skin}"/>`:''}`;
}

/* ---------- Bắp ---------- */
const BLACK='#2b232d', TOOTH='#fffdf8';
const bapEyes={
  happy:`<g fill="${C.ink}"><ellipse cx="131" cy="153" rx="11.500" ry="14"/><ellipse cx="193" cy="153" rx="11.500" ry="14"/></g><g fill="#fff"><circle cx="136" cy="147.500" r="4.600"/><circle cx="198" cy="147.500" r="4.600"/><circle cx="127" cy="160" r="2.300"/><circle cx="189" cy="160" r="2.300"/></g>`,
  think:`<g fill="#fff" stroke="${C.ink}" stroke-width="3"><ellipse cx="130" cy="152" rx="13.500" ry="14.500"/><ellipse cx="192" cy="152" rx="13.500" ry="14.500"/></g><g fill="${C.ink}"><ellipse cx="135" cy="150" rx="8.500" ry="11"/><ellipse cx="197" cy="150" rx="8.500" ry="11"/></g><g fill="#fff"><circle cx="138" cy="145.500" r="3.600"/><circle cx="200" cy="145.500" r="3.600"/></g>`,
  yay:`<g fill="none" stroke="${C.ink}" stroke-width="5.500" stroke-linecap="round"><path d="M117 157q12-16 24 0"/><path d="M179 157q12-16 24 0"/></g>`
};
const brows={happy:'M118 133q9-6 19-3M184 128q10-5 19 2',think:'M118 131q10-5 19 0M183 125q10-6 20 0',yay:'M116 135q10-9 22-4M182 131q12-5 22 4'};
// Cười toe, sún một răng sữa
const bapMouths={
  happy:`<path d="M142 178q17 6 36-3-1 21-17 21-15 0-19-18z" fill="#b93a5c"/><path d="M143 178.500q17 6 34-3l-2 8q-15 5-29 1z" fill="${TOOTH}"/><path d="M162 181l8-1.500 0 8q-4 3-8 1z" fill="#b93a5c"/><path d="M139 177q2 3 5 2M181 173q-1 4-4 4" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
  think:`<path d="M150 186q9-7 21-4" fill="none" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/><path d="M175 178q4 3 3 7" fill="none" stroke="${C.skinD}" stroke-width="3" stroke-linecap="round"/>`,
  yay:`<path d="M139 175q21 6 42 0-1 28-21 28t-21-28z" fill="#b93a5c"/><path d="M140 175.500q20 6 40 0l-2 9q-18 5-36 0z" fill="${TOOTH}"/><path d="M162 178l9-1v9l-9 1.500z" fill="#b93a5c"/><path d="M148 196q12-8 24 0-5 7-12 7t-12-7z" fill="#ff9db0"/>`
};
// Tóc: đỉnh dày dựng lên từng chỏm, hai bên cắt sát, mái lưa thưa
const shaved=`<path d="M92 100Q76 122 81 148l9 1q-1-20 8-36zM228 100q16 22 11 48l-9 1q1-20-8-36z" fill="#5b4c57"/>`;
const fringe='Q230 116 226 106L221 121Q214 112 211 104L205 130Q196 118 193 103L186 117Q179 110 177 102L170 133Q158 118 156 102L148 122Q140 112 138 103L128 131Q121 118 119 104L111 119Q105 112 102 106L96 124Q88 116 86 104z';
const spikes=`${shaved}<path d="M86 104Q82 94 86 84L71 72Q88 74 95 66L89 43Q107 52 117 49L121 22Q134 38 146 39L160 8Q165 28 174 37L197 17Q196 37 203 47L228 38Q223 54 227 65L248 70Q236 80 236 92 237 98 234 106${fringe}" fill="${BLACK}" stroke="${BLACK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M104 82q4-10 12-15M140 66q2-9 8-14M176 64q3-9 10-14M210 78q4-7 10-10" fill="none" stroke="#6b5a70" stroke-width="4" stroke-linecap="round"/>`;
const flat=`${shaved}<path d="M86 104Q96 56 160 56T234 106${fringe}" fill="${BLACK}" stroke="${BLACK}" stroke-width="5" stroke-linejoin="round"/>`;
const mask=c=>`<path d="M84 142Q124 118 160 143 196 118 236 142 238 176 202 179 172 180 160 163 148 180 118 179 82 176 84 142z" fill="${c}"/><g fill="#fff"><ellipse cx="130" cy="153" rx="19" ry="19.500"/><ellipse cx="192" cy="153" rx="19" ry="19.500"/></g>`;
const bapFace=(m,u,hair,masked)=>`
  ${hair==='hood'?'':`<g fill="${C.skin}" stroke="${C.skinD}" stroke-width="2"><ellipse cx="86" cy="160" rx="13" ry="16"/><ellipse cx="234" cy="160" rx="13" ry="16"/></g><path d="M80 154q8 4 5 13M240 154q-8 4-5 13" fill="none" stroke="${C.skinD}" stroke-width="3" stroke-linecap="round"/>`}
  <clipPath id="mat${u}"><ellipse cx="160" cy="152" rx="72" ry="65"/></clipPath>
  <ellipse cx="160" cy="152" rx="72" ry="65" fill="${C.skin}"/>
  <g clip-path="url(#mat${u})"><ellipse cx="112" cy="181" rx="13" ry="8.500" fill="#ff9fa6" opacity=".65"/><ellipse cx="208" cy="181" rx="13" ry="8.500" fill="#ff9fa6" opacity=".65"/>${hair==='hood'?flat:''}</g>
  ${hair==='hood'?'':hair==='flat'?flat:spikes}
  ${masked?mask('#e8453f'):`<path d="${brows[m]}" fill="none" stroke="${BLACK}" stroke-width="4.500" stroke-linecap="round"/>`}
  ${bapEyes[m]}<path d="M156 168q4 3.500 8 0" fill="none" stroke="${C.skinD}" stroke-width="3" stroke-linecap="round"/>${bapMouths[m]}`;

// Thân người dáng gầy cho các bộ đồ của Bắp
const TORSO='M121 214h78q15 5 17 24l1 80q-57 13-114 0l1-80q2-19 17-24z';
const torso=(c,more='')=>`<path d="${TORSO}" fill="${c}" ${more}/>`;
const belt=(c,y=306,h=11)=>`<path d="M103 ${y}q57 13 114 0v${h}q-57 13-114 0z" fill="${c}"/>`;
const pants=c=>`<path d="M112 306h96l-4 118h-34l-10-66-10 66h-34z" fill="${c}"/>`;
const boots=(c,trim)=>`<path d="M115 378h33l-2 48h-29zM205 378h-33l2 48h29z" fill="${c}"/><path d="M114 380q17 8 35 0M206 380q-17 8-35 0" fill="none" stroke="${trim}" stroke-width="5" stroke-linecap="round"/>`;
const sleeve=(c,w=25)=>`<path d="M109 239L83 299M211 239l29 50" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const cuffs=(c,w=5)=>`<path d="M75 291l22 10M226 289l22-13" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const hands=c=>`<circle cx="80" cy="307" r="12.500" fill="${c}"/><circle cx="244" cy="296" r="12.500" fill="${c}"/>`;
const gloves=(c,trim)=>`<path d="M94 273l-11 27M231 275l9 15" stroke="${c}" stroke-width="26" stroke-linecap="round"/><path d="M84 266l20 9M220 279l20-13" stroke="${trim}" stroke-width="5" stroke-linecap="round"/>${hands(c)}`;
const skinHands=ic=>ic?'':hands(C.skin);
const bareArms=ic=>ic?'':`<path d="M107 242L82 304M213 242l30 52" stroke="${C.skin}" stroke-width="18" stroke-linecap="round"/>`;
const shortSleeves=(c,d)=>`<path d="M122 214q-24 2-34 42 12 12 28 8zM198 214q24 2 34 40-12 14-28 10z" fill="${c}" stroke="${d}" stroke-width="2.500" stroke-linejoin="round"/>`;
const bareLegs=ic=>ic?'':`<path d="M123 356h24v66h-24zM173 356h24v66h-24z" fill="${C.skin}"/>`;
const socks=c=>`<path d="M121 404h28v18h-28zM171 404h28v18h-28z" fill="${c}"/>`;
const laces=c=>`<path d="M126 424h16M178 424h16" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
const shorts=(c,d)=>`<path d="M110 308h100l8 64q-26 8-50 2l-8-32-8 32q-24 6-50-2z" fill="${c}"/><path d="M103 364q24 8 48 2M217 364q-24 8-48 2" fill="none" stroke="${d}" stroke-width="4"/>`;
const collar=(c,w=6)=>`<path d="M136 214q24 22 48 0" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

const plane=`<path d="M-6-2L-22-22h9L8-3zM-26-2l-9-13h8l9 12z" fill="#f0a92e"/><path d="M-32-4q22-7 46-5 16 2 21 10-6 8-22 9-26 1-41-4-7-4-4-10z" fill="#ffd23f"/><path d="M-4 3l-16 22h10L14 5z" fill="#ffb02e"/><path d="M16-6q8 0 12 5H16z" fill="#fff"/><g fill="#fff"><circle cx="-14" cy="0" r="2.500"/><circle cx="-4" cy="0" r="2.500"/><circle cx="6" cy="0" r="2.500"/></g><path d="M36-7V9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
const spider=`<g fill="none" stroke="${BLACK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M-9-2l-9-7-3 5M-10 3l-11-1-2 7M-8 8l-8 5 1 7M9-2l9-7 3 5M10 3l11-1 2 7M8 8l8 5-1 7"/></g><circle cy="4" r="12" fill="${BLACK}"/><circle cx="-4.500" cy="2" r="4.200" fill="#fff"/><circle cx="4.500" cy="2" r="4.200" fill="#fff"/><circle cx="-3.500" cy="2.500" r="2" fill="${BLACK}"/><circle cx="3.500" cy="2.500" r="2" fill="${BLACK}"/><path d="M-3.500 9q3.500 3 7 0" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>`;
const shuriken='<path d="M0-13l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#dfe7f3" stroke="#9fb0c8" stroke-width="1.500" stroke-linejoin="round"/><circle r="2.500" fill="#5b6b88"/>';
const band=(c,l,badge)=>`<path d="M238 118l28-10-6 15 14 9-34 0z" fill="${l}" stroke="${l}" stroke-width="3" stroke-linejoin="round"/><path d="M83 116q77-36 154 0l1 15q-78-35-156 0z" fill="${c}"/><path d="M84 129q76-33 152 0" fill="none" stroke="${l}" stroke-width="3"/>${badge}`;
const webBand=band('#e23c3c','#a4dc3c',`<circle cx="160" cy="104" r="13" fill="#c9ef6a" stroke="#fff" stroke-width="2.500"/>${at(160,102.5,.46,spider)}`);
const ninjaBand=band('#e8453f','#b92a32',`<rect x="134" y="93" width="52" height="21" rx="6" fill="#c3cddc" stroke="#8f9db5" stroke-width="2"/>${at(160,103.5,.7,shuriken)}`);
const robotBand=`<path d="M84 128Q88 52 160 52t76 76" fill="none" stroke="#8fa3c4" stroke-width="10" stroke-linecap="round"/><path d="M160 50V18" stroke="#8fa3c4" stroke-width="6"/><circle cx="160" cy="12" r="11" fill="#ff5a5f"/><circle cx="156" cy="8" r="3" fill="#fff"/><g fill="#5cc3d8" stroke="#fff" stroke-width="3"><rect x="70" y="134" width="22" height="42" rx="10"/><rect x="228" y="134" width="22" height="42" rx="10"/></g>`;
const bandana=`<path d="M236 108l30 2-10 12 12 12-34-8z" fill="#c4323a" stroke="#c4323a" stroke-width="3" stroke-linejoin="round"/><path d="M82 118Q78 38 160 38t78 80q-78-32-156 0z" fill="#e8453f"/><path d="M82 118q78-32 156 0v10q-78-34-156 0z" fill="#c4323a"/><g fill="#fff"><circle cx="112" cy="80" r="5"/><circle cx="142" cy="62" r="5"/><circle cx="178" cy="62" r="5"/><circle cx="208" cy="80" r="5"/><circle cx="160" cy="86" r="5"/><circle cx="128" cy="98" r="4"/><circle cx="192" cy="98" r="4"/></g>`;
const fireHat=`<path d="M88 104Q88 34 160 34t72 70z" fill="#e8453f"/><path d="M160 34v66M122 46q-14 22-14 54M198 46q14 22 14 54" fill="none" stroke="#c4323a" stroke-width="5"/><path d="M58 112q6-16 42-20 60-10 120 0 36 4 42 20 0 10-14 8-88-28-176 0-14 2-14-8z" fill="#e8453f" stroke="#c4323a" stroke-width="2.500"/><path d="M160 50l22 8q2 28-22 42-24-14-22-42z" fill="#ffd23f" stroke="#f0a92e" stroke-width="2.500"/><path d="M160 62q12 12 9 22-3 7-9 7t-9-7q-1-6 4-10 1 4 4 4 3-6 1-16z" fill="#ff7a35"/>`;
const explorerHat=`<path d="M98 92q-4-62 62-62t62 62z" fill="#d6b374"/><path d="M160 32q-8 14 0 26" fill="none" stroke="#b08a4a" stroke-width="3" stroke-linecap="round"/><path d="M98 78q62-18 124 0v16H98z" fill="#8a5636"/><path d="M46 112q10-20 54-28 60-8 120 0 44 8 54 28-4 10-20 4-94-34-188 0-16 6-20-4z" fill="#e3c68b" stroke="#c9a866" stroke-width="2.500"/>`;
const helmet=`<path d="M160 44q-6-44 40-52 34-2 48 26-22-4-30 8 10 4 12 16-36-14-58 6z" fill="#e8453f" stroke="#e8453f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M70 172Q58 36 160 36t90 136q-4 28-22 30 14-96-68-96T92 202q-18-2-22-30z" fill="#c3cddc" stroke="#8f9db5" stroke-width="3" stroke-linejoin="round"/>
  <path d="M80 116q0-54 80-54t80 54q-34-26-80-26t-80 26z" fill="#e3eaf3" stroke="#8f9db5" stroke-width="3" stroke-linejoin="round"/><path d="M112 82l8 8M134 74l5 9M160 72v9M186 74l-5 9M208 82l-8 8" stroke="#8f9db5" stroke-width="4.500" stroke-linecap="round"/><circle cx="80" cy="118" r="7" fill="#ffd23f"/><circle cx="240" cy="118" r="7" fill="#ffd23f"/>`;
const glass=`<ellipse cx="160" cy="136" rx="116" ry="108" fill="#dff1ff" fill-opacity=".1" stroke="#fff" stroke-width="9"/><ellipse cx="160" cy="136" rx="121" ry="113" fill="none" stroke="#b7c6de" stroke-width="3"/><path d="M66 112q8-34 36-54" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".9"/><circle cx="61" cy="134" r="5" fill="#fff" opacity=".9"/><path d="M100 226q60 26 120 0l4 14q-64 28-128 0z" fill="#ff9a4d" stroke="#f4f7fc" stroke-width="3"/>`;

const patchOn=(x,y,w,h,c,r=0)=>at(x,y,1,`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${-w/2+3}" y="${-h/2+3}" width="${w-6}" height="${h-6}" rx="2" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3.500"/>`,r);
const BAP={
  // Bộ đồ vá te tua: bộ mặc lúc mới chơi
  rags:{draw:ic=>`${bareLegs(ic)}${ic?'':`<path d="M122 382h26v40h-26z" fill="#f2f0ea"/><path d="M122 389h26M122 397h26" stroke="#ff7a59" stroke-width="4"/><path d="M171 408h27v14h-27z" fill="#8ec5e8"/>`}
  ${shoes('#8a7a6c','#d9cdbd')}<path d="M196 430q10-6 16 4 1 9-8 9-9-1-8-13z" fill="${C.skin}" stroke="#6b5d51" stroke-width="2"/><path d="M118 424l22 4M140 422l-20 8" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>
  <path d="M110 308h100l10 70-9-5-8 9-9-8-9 7-9-7-7 5-9-39-8 24-7-5-8 6-8-6-9 5-9-6-7 5z" fill="#7f8794"/><path d="M160 318v20" stroke="#646c79" stroke-width="3" stroke-linecap="round"/>${patchOn(192,346,26,22,'#f0a92e',9)}
  ${bareArms(ic)}<path d="${TORSO}" fill="#d9bf98"/><path d="M103 306l8 17 9-9 9 13 10-11 10 13 11-12 10 13 11-14 9 12 10-13 9 10 8-20z" fill="#d9bf98"/>
  <path d="M122 214q-24 2-34 42 12 12 28 8z" fill="#d9bf98" stroke="#b99a6c" stroke-width="2.500"/><path d="M198 214q24 2 38 34l-9 4 1 12-10-4-4 11-9-8-4 6z" fill="#d9bf98" stroke="#b99a6c" stroke-width="2.500" stroke-linejoin="round"/>
  ${collar('#b99a6c')}${patchOn(136,284,34,30,'#e8655f',-8)}${patchOn(190,254,24,24,'#6fb1df',12)}
  <g>${star(182,293,1.45,'#ffd23f',10)}<path d="M174 289l16 8M190 288l-14 12" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></g>
  <path d="M138 240l18-6" stroke="#8f9db5" stroke-width="3" stroke-linecap="round"/><circle cx="138" cy="241" r="4" fill="none" stroke="#8f9db5" stroke-width="2.500"/>
  <path d="M106 309q54 13 108 0" fill="none" stroke="#8a5636" stroke-width="5" stroke-linecap="round"/><path d="M160 316q-16-8-15 4 6 7 15-4 16-8 15 4-6 7-15-4zM156 320l-7 15M164 320l8 13" fill="none" stroke="#8a5636" stroke-width="4" stroke-linecap="round"/>
  <path d="M95 240l13 6M91 250l13 6M104 238l-9 21M112 292l-6-8M150 262l9 5M148 270l9 5M158 259l-6 19" stroke="${C.ink}" stroke-width="2.500" stroke-linecap="round" opacity=".75"/>
  ${ic?'':`<path d="M284 206q16 10 4 20-14 8-6 20" fill="none" stroke="#b9a48c" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="1 6"/><g transform="translate(274 196) rotate(-18)"><g class="flap"><ellipse cx="-5" cy="-7" rx="5" ry="8" fill="#cfe6f5" stroke="#9fb9cc" stroke-width="1.500" transform="rotate(-28 -5 -7)"/><ellipse cx="5" cy="-7" rx="5" ry="8" fill="#cfe6f5" stroke="#9fb9cc" stroke-width="1.500" transform="rotate(28 5 -7)"/></g><ellipse rx="8" ry="6.500" fill="#5b5468"/><circle cx="-4" cy="-1" r="2.500" fill="#fff"/><circle cx="3" cy="-1" r="2.500" fill="#fff"/><circle cx="-4" cy="-.5" r="1.200" fill="${C.ink}"/><circle cx="3" cy="-.5" r="1.200" fill="${C.ink}"/></g>`}`},
  redtee:{draw:ic=>`${bareLegs(ic)}${socks('#fff')}${shoes('#5a6378','#fff')}${laces('#fff')}
    ${shorts('#4b4f5c','#373a45')}${bareArms(ic)}${torso('#ee3b3b')}${shortSleeves('#ee3b3b','#c92b30')}${belt('#c92b30',311,6)}<path d="M152 324q-6 12-3 20M168 324q6 12 3 20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    ${collar('#c92b30')}${at(158,274,1.15,plane,-12)}<path d="M124 296q-8-5-2-10 6-6 12 0 8-2 9 5 0 5-6 5zM184 246q-6-4-1-8 4-5 9 0 7-2 7 4 0 4-4 4z" fill="#fff" opacity=".9"/>`},
  dinotee:{draw:ic=>`${bareLegs(ic)}${socks('#fff')}${shoes('#ff7a59','#fff')}${laces('#fff')}
    ${shorts('#4f7fc4','#3b66a8')}${bareArms(ic)}${torso('#6cc47a')}${shortSleeves('#6cc47a','#4fa763')}${belt('#4fa763',311,6)}
    ${collar('#4fa763')}<circle cx="160" cy="272" r="31" fill="#fff6d8"/>${dinoAt(158,276,.86,'#3f9b5f')}`},
  dino:{hood:true,back:`<path d="M190 330q46 52 96 34 20-10 26-44 18 60-22 88-52 30-104-8z" fill="#5dbb6c"/><g fill="#ffb347" stroke="#ffb347" stroke-width="3" stroke-linejoin="round"><path d="M238 366l4-22 16 24zM268 367l12-18 6 20zM294 350l16-10-4 20z"/></g><path d="M204 396q46 24 82 0" fill="none" stroke="#c9efb8" stroke-width="9" stroke-linecap="round" opacity=".8"/>`,
    draw:ic=>`<path d="M108 300h104l2 124h-46l-8-54-8 54h-46z" fill="#5dbb6c"/><path d="M146 442h-34q-10 0-9-12 3-16 22-16h23zM174 442h34q10 0 9-12-3-16-22-16h-23z" fill="#4ba55c"/><g fill="#fff6d8"><circle cx="112" cy="438" r="5"/><circle cx="125" cy="439" r="5"/><circle cx="138" cy="439" r="5"/><circle cx="208" cy="438" r="5"/><circle cx="195" cy="439" r="5"/><circle cx="182" cy="439" r="5"/></g>
    <path d="M118 214h84q16 5 18 24l2 80q-62 14-124 0l2-80q2-19 18-24z" fill="#5dbb6c"/><path d="M128 224h64q14 50 4 98-36 20-72 0-10-48 4-98z" fill="#d9f5c4"/><path d="M125 252q35 9 70 0M122 276q38 9 76 0M122 300q38 10 76 0" fill="none" stroke="#a9dd98" stroke-width="4" stroke-linecap="round"/>
    ${sleeve('#5dbb6c',29)}${skinHands(ic)}${cuffs('#4ba55c',8)}`},
  spider:{top:webBand,band:true,draw:(ic,u)=>`${pants('#3a3d4c')}${boots('#e23c3c','#a4dc3c')}${shoes('#e23c3c','#b92a32')}
    ${torso('#3a3d4c')}${sleeve('#3a3d4c')}${gloves('#e23c3c','#a4dc3c')}
    <clipPath id="to${u}"><path d="M114 213h92l18 42-26 6-8 62q-30 6-60 0l-8-62-26-6z"/></clipPath><g clip-path="url(#to${u})"><rect x="80" y="200" width="160" height="130" fill="#e23c3c"/>
    <g fill="none" stroke="#ffc9b8" stroke-width="2.200"><path d="M160 262V200M160 262L112 200M160 262L82 232M160 262L84 270M160 262l-30 70M160 262v70M160 262l30 70M160 262l76 8M160 262l78-30M160 262l48-62"/><path d="M160 226q-13 5-22 8-9 7-16 17 0 8-3 15 8 8 11 18 9 1 17 7 6-4 13-3 7-1 13 3 8-6 17-7 3-10 11-18-3-7-3-15-7-10-16-17-9-3-22-8z"/><path d="M160 208q-17 6-34 12-12 10-24 24M160 208q17 6 34 12 12 10 24 24M121 300q20-1 39 8 19-9 39-8"/></g></g>
    <circle cx="160" cy="262" r="26" fill="#c9ef6a" stroke="#fff" stroke-width="3.500"/>${at(160,259,1,spider)}<path d="M112 330l4 44M208 330l-4 44" stroke="#a4dc3c" stroke-width="4" stroke-linecap="round"/>${belt('#a4dc3c',308,9)}`},
  hero:{draw:()=>`${pants('#5a4bc4')}<path d="M114 370l17 8 17-8-2 54h-29zM206 370l-17 8-17-8 2 54h29z" fill="#ffd23f"/>${shoes('#ffd23f','#f0a92e')}
    ${torso('#6f5fe0')}${sleeve('#6f5fe0')}${gloves('#ffd23f','#fff')}
    <path d="M120 214l-26 12 14 26 26-14zM200 214l26 12-14 26-26-14z" fill="#ffd23f"/><path d="M106 308h108l-10 32q-22 6-44 14-22-8-44-14z" fill="#4a3cae"/>${belt('#ffd23f')}<circle cx="160" cy="318" r="10" fill="#fff" stroke="#f0a92e" stroke-width="3"/>
    <path d="M160 228l36 34-36 36-36-36z" fill="#ff5a5f" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>${boltAt(160,262,1.2)}`},
  astro:{glass:true,flat:true,back:`<path d="M88 218h144q12 0 12 14v76q0 12-12 12H88q-12 0-12-12v-76q0-14 12-14z" fill="#9fb0c8"/>`,
    draw:()=>`${pants('#f4f7fc')}<path d="M114 362h36M206 362h-36" stroke="#ff9a4d" stroke-width="8"/><path d="M116 392h33M204 392h-33" stroke="#d5deec" stroke-width="4"/>${shoes('#8fa3c4','#6b80a5')}
    ${torso('#f4f7fc','stroke="#d5deec" stroke-width="2.500"')}${sleeve('#d5deec',31)}${sleeve('#f4f7fc',27)}<path d="M82 268l24 10M218 274l24-14" stroke="#ff9a4d" stroke-width="7" stroke-linecap="round"/>${hands('#8fa3c4')}
    <rect x="126" y="258" width="68" height="42" rx="10" fill="#dfe7f3"/><circle cx="140" cy="271" r="6" fill="#ff5a5f"/><circle cx="140" cy="288" r="6" fill="#ffd23f"/><rect x="153" y="266" width="33" height="26" rx="5" fill="#3f5f9e"/><path d="M157 281h6l4-8 5 13 4-5h6" fill="none" stroke="#8ff0c0" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>${belt('#ff9a4d',308,9)}`},
  knight:{top:helmet,flat:true,draw:()=>`${pants('#aab6c9')}<g fill="#dbe3ee" stroke="#8f9db5" stroke-width="2.500"><ellipse cx="131" cy="374" rx="17" ry="13"/><ellipse cx="189" cy="374" rx="17" ry="13"/></g><path d="M117 400h31M203 400h-31" stroke="#8f9db5" stroke-width="3"/>${shoes('#8f9db5','#74839e')}
    ${torso('#c3cddc')}${sleeve('#c3cddc',26)}<path d="M84 270l22 9M218 276l22-13" stroke="#8f9db5" stroke-width="4" stroke-linecap="round"/>${hands('#8f9db5')}
    <path d="M126 216h68l8 134-21 16-21-14-21 14-21-16z" fill="#3f76c9"/><path d="M118 342l21 15 21-14 21 14 21-15 1 8-22 16-21-14-21 14-22-16z" fill="#ffd23f"/>
    <g fill="#dbe3ee" stroke="#8f9db5" stroke-width="2.500"><path d="M122 214q-32-2-34 32 18 12 36 2zM198 214q32-2 34 32-18 12-36 2z"/></g><g fill="#8f9db5"><circle cx="102" cy="238" r="3"/><circle cx="218" cy="238" r="3"/></g>
    ${belt('#a5683f',304,11)}<rect x="150" y="307" width="20" height="18" rx="4" fill="#ffd23f"/><path d="M134 236h52v28q-2 24-26 34-24-10-26-34z" fill="#fff" stroke="#ffd23f" stroke-width="3"/>${dinoAt(159,265,.66,'#e8553f','#ffb02e')}`},
  explorer:{top:explorerHat,flat:true,draw:ic=>`${bareLegs(ic)}${socks('#e8553f')}${shoes('#9a6240','#6e4229')}${laces('#ffe0a3')}
    ${shorts('#b98d5a','#9a7244')}${bareArms(ic)}${torso('#fff3d6')}${shortSleeves('#ecd6a2','#c9ad72')}
    <path d="M121 214h21l6 108q-24 0-45-5l1-79q2-19 17-24zM199 214h-21l-6 108q24 0 45-5l-1-79q-2-19-17-24z" fill="#d6b374"/><g fill="#ecd6a2" stroke="#b08a4a" stroke-width="2"><rect x="110" y="272" width="30" height="28" rx="4"/><rect x="180" y="272" width="30" height="28" rx="4"/></g><path d="M110 281h30M180 281h30" stroke="#b08a4a" stroke-width="2.500"/>
    ${belt('#8a5636')}<rect x="149" y="308" width="22" height="18" rx="4" fill="#ffd23f"/><path d="M189 272l8-20 6 2-6 18z" fill="#4fb3c8"/>
    <path d="M124 214q36 26 72 0l4 14q-20 14-34 14l6 24-12-8-12 8 6-24q-16 0-34-14z" fill="#e8553f"/><g fill="#fff"><circle cx="136" cy="228" r="2.500"/><circle cx="184" cy="228" r="2.500"/><circle cx="160" cy="236" r="2.500"/></g>`},
  robot:{top:robotBand,draw:()=>`<path d="M116 310h32v104h-32zM172 310h32v104h-32z" fill="#8fa3c4"/><path d="M116 332h32M116 350h32M116 386h32M116 400h32M172 332h32M172 350h32M172 386h32M172 400h32" stroke="#7086ab" stroke-width="4"/><g fill="#5cc3d8" stroke="#fff" stroke-width="2.500"><circle cx="132" cy="368" r="12"/><circle cx="188" cy="368" r="12"/></g><path d="M106 442v-18q0-12 12-12h30v30zM214 442v-18q0-12-12-12h-30v30z" fill="#5b7fb5"/><path d="M106 436h42v6h-42zM214 436h-42v6h42z" fill="#ffd23f"/>
    <path d="M109 239L83 299M211 239l29 50" stroke="#8fa3c4" stroke-width="20" stroke-linecap="round"/><path d="M97 243l18 8M91 257l18 8M85 271l18 8M207 253l18-10M215 267l18-10M223 281l18-10" stroke="#7086ab" stroke-width="4" stroke-linecap="round"/>${hands('#5b7fb5')}
    <rect x="102" y="212" width="116" height="112" rx="18" fill="#c9d6ea" stroke="#9fb0c8" stroke-width="3"/><g fill="#5cc3d8" stroke="#fff" stroke-width="2.500"><circle cx="106" cy="236" r="14"/><circle cx="214" cy="236" r="14"/></g>
    <rect x="126" y="240" width="68" height="44" rx="9" fill="#34497a"/><path d="M160 276q-20-14-15-24 7-9 15 0 8-9 15 0 5 10-15 24z" fill="#ff6b7f"/>
    <circle cx="134" cy="302" r="7" fill="#ff5a5f"/><circle cx="154" cy="302" r="7" fill="#ffd23f"/><circle cx="174" cy="302" r="7" fill="#6cc47a"/><path d="M192 296v12" stroke="#7086ab" stroke-width="5" stroke-linecap="round"/>`},
  ninja:{top:ninjaBand,band:true,draw:ic=>`${pants('#36425f')}<path d="M116 386l31 8M116 400l31 8M116 404l31-10M204 386l-31 8M204 400l-31 8M204 404l-31-10" stroke="#e6ebf5" stroke-width="4" stroke-linecap="round"/>${shoes('#273049')}<path d="M126 420v12M194 420v12" stroke="#e6ebf5" stroke-width="3" stroke-linecap="round"/>
    ${torso('#41507a')}${sleeve('#41507a',27)}<path d="M94 273l-9 20M231 275l7 12" stroke="#e6ebf5" stroke-width="22" stroke-linecap="round"/><path d="M84 278l20 6M80 290l20 6M222 284l20-8M228 292l18-10" stroke="#b9c6da" stroke-width="3" stroke-linecap="round"/>${skinHands(ic)}
    <path d="M136 213l30 40-12 58h-51l1-20q38-16 44-36l-26-38z" fill="#36425f"/><path d="M130 213q14 34 44 54M190 213q-10 34-50 62" fill="none" stroke="#e8453f" stroke-width="8" stroke-linecap="round"/>${belt('#e8453f',300,13)}<path d="M126 312l-10 40 14-4 8 8 4-42z" fill="#e8453f"/><circle cx="133" cy="313" r="8" fill="#c4323a"/>${at(186,284,1,shuriken,20)}`},
  pirate:{top:bandana,flat:true,draw:ic=>`${ic?'':`<path d="M123 356h24v40h-24zM173 356h24v40h-24z" fill="${C.skin}"/>`}<path d="M110 306h100l8 60-10 12-9-8-10 12-10-9-10 8-9-38-9 38-10-8-10 9-10-12-9 8-10-12z" fill="#7a5a44"/>${boots('#4a3a44','#ffd23f')}${shoes('#4a3a44','#332831')}
    ${torso('#fff')}<path d="M103 240q57 14 114 0v11q-57 14-114 0zM103 264q57 14 114 0v11q-57 14-114 0zM103 288q57 14 114 0v11q-57 14-114 0z" fill="#e8453f"/>${sleeve('#fff',27)}<path d="M94 246l22 9M85 266l22 9M207 257l20-13M219 275l20-13" stroke="#e8453f" stroke-width="7" stroke-linecap="round"/>${skinHands(ic)}${cuffs('#e8453f',6)}
    <path d="M121 214h16q-2 60 8 108-24 0-42-5l1-79q2-19 17-24zM199 214h-16q2 60-8 108 24 0 42-5l-1-79q-2-19-17-24z" fill="#2f4f86"/><g fill="#ffd23f"><circle cx="132" cy="250" r="4"/><circle cx="134" cy="272" r="4"/><circle cx="188" cy="250" r="4"/><circle cx="186" cy="272" r="4"/></g>
    ${belt('#4a3a44',303,13)}<rect x="146" y="303" width="28" height="24" rx="5" fill="#ffd23f"/><rect x="153" y="310" width="14" height="10" rx="2" fill="#4a3a44"/>`},
  firefighter:{top:fireHat,flat:true,draw:()=>`${pants('#f5b83d')}<path d="M114 366h35M206 366h-35" stroke="#e23c3c" stroke-width="14"/><path d="M114 366h35M206 366h-35" stroke="#f4f7fc" stroke-width="7"/>${boots('#4a4a58','#e23c3c')}${shoes('#4a4a58','#33333f')}
    <path d="M120 214h80q16 5 18 24l4 100q-62 14-124 0l4-100q2-19 18-24z" fill="#f5b83d"/>${sleeve('#f5b83d',28)}<path d="M85 266l22 9M219 275l21-13" stroke="#e23c3c" stroke-width="13" stroke-linecap="round"/><path d="M85 266l22 9M219 275l21-13" stroke="#f4f7fc" stroke-width="6" stroke-linecap="round"/>${hands('#4a4a58')}
    <path d="M99 312q61 14 122 0v15q-61 14-122 0z" fill="#e23c3c"/><path d="M99 316q61 14 122 0v7q-61 14-122 0z" fill="#f4f7fc"/><path d="M160 226v118" stroke="#d99a24" stroke-width="5"/><g fill="#8f9db5"><rect x="150" y="244" width="20" height="8" rx="3"/><rect x="150" y="272" width="20" height="8" rx="3"/><rect x="150" y="298" width="20" height="8" rx="3"/></g>
    <path d="M128 216l32 18 32-18 6 12-38 22-38-22z" fill="#4a4a58"/><circle cx="188" cy="278" r="15" fill="#e23c3c"/><path d="M188 268q9 9 6 16-2 5-6 5t-6-5q-1-4 3-7 1 3 2 3 3-5 1-12z" fill="#ffd23f"/><rect x="112" y="266" width="26" height="24" rx="4" fill="#d99a24"/>`},
  racer:{draw:()=>`${pants('#f4f7fc')}<path d="M113 312h15l0 112h-10zM207 312h-15l0 112h10z" fill="#2f9fd6"/>${shoes('#2f9fd6','#fff')}${laces('#fff')}
    ${torso('#2f9fd6')}<path d="M126 214h68l-10 106q-24 4-48 0z" fill="#f4f7fc"/><path d="M160 226v96" stroke="#b7c6de" stroke-width="3"/>${sleeve('#2f9fd6',26)}<path d="M103 236L80 290M217 236l24 42" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${hands('#ff7a35')}${cuffs('#ff7a35',7)}
    <circle cx="160" cy="268" r="24" fill="#ff7a35" stroke="#fff" stroke-width="3"/><path d="M150 256h20l-11 26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M138 212h44v14q-22 10-44 0z" fill="#ff7a35"/>${belt('#fff',300,16)}<path d="M103 300l12 2v8l-12-2zM127 305l12 2v8l-12-2zM151 307h12v8h-12zM175 306l12-1v8l-12 1zM199 303l12-2v8l-12 2zM115 310l12 2v8l-12-2zM139 314l12 1v8l-12-1zM163 315l12-1v8l-12 1zM187 313l12-2v8l-12 2zM211 309l6-1v8l-6 1z" fill="#3a3a48"/>`},
  prince:{draw:ic=>`${pants('#fff7e8')}<path d="M118 312v64M202 312v64" stroke="#ffd23f" stroke-width="4"/>${boots('#5a3f36','#ffd23f')}${shoes('#5a3f36','#40291f')}
    <path d="M121 214h78q15 5 17 24l5 98q-26 12-46 2l-15-22-15 22q-20 10-46-2l5-98q2-19 17-24z" fill="#3f6fd0"/>${sleeve('#3f6fd0',26)}${skinHands(ic)}${cuffs('#ffd23f',8)}
    <path d="M160 226v84" stroke="#ffd23f" stroke-width="4"/><path d="M122 216l84 84-10 14-90-88z" fill="#e8453f"/><path d="M122 216l84 84M106 226l90 88" stroke="#ffd23f" stroke-width="2.500"/><g fill="#ffd23f"><circle cx="146" cy="292" r="5"/><circle cx="174" cy="292" r="5"/><circle cx="146" cy="274" r="5"/><circle cx="174" cy="244" r="5"/></g>${star(192,262,.8,'#ffe28a')}
    <g fill="#ffd23f" stroke="#e8a52b" stroke-width="2"><path d="M124 213q-28-2-36 24 16 10 32 2zM196 213q28-2 36 24-16 10-32 2z"/></g><path d="M90 238v9M98 241v10M106 242v10M230 238v9M222 241v10M214 242v10" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><path d="M136 212h48v14q-24 12-48 0z" fill="#ffd23f"/>${belt('#ffd23f',302,8)}`}
};
const GLOVE={spider:'#e23c3c',hero:'#ffd23f',astro:'#8fa3c4',knight:'#8f9db5',robot:'#5b7fb5',firefighter:'#4a4a58',racer:'#ff7a35'};
const dinoHoodBack=`<g fill="#ffb347" stroke="#ffb347" stroke-width="4" stroke-linejoin="round">${[-50,-26,0,26,50].map(r=>`<path transform="rotate(${r} 160 146)" d="M142 48L160 ${r?18:8}l18 ${r?30:40}z"/>`).join('')}</g>
  <path d="M160 40C98 40 62 90 64 148c1 50 40 84 96 84s95-34 96-84c2-58-34-108-96-108z" fill="#5dbb6c"/>
  <circle cx="106" cy="66" r="19" fill="#5dbb6c"/><circle cx="214" cy="66" r="19" fill="#5dbb6c"/><circle cx="106" cy="63" r="12.500" fill="#fff"/><circle cx="214" cy="63" r="12.500" fill="#fff"/><circle cx="109" cy="64" r="7" fill="${C.ink}"/><circle cx="217" cy="64" r="7" fill="${C.ink}"/><circle cx="111.500" cy="61" r="2.500" fill="#fff"/><circle cx="219.500" cy="61" r="2.500" fill="#fff"/>
  <ellipse cx="160" cy="151" rx="79" ry="71" fill="#4ba55c"/>`;
const dinoTeeth=`<g fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round">${[-52,-35,-18,0,18,35,52].map(d=>{const a=d*Math.PI/180; return `<path transform="translate(${(160+76*Math.sin(a)).toFixed(1)} ${(151-68*Math.cos(a)).toFixed(1)}) rotate(${d})" d="M-8 0h16L0 14z"/>`}).join('')}</g>`;
const hoodDown='<path d="M92 226q2-26 68-26t68 26q-30 20-68 20t-68-20z" fill="#4ba55c"/>';

const cap=`<path d="M80 116Q76 34 160 34t80 82q-80-34-160 0z" fill="#3f86d8"/><path d="M160 34q-22 20-24 64M160 34q22 20 24 64" fill="none" stroke="#2d6bb5" stroke-width="2.500"/><circle cx="160" cy="34" r="6" fill="#ffd23f"/>
  <circle cx="160" cy="70" r="18" fill="#fff"/>${boltAt(160,70,.62,'#ff7a59')}<path d="M80 112q80-42 160 0 12 14-4 17-76-32-152 0-16-3-4-17z" fill="#ffd23f"/><path d="M82 114q78-40 156 0" fill="none" stroke="#f0a92e" stroke-width="3"/>`;
const dinohatBack=`<path d="M160 6q22 0 34 14 22-4 36 12 22 4 28 24 18 12 14 34 12 18 0 36 2 26-18 36L66 162q-20-10-18-36-12-18 0-36-4-22 14-34 6-20 28-24 14-16 36-12 12-14 34-14z" fill="#ff9a5c"/><path d="M160 24q82 2 92 98 0 20-8 34H76q-8-14-8-34 10-96 92-98z" fill="#ffc48a"/><g fill="#ff9a5c"><circle cx="82" cy="80" r="8"/><circle cx="238" cy="80" r="8"/><circle cx="124" cy="38" r="7"/><circle cx="196" cy="38" r="7"/></g>`;
const dinohat=`<path d="M80 118Q74 46 160 46t80 72q-80-36-160 0z" fill="#4fb8a8"/><path d="M80 118q80-36 160 0l-2 10q-78-34-156 0z" fill="#3a9c8d"/>
  <g fill="#fff6d8" stroke="#e8d6a0" stroke-width="2.500" stroke-linejoin="round"><path d="M104 76Q92 38 96 10q26 20 34 54-12 2-26 12zM216 76q12-38 8-66-26 20-34 54 12 2 26 12zM149 92q1-18 11-28 10 10 11 28-11-3-22 0z"/></g><g fill="#fff"><circle cx="126" cy="88" r="8"/><circle cx="194" cy="88" r="8"/></g><circle cx="128" cy="89" r="4.500" fill="${C.ink}"/><circle cx="196" cy="89" r="4.500" fill="${C.ink}"/>`;
const pilotBack='<path d="M76 100q-14 46 4 104 12 8 22-6l2-90zM244 100q14 46-4 104-12 8-22-6l-2-90z" fill="#8a5636"/>';
const pilot=`<path d="M70 150Q62 34 160 34t90 116q-2 30-16 42-10-2-10-16 4-66-64-66T96 176q0 14-10 16-14-12-16-42z" fill="#a5683f"/><path d="M160 34v74" stroke="#8a5636" stroke-width="3"/><path d="M88 168q-6-60 72-62t72 62" fill="none" stroke="#ecd6a2" stroke-width="6" stroke-linecap="round"/>
  <path d="M74 92q86-26 172 0" fill="none" stroke="#5a3f36" stroke-width="9"/><g fill="#bfe6fb" stroke="#ffd23f" stroke-width="6"><ellipse cx="130" cy="76" rx="25" ry="20"/><ellipse cx="190" cy="76" rx="25" ry="20"/></g><path d="M117 76q2-9 10-11M177 76q2-9 10-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="158" r="5" fill="#ffd23f"/><circle cx="238" cy="158" r="5" fill="#ffd23f"/>`;
const wizard=`<path d="M92 98Q124 48 140-2q8-26 46-34 10 0 4 8-16 6-14 20 12 58 52 106z" fill="#6a55cf"/><path d="M96 92q64-22 128 0l6 14q-70-24-140 0z" fill="#ffd23f"/><path d="M40 118q8-20 54-24 66-10 132 0 46 4 54 24-6 12-24 6-96-34-192 0-18 6-24-6z" fill="#5443b0"/>${star(150,58,1.2,'#ffe28a')}${star(184,70,.7,'#ffe28a')}${star(160,14,.8,'#ffe28a')}${twinkle(124,78,.7)}${twinkle(174,36,.7)}`;
const goldcrown=at(160,84,1.12,`<g transform="translate(-160 -84)">${crownArt(`<path d="M160 50l10 12-10 12-10-12z" fill="#e8453f" stroke="#fff" stroke-width="2"/><g fill="#e8453f"><circle cx="102" cy="35" r="5"/><circle cx="141" cy="21" r="5"/><circle cx="179" cy="21" r="5"/><circle cx="218" cy="35" r="5"/></g>`,'#3f86d8')}</g>`);
const hardhat=`<path d="M84 106Q82 34 160 34t76 72z" fill="#ffc72e"/><path d="M144 34h32v66h-32z" fill="#ffe07a"/><path d="M112 48q-12 20-12 50M208 48q12 20 12 50" fill="none" stroke="#f0a92e" stroke-width="5" stroke-linecap="round"/><path d="M66 112q4-12 28-16 66-12 132 0 24 4 28 16-2 10-16 7-78-26-156 0-14 3-16-7z" fill="#ffc72e" stroke="#f0a92e" stroke-width="3"/><circle cx="160" cy="70" r="17" fill="#fff"/>${dinoAt(159,73,.44)}`;
const B_HEAD={cap,dinohat,pilot,wizard,goldcrown,helmet:hardhat,...B_HEAD2}, B_HEADBACK={dinohat:dinohatBack,pilot:pilotBack};

const capeBack=`<path d="M116 212Q58 316 50 420q28 14 54 4 28 12 56 4 28 8 56-4 26 10 54-4-8-104-66-208z" fill="#e8453f"/><path d="M96 280q-16 60-18 140M224 280q16 60 18 140M130 380q-2 24-2 44M190 380q2 24 2 44" fill="none" stroke="#c4323a" stroke-width="4" stroke-linecap="round"/>`;
const capeFront=`<path d="M108 218q52 32 104 0l4 12q-56 36-112 0z" fill="#e8453f" stroke="#fff" stroke-width="2.500"/>${star(160,242,1.05,'#ffd23f')}`;
const medal=`<path d="M124 216l36 56 36-56-13-3-23 36-23-36z" fill="#3f86d8"/><path d="M130 214.500l30 47 30-47" fill="none" stroke="#fff" stroke-width="3"/><circle cx="160" cy="288" r="21" fill="#ffd23f" stroke="#eda52b" stroke-width="4"/>${star(160,288,1.05,'#fff6c9')}`;
const cord=c=>`<path d="M120 216q10 38 40 42 30-4 40-42" fill="none" stroke="${c}" stroke-width="4.500" stroke-linecap="round"/>`;
const tooth=`${cord('#7a4a30')}<g stroke="#fff" stroke-width="1.500"><circle cx="134" cy="246" r="6" fill="#4fb3c8"/><circle cx="186" cy="246" r="6" fill="#4fb3c8"/><circle cx="146" cy="254" r="5" fill="#ff7a59"/><circle cx="174" cy="254" r="5" fill="#ff7a59"/></g><path d="M147 256q13-6 26 0 0 22-15 36-10-14-11-36z" fill="#fffaf0" stroke="#d8c4a0" stroke-width="2.500" stroke-linejoin="round"/><path d="M155 264q0 8 3 14" fill="none" stroke="#e6d6b8" stroke-width="3" stroke-linecap="round"/>`;
const scarf=`<path d="M112 230Q76 230 54 256q-10 16-32 16 10 16 26 16-10 6-22 4 20 20 46 4 24-18 46-32z" fill="#ffb02e"/><path d="M104 238q-24 2-38 24" fill="none" stroke="#e8902a" stroke-width="4" stroke-linecap="round"/><path d="M106 216q54 34 108 0 8 12 2 24-56 32-112 0-6-12 2-24z" fill="#ffc72e"/><path d="M112 230q48 26 96 0" fill="none" stroke="#e8902a" stroke-width="3.500" stroke-linecap="round"/><circle cx="116" cy="238" r="11" fill="#ffb02e" stroke="#e8902a" stroke-width="2.500"/>`;
const whistle=`${cord('#3f86d8')}<circle cx="160" cy="261" r="5" fill="none" stroke="#8f9db5" stroke-width="3"/><path d="M142 268h42v13h-13a15 15 0 1 1-29-3z" fill="#ff7a35" stroke="#d95a1c" stroke-width="2.500" stroke-linejoin="round"/><circle cx="156" cy="284" r="6" fill="#fff"/><path d="M168 268v7" stroke="#d95a1c" stroke-width="4"/>`;
const B_NECK={cape:capeFront,medal,tooth,scarf,whistle,...B_NECK2};

const magnifier=`<path d="M0 26V-22" stroke="#8a5636" stroke-width="12" stroke-linecap="round"/><path d="M0-22v-10" stroke="#ffd23f" stroke-width="9"/><circle cy="-60" r="29" fill="#d9f2ff" fill-opacity=".75" stroke="#ffb02e" stroke-width="8"/><path d="M-16-64q3-12 14-14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
const hammer=`<path d="M0 34V-56" stroke="#b5764a" stroke-width="11" stroke-linecap="round"/><path d="M0 34V18" stroke="#e8453f" stroke-width="13" stroke-linecap="round"/><path d="M-30-72h32q26 0 40 20-18-6-38-4h-34q-6 0-6-8t6-8z" fill="#9fb0c8" stroke="#7486a3" stroke-width="3" stroke-linejoin="round"/><path d="M-22-66h20" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
const shield=`<path d="M0-48q22 14 44 10 6 58-44 88-50-30-44-88 22 4 44-10z" fill="#ffd23f" stroke="#eda52b" stroke-width="3" stroke-linejoin="round"/><path d="M0-36q17 10 33 8 3 42-33 65z" fill="#2f63b8"/><path d="M0-36q-17 10-33 8-3 42 33 65z" fill="#4a86dc"/>${boltAt(0,-1,1.1,'#fff')}`;
const torch=`<path d="M-15-50L-46-118q46-22 92 0L15-50z" fill="#ffe680" opacity=".6"/><path d="M-10-50L-24-112q24-8 48 0L10-50z" fill="#fff6c0" opacity=".8"/><path d="M-9-24H9v50q0 6-9 6t-9-6z" fill="#e8453f"/><path d="M-9-24L-17-46h34L9-24z" fill="#5b6b88"/><path d="M-19-52h38v8h-38z" fill="#8fa3c4"/><rect x="-4" y="-16" width="8" height="8" rx="3" fill="#ffd23f"/>`;
const sword=`<path d="M-9-18V-84l9-16 9 16v66z" fill="#e6b679" stroke="#c08a4c" stroke-width="2.500" stroke-linejoin="round"/><path d="M0-90v68" stroke="#c99a5c" stroke-width="2.500"/><path d="M-26-20h52v10h-52z" fill="#a5683f" stroke="#a5683f" stroke-width="4" stroke-linejoin="round"/><path d="M0-10v36" stroke="#8a5636" stroke-width="10" stroke-linecap="round"/><path d="M-5 12l10-4M-5 20l10-4" stroke="#e6b679" stroke-width="2.500"/><circle cy="30" r="8" fill="#ffd23f"/>${star(0,-15,.5,'#ffd23f')}`;
const binoculars=`<path d="M-8-22h16v24H-8z" fill="#3f5a4c"/><path d="M-28 6l5-32q1-5 6-5h9q5 0 5 5l3 32zM28 6l-5-32q-1-5-6-5H8q-5 0-5 5L0 6z" fill="#5f8f6e"/><path d="M-31 4h32v11h-32zM-1 4h32v11H-1z" fill="#3f5a4c"/><path d="M-26-24h20M6-24h20" stroke="#ffd23f" stroke-width="4"/><g fill="#bfe6fb"><ellipse cx="-15" cy="15" rx="13" ry="4"/><ellipse cx="15" cy="15" rx="13" ry="4"/></g>`;
const dinoegg=`<path d="M-24-44q-2-26 24-28 26 2 24 28z" fill="#6cc47a"/><path d="M-6-72l6-11 6 11z" fill="#ffb347"/><g fill="#fff"><circle cx="-9" cy="-55" r="7"/><circle cx="9" cy="-55" r="7"/></g><circle cx="-7.500" cy="-55" r="4" fill="${C.ink}"/><circle cx="10.500" cy="-55" r="4" fill="${C.ink}"/><path d="M-5-46q5 4 10 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/><path d="M-28-44l9 8 9-9 10 9 10-9 9 9 9-8q7 48-28 50-35-2-28-50z" fill="#fff3d6" stroke="#e0c898" stroke-width="2.500" stroke-linejoin="round"/><g fill="#8fd0c0"><circle cx="-14" cy="-20" r="6"/><circle cx="10" cy="-26" r="5"/><circle cx="14" cy="-8" r="5"/><circle cx="-4" cy="-6" r="4"/></g>`;
const robotarm=`<path d="M-15 38L-13-6h26l2 44q-15 8-30 0z" fill="#8fa3c4" stroke="#7086ab" stroke-width="2.500"/><path d="M-15 26h30M-14 14h28" stroke="#5cc3d8" stroke-width="5"/><circle cy="-10" r="17" fill="#5b7fb5" stroke="#fff" stroke-width="2.500"/><circle cy="-10" r="6" fill="#ffd23f"/><path d="M-10-22q-20-14-12-38l10 4q-2 16 12 28zM10-22q20-14 12-38l-10 4q2 16-12 28z" fill="#c9d6ea" stroke="#7086ab" stroke-width="2.500" stroke-linejoin="round"/>`;
// [hình, góc xoay]
const B_HAND={magnifier:[magnifier,30],hammer:[hammer,22],shield:[shield,0],torch:[torch,38],sword:[sword,24],binoculars:[at(0,-14,1.15,binoculars),8],dinoegg:[dinoegg,8],robotarm:[robotarm,150],...B_HAND2};

// Bé Bắp: vẽ cùng khung với Gạo rồi thu nhỏ 88%, chân cùng mặt đất
function bap({mood='happy',wear,doctor=false}={}){
  const u=++uid, w=wear||{}, id=Object.hasOwn(BAP,w.outfit)?w.outfit:'rags', o=BAP[id], suit=pick(COSTUMES,w.outfit);
  const hat=pick(B_HEAD,w.head), masked=w.head==='heromask', held=pick(B_HAND,w.hand), neck=pick(B_NECK,w.neck)||'';
  const hood=!suit&&o.hood&&!hat, topper=hat||(masked&&o.band)?'':o.top||'', fist=suit?SUIT_HAND[w.outfit]||C.skin:GLOVE[id]||C.skin;
  const grip=w.hand==='shield'||w.hand==='robotarm'?'':w.hand==='dinoegg'?`<path d="M228 290q8 14 26 12" fill="none" stroke="${fist}" stroke-width="11" stroke-linecap="round"/>`:`<circle cx="244" cy="296" r="12.500" fill="${fist}"/>`;
  return `<ellipse cx="160" cy="445" rx="82" ry="9" fill="#3d7f9e" opacity=".25"/>
  <g transform="translate(19.200 52.080) scale(.88)">
  ${w.neck==='cape'?capeBack:''}${suit?suit.back('bap')+(pick(B_HEADBACK,w.head)||'')+bapFace(mood,u,suit.hood?'hood':'flat',masked)+suit.body('bap')+(hat&&!suit.hood?'':suit.front('bap'))+neck+(hat||'')
  :`${o.back||''}${pick(B_HEADBACK,w.head)||''}
  ${o.draw(false,u)}${o.hood&&hat?hoodDown:''}${hood?dinoHoodBack:''}${neck}
  ${bapFace(mood,u,hood?'hood':hat||(!(masked&&o.band)&&o.flat)?'flat':'spiky',masked)}
  ${hood?dinoTeeth:''}${hat||topper}${o.glass&&!hat?glass:''}`}
  ${doctor?steth:''}
  ${held?at(244,296,1,held[0],held[1])+grip:''}
  </g>`;
}

export const kid=(who,o)=>`<g class="be">${(who==='bap'?bap:gao)(o||{})}</g>`;
export const kidSvg=(who,o={},cls='')=>svg(320,460,kid(who,o),cls,who==='bap'?'Bé Bắp':'Bé Gạo');

/* ---------- Đồ bày trong phòng, room.js đặt vào chỗ ---------- */
export const roomItem={
  // đèn: chân đèn ở (0,50)
  heartlamp:`<path d="M-4 24h8v22h-8z" fill="#f7cf73"/><ellipse cy="48" rx="17" ry="5" fill="#f7cf73"/>${heart(0,3,2.5,'#ff5f8f')}<path d="M-14-12q4-9 11-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  dinolamp:`<ellipse cy="47" rx="22" ry="6" fill="#3f86d8"/><g fill="#ffb347" stroke="#ffb347" stroke-width="2" stroke-linejoin="round"><path d="M-17 18l-10-6 5 14zM-14 2l-11-8 3 14zM-8-12l-8-11 0 14z"/></g><path d="M-22 44q-10-2-12-12 8 4 14-2 4-6 4-20 0-32 22-32 22 0 22 16 0 12-16 13-2 6 0 14 6 10 2 23z" fill="#7fe08e"/><path d="M-6 42q-6-14 0-28 8 12 8 28z" fill="#e9ffd9"/><circle cx="11" cy="-10" r="3.500" fill="${C.ink}"/><circle cx="12.500" cy="-11.500" r="1.200" fill="#fff"/><path d="M12 1q7 1 11-4" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/><path d="M14 16l8 2" stroke="#7fe08e" stroke-width="6" stroke-linecap="round"/>`,
  // ổ mèo: tâm ở (0,0)
  catbed:`<ellipse rx="62" ry="17" fill="#a693ea"/><ellipse cy="-5" rx="50" ry="11" fill="#e9e2ff"/>`,
  catbed2:`<g fill="#ffb347" stroke="#ffb347" stroke-width="2" stroke-linejoin="round"><path d="M-56-6l-12-11 18 2zM56-6l12-11-18 2z"/></g><ellipse rx="62" ry="17" fill="#4ba55c"/><ellipse cy="-5" rx="50" ry="11" fill="#d9f5c4"/><g fill="#7fd08c"><circle cx="-40" cy="8" r="3.500"/><circle cx="-14" cy="12" r="3.500"/><circle cx="14" cy="12" r="3.500"/><circle cx="40" cy="8" r="3.500"/></g>`,
  // các món dưới đây có đáy ở (0,0)
  rocket:`<path d="M-12-20L-27-2v-16l14-22zM12-20L27-2v-16L13-40z" fill="#3f86d8"/><path d="M-9-12h18l-3 11H-6z" fill="#8fa3c4"/><path d="M0-92q21 24 17 58l-4 22h-26l-4-22q-4-34 17-58z" fill="#fff" stroke="#d5deec" stroke-width="2"/><path d="M0-92q12 13 15.500 30h-31Q-12-79 0-92z" fill="#e8453f"/><circle cy="-44" r="9" fill="#8fd6f5" stroke="#ffd23f" stroke-width="4"/><path d="M-15.500-22h31l-2 9h-27z" fill="#ffd23f"/><path d="M0-26V-2" stroke="#e8453f" stroke-width="6" stroke-linecap="round"/>`,
  // bàn trang điểm: mặt bàn ở y=-56 để đặt đèn
  vanity:`<path d="M-26-60v-52h52v52" fill="none" stroke="#ff9dbd" stroke-width="7"/><ellipse cy="-142" rx="42" ry="52" fill="#ff9dbd"/><ellipse cy="-142" rx="34" ry="44" fill="#dff1ff"/><path d="M-22-150q6-22 22-28M-14-128q6-20 26-34" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>${bowAt(0,-194,.8,0,'#ff5f8f')}
    <path d="M-44-58h88v12h-88z" fill="#ff9dbd"/><path d="M-40-46h80v18h-80z" fill="#ffc6da"/><path d="M0-46v18" stroke="#ff9dbd" stroke-width="2"/><circle cx="-20" cy="-37" r="3.500" fill="#f7cf73"/><circle cx="20" cy="-37" r="3.500" fill="#f7cf73"/><path d="M-38-28h9l-3 28h-6zM38-28h-9l3 28h6z" fill="#ff9dbd"/><path d="M28-58v-12h10v12z" fill="#a693ea"/><path d="M30-70h6v-7h-6z" fill="#f7cf73"/><path d="M-40-58q0-11 8-11t8 11z" fill="#ff7fab"/>`,
  // lâu đài búp bê, rộng 116, cao 158
  dollhouse:`<path d="M-54 0v-74h24V0zM54 0v-74H30V0z" fill="#e6dbff"/><path d="M-58-72l16-40 16 40zM58-72l-16-40-16 40z" fill="#a693ea"/><path d="M-34 0v-84h68V0z" fill="#fff0f5"/><path d="M-34-84v-10h12v6h10v-6h24v6h10v-6h12v10z" fill="#ffc6da"/><path d="M-16-94h32v-18h-32z" fill="#fff0f5"/><path d="M-22-110L0-144l22 34z" fill="#ff7fab"/><path d="M0-144v-14l14 5-14 5" fill="#ffd45c" stroke="#ffd45c" stroke-width="2"/><path d="M-13 0v-22q0-13 13-13t13 13V0z" fill="#ff7fab"/><circle cx="7" cy="-14" r="2" fill="#ffd45c"/><g fill="#8fd0f5" stroke="#fff" stroke-width="2.500"><path d="M-26-48v-12q0-8 8-8t8 8v12zM10-48v-12q0-8 8-8t8 8v12zM-49-34v-12q0-7 7-7t7 7v12zM35-34v-12q0-7 7-7t7 7v12z"/></g>${heart(0,-98,.8)}<path d="M-58 0H58" stroke="#8cc98f" stroke-width="7" stroke-linecap="round"/>`,
  // núi lửa, rộng 112, cao 118
  volcanotoy:`<g fill="#fff" opacity=".9"><circle cx="-6" cy="-98" r="10"/><circle cx="8" cy="-106" r="12"/><circle cx="22" cy="-98" r="8"/></g><path d="M-10-76q-8-18-20-18M0-78v-16M10-76q8-16 20-16" fill="none" stroke="#ffb02e" stroke-width="5" stroke-linecap="round"/><path d="M-56 0Q-26-26-18-74q18 8 36 0Q26-26 56 0z" fill="#a8714f"/><path d="M-56 0q18-14 27-36l14 18 13-12 14 14 16-20Q38-14 56 0z" fill="#8a5636"/><path d="M-18-74q18-9 36 0 3 14 6 24-5 8-9 0-3-8-7 2 0 20-6 20t-5-16q-3-8-8 4-6 6-9-2-1-8 2-32z" fill="#ff6b35"/><ellipse cy="-74" rx="18" ry="5" fill="#ffd23f"/><path d="M-60 0H60" stroke="#5aa67a" stroke-width="8" stroke-linecap="round"/>${dinoAt(-36,-13,.42,'#4ba55c')}`,
  // tàu hỏa, rộng 92, cao 46
  trainset:`<path d="M-46 0h92" stroke="#8a5636" stroke-width="4" stroke-linecap="round"/><path d="M20-8v-18h-6v-7h30v7h-4v18z" fill="#e8453f"/><rect x="25" y="-26" width="9" height="9" rx="2" fill="#dff1ff"/><path d="M2-22h18v16H2z" fill="#3f86d8"/><path d="M3-22q-10 1-10 8t10 8h2v-16z" fill="#2d6bb5"/><path d="M3-22v-9h7v9z" fill="#ffd23f"/><g fill="#fff"><circle cx="6" cy="-36" r="4"/><circle cx="13" cy="-41" r="5"/></g><path d="M-28-20h16v14h-16z" fill="#6cc47a"/><path d="M-46-20h15v14h-15z" fill="#ffb02e"/><circle cx="-20" cy="-22" r="5" fill="#ff7a59"/><circle cx="-39" cy="-22" r="5" fill="#a693ea"/><path d="M-32-9h42" stroke="#5b6b88" stroke-width="3"/><g fill="#4a3a4a"><circle cx="-42" cy="-4" r="4"/><circle cx="-34" cy="-4" r="4"/><circle cx="-25" cy="-4" r="4"/><circle cx="-16" cy="-4" r="4"/><circle cx="0" cy="-4" r="4"/><circle cx="13" cy="-4" r="4"/><circle cx="30" cy="-5" r="6"/></g>`,
  ...ROOM2
};
const napCat=`<path d="M22 52q0-24 28-24t28 24q0 10-28 10T22 52z" fill="#f2a65a"/><path d="M24 34l-1-17 14 9zM52 34l1-17-14 9z" fill="#f2a65a" stroke="#f2a65a" stroke-width="3" stroke-linejoin="round"/><ellipse cx="38" cy="39" rx="18" ry="15" fill="#f2a65a"/><path d="M38 25q-1 9-7 15 0 10 7 11 7-1 7-11-6-6-7-15z" fill="#fffaf4"/><path d="M27 40q3 3 6 0M43 40q3 3 6 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/><path d="M36 44h4l-2 2.500z" fill="#f08a9c"/><path d="M66 32l3 8M73 38l1 8" stroke="#d9853b" stroke-width="3.500" stroke-linecap="round"/>`;

// Biểu tượng 100 x 100 của mọi món trong tủ đồ
const wrap=inner=>svg(100,100,inner);
const zoom=(inner,cx,cy,s)=>wrap(`<g transform="translate(${(50-cx*s).toFixed(2)} ${(50-cy*s).toFixed(2)}) scale(${s})">${inner}</g>`);
const ICON={
  hoodie:u=>zoom(hoodie(u,' ').replace(/<circle cx="(81|254)" cy="(313|279)" r="12"[^>]*>/g,'')+hoodBack+hoodFront,160,232,.225),
  dino:u=>zoom(BAP.dino.back+BAP.dino.draw(true,u)+dinoHoodBack+dinoTeeth,176,225,.217),
  butterfly:u=>zoom(wings+butterfly(true,u),160,316,.32),
  flowerband:()=>zoom(flowerband,160,86,.56), crown:()=>zoom(crown,160,55,.7), bigbow:()=>zoom(bigbow,160,74,.82), tiara:()=>zoom(tiara,160,64,.66),
  catears:()=>zoom(catears,160,70,.56), starclip:()=>zoom(clip,204,94,1.05), nonla:()=>zoom(nonla,160,62,.4),
  pearl:()=>zoom(pearl,160,229,.88), heartneck:()=>zoom(heartneck,160,249,.95), ruby:()=>zoom(ruby,160,247,.95), starneck:()=>zoom(starneck,160,247,.95), ribbon:()=>zoom(ribbon,160,248,.95),
  wand:()=>zoom(at(0,0,1,wand,28),18,-34,.72), bag:()=>zoom(bag,0,27,1.1), bouquet:()=>zoom(at(0,0,1,bouquet,10),4,-28,.78), fan:()=>zoom(fanArt,0,-13,.82),
  parasol:()=>zoom(`<path d="M0 0L34 150q4 14 14 10 9-4 5-14" fill="none" stroke="#c98a55" stroke-width="8" stroke-linecap="round"/>${canopy}`,2,28,.35),
  bracelet:()=>zoom(`<ellipse rx="34" ry="26" fill="none" stroke="#f0b93a" stroke-width="6"/>${Array.from({length:12},(_,i)=>`<circle cx="${(34*Math.cos(i*Math.PI/6)).toFixed(1)}" cy="${(26*Math.sin(i*Math.PI/6)).toFixed(1)}" r="6.500" fill="${['#ff5f8f','#8fd0f5','#c9a4f5','#ffe28a'][i%4]}" stroke="#fff" stroke-width="1.500"/>`).join('')}${heart(0,34,1.1)}${twinkle(26,-26,.8,'#ffd45c')}`,0,4,1),
  cap:()=>zoom(cap,160,80,.55), dinohat:()=>zoom(dinohatBack+dinohat,160,86,.4), pilot:()=>zoom(pilotBack+pilot,160,120,.48), wizard:()=>zoom(wizard,160,44,.38), goldcrown:()=>zoom(goldcrown,160,52,.64), helmet:()=>zoom(hardhat,160,78,.48),
  heromask:()=>zoom(`<path d="M86 146l-24-10M86 158l-26 4M234 146l24-10M234 158l26 4" stroke="#c4323a" stroke-width="7" stroke-linecap="round"/>${mask('#e8453f')}`,160,151,.47),
  cape:()=>zoom(capeBack+capeFront,160,321,.41), medal:()=>zoom(medal,160,262,.98), tooth:()=>zoom(tooth,160,254,1), scarf:()=>zoom(scarf,120,256,.48), whistle:()=>zoom(whistle,160,256,1),
  magnifier:()=>zoom(at(0,0,1,magnifier,35),17,-28,.72), hammer:()=>zoom(at(0,0,1,hammer,24),12,-20,.72),
  shield:()=>zoom(shield,0,1,.9), torch:()=>zoom(at(0,0,1,torch,35),26,-42,.58), sword:()=>zoom(at(0,0,1,sword,32),18,-30,.68),
  binoculars:()=>zoom(binoculars,0,-6,1.35), dinoegg:()=>zoom(dinoegg,0,-37,.94), robotarm:()=>zoom(robotarm,0,-9,.84),
  heartlamp:()=>wrap(`<circle cx="50" cy="46" r="42" fill="#fff2b8"/>${at(50,45,.95,roomItem.heartlamp)}`),
  dinolamp:()=>wrap(`<circle cx="50" cy="46" r="42" fill="#fff2b8"/>${at(51,42,.98,roomItem.dinolamp)}`),
  rocket:()=>zoom(roomItem.rocket,0,-46,.98), vanity:()=>zoom(roomItem.vanity,0,-103,.46), dollhouse:()=>zoom(roomItem.dollhouse,0,-77,.59), volcanotoy:()=>zoom(roomItem.volcanotoy,0,-56,.78), trainset:()=>zoom(roomItem.trainset,0,-20,.98),
  catbed:()=>wrap(`${at(50,70,.72,roomItem.catbed)}${at(0,6,1,napCat)}`),
  catbed2:()=>wrap(`${at(50,70,.66,roomItem.catbed2)}${at(0,6,1,napCat)}`),
  ...ICON2
};
export function wearIcon(id){
  const u=++uid, f=pick(ICON,id), o=pick(GAO,id)||pick(BAP,id);
  return Object.hasOwn(COSTUMES,id)?costumeIcon(id):f?f(u):o?zoom(o.draw(true,u),160,328,.385):petIcon(id);
}
