// Vương quốc công chúa: 6 cảnh nhiệm vụ, hình địa điểm và cây trang trí bản đồ.
import {svg,kid} from './kids.js';
import {cat} from './art.js';

const P={rose:'#ff6f9c',pink:'#ff9dbd',soft:'#ffc4d9',pale:'#ffe4ee',lilac:'#a693ea',lilacL:'#d9cffb',gold:'#f7cf73',goldD:'#e0ab45',mint:'#8fd0c0',leaf:'#7cc48a',leafD:'#5fb37a',sky:'#bfe0ff'};
const five=f=>[0,1,2,3,4].map(f).join('');
const heart=(x,y,s,c=P.rose)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="${c}"/>`;
const flower=(x,y,s,c=P.pink)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cy="-6" r="5"/><circle cx="5.7" cy="-1.9" r="5"/><circle cx="3.5" cy="4.9" r="5"/><circle cx="-3.5" cy="4.9" r="5"/><circle cx="-5.7" cy="-1.9" r="5"/><circle r="3.2" fill="#ffd86b"/></g>`;
const rose=(x,y,s,c=P.rose,d='#d94a7c')=>`<g transform="translate(${x} ${y}) scale(${s})"><g fill="${c}"><circle cx="-4" cy="-3" r="6"/><circle cx="4" cy="-3" r="6"/><circle cx="5" cy="4" r="5.5"/><circle cx="-5" cy="4" r="5.5"/><circle cy="6" r="5.5"/></g><path d="M-4 1q0-6 5-5 4 2 2 5-3 3-5 0M-7 3q3 7 10 4" fill="none" stroke="${d}" stroke-width="1.8" stroke-linecap="round"/></g>`;
const spark=(x,y,s,c='#fff')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-8q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8z" fill="${c}"/>`;
const gem=(x,y,s,c,l)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6-8H6l6 7L0 11-12-1z" fill="${c}"/><path d="M-6-8L-3-1 0 11 3-1 6-8zM-12-1h24" fill="${l}" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></g>`;
const crown=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-20 10l-4-22 12 9L0-18l12 15 12-9-4 22z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="1.5" stroke-linejoin="round"/><g fill="${P.rose}"><circle cx="-24" cy="-13" r="3.5"/><circle cy="-19" r="4"/><circle cx="24" cy="-13" r="3.5"/></g><circle cy="2" r="4" fill="${P.lilac}"/><circle cx="-11" cy="4" r="2.5" fill="#fff"/><circle cx="11" cy="4" r="2.5" fill="#fff"/></g>`;
const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff"><ellipse rx="28" ry="9"/><ellipse cx="14" cy="-8" rx="16" ry="10"/><ellipse cx="-8" cy="-6" rx="12" ry="8"/></g>`;
const tower=(x,w,top,bot,wall,roof,flag)=>`<path d="M${x-w/2} ${top}h${w}V${bot}h${-w}z" fill="${wall}"/><path d="M${x-w/2-5} ${top+2}Q${x-2} ${top-w*.6} ${x} ${top-w*1.15}Q${x+2} ${top-w*.6} ${x+w/2+5} ${top+2}z" fill="${roof}"/><path d="M${x-w*.17} ${top+w*.75}v${-w*.25}a${w*.17} ${w*.17} 0 0 1 ${w*.34} 0v${w*.25}z" fill="${P.lilac}"/>${flag?`<path d="M${x} ${top-w*1.1}v-13" stroke="${P.goldD}" stroke-width="2" stroke-linecap="round"/><path d="M${x+1} ${top-w*1.1-13}l12 4-12 4z" fill="${flag}"/>`:''}`;

// Vật nhiệm vụ: s1 hiện ở chỗ đầu, s2 dời sang chỗ sau
const item=(i,inner,x1,y1,x2=x1,y2=y1)=>`<g class="thing s0" data-i="${i}" style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px">${inner}</g>`;
const things=(round,from,to,heal=()=>'')=>round.map((w,i)=>item(i,`<g class="heal">${heal(i)}</g><image href="img/${w.img}" x="-14" y="-14" width="28" height="28"/>`,...from(i),...to(i))).join('');
const child=(o,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${kid(o.kid,{wear:o.wear})}</g>`;
// prop: món làm bạn thú cưng gặp rắc rối, vẽ theo khung 220 x 330 và nhúc nhích cùng bạn ấy
const pal=(o,x,y,s,prop='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="pal"><g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g>${prop}</g></g>`;

const unicorn=`<ellipse cx="80" cy="123" rx="50" ry="5" fill="#5fa35f" opacity=".3"/>
  <g fill="none" stroke-width="9" stroke-linecap="round"><path d="M114 66q22 0 20 24-1 14 8 20" stroke="${P.pink}"/><path d="M114 70q14 4 11 24-1 12 4 18" stroke="${P.lilac}"/><path d="M112 74q6 8 3 20-1 10 2 16" stroke="#ffd86b"/></g>
  <g fill="#ece2f7"><rect x="60" y="82" width="11" height="38" rx="5"/><rect x="94" y="82" width="11" height="38" rx="5"/></g>
  <g fill="#fff"><rect x="48" y="82" width="12" height="40" rx="5"/><rect x="106" y="80" width="12" height="42" rx="5"/><ellipse cx="82" cy="74" rx="39" ry="24"/><path d="M46 80Q40 56 24 44L40 18q28 14 40 44z"/><ellipse cx="29" cy="33" rx="21" ry="17"/><ellipse cx="14" cy="42" rx="13" ry="10"/></g>
  <g fill="${P.pink}"><rect x="48" y="114" width="12" height="8" rx="3"/><rect x="60" y="114" width="11" height="6" rx="3"/><rect x="94" y="114" width="11" height="6" rx="3"/><rect x="106" y="114" width="12" height="8" rx="3"/></g>
  <path d="M38 20l8-13 5 16z" fill="#fff"/><path d="M41 19l5-7 2 9z" fill="${P.soft}"/><path d="M21 19l1-28 11 25z" fill="${P.gold}"/><path d="M22 10l9 1M22 2l6 1" stroke="${P.goldD}" stroke-width="2" stroke-linecap="round"/>
  <circle cx="37" cy="17" r="8" fill="${P.pink}"/><circle cx="47" cy="23" r="9" fill="${P.lilac}"/><circle cx="55" cy="33" r="10" fill="${P.sky}"/><circle cx="62" cy="44" r="10" fill="#ffd86b"/><circle cx="68" cy="55" r="9" fill="${P.pink}"/>
  <path d="M22 34q5 6 10 0" fill="none" stroke="#4a2338" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="44" r="4.5" fill="${P.pink}" opacity=".6"/><circle cx="8" cy="40" r="1.4" fill="#b98aa6"/><path d="M9 47q4 3 8 0" fill="none" stroke="#b98aa6" stroke-width="2" stroke-linecap="round"/>`;

const gown=`<path d="M-3 96h6v22h-6z" fill="${P.goldD}"/><path d="M-20 121q20-12 40 0z" fill="${P.gold}"/>
  <path d="M-13 38h26q30 26 36 66-49 16-98 0 6-40 36-66z" fill="${P.soft}"/><path d="M-10 40q-20 26-24 66M10 40q20 26 24 66M0 40v70" fill="none" stroke="${P.pink}" stroke-width="2.5"/>
  <path d="M-16 40h32q14 14 22 32-10 10-19 2-9 10-19 2-10 8-19-2-9 8-19-2 8-18 22-32z" fill="${P.pink}"/>
  <path d="M-51 102q8 9 15 2 8 9 15 3 7 7 14 2 7 6 14 0 7 5 15-3 8 6 15-3 8 6 14-3" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M-14 10q14 10 28 0l2 18q-3 6-3 12h-26q0-6-3-12z" fill="${P.rose}"/><path d="M-5-8h10v14q-5 4-10 0z" fill="#ffe9d6"/><ellipse cy="-9" rx="6" ry="3" fill="${P.goldD}"/><path d="M-13 9q-12-2-13 9 6 5 12 1zM13 9q12-2 13 9-6 5-12 1z" fill="${P.soft}"/>
  <path d="M-14 38h28v5h-28z" fill="${P.gold}"/>${heart(0,41,.6,'#fff')}<g fill="#fff"><circle cx="-8" cy="8" r="2"/><circle cx="-3" cy="10" r="2"/><circle cx="3" cy="10" r="2"/><circle cx="8" cy="8" r="2"/></g>
  ${flower(-26,72,.6,'#fff')}${flower(0,78,.6,'#fff')}${flower(26,72,.6,'#fff')}${spark(-24,92,.5)}${spark(24,92,.5)}${spark(8,96,.4)}`;

export const scenes={
  // Chở đồ từ sân lên từng bậc thang cho bạn thú cưng đứng trước cổng
  castle(round,o){
    const top=i=>152-i*11;
    return svg(360,200,`
      <rect width="360" height="200" fill="#d8ecff"/><path d="M0 70q180-40 360 0v130H0z" fill="#ffeaf3"/>
      ${cloud(46,26,.9)}${cloud(226,16,.6)}
      <path d="M100 74h260v110H100z" fill="#fff4f9"/><path d="M100 74h10v-8h11v8h11v-8h11v8h11v-8h11v8h11v-8h11v8h11v-8h11v8h11v-8h11v8h11v-8h11v8h11v-8h11v8h11v10H100z" fill="${P.soft}"/>
      ${tower(122,30,62,170,'#fff',P.rose,P.lilac)}${tower(238,28,62,170,'#fff',P.rose,'#ffd86b')}${tower(180,40,58,170,'#ffe4ee',P.lilac,P.rose)}
      ${heart(180,99,1,P.pink)}
      <path d="M270 28h90v120h-90z" fill="#fff"/><path d="M266 28v-9h12v5h11v-5h12v5h12v-5h12v5h12v-5h12v5h11v-5h12v14h-94z" fill="${P.rose}"/>
      <path d="M284 104V66a32 32 0 0 1 64 0v38z" fill="${P.gold}"/><path d="M289 104V67a27 27 0 0 1 54 0v37z" fill="#c9b8f7"/><path d="M316 40v64M302 44v60M330 44v60" stroke="#b3a0ee" stroke-width="3"/>
      <path d="M0 158q180-10 360 0v42H0z" fill="#f6d5e4"/>
      ${five(i=>`<path d="M${116+i*32} ${top(i)}H360V190H${116+i*32}z" fill="${i%2?'#f1e6fb':'#e6d8f7'}"/><path d="M${114+i*32} ${top(i)}h36v5h-36z" fill="#ff8fb5"/>`)}
      <path d="M276 99h84v91h-84z" fill="#f1e6fb"/><path d="M274 98h86v6h-86z" fill="#ff8fb5"/>
      <path d="M104 158h256v42H104z" fill="#f6d5e4"/><path d="M116 158h244v3H116z" fill="#e3b9d0"/><path d="M0 164q70-8 104 8 18 14 6 28H0z" fill="#b8e2ae"/><g fill="#efc4d8"><ellipse cx="140" cy="190" rx="13" ry="3"/><ellipse cx="212" cy="191" rx="15" ry="3"/><ellipse cx="288" cy="190" rx="13" ry="3"/><ellipse cx="318" cy="171" rx="10" ry="3"/></g>
      ${pal(o,284,8,.285,crown(64,92,1.5,-22))}
      ${deco(322,146,.95)}
      ${child(o,-4,26,.35)}
      ${five(i=>`<g transform="translate(${122+i*38} 181)"><ellipse cy="1" rx="17" ry="5" fill="#d8668f" opacity=".3"/><path d="M-15-4q15-4 30 0 4 4 0 7-15 3-30 0-4-3 0-7z" fill="${i%2?P.lilac:P.rose}"/><circle cx="-16" cy="-1" r="2.5" fill="${P.gold}"/><circle cx="16" cy="-1" r="2.5" fill="${P.gold}"/></g>`)}
      ${things(round,i=>[122+i*38,166],i=>[132+i*32,top(i)-14],()=>spark(13,-13,.7,'#ffd86b'))}`,'scene castle','Lâu đài công chúa');
  },
  // Đồ rơi trong bụi hồng, treo lên cổng hoa quanh bạn thú cưng
  rose(round,o){
    const arch=[[78,112],[96,60],[146,34],[196,60],[214,112]], x=i=>38+i*53;
    return svg(360,200,`
      <rect width="360" height="200" fill="#ffeef5"/><circle cx="318" cy="28" r="16" fill="#ffe08a"/>${cloud(38,30,.8)}${cloud(262,34,.7)}
      <path d="M0 96q90-26 180-10t180-12v126H0z" fill="#d5efca"/>
      <g fill="#a9dca0"><circle cx="8" cy="106" r="22"/><circle cx="36" cy="112" r="18"/><circle cx="352" cy="98" r="24"/><circle cx="246" cy="110" r="16"/><circle cx="268" cy="104" r="20"/></g>
      ${rose(8,96,1)}${rose(32,106,.9,P.pink)}${rose(16,116,.8,'#fff','#ffb7cf')}${rose(262,96,.9,P.pink)}${rose(246,108,.8,'#fff','#ffb7cf')}
      <path d="M0 140q180-20 360 0v60H0z" fill="#bfe6b2"/><path d="M108 152q38-10 76 0l22 48H86z" fill="#ffe3ee"/>
      <path d="M78 140v-30a68 72 0 0 1 136 0v30" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>
      <path d="M78 140v-30a68 72 0 0 1 136 0v30" fill="none" stroke="${P.leaf}" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 11"/>
      ${[[78,139],[74,87],[84,78],[116,44],[124,40],[168,40],[177,45],[208,79],[217,88],[214,139]].map(([a,b],i)=>rose(a,b,.95,[P.rose,P.pink,'#fff','#ffb98a'][i%4],['#d94a7c',P.rose,'#ffb7cf','#ee8a5c'][i%4])).join('')}
      ${pal(o,114,49,.29,`<path d="M52 268q30 26 62 4t58 10M64 236q40 24 98-6" fill="none" stroke="${P.leafD}" stroke-width="7" stroke-linecap="round"/><g fill="${P.leaf}"><ellipse cx="90" cy="292" rx="11" ry="6" transform="rotate(30 90 292)"/><ellipse cx="140" cy="258" rx="11" ry="6" transform="rotate(-30 140 258)"/></g>${rose(62,262,2)}${rose(126,276,1.9,P.pink)}${rose(96,246,1.7,'#fff','#ffb7cf')}${rose(76,92,2.1,P.rose)}`)}
      ${child(o,254,24,.36)}
      ${round.map((_,i)=>`<g transform="translate(${x(i)} 180)"><g fill="${P.leafD}"><circle cx="-14" cy="0" r="10"/><circle cx="14" cy="0" r="10"/><circle cy="-2" r="13"/></g></g>`).join('')}
      ${things(round,i=>[x(i),163],i=>arch[i],()=>`<circle r="18" fill="#fff"/><circle r="18" fill="none" stroke="${P.pink}" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>`)}
      ${round.map((_,i)=>rose(x(i)-16,179,.9,[P.rose,P.pink][i%2],['#d94a7c',P.rose][i%2])+rose(x(i)+16,179,.9,['#fff','#ffb98a'][i%2],['#ffb7cf','#ee8a5c'][i%2])).join('')}`,'scene rose','Vườn hoa hồng');
  },
  // Đồ vương vãi trên quầy, bày lên gối nhung trong tủ kính
  jewel(round,o){
    const shelf=[[146,57],[180,57],[214,57],[160,110],[200,110]], x=i=>108+i*36;
    const pad=(a,b,c)=>`<g transform="translate(${a} ${b})"><path d="M-15-3q15-5 30 0 3 5 0 9-15 3-30 0-3-4 0-9z" fill="${c}"/><circle cx="-16" cy="1.500" r="2" fill="${P.gold}"/><circle cx="16" cy="1.500" r="2" fill="${P.gold}"/></g>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#ffdbe8"/><g fill="#ffe6ef">${five(i=>`<path d="M${i*80} 0h40v160h-40z"/>`)}</g>
      <path d="M0 0h360v10q-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0-15 14-30 0z" fill="${P.rose}"/>
      <path d="M118 154V58q0-34 62-36 62 2 62 36v96z" fill="${P.gold}"/><path d="M124 148V60q0-30 56-32 56 2 56 32v88z" fill="#fff5fa"/>
      <path d="M124 82h112v5H124zM124 135h112v5H124z" fill="${P.gold}"/><path d="M130 66l22-30M136 74l30-42" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${gem(180,17,1.1,P.rose,'#ff9dbd')}
      ${shelf.map(([a,b],i)=>pad(a,b+20,[P.rose,P.lilac,P.rose,P.lilac,P.rose][i])).join('')}
      <g transform="translate(272 40)"><path d="M-22 6h100v5H-22z" fill="${P.gold}"/><path d="M-12 6q0-14 7-14 1-6-1-9h10q-2 3-1 9 7 0 7 14z" fill="#fff"/><path d="M-8-5q7 14 14 0" fill="none" stroke="${P.rose}" stroke-width="2.500" stroke-dasharray=".1 3.400" stroke-linecap="round"/>${heart(-1,4,.35)}
        <circle cx="26" cy="-2" r="6.500" fill="none" stroke="${P.goldD}" stroke-width="3"/>${gem(26,-12,.6,'#6cc3e0','#a8e2f2')}<path d="M43 6q15-6 30 0z" fill="${P.lilac}"/>${crown(58,-4,.62)}</g>
      <path d="M0 150h360v50H0z" fill="#ff9dbd"/><path d="M0 148h360v36H0z" fill="#fff0f6"/><path d="M0 184h360v4H0z" fill="${P.gold}"/><path d="M104 152h150q8 0 8 8v14q0 8-8 8H104q-8 0-8-8v-14q0-8 8-8z" fill="#ffd3e2"/>
      ${five(i=>`<g transform="translate(${x(i)} 167)"><circle r="15" fill="#fff" opacity=".75"/><circle r="15" fill="none" stroke="${P.rose}" stroke-width="2.500" stroke-dasharray=".1 5.890" stroke-linecap="round"/></g>`)}
      ${child(o,-10,20,.35)}
      ${pal(o,274,62,.33,`<g fill="none" stroke-linecap="round"><path d="M50 246q58 40 116 0M56 282q54 34 108-2M44 118q60-44 130 0" stroke="#f08fb3" stroke-width="14" stroke-dasharray=".1 14"/><path d="M50 246q58 40 116 0M56 282q54 34 108-2M44 118q60-44 130 0" stroke="#fffafc" stroke-width="10" stroke-dasharray=".1 14"/></g>${gem(110,92,1.500,P.rose,'#ff9dbd')}`)}
      ${things(round,i=>[x(i),167],i=>shelf[i],()=>spark(13,-14,.7,'#ffc93f'))}`,'scene jewel','Tiệm trang sức');
  },
  // Đồ trên bàn cắt may, treo lên sào cạnh váy công chúa
  dress(round,o){
    const x=i=>122+i*36, r=i=>188+i*35;
    return svg(360,200,`
      <rect width="360" height="200" fill="#efe7ff"/><g fill="#e4d9fd">${Array.from({length:40},(_,i)=>`<circle cx="${18+(i%10)*38+(Math.floor(i/10)%2)*19}" cy="${20+Math.floor(i/10)*36}" r="3"/>`).join('')}</g>
      <path d="M0 0q18 18 36 0 18 18 36 0 18 18 36 0 18 18 36 0 18 18 36 0 18 18 36 0 18 18 36 0 18 18 36 0 18 18 36 0 18 18 36 0z" fill="${P.pink}"/>
      <path d="M0 146h360v54H0z" fill="#e8c6d8"/><path d="M0 146h360v4H0z" fill="#fff"/><ellipse cx="194" cy="172" rx="106" ry="20" fill="#ffe4ee"/><ellipse cx="194" cy="172" rx="98" ry="16" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="2 6" stroke-linecap="round"/>
      <path d="M176 34v0M348 34v0" stroke="${P.goldD}" stroke-width="12" stroke-linecap="round"/><path d="M176 34h172" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/>
      ${round.map((_,i)=>`<path d="M${r(i)} 43v-3q5-2 3-6-3-4-6 0M${r(i)-11} 50L${r(i)} 43l11 7z" fill="none" stroke="${P.rose}" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
      <g transform="translate(236 104)"><path d="M-42 28h84v6h-84z" fill="#d99a72"/><path d="M-36 34h6v22h-6zM30 34h6v22h-6z" fill="#b97b4e"/><path d="M-26 28v-7h54V-4h-44q-8 0-8 8v10h8V8h20v13h-30z" fill="${P.lilac}"/><circle cx="29" cy="4" r="6" fill="${P.gold}"/><rect x="2" y="-13" width="9" height="9" rx="2" fill="${P.rose}"/><path d="M-14 14v10" stroke="#8a6ad0" stroke-width="2"/><path d="M-42 28q8-7 24-4l10 4q-10 10-8 22-14 6-26 0z" fill="${P.pink}"/></g>
      <g transform="translate(134 38)">${gown}</g>
      ${pal(o,282,82,.315,`<path d="M46 240q60 40 122-4M52 276q60 34 116-4" fill="none" stroke="#ffd45c" stroke-width="13" stroke-linecap="round"/><path d="M46 240q60 40 122-4M52 276q60 34 116-4" fill="none" stroke="#b97b1e" stroke-width="13" stroke-dasharray="2.500 11"/><path d="M168 236q24 26 8 66" fill="none" stroke="#ffd45c" stroke-width="13" stroke-linecap="round"/><g transform="translate(78 84) rotate(-24) scale(1.35)"><path d="M-17-14h34v6h-34zM-17 12h34v6h-34z" fill="#d99a72"/><path d="M-13-8h26v20h-26z" fill="${P.rose}"/><path d="M-13-2h26M-13 5h26" stroke="#ffc4d9" stroke-width="2.500"/></g>`)}
      ${child(o,-12,24,.35)}
      ${five(i=>`<g transform="translate(${x(i)} 170)"><circle r="15" fill="${[P.soft,'#cfe9f7','#fff0b8',P.lilacL,'#cdeee4'][i]}"/><circle r="12" fill="none" stroke="#fff" stroke-width="2"/><g fill="#fff"><circle cx="-3.500" cy="-3.500" r="2"/><circle cx="3.500" cy="-3.500" r="2"/><circle cx="-3.500" cy="3.500" r="2"/><circle cx="3.500" cy="3.500" r="2"/></g></g>`)}
      ${things(round,i=>[x(i),169],i=>[r(i),66],()=>`<path d="M0-16C-4-22-12-22-12-16s8 6 12 0c4-6 12-6 12 0s-8 6-12 0z" fill="${P.lilac}"/><circle cy="-16" r="3.5" fill="#fff"/>`)}`,'scene dress','Xưởng may váy');
  },
  // Đồ rơi trên cỏ, xếp lên xe cho kỳ lân kéo
  unicorn(round,o){
    const cart=[[276,103],[303,103],[330,103],[289,76],[317,76]], x=i=>108+i*37;
    return svg(360,200,`
      <rect width="360" height="200" fill="#dff1ff"/>
      <g fill="none" stroke-width="7"><path d="M66 130a112 108 0 0 1 224 0" stroke="#ff9dbd"/><path d="M73 130a105 101 0 0 1 210 0" stroke="#ffc48f"/><path d="M80 130a98 94 0 0 1 196 0" stroke="#ffe58f"/><path d="M87 130a91 87 0 0 1 182 0" stroke="#aee3c0"/><path d="M94 130a84 80 0 0 1 168 0" stroke="#c3b4f5"/></g>
      ${cloud(300,28,.9)}${cloud(122,20,.55)}
      <ellipse cx="290" cy="150" rx="170" ry="42" fill="#cdecc0"/>
      <path d="M-6 66h92v84H-6z" fill="#ffd3e2"/><path d="M-6 66h92M14 66v84M34 66v84M54 66v84M74 66v84" stroke="#ffbdd3" stroke-width="2.500"/><path d="M-14 70L40 22l56 48q-4 6-10 4L40 36-8 76z" fill="${P.rose}"/><path d="M4 68L40 38l36 30z" fill="#ffd3e2"/>${heart(40,58,1,'#fff')}
      <path d="M0 146q180-22 360 0v54H0z" fill="#aedfa2"/>
      ${flower(20,190,.7,'#fff')}${flower(340,172,.8,'#fff')}${flower(322,186,.7,P.pink)}${flower(104,190,.5,'#ffd86b')}
      <path d="M94 140q32-16 66 2 4 14-8 14H100q-12 0-6-16z" fill="#ffe08a"/><path d="M98 148l12-8M114 152l10-10M132 152l8-12M146 150l8-8" stroke="#e8b84f" stroke-width="2.500" stroke-linecap="round"/>
      ${pal(o,92,56,.29,`<g stroke="#ffd45c" stroke-width="7" stroke-linecap="round"><path d="M60 100L36 76M74 92L66 62M92 88l8-28M52 244l-22-12M160 250l26-16M70 296l-16-18M140 286l22 8"/></g><g stroke="#e8b84f" stroke-width="5" stroke-linecap="round"><path d="M66 96L46 60M84 90l-2-22M90 284l24 6M120 250l22-10"/></g>${flower(84,90,1.900,P.pink)}`)}
      <path d="M240 114L268 122" stroke="${P.goldD}" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(156 46) scale(.84)">${unicorn}<path d="M70 52q16-5 32 1l3 28q-18 7-37 0z" fill="${P.rose}"/><path d="M67 81q19 8 38 0" fill="none" stroke="${P.gold}" stroke-width="4" stroke-linecap="round"/>${heart(86,67,1,'#fff')}</g>
      <path d="M262 116V70q41-22 82 0v46z" fill="#ffe4ee"/><path d="M262 90h82" stroke="#ffc4d9" stroke-width="3"/>
      ${child(o,-12,26,.35)}
      ${five(i=>`<g transform="translate(${x(i)} 180)"><path d="M-14 3q-1-9-5-12M-8 4q0-8-2-12M8 4q0-8 2-12M14 3q1-9 5-12" fill="none" stroke="${P.leafD}" stroke-width="3" stroke-linecap="round"/><ellipse cy="3" rx="16" ry="4" fill="${P.leaf}"/></g>${flower(x(i)-15,181,.6,[P.pink,P.lilac][i%2])}${flower(x(i)+15,181,.6,'#fff')}`)}
      ${things(round,i=>[x(i),166],i=>cart[i])}
      <path d="M258 112h90l-7 24q-38 8-76 0z" fill="${P.rose}"/><path d="M258 110h90v6h-90z" fill="${P.gold}"/>${heart(303,127,.8,'#fff')}${[280,326].map(a=>`<circle cx="${a}" cy="141" r="13" fill="#fff" stroke="${P.gold}" stroke-width="4"/><path d="M${a-10} 141h20M${a} 131v20" stroke="${P.gold}" stroke-width="2"/><circle cx="${a}" cy="141" r="3.500" fill="${P.rose}"/>`).join('')}`,'scene unicorn','Chuồng kỳ lân');
  },
  // Phòng khiêu vũ tối, treo đồ lên đèn chùm thì từng ngọn nến sáng lên
  ball(round,o){
    const arm=[[108,76],[144,90],[180,97],[216,90],[252,76]], x=i=>112+i*35, wax=[44,51,55,51,44];
    const win=a=>`<path d="M${a-23} 132V58a23 23 0 0 1 46 0v74z" fill="#fff"/><path d="M${a-18} 128V59a18 18 0 0 1 36 0v69z" fill="#7f78c9"/><path d="M${a} 42v86M${a-18} 88h36" stroke="#fff" stroke-width="3"/>${spark(a-9,64,.6,'#ffe9a8')}${spark(a+9,76,.45,'#ffe9a8')}${spark(a+8,104,.5,'#ffe9a8')}`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#d9c8f5"/><path d="M0 0h360v12H0z" fill="#fff"/><path d="M0 12h360v4H0z" fill="${P.gold}"/>
      ${win(50)}${win(310)}${win(135)}${win(225)}
      ${[92,180,268].map(a=>`<path d="M${a-8} 16h16v128h-16z" fill="#f7efff"/><path d="M${a-12} 16h24v7h-24zM${a-12} 138h24v7h-24z" fill="${P.gold}"/>`).join('')}
      <path d="M0 14h26q-2 60-26 84zM360 14h-26q2 60 26 84z" fill="${P.rose}"/><path d="M0 70l20-6M360 70l-20-6" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/>
      <path d="M0 143h360v57H0z" fill="#f7c9dd"/><path d="M0 143h360v4H0z" fill="#fff"/><g fill="#fbdcea"><path d="M40 147h45l-30 53H-10zM130 147h45l-5 53h-62zM220 147h45l25 53h-62zM310 147h45l45 53h-60z"/></g>
      <ellipse cx="182" cy="171" rx="102" ry="19" fill="#fff" opacity=".55"/>
      <path d="M180 0v34" stroke="${P.goldD}" stroke-width="4"/>
      <g fill="none" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"><path d="M180 66Q124 84 108 54M180 70Q148 82 144 60M180 70Q212 82 216 60M180 66Q236 84 252 54M180 30v44"/></g>
      <path d="M168 34q12-12 24 0-2 10-8 14h-8q-6-4-8-14z" fill="${P.pink}"/>${[[126,78],[234,78],[162,83],[198,83]].map(([a,b])=>gem(a,b,.42,'#6cc3e0','#c8eefa')).join('')}<circle cx="180" cy="74" r="6" fill="${P.rose}"/>
      <g fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-dasharray=".1 6"><path d="M170 38Q140 62 110 54M190 38Q220 62 250 54"/></g>
      ${arm.map(([a],i)=>`<path d="M${a-4} ${wax[i]-6}h8v12h-8z" fill="#fff"/><path d="M${a-9} ${wax[i]+6}h18q-2 6-9 6t-9-6z" fill="${P.goldD}"/>`).join('')}
      ${child(o,-10,26,.35)}
      ${pal(o,280,72,.33,`<g transform="translate(96 82) rotate(-14)"><path d="M-44 6q2-26 14-30 10 24 40 22 24-2 34 10 2 8-8 8H-12q-14-2-20-16l-4 18h-6z" fill="${P.rose}"/><path d="M-30-24q10 24 40 22" fill="none" stroke="#ffc4d9" stroke-width="4" stroke-linecap="round"/>${heart(24,2,.8,'#fff')}</g>`)}
      ${five(i=>`<g transform="translate(${x(i)} 181)"><ellipse rx="16" ry="5" fill="${P.goldD}"/><ellipse cy="-2" rx="16" ry="5" fill="#ffe7a6"/><ellipse cy="-2" rx="11" ry="3" fill="#fff6d8"/></g>`)}
      ${things(round,i=>[x(i),165],i=>arm[i],i=>{const y=wax[i]-arm[i][1]; return `<path d="M0 ${y+12}V-10" stroke="${P.goldD}" stroke-width="2.5"/><circle cy="${y-10}" r="19" fill="#fff3b0" opacity=".75" class="glow"/><path d="M0 ${y-20}q8 9 0 14-8-5 0-14z" fill="#ff9a4d"/><path d="M0 ${y-14}q4 5 0 8-4-3 0-8z" fill="#ffe680"/>`})}`,'scene ball','Phòng khiêu vũ');
  }
};

// Địa điểm trên bản đồ, khung 100 x 84
export const place={
  castle:`<ellipse cx="50" cy="79" rx="44" ry="5" fill="${P.pink}" opacity=".5"/>${tower(20,20,40,78,'#fff',P.rose,'#ffd86b')}${tower(80,20,40,78,'#fff',P.rose,'#ffd86b')}${tower(50,28,34,78,'#ffe4ee',P.lilac,'')}<path d="M26 52h7v-5h7v5h20v-5h7v5h7v27H26z" fill="#fff"/><path d="M40 79V68a10 10 0 0 1 20 0v11z" fill="${P.rose}"/>`,
  rose:`<ellipse cx="50" cy="78" rx="42" ry="6" fill="#a9dca0"/><path d="M24 76V42a26 26 0 0 1 52 0v34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M24 76V42a26 26 0 0 1 52 0v34" fill="none" stroke="${P.leaf}" stroke-width="7" stroke-dasharray="1 10" stroke-linecap="round"/>${heart(50,52,1.4)}${[[24,68],[23,50],[27,32],[38,19],[52,15],[65,21],[74,34],[77,51],[76,68]].map(([a,b],i)=>rose(a,b,.85,[P.rose,P.pink,'#fff'][i%3],['#d94a7c',P.rose,'#ffb7cf'][i%3])).join('')}`,
  jewel:`<path d="M18 40h64v38q0 4-4 4H22q-4 0-4-4z" fill="#fff"/><path d="M10 30h80l4 14q-7 8-15 0-7 8-15 0-7 8-14 0-7 8-14 0-7 8-15 0-8 8-15 0z" fill="${P.rose}"/><path d="M25 30h15l-4 14q-7 8-15 0zM60 30h15l4 14q-8 8-15 0z" fill="#fff" opacity=".6"/>${gem(50,16,1.4,'#6cc3e0','#a8e2f2')}<rect x="25" y="55" width="24" height="18" rx="4" fill="#ffe4ee"/>${crown(37,67,.4)}<path d="M57 82V62q0-8 9-8t9 8v20z" fill="${P.lilac}"/><circle cx="71" cy="70" r="1.8" fill="${P.gold}"/>`,
  dress:`<ellipse cx="50" cy="79" rx="38" ry="5" fill="${P.lilacL}"/><g transform="translate(50 10) scale(.58)">${gown}</g>${spark(16,26,.9,P.gold)}${spark(85,20,.8,P.gold)}${spark(88,46,.6,'#fff')}`,
  unicorn:`<ellipse cx="50" cy="78" rx="44" ry="6" fill="#a9dca0"/><path d="M14 74a36 40 0 0 1 72 0" fill="none" stroke="#ffc4d9" stroke-width="6"/><path d="M20 74a30 34 0 0 1 60 0" fill="none" stroke="#ffe58f" stroke-width="6"/><g transform="translate(5 10) scale(.56)">${unicorn}</g>${flower(18,78,.7,P.pink)}${flower(84,77,.8,'#fff')}`,
  ball:`<ellipse cx="50" cy="79" rx="44" ry="5" fill="${P.lilacL}"/><path d="M26 34a24 24 0 0 1 48 0z" fill="${P.lilac}"/><path d="M50 12V7" stroke="${P.goldD}" stroke-width="2.500"/>${heart(50,7,.5)}<path d="M12 40h76v39H12z" fill="#fff"/><path d="M8 34h84v7H8z" fill="${P.gold}"/><g fill="#ffe08a"><path d="M20 70V56a6 6 0 0 1 12 0v14zM68 70V56a6 6 0 0 1 12 0v14z"/></g><path d="M39 79V58a11 11 0 0 1 22 0v21z" fill="${P.rose}"/><path d="M50 48v31" stroke="#fff" stroke-width="1.500"/><path d="M46 28v-9l9-2v9" fill="none" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/><circle cx="44" cy="28" r="2.600" fill="#fff"/><circle cx="53" cy="26" r="2.600" fill="#fff"/>`
};
// Bụi hồng trang trí bản đồ
export const deco=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="17" rx="20" ry="4" fill="#5fa35f" opacity=".25"/><g fill="${P.leaf}"><circle cx="-11" cy="6" r="11"/><circle cx="11" cy="6" r="11"/><circle cy="-5" r="14"/></g>${rose(-10,3,.8)}${rose(9,7,.8,P.pink)}${rose(1,-9,.85,'#fff','#ffb7cf')}</g>`;
