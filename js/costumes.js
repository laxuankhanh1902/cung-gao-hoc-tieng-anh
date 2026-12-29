import {OUTFITS2} from './gifts2.js';
// Bộ đồ hoá trang cả người cho Gạo và Bắp. Khung vẽ 320 x 460, giống kids.js.
// Thứ tự lớp: back → đầu và mặt của bé → body → front → món cầm tay.
const INK='#4a2338', SKIN='#ffe3d1', SKIN_D='#f6c3ab';

/* ---------- Hình nhỏ dùng chung, tâm ở (0,0) ---------- */
const at=(x,y,s,inner,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
const mirror=inner=>`${inner}<g transform="matrix(-1 0 0 1 320 0)">${inner}</g>`;
const star=(x,y,s,c='#ffd86b',r=0)=>at(x,y,s,`<path d="M0-12l3.600 7.600 8.400 1.100-6.100 5.800 1.500 8.300L0 6.800l-7.400 4 1.500-8.300-6.100-5.800 8.400-1.100z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`,r);
const twinkle=(x,y,s,c='#fff')=>at(x,y,s,`<path d="M0-10Q1.500-1.500 10 0 1.500 1.500 0 10-1.500 1.500-10 0-1.500-1.500 0-10z" fill="${c}"/>`);
const heart=(x,y,s,c='#ff5f8f')=>at(x,y,s,`<path d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="${c}"/>`);
const flower=(x,y,s,c='#ff9dbd',m='#ffd86b')=>at(x,y,s,`<g fill="${c}"><circle cy="-6" r="5"/><circle cx="5.700" cy="-1.900" r="5"/><circle cx="3.500" cy="4.900" r="5"/><circle cx="-3.500" cy="4.900" r="5"/><circle cx="-5.700" cy="-1.900" r="5"/></g><circle r="3.200" fill="${m}"/>`);
const flake=(x,y,s,c='#fff')=>at(x,y,s,`<path d="M0-12V12M-10.400-6l20.800 12M-10.400 6l20.800-12M-3.500-10.500L0-7l3.500-3.500M-3.500 10.500L0 7l3.500 3.500M-11-2l4.500-1.500L-7.500-8M11 2L6.500 3.500 7.500 8M-11 2l4.500 1.500L-7.500 8M11-2L6.500-3.500 7.500-8" fill="none" stroke="${c}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`);
const fish=(x,y,s,c='#ff9a4d',r=0)=>at(x,y,s,`<path d="M-9 0l-11-8q3 8 0 16z" fill="${c}"/><ellipse rx="13" ry="8.500" fill="${c}"/><path d="M-1-8q4 8 0 16" fill="none" stroke="#fff" stroke-width="3"/><circle cx="7" cy="-2" r="2" fill="${INK}"/>`,r);
const line=(d,c,w=3,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const dots=(list,r,c)=>`<g fill="${c}">${list.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
// Phần cử động: gốc xoay đặt sẵn, còn nhịp chuyển động nằm trong CSS
const moving=(cls,x,y,inner)=>`<g class="${cls}" style="transform-origin:${x}px ${y}px">${inner}</g>`;

/* ---------- Mũ trùm ---------- */
const HOOD='M160 32C97 32 57 82 57 142c0 56 42 93 103 93s103-37 103-93C263 82 223 32 160 32z';
const HOLE='M85 152a75 67 0 1 0 150 0a75 67 0 1 0-150 0z';
const hoodBack=c=>`<path d="${HOOD}" fill="${c}"/>`;
const hood=(c,d,lining)=>`<path fill-rule="evenodd" d="${HOOD}${HOLE}" fill="${c}"/><path d="${HOOD}" fill="none" stroke="${d}" stroke-width="2.500"/>
  <ellipse cx="160" cy="152" rx="76" ry="68" fill="none" stroke="${lining}" stroke-width="6"/>`;
// Hàng răng quanh miệng mũ, góc tính bằng độ (270 là trên cùng)
const teeth=(n,a1,a2,len=13,c='#fff')=>{
  const p=(a,k)=>{const t=a*Math.PI/180; return `${(160+(76-k)*Math.cos(t)).toFixed(1)} ${(152+(68-k)*Math.sin(t)).toFixed(1)}`}, w=(a2-a1)/n;
  return `<g fill="${c}" stroke="#e6e3ea" stroke-width="1.200" stroke-linejoin="round">${Array.from({length:n},(_,i)=>{const a=a1+w*i; return `<path d="M${p(a+w*.06,-2)}L${p(a+w*.5,len*(i%2?.8:1))}L${p(a+w*.94,-2)}z"/>`}).join('')}</g>`;
};
const cuteEye=(x,y,r,dx=0,dy=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+dx}" cy="${y+dy}" r="${r*.58}" fill="${INK}"/><circle cx="${x+dx+r*.2}" cy="${y+dy-r*.22}" r="${r*.2}" fill="#fff"/>`;
const bead=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x+r*.3}" cy="${y-r*.35}" r="${r*.32}" fill="#fff"/>`;

/* ---------- Thân áo liền quần ---------- */
const BODY='M122 214h76q22 8 28 40 10 50 8 92 0 40-12 74h-48l-7-46q-7-8-14 0l-7 46H98q-12-34-12-74-2-42 8-92 6-32 28-40z';
const slim=(kid,s)=>kid==='bap'?`<g transform="translate(11.200 0) scale(.93 1)">${s}</g>`:s;
const belly=(c,d)=>`<path d="M160 224c-32 0-47 42-47 80 0 38 19 58 47 58s47-20 47-58c0-38-15-80-47-80z" fill="${c}"${d?` stroke="${d}" stroke-width="2.500"`:''}/>`;
const buttons=(c,ys=[256,284,312,338])=>ys.map(y=>`<circle cx="160" cy="${y}" r="5" fill="${c}"/><path d="M158 ${y}h4" stroke="#fff" stroke-width="1.500" stroke-linecap="round" opacity=".8"/>`).join('');
const arms=(c,d,cuff,ic,hand=SKIN,w=33)=>`${line('M107 246L84 297',d,w+5)}${line('M213 246L238 291',d,w+5)}${line('M107 246L84 297',c,w)}${line('M213 246L238 291',c,w)}
  ${ic?'':`<circle cx="79" cy="313" r="11.500" fill="${hand}"/><circle cx="243" cy="304" r="11.500" fill="${hand}"/>`}${line('M69 298l24 10',cuff,8)}${line('M231 303l22-13',cuff,8)}`;
const feet={
  bare:(ic,cuff)=>`${ic?'':mirror(`<path d="M106 424h36v10q2 9-8 9h-26q-14 0-12-9 2-7 10-10z" fill="${SKIN}"/>${line('M102 436v5M109 437v5M116 437v5',SKIN_D,2)}`)}${mirror(line('M102 419h40',cuff,11))}`,
  paw:(c,d,claw)=>mirror(`<path d="M102 416h42v20q0 7-8 7h-32q-14 0-13-11 2-10 11-16z" fill="${c}" stroke="${d}" stroke-width="2.500"/>${claw?`<g fill="${claw}"><path d="M91 443q0-10 5-10t5 10zM104 443q0-10 5-10t5 10zM117 443q0-10 5-10t5 10z"/></g>`:line('M103 434v8M114 435v7',d,2.500)}`),
  web:(c,d)=>mirror(`<path d="M116 414h22l8 22q2 7-7 5l-10-3-10 5-11-4-14 4q-9 1-5-7z" fill="${c}" stroke="${d}" stroke-width="2.500" stroke-linejoin="round"/>${line('M122 420l-14 15M129 420v14',d,2.500)}`),
  boot:(c,trim,sole)=>mirror(`<path d="M106 398h38v44h-40q-13 0-12-10 1-10 12-14z" fill="${c}"/><path d="M92 436h52v6h-41q-11 0-11-6z" fill="${sole}"/><path d="M101 391h42q5 0 5 6t-5 6h-42q-5 0-5-6t5-6z" fill="${trim}"/>`)
};
const suit=(kid,ic,o)=>slim(kid,`${o.feet||''}<path d="${BODY}" fill="${o.c}" stroke="${o.d}" stroke-width="2.500" stroke-linejoin="round"/>${o.over||''}${o.shoes||''}`)+arms(o.c,o.d,o.cuff||o.d,ic,o.hand,o.w);

/* ---------- Từng bộ. tail nằm sau thân, hb là lưng mũ, ic=true khi vẽ biểu tượng (không có tay chân) ---------- */
const DN={c:'#2f8054',d:'#22613f',l:'#c8e35c',ld:'#a3c437'};
const spike=(x,y,s,r)=>at(x,y,s,`<path d="M-13 6Q-9-14 0-24 9-14 13 6 0 11-13 6z" fill="${DN.l}" stroke="${DN.ld}" stroke-width="2.500" stroke-linejoin="round"/>`,r);
const dino={hood:true,inner:'#8e2f3c',
  tail:()=>moving('wag',206,372,`${spike(238,357,.8,-12)}${spike(264,362,.75,6)}${spike(286,352,.65,14)}<path d="M196 330q30 38 62 34 26-4 42-34 8-10 14 0 6 46-28 72-40 26-92-2z" fill="${DN.c}" stroke="${DN.d}" stroke-width="2.500"/>${line('M224 404q34 14 60-6 18-14 22-38',DN.l,7,'opacity=".75"')}`),
  hb:()=>`${spike(160,27,1.050,0)}${spike(109,44,.95,-32)}${spike(211,44,.95,32)}${spike(73,86,.85,-62)}${spike(247,86,.85,62)}${spike(56,136,.72,-86)}${spike(264,136,.72,86)}${hoodBack(DN.d)}`,
  body:(kid,ic)=>suit(kid,ic,{...DN,cuff:DN.d,feet:feet.bare(ic,DN.d),over:`${belly(DN.l)}${line('M124 268q36 10 72 0M119 296q41 10 82 0M120 324q40 10 80 0',DN.ld,2.500)}${buttons(DN.d,[250,282,310,338])}`}),
  front:()=>`${hood(DN.c,DN.d,'#e2384c')}
    <path d="M98 92Q94 52 160 50t62 42q-26-16-62-16t-62 16z" fill="#3b9365"/>${line('M98 92Q94 52 160 50t62 42','#22613f',2.500)}
    <path d="M98 93q26-19 62-19t62 19l-2 8q-26-19-60-19t-60 19z" fill="#e2384c"/>${teeth(9,217,323,16)}
    ${mirror(`<ellipse cx="145" cy="62" rx="4" ry="5" fill="${DN.d}"/><circle cx="110" cy="62" r="17" fill="#fff" stroke="${DN.d}" stroke-width="2.500"/>`)}
    <circle cx="115" cy="66" r="8" fill="${INK}"/><circle cx="205" cy="66" r="8" fill="${INK}"/>${dots([[118,63],[208,63]],2.600,'#fff')}
    ${mirror(`<path d="M90 56Q98 38 117 42l12 17-7 3q-14-9-32-6z" fill="${DN.c}"/>${line('M91 55q18-3 36 7',DN.d,4)}`)}`};

const BT={c:'#4b478f',d:'#35316d',l:'#8d84d8'};
const bat={hood:true,inner:'#2b2759',
  tail:()=>moving('flap',160,226,`<path d="M112 222Q52 296 22 414q20-14 36 6 16-18 34 4 16-16 34 4 16-16 34 0 18-16 34 0 18-20 34-4 18-22 34-4 16-20 36-6-30-118-90-192z" fill="${BT.d}"/><path d="M118 230Q66 300 42 398q12-4 20 8 14-14 30 4 16-14 34 4 16-14 34 0 18-14 34 0 18-18 34-4 16-18 30-4 8-12 20-8-24-98-76-168z" fill="${BT.l}"/>${star(68,376,.6,'#ffe28a')}${star(252,376,.6,'#ffe28a')}${twinkle(84,344,.6)}${twinkle(240,338,.6)}${twinkle(56,398,.4)}`),
  hb:()=>`${mirror(`<path d="M62 112q2-14-12-20 2-14-12-22 2-14-10-24Q24 28 26 14q2-9 12-8 58 8 86 50z" fill="${BT.c}" stroke="${BT.d}" stroke-width="2.500"/><path d="M76 86Q44 60 40 22q38 6 64 34z" fill="#f2a6cf"/>${line('M50 34q18 14 30 38M60 32q16 8 28 26','#d97fb4',3)}`)}${hoodBack(BT.d)}`,
  body:(kid,ic)=>suit(kid,ic,{...BT,cuff:BT.l,hand:SKIN,shoes:feet.boot(BT.d,BT.l,'#ffd45c'),over:`${line('M120 300q40 12 80 0',BT.d,3,'opacity=".5"')}<path d="M89 322q71 20 142 0v15q-71 20-142 0z" fill="${BT.l}"/><circle cx="160" cy="339" r="12" fill="#ffd45c"/>${bead(156,338,2)}${bead(164,338,2)}${line('M157 343q3 2 6 0',INK,1.500)}
    <circle cx="160" cy="272" r="22" fill="${BT.d}"/><path d="M165 256a17 17 0 1 0 11 24 15 15 0 0 1-11-24z" fill="#ffd45c"/>${twinkle(172,267,.55,'#fff')}`}),
  front:()=>`${hood(BT.c,BT.d,BT.l)}<path d="M160 56q-26-10-50 14-16 14-20 34 30-26 70-26t70 26q-4-20-20-34-24-24-50-14z" fill="${BT.l}" opacity=".55"/>
    ${mirror(line('M112 66q9 9 20 2',INK,4)+line('M112 67l-6 4',INK,3))}<path d="M151 62q9-8 18 0 0 9-9 11-9-2-9-11z" fill="#f2a6cf"/>${mirror('<path d="M137 84l6 17 8-19z" fill="#fff" stroke="#dcd8ee" stroke-width="1.200" stroke-linejoin="round"/>')}
    <path d="M112 219q14-10 24 0 12-10 24 0 12-10 24 0 10-10 24 0 8 14-10 20-38 14-76 0-18-6-10-20z" fill="${BT.l}" stroke="${BT.d}" stroke-width="2.500"/>`};

const icicles=(y,x,c)=>`<path d="M${160-x*.55} ${y-46}h${x*1.1}L${160+x} ${y-8}${[1,1.6,1,1.8,1,1.6,1].map(k=>`l${(-x/7).toFixed(1)} ${Math.round(12*k)}l${(-x/7).toFixed(1)} ${-Math.round(12*k)}`).join('')}z" fill="${c}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`;
const iceCrown=`<path d="M92 104L84 62l19 18 5-40 21 28 10-48 21 34 21-34 10 48 21-28 5 40 19-18-8 42q-28-26-68-26t-68 26z" fill="#d9f3ff" stroke="#7fc3ea" stroke-width="3" stroke-linejoin="round"/><path d="M108 82l3-24M139 68l1-32M181 68l-1-32M212 82l-3-24M160 74V60" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path d="M160 52l11 13-11 17-11-17z" fill="#8f9df0" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/><path d="M127 72l6 8-6 9-6-9zM193 72l6 8-6 9-6-9z" fill="#6fc6ee" stroke="#fff" stroke-width="2"/>${twinkle(140,16,.7)}${twinkle(181,16,.7)}`;
const ice={hood:false,crown:iceCrown,
  tail:()=>moving('flap',160,224,`<path d="M112 220Q50 300 14 424q14 14 32 4 12 14 30 4 14 14 32 4 26 10 52 4 26 6 52-4 18 10 32-4 18 10 30-4 18 10 32-4-36-124-98-204z" fill="#c3e6fa" stroke="#8fcdf0" stroke-width="2.500" opacity=".85"/><path d="M112 220Q50 300 14 424M208 220q62 80 98 204" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    ${flake(52,392,1.200,'#6fb9e6')}${flake(268,392,1.200,'#6fb9e6')}${flake(78,336,.9,'#6fb9e6')}${flake(244,340,.9,'#6fb9e6')}${twinkle(38,420,.6)}${twinkle(282,420,.6)}${twinkle(66,362,.7)}${twinkle(256,362,.7)}`),
  hb:()=>'',
  body:(kid,ic)=>`<path d="M130 430q-4 12 4 12h20v-12zM190 430q4 12-4 12h-20v-12z" fill="#8f9df0"/><path d="M128 284h64q38 54 50 128-82 28-164 0 12-74 50-128z" fill="#7cc4ee"/>
    ${icicles(410,82,'#97d4f5')}${icicles(372,66,'#b7e4fa')}${icicles(334,50,'#dcf4ff')}
    <path d="M124 216h72l-2 74-34 20-34-20z" fill="#5fa9e2"/><path d="M160 226l22 24-10 48-12 10-12-10-10-48z" fill="#b7e4fa"/><path d="M160 226v82M138 250h44M148 298l12-48 12 48" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/>
    ${line('M108 240L83 300M212 240l28 53',ic?'none':'#b9dcf7',22)}${ic?'':line('M94 273L83 300M226 267l14 26','#94a6d6',23)}${ic?'':'<circle cx="79" cy="312" r="10.500" fill="#94a6d6"/><circle cx="243" cy="303" r="10.500" fill="#94a6d6"/>'}${ic?'':line('M84 268l20 9M216 271l19-10','#fff',5)+twinkle(86,294,.6)+twinkle(236,287,.6)}
    <path d="M160 238L122 212l-28 14 6 22 24-6zM160 238l38-26 28 14-6 22-24-6z" fill="#dcf4ff" stroke="#8fcdf0" stroke-width="2.500" stroke-linejoin="round"/><path d="M160 226l9 11-9 13-9-13z" fill="#8f9df0" stroke="#fff" stroke-width="2.500"/>
    ${flake(112,396,.8,'#fff')}${flake(160,404,.9,'#fff')}${flake(208,396,.8,'#fff')}${twinkle(136,356,.6)}${twinkle(186,356,.6)}${twinkle(160,322,.7)}`,
  front:()=>iceCrown};

const heroBand=`<path d="M88 106Q108 70 160 70t72 36l-3 11Q208 84 160 84t-69 33z" fill="#ffd45c" stroke="#efb534" stroke-width="2.500"/>${heart(160,75,2.050,'#fff')}${heart(160,75,1.600,'#ff4f88')}${line('M151 69q2-4 5-4','#fff',2.500)}<path d="M96 96L74 72l28 8zM224 96l22-24-28 8z" fill="#ffd45c" stroke="#efb534" stroke-width="2.500" stroke-linejoin="round"/>`;
const hero={hood:false,crown:heroBand,
  tail:()=>moving('flap',160,224,`<path d="M116 220Q80 300 26 372q24 6 22 30 24-8 36 16 26-14 44 12 26-18 52-4 18-20 46-2 10-24 36-16 0-24 30-26-46-76-88-162z" fill="#ffc94d"/><path d="M118 226Q86 304 44 366q18 8 18 24 22-4 32 14 22-10 38 12 24-14 48-2 16-18 40-4 10-18 30-14 0-16 22-22-38-66-70-148z" fill="#ff7fae"/>${star(74,376,.7,'#ffe9a8')}${star(246,380,.7,'#ffe9a8')}`),
  hb:()=>'',
  body:(kid,ic)=>`<path d="M122 300h76l-2 110h-28l-8-60-8 60h-28z" fill="#a35bc4"/>${star(136,362,.5,'#ffd45c')}${star(184,376,.5,'#ffd45c')}
    ${mirror(`<path d="M116 384q18 8 36 0v58h-42q-10 0-8-12 2-8 14-12z" fill="#ff4f88"/><path d="M103 436h49v6h-41q-9 0-8-6z" fill="#ffd45c"/><path d="M113 380q21 12 42 0v12q-21 12-42 0z" fill="#ffd45c"/>${heart(136,414,.75,'#fff')}`)}
    <path d="M124 284h72q26 24 36 58-10 12-20 2-10 14-22 4-10 13-20 3-10 10-20 0-10 10-20-3-12 10-22-4-10 10-20-2 10-34 36-58z" fill="#ff7fae" stroke="#ffd45c" stroke-width="3.500" stroke-linejoin="round"/>${line('M136 292q-12 20-16 48M160 296v50M184 292q12 20 16 48','#f05c93',2.500)}
    <path d="M122 216h76l-3 72q-35 12-70 0z" fill="#ff5f97"/><path d="M122 216l14 0q-4 40-8 74l-3-2zM198 216l-14 0q4 40 8 74l3-2z" fill="#ffd45c"/>
    ${heart(160,264,2.050,'#fff')}${heart(160,264,1.500,'#ffd45c')}<path d="M123 280q37 13 74 0v13q-37 13-74 0z" fill="#ffd45c"/>${star(160,290,.95,'#fff')}
    ${line('M108 240L83 300M212 240l28 53','#ff7fae',24)}${line('M91 281l-8 19M230 274l10 19','#ffd45c',26)}${ic?'':'<circle cx="79" cy="312" r="12" fill="#ffd45c"/><circle cx="243" cy="303" r="12" fill="#ffd45c"/>'}${line('M79 275l25 10M217 279l24-13','#fff',5)}
    <path d="M124 212q36 18 72 0l10 14q-46 26-92 0z" fill="#ffc94d"/><circle cx="118" cy="226" r="8" fill="#ff4f88" stroke="#fff" stroke-width="2"/><circle cx="202" cy="226" r="8" fill="#ff4f88" stroke="#fff" stroke-width="2"/>`,
  front:()=>heroBand};

const petals=(y,len,w,n,spread,c,d)=>Array.from({length:n},(_,i)=>i).sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2)).map(i=>`<path transform="translate(160 ${y}) rotate(${((n-1)/2-i)*spread})" d="M-10 0Q${-w-6} ${len*.6} ${-w*.5} ${len*.88} 0 ${len*1.06} 0 ${len*1.06}T${w*.5} ${len*.88}Q${w+6} ${len*.6} 10 0z" fill="${c}" stroke="${d}" stroke-width="2.500" stroke-linejoin="round"/>`).join('');
const fairyCrown=`${line('M140 62Q134 34 118 24','#7fbf6b',4)}${line('M180 62q6-28 22-38','#7fbf6b',4)}${star(116,22,1,'#ffd45c')}${star(204,22,1,'#ffd45c')}${line('M88 114Q106 68 160 66t72 48','#7fbf6b',7)}<g fill="#9ad47f"><ellipse cx="103" cy="82" rx="10" ry="5.500" transform="rotate(-50 103 82)"/><ellipse cx="217" cy="82" rx="10" ry="5.500" transform="rotate(50 217 82)"/><ellipse cx="140" cy="60" rx="10" ry="5.500" transform="rotate(-20 140 60)"/><ellipse cx="180" cy="60" rx="10" ry="5.500" transform="rotate(20 180 60)"/></g>${flower(160,64,1.900,'#ff8fc0')}${flower(127,74,1.300,'#fff')}${flower(193,74,1.300,'#fff')}${flower(97,98,1.200,'#c9a4f5')}${flower(223,98,1.200,'#c9a4f5')}`;
const fairyWing=`<path d="M172 260Q188 176 262 158q42-6 48 22 4 46-44 76-44 24-94 14z" fill="#bff0e4" opacity=".78" stroke="#6fcdb8" stroke-width="3"/><path d="M172 272q60-6 102 24 34 28 16 58-24 22-58 2-42-28-60-84z" fill="#e4ccff" opacity=".8" stroke="#b590ea" stroke-width="3"/>${line('M180 256Q212 196 286 178M196 252q42-10 86-40','#fff',3,'opacity=".9"')}${line('M184 284q52 16 88 56M196 282q44 2 78 28','#fff',3,'opacity=".9"')}${star(284,192,.7,'#fff')}${twinkle(258,190,.6)}${star(270,328,.7,'#fff')}${twinkle(246,320,.6)}`;
const fairy={hood:false,crown:fairyCrown,
  tail:()=>`${moving('flap',160,262,fairyWing)}<g transform="matrix(-1 0 0 1 320 0)">${moving('flap',160,262,fairyWing)}</g>`,
  hb:()=>'',
  body:(kid,ic)=>`${ic?'':mirror(`<path d="M134 360h17v66h-17z" fill="${SKIN}"/>`)}${mirror(`<path d="M154 422q-14-4-24 2-20 2-30-10 0 24 20 28h34z" fill="#8ccf70" stroke="#5fa94c" stroke-width="2.500" stroke-linejoin="round"/>${line('M112 430q20 8 38 2','#5fa94c',2)}<circle cx="100" cy="415" r="5" fill="#ffd45c"/>`)}
    ${petals(276,126,22,7,17,'#b8e59a','#8ccf70')}${petals(276,110,22,6,17,'#ff9dc8','#f279ae')}${petals(276,82,18,7,15,'#ffd0e6','#ff9dc8')}
    <path d="M126 220h68l-3 66q-31 12-62 0z" fill="#ff8fc0"/><path d="M126 220q17 26 34 0 17 26 34 0l-1 26q-18 14-33-2-15 16-33 2z" fill="#ffd0e6"/>
    ${line('M108 240L82 304M212 240l28 55',ic?'none':SKIN,16)}${ic?'':`<circle cx="80" cy="311" r="9.500" fill="${SKIN}"/><circle cx="242" cy="302" r="9.500" fill="${SKIN}"/>`}${ic?'':line('M78 296l17 7M229 297l15-9','#8ccf70',5)}
    ${mirror('<path d="M128 216Q92 212 84 240l13 1 3 13 11-6 9 7q12-16 8-39z" fill="#b8e59a" stroke="#8ccf70" stroke-width="2.500" stroke-linejoin="round"/>')}
    <path d="M126 276q34 13 68 0v11q-34 13-68 0z" fill="#8ccf70"/>${star(160,287,1.300,'#ffd45c')}${star(110,346,.55,'#fff')}${star(210,346,.55,'#fff')}${star(160,342,.6,'#fff')}${twinkle(134,328,.6)}${twinkle(186,328,.6)}${twinkle(124,376,.6)}${twinkle(196,376,.6)}`,
  front:()=>fairyCrown};

const SH={c:'#6fa9d6',d:'#4b86b8',l:'#f7fbff'};
const shark={hood:true,inner:'#a8324c',
  tail:()=>`${moving('wag',208,364,`<path d="M194 336q36 34 74 16 4-28 30-44 12-4 10 8-8 24 0 48 12 20 6 40-6 10-16 2-18-18-32-20-42 14-76-10z" fill="${SH.c}" stroke="${SH.d}" stroke-width="2.500" stroke-linejoin="round"/>${line('M286 330q-6 20 0 48',SH.d,3)}`)}`,
  hb:()=>`<path d="M136 44Q136 8 184 1q8 0 5 7-7 16 5 38z" fill="${SH.c}" stroke="${SH.d}" stroke-width="2.500" stroke-linejoin="round"/>${line('M160 28q6-8 14-10','#a5cdea',4)}<path d="M66 176q-34 6-46 36-2 10 10 8 28-4 46-10zM254 176q34 6 46 36 2 10-10 8-28-4-46-10z" fill="${SH.c}" stroke="${SH.d}" stroke-width="2.500"/>${hoodBack(SH.d)}`,
  body:(kid,ic)=>suit(kid,ic,{...SH,cuff:SH.l,shoes:feet.paw(SH.c,SH.d),over:`${belly(SH.l,'#d5e6f3')}${mirror(line('M98 306q8 7 8 14M97 320q8 7 8 14',SH.d,3))}<path d="M134 306h52v18q0 18-26 18t-26-18z" fill="#dbeaf6" stroke="#a9c8e0" stroke-width="2.500"/>${fish(160,298,1.050,'#ff9a4d',-62)}<path d="M134 308h52v18q0 16-26 16t-26-16z" fill="#dbeaf6"/>${line('M134 308h52','#a9c8e0',3)}`}),
  front:()=>`${hood(SH.c,SH.d,'#e8566f')}<path d="M62 160q4 72 98 73t98-73q-6 12-22 14-14 47-76 47t-76-47q-16-2-22-14z" fill="${SH.l}"/>
    ${teeth(9,212,328,16)}${teeth(8,40,140,10)}${mirror(`${bead(103,72,8.500)}${line('M88 60q10-8 20-3',SH.d,4)}<ellipse cx="78" cy="122" rx="8" ry="6" fill="#ff9fb4" opacity=".7"/>${line('M66 140q6 5 5 12M74 138q6 6 5 14',SH.d,3)}`)}
    ${dots([[151,56],[169,56]],3,SH.d)}`};

const BR={c:'#c58a5a',d:'#9c673d',l:'#f6dcb6'};
const bear={hood:true,inner:'#6d4427',
  tail:()=>moving('wag',214,368,`<circle cx="238" cy="366" r="20" fill="${BR.c}" stroke="${BR.d}" stroke-width="2.500"/>${line('M236 358q8 0 10 7',BR.l,4)}`),
  hb:()=>`${mirror(`<circle cx="84" cy="54" r="31" fill="${BR.c}" stroke="${BR.d}" stroke-width="2.500"/><circle cx="82" cy="52" r="17" fill="#ffb9b0"/>`)}${hoodBack(BR.d)}`,
  body:(kid,ic)=>suit(kid,ic,{...BR,cuff:BR.l,shoes:feet.paw(BR.c,BR.d,BR.l),over:`${belly(BR.l)}
    <path d="M136 280h48q12 14 8 34-4 20-14 22h-36q-10-2-14-22-4-20 8-34z" fill="#f08a4b" stroke="#cf6a30" stroke-width="2.500"/><path d="M132 270h56q6 0 6 7t-6 7q-2 0-2 8 0 8-6 8t-6-8q0-6-5-6t-5 10q0 14-7 14t-7-14q0-10-5-10t-5 6q0 5-4 5t-4-6-2-7q-6 0-6-7t8-7z" fill="#ffd04a"/>${line('M138 276h18','#fff',3)}${bead(150,317,2.500)}${bead(170,317,2.500)}${line('M156 321q4 4 8 0',INK,2)}`}),
  front:()=>`${hood(BR.c,BR.d,BR.l)}${mirror(`${bead(111,66,7.500)}<ellipse cx="94" cy="82" rx="8" ry="5" fill="#ff9f9f" opacity=".75"/>`)}<ellipse cx="160" cy="68" rx="29" ry="20" fill="${BR.l}"/><path d="M149 58q11-7 22 0 1 9-11 13-12-4-11-13z" fill="${INK}"/><ellipse cx="156" cy="59" rx="3" ry="1.800" fill="#fff"/>${line('M160 71v4M151 76q5 5 9-1 4 6 9 1',INK,3)}
    <path d="M176 78q8 0 8 6t-2 10q0 6-4 6t-4-6z" fill="#ffc62e"/>${line('M178 84v6','#fff',2)}${line('M152 32q-2-12-10-14M160 31q0-14 4-19M168 32q4-8 12-10',BR.d,4)}
    <path d="M160 236l-22-12q-5 0-5 5v14q0 5 5 5zM160 236l22-12q5 0 5 5v14q0 5-5 5z" fill="#5fae9a" stroke="#43897a" stroke-width="2.500" stroke-linejoin="round"/><circle cx="160" cy="236" r="6.500" fill="#8fd4c2" stroke="#43897a" stroke-width="2.500"/>`};

const BE={c:'#ffcf3f',d:'#e0a51d',k:'#5a3b3a'};
const feeler=(x,x2)=>moving('wag',x,44,`${line(`M${x} 46Q${(x+x2)/2-4} 20 ${x2} 18`,BE.k,5)}<circle cx="${x2}" cy="17" r="11" fill="#ff8fa8"/><circle cx="${x2-3}" cy="13" r="3" fill="#fff"/>`);
const beeWing='<path d="M190 262Q214 178 274 176q36 4 34 38-8 46-66 58-34 6-52-10z" fill="#d9f3ff" opacity=".88" stroke="#93cdea" stroke-width="3"/><path d="M194 276q52-16 86 12 22 26 2 46-24 12-52-8-26-22-36-50z" fill="#e9f9ff" opacity=".88" stroke="#93cdea" stroke-width="3"/><path d="M208 252q22-46 64-56M216 286q34 2 56 28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
const bee={hood:true,inner:'#5a3b3a',
  tail:()=>`${moving('flap',160,262,beeWing)}<g transform="matrix(-1 0 0 1 320 0)">${moving('flap',160,262,beeWing)}</g>${moving('wag',216,372,`<path d="M212 350q28-4 58 32-32 22-62 14z" fill="${BE.k}" stroke="${BE.k}" stroke-width="5" stroke-linejoin="round"/>${line('M226 366q12 2 20 10','#8a6460',4)}`)}`,
  hb:()=>`${feeler(128,96)}${feeler(192,224)}${hoodBack(BE.d)}`,
  body:(kid,ic)=>suit(kid,ic,{c:BE.c,d:BE.d,cuff:BE.k,shoes:mirror(`<path d="M100 410h46v32h-42q-13 0-12-11 1-10 8-15z" fill="${BE.k}"/>${heart(122,428,.6,'#ff8fa8')}`),over:`<path d="M93 268q67 20 134 0l5 27q-72 22-144 0z" fill="${BE.k}"/><path d="M87 324q73 24 146 0l1 28q-74 24-148 0z" fill="${BE.k}"/>${mirror(`<path d="M88 384q30 10 64 0l-3 18q-28 7-56 1z" fill="${BE.k}"/>`)}${line('M118 304q8 6 18 8','#fff',4,'opacity=".7"')}`}),
  front:()=>`${hood(BE.c,BE.d,BE.k)}${mirror(`<path d="M60 116q12 3 26 10-6 14-5 27-12-4-24-5 0-18 3-32z" fill="${BE.k}"/><path d="M66 184q12-8 22-8 6 14 17 24-12 6-20 13-13-12-19-29z" fill="${BE.k}"/>${bead(124,63,8)}<ellipse cx="104" cy="77" rx="8" ry="5" fill="#ff8f8f" opacity=".8"/>`)}${line('M150 68q2 8 10 8t10-8',INK,3.500)}<path d="M156 75h9v4q0 5-4.500 5t-4.500-5z" fill="#ff7f98"/>
    <path d="M124 220q18 10 36 2 18 8 36-2 10 10-2 18-34 14-68 0-12-8-2-18z" fill="#fff6d8" stroke="#eed79a" stroke-width="2.500"/>`};

const TG={c:'#ffa445',d:'#db7a22',k:'#5b3434',l:'#fff3df'};
const tiger={hood:true,inner:'#7d3a22',
  tail:()=>moving('wag',210,372,`${line('M206 374q50 34 72 4 16-26-2-44-14-14-2-28',TG.d,27)}${line('M206 374q50 34 72 4 16-26-2-44-14-14-2-28',TG.c,22)}${line('M240 382l-4 18M266 374l14 12M273 348l18-4',TG.k,7)}${line('M273 316q-3-5 1-10',TG.k,22)}`),
  hb:()=>`${mirror(`<path d="M66 92Q50 34 74 22q34-2 54 28z" fill="${TG.c}" stroke="${TG.d}" stroke-width="2.500"/><path d="M78 72Q68 44 80 37q18 0 30 18z" fill="#ffb9b0"/>`)}${hoodBack(TG.d)}`,
  body:(kid,ic)=>suit(kid,ic,{...TG,cuff:TG.l,shoes:feet.paw(TG.c,TG.d,TG.l),over:`${belly(TG.l)}${mirror(`<g fill="${TG.k}"><path d="M89 296q18 0 26 9-14 6-27 3zM86 326q18 0 30 9-14 6-30 3zM90 360q18-4 32 6-14 8-30 6zM96 390q16-4 28 4-12 8-26 6z"/></g>`)}${heart(160,300,1.700,'#ff8f6b')}`})+`<g stroke="${TG.k}" stroke-width="6" stroke-linecap="round"><path d="M84 262l13 6M78 278l13 6M236 254l-13 7M244 270l-13 7"/></g>`,
  front:()=>`${hood(TG.c,TG.d,TG.l)}<g fill="${TG.k}"><path d="M154 33h12l-6 20zM136 35l10-1 1 14zM184 35l-10-1-1 14z"/>${mirror('<path d="M57 134q16 0 25 8-10 7-25 5zM60 164q14-1 24 6-9 8-21 6zM74 194q12-6 22-2-4 10-14 12zM68 104q14 2 21 10-10 5-24 2z"/>')}</g>
    ${mirror(`${cuteEye(117,65,12,3,1)}${line('M104 53q8-6 18-3',TG.k,4)}<ellipse cx="146" cy="75" rx="17" ry="12" fill="${TG.l}"/>${line('M134 73l-13-3M134 79l-13 3',TG.k,2)}`)}<path d="M151 63q9-5 18 0-1 8-9 10-8-2-9-10z" fill="#ff7f8f"/>${mirror('<path d="M134 85l5 15 8-14z" fill="#fff" stroke="#ead9c6" stroke-width="1.200" stroke-linejoin="round"/>')}<path d="M153 84h14v9q0 8-7 8t-7-8z" fill="#ff8fa3"/>${line('M160 86v7','#e56a84',2)}`};

const PG={c:'#4a5578',d:'#343d5c',l:'#fff'};
const penguin={hood:true,inner:'#262d47',
  tail:()=>moving('wag',212,380,`<path d="M204 352q34 10 52 44 2 10-10 8-30-4-48-18z" fill="${PG.c}" stroke="${PG.d}" stroke-width="2.500"/>`),
  hb:()=>`${line('M160 40q-4-24-20-28M160 40q0-22 6-32M162 40q8-16 22-18',PG.d,7)}${hoodBack(PG.d)}`,
  body:(kid,ic)=>slim(kid,`${feet.web('#ffa53d','#dd7f1c')}<path d="M122 214h76q30 12 40 62 14 78-16 132-14 16-62 16t-62-16q-30-54-16-132 10-50 40-62z" fill="${PG.c}" stroke="${PG.d}" stroke-width="2.500"/><path d="M160 226c-38 0-56 50-56 104 0 50 22 80 56 80s56-30 56-80c0-54-18-104-56-104z" fill="#fff"/><path d="M128 384q32 22 64 0" fill="none" stroke="#dfe5f2" stroke-width="4" stroke-linecap="round"/>`)+
    mirror(`<path d="M116 232Q78 250 58 312q-4 16 10 16 26-4 48-46z" fill="${PG.c}" stroke="${PG.d}" stroke-width="2.500"/>`)+`${ic?'':`<circle cx="77" cy="315" r="11.500" fill="${SKIN}"/><circle cx="243" cy="305" r="11.500" fill="${SKIN}"/>`}
    ${fish(160,322,1.500,'#7cc4ee',-14)}${line('M178 306q6-4 4-10M190 304q4-4 2-8','#b5def5',2.500)}`,
  front:()=>`${hood(PG.c,PG.d,'#fff')}<path fill-rule="evenodd" d="M160 88Q134 62 104 80 68 104 72 156q8 70 88 72 80-2 88-72 4-52-32-76-30-18-56 8z${HOLE}" fill="#fff"/>
    ${mirror(`${cuteEye(122,58,10.500,3,1)}`)}<path d="M138 74q22-20 44 0-6 22-22 28-16-6-22-28z" fill="#ffb03d" stroke="#dd7f1c" stroke-width="2.500" stroke-linejoin="round"/>${line('M141 78q19 8 38 0','#dd7f1c',2.500)}
    <path d="M160 236l-28-15q-6 0-6 6v20q0 6 6 6zM160 236l28-15q6 0 6 6v20q0 6-6 6z" fill="#ff5f7f" stroke="#d93f62" stroke-width="2.500" stroke-linejoin="round"/><circle cx="160" cy="236" r="8" fill="#ff8fa3" stroke="#d93f62" stroke-width="2.500"/>${dots([[138,232],[140,243],[182,232],[180,243]],2.200,'#fff')}`};

const FR={c:'#7cc95a',d:'#55a03a',l:'#eef7b8'};
const frog={hood:true,inner:'#33652a',
  tail:()=>'',
  hb:()=>`${mirror(`<circle cx="102" cy="42" r="36" fill="${FR.c}" stroke="${FR.d}" stroke-width="2.500"/>`)}${hoodBack(FR.d)}`,
  body:(kid,ic)=>suit(kid,ic,{...FR,cuff:FR.d,shoes:feet.web(FR.c,FR.d),over:`${belly(FR.l)}${line('M126 284q34 10 68 0M123 312q37 10 74 0','#d5e58a',3)}${mirror(dots([[100,340],[106,362]],5,FR.d)+dots([[98,376]],3.500,FR.d))}
    <path d="M160 238l-24-11v24zM160 238l24-11v24z" fill="#ff7fab" stroke="#e85c8d" stroke-width="2.500" stroke-linejoin="round"/>`}),
  front:()=>`${hood(FR.c,FR.d,FR.l)}${mirror(`<circle cx="102" cy="40" r="25" fill="#fff" stroke="${FR.d}" stroke-width="2.500"/><ellipse cx="80" cy="104" rx="10" ry="7" fill="#ff9fb4" opacity=".85"/>`)}
    <circle cx="110" cy="44" r="13" fill="${INK}"/><circle cx="208" cy="36" r="13" fill="${INK}"/>${dots([[114,39],[212,31]],4.500,'#fff')}${dots([[106,50],[204,42]],2.200,'#fff')}${dots([[153,56],[167,56]],2.600,FR.d)}
    ${line('M106 67q54 22 108 0M100 70q3-7 10-7M220 70q-3-7-10-7',INK,4)}
    ${line('M196 74q42 8 52-12 6-18 22-17','#ff6f8f',9)}<circle cx="272" cy="45" r="8" fill="#ff6f8f"/>${at(280,34,1,`<ellipse cx="-6" cy="-9" rx="8" ry="5" transform="rotate(40 -6 -9)" fill="#d9f3ff" stroke="#93cdea" stroke-width="1.500"/><ellipse cx="8" cy="-9" rx="8" ry="5" transform="rotate(-40 8 -9)" fill="#d9f3ff" stroke="#93cdea" stroke-width="1.500"/><circle r="8" fill="${INK}"/>${dots([[-3,-2],[3,-2]],2.500,'#fff')}`)}`};

const SN={c:'#fff',d:'#a9c6de'};
const snowman={hood:true,inner:'#7d96b3',
  tail:()=>'',
  hb:()=>hoodBack(SN.d),
  body:(kid,ic)=>slim(kid,`${feet.boot('#5b4a66','#8a76a0','#3f3349')}<circle cx="160" cy="336" r="80" fill="#fff" stroke="${SN.d}" stroke-width="3"/><path d="M110 226h100q16 14 14 38-14 26-64 26t-64-26q-2-24 14-38z" fill="#fff"/>${line('M96 262q12 26 64 27t64-27',SN.d,3)}${line('M100 372q24 32 62 34','#e4eef7',8)}
    ${[[160,272,7],[160,308,8],[160,340,8],[160,372,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4d4357"/><circle cx="${x-2}" cy="${y-2.500}" r="2.200" fill="#fff" opacity=".8"/>`).join('')}${flake(118,334,.8,'#b9d9f0')}${flake(204,352,.9,'#b9d9f0')}${flake(196,306,.6,'#b9d9f0')}`)+
    arms('#fff',SN.d,'#ff6b7f',ic,'#ff6b7f'),
  front:()=>`${hood('#fff',SN.d,'#dbe9f5')}
    <path d="M100 212q60 36 120 0 14 4 10 20-70 38-140 0-4-16 10-20z" fill="#ff6b7f"/><path d="M190 236l28-8 12 62q-14 8-28 4z" fill="#ff6b7f" stroke="#d94a62" stroke-width="2"/><path d="M118 222l-4 20M146 230l-1 21M174 230l1 21M200 224l5 19M198 258l27-7M201 276l27-7" stroke="#fff" stroke-width="6"/>${line('M204 294v10M213 295v10M222 293v9M230 290v8','#ff6b7f',4)}
    ${mirror(`<circle cx="80" cy="104" r="7" fill="#4d4357"/><ellipse cx="72" cy="124" rx="7" ry="5" fill="#ffb3c0" opacity=".9"/>`)}
    <path d="M112 72L107 14q-1-8 8-8h90q9 0 8 8l-5 58z" fill="#5b4a66"/><path d="M110 48h100l-2 22h-96z" fill="#ff6b7f"/><path d="M82 66h156q12 0 12 9t-12 9H82q-12 0-12-9t12-9z" fill="#6d5a7a" stroke="#4a3b55" stroke-width="2.500"/>${line('M122 18v24','#8a76a0',6)}
    <path d="M148 69q8-9 18-4l34 18q4 4-2 5l-40-1q-12-2-10-18z" fill="#ff9a3d" stroke="#de7418" stroke-width="2.500" stroke-linejoin="round"/>${line('M168 72l-3 7M179 78l-2 5','#de7418',2.500)}
    ${at(92,52,1,'<path d="M-15 2l-13-5 5 11z" fill="#a9785a"/><circle r="15" fill="#c08a68"/><path d="M-9 8a11 9 0 0 0 20 0Q8-2 1 0t-10 8z" fill="#ff7a5c"/><path d="M13-3l10 4-10 4z" fill="#ffc62e"/><circle cx="6" cy="-5" r="2.400" fill="#4a2338"/>')}`};

const ST={c:'#ec4a5c',d:'#c52f44'};
const santaHat=`${moving('wag',206,34,`<path d="M170 8q74-10 100 44 10 22 8 44-14 8-24 0-4-26-24-34-18-8-34 0z" fill="${ST.c}" stroke="${ST.d}" stroke-width="2.500" stroke-linejoin="round"/>${line('M240 40q14 12 18 32',ST.d,3)}<circle cx="266" cy="104" r="20" fill="#fff" stroke="#d5dee9" stroke-width="2.500"/>${line('M257 99q5-8 13-6','#e3eaf2',3)}`)}<path d="M74 96Q66 10 158 7q62-2 82 87z" fill="${ST.c}" stroke="${ST.d}" stroke-width="2.500" stroke-linejoin="round"/><path d="M170 9q30-1 46 24l-30 20z" fill="${ST.c}"/>${line('M186 28q14 4 24 16',ST.d,3)}${line('M110 60q10-24 34-32','#ff8a96',6)}
  <path d="M78 110q-14-2-12-16 2-12 14-12 6-14 22-10 10-10 22-3 10-8 20-1 8-7 16-2 8-5 16 2 10-7 20 1 12-7 22 3 16-4 22 10 12 0 14 12 2 14-12 16-32-20-82-20t-82 20z" fill="#fff" stroke="#dfe6ef" stroke-width="2.500"/>${at(112,86,1,'<path d="M0 0Q-8-12-20-8q0 4 3 6-5 3-3 8 11 4 20-6zM0 0q2-14 14-16 2 4 0 7 6 0 6 6-9 8-20 3z" fill="#5fae6a" stroke="#43894e" stroke-width="1.500"/><circle r="5" fill="#ec4a5c"/><circle cx="7" cy="5" r="5" fill="#ec4a5c"/><circle cx="-2" cy="8" r="5" fill="#ec4a5c"/>')}`;
const santa={hood:false,crown:santaHat,
  tail:()=>`<path d="M196 262q44-34 86 4 34 50 22 112-10 34-52 34-46-4-64-40z" fill="#c98f5a" stroke="#a06c3c" stroke-width="2.500"/><path d="M214 250q24-18 52 0 4 14-8 16-20-10-36 0-12 0-8-16z" fill="#a06c3c"/>${at(238,238,1,'<path d="M-14-16h28v30h-28z" fill="#7cc4ee"/><path d="M-3-16h6v30h-6z" fill="#ffd45c"/><path d="M0-16q-14-14-14-4 0 6 14 4 14 2 14-4 0-10-14 4z" fill="#ffd45c"/>',-10)}${at(268,242,1,'<path d="M0 18V-10q0-10 9-10t9 9" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M0 18V-10q0-10 9-10t9 9" fill="none" stroke="#ec4a5c" stroke-width="8" stroke-dasharray="6 7"/>',8)}${star(272,350,1.400,'#e8b57f')}`,
  hb:()=>'',
  body:(kid,ic)=>suit(kid,ic,{...ST,cuff:'#fff',hand:'#5fae6a',shoes:feet.boot('#5b3f4d','#fff','#3f2935'),over:`<path d="M151 216h18v130h-18z" fill="#fff"/><path d="M84 340q76 24 152 0 6 8 2 18-78 26-156 0-4-10 2-18z" fill="#fff" stroke="#e6ebf2" stroke-width="2"/><path d="M90 298q70 20 140 0l3 19q-73 22-146 0z" fill="#5b3f4d"/><rect x="143" y="300" width="34" height="27" rx="6" fill="#ffd45c"/><rect x="151" y="307" width="18" height="13" rx="3" fill="#5b3f4d"/>
    ${at(134,268,.85,'<path d="M0-20a9 9 0 0 1 7 14l12 1q5 5 0 10L8 6l5 16H-13L-8 6l-11-1q-5-5 0-10l12-1a9 9 0 0 1 7-14z" fill="#d6955c" stroke="#a86a37" stroke-width="2"/><circle cx="-3" cy="-13" r="1.600" fill="#4a2338"/><circle cx="3" cy="-13" r="1.600" fill="#4a2338"/><path d="M-3-8q3 3 6 0" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>',-10)}<path d="M120 280h28v14q-14 6-28 0z" fill="#d83c50"/><path d="M118 277h32v7h-32z" fill="#fff"/>`})+
    `<path d="M118 214q42 24 84 0 14 2 12 14-2 10-12 11-42 20-84 0-12-3-12-13 0-10 12-12z" fill="#fff" stroke="#e6ebf2" stroke-width="2"/>${at(160,246,1,'<circle r="10" fill="#ffd45c" stroke="#e0a51d" stroke-width="2.500"/><path d="M-6 2h12M0 3v6" stroke="#a87410" stroke-width="2.500" stroke-linecap="round"/>')}`,
  front:()=>santaHat};

const RAW={dinosuit:dino,bathero:bat,icequeen:ice,herogirl:hero,fairy,sharksuit:shark,bearsuit:bear,beesuit:bee,tigersuit:tiger,penguinsuit:penguin,frogsuit:frog,snowman,santa,...OUTFITS2};

export const COSTUMES=Object.fromEntries(Object.entries(RAW).map(([id,k])=>[id,{
  hood:k.hood, back:kid=>k.tail(kid)+k.hb(kid), body:kid=>k.body(kid,false), front:kid=>k.front(kid)
}]));

// Biểu tượng: đầu to thân nhỏ cho dễ nhận ra khi thu còn 56px
const put=(y,s,from,inner)=>`<g transform="translate(50 ${y}) scale(${s}) translate(-160 ${-from})">${inner}</g>`;
export const costumeIcon=id=>{
  const k=RAW[id]; if(!k) return '';
  const inner=k.hood
    ?`${put(64,.19,218,k.tail('gao'))}${put(68,.29,234,k.hb('gao'))}${put(64,.16,218,k.body('gao',true))}${put(68,.29,234,`<ellipse cx="160" cy="152" rx="76" ry="68" fill="${k.inner}"/>${k.front('gao')}`)}`
    :`${put(99,.3,446,k.tail('gao')+k.body('gao',true))}${put(30,.3,108,k.crown)}`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
};
