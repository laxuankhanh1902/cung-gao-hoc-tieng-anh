// Cảnh nhiệm vụ của Làng mình (phần mới) và Đảo khủng long, khung 360 x 200.
import {C,svg,kid,bowAt} from './kids.js';
import {cat} from './art.js';

const item=(i,inner,x1,y1,x2=x1,y2=y1)=>`<g class="thing s0" data-i="${i}" style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px">${inner}</g>`;
const pic=(w,s=28)=>`<image href="img/${w.img}" x="${-s/2}" y="${-s/2}" width="${s}" height="${s}"/>`;
const child=(o,x,y,s=.32)=>`<g transform="translate(${x} ${y}) scale(${s})">${kid(o.kid,{wear:o.wear})}</g>`;
const sadCat=(o,x,y,s=.36,extra='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="pal"><g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g>${extra}</g></g>`;
const star=(x,y,s,c='#ffd86b')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 6.500 7 .8-5.200 4.700 1.500 7L0 5.500-6.300 9l1.500-7L-10-2.700l7-.8z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
// Lấp lánh quanh món đồ khi đã về đúng chỗ
const shine=`<g class="heal">${star(0,-19,.36)}</g>`;
const cloud=(x,y,s=1,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse rx="26" ry="9"/><ellipse cx="14" cy="-7" rx="15" ry="9"/><ellipse cx="-7" cy="-6" rx="11" ry="8"/></g>`;
const eye=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="5" ry="6.500" fill="${C.ink}"/><circle cx="1.700" cy="-2.500" r="2" fill="#fff"/></g>`;
const cheek=(x,y,r=5)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.65}" fill="#ff7da3" opacity=".5"/>`;
const smile=(x,y,w=10)=>`<path d="M${x-w/2} ${y}q${w/2} ${w*.6} ${w} 0" fill="none" stroke="${C.ink}" stroke-width="2.200" stroke-linecap="round"/>`;

// Lá dương xỉ: gốc ở (x,y), dài n, nghiêng a độ
const frond=(x,y,n,a,c='#6fbf83')=>{
  let l='';
  for(let i=1;i<9;i++){const t=i/9, h=n*.3*Math.sin(Math.PI*(.18+t*.8)), py=-n*t; l+=`<path d="M0 ${py.toFixed(1)}q${(h*.7).toFixed(1)} ${(-n*.13).toFixed(1)} ${h.toFixed(1)} ${(-n*.02).toFixed(1)}q${(-h*.5).toFixed(1)} ${(n*.07).toFixed(1)} ${(-h).toFixed(1)} ${(n*.06).toFixed(1)}zM0 ${py.toFixed(1)}q${(-h*.7).toFixed(1)} ${(-n*.13).toFixed(1)} ${(-h).toFixed(1)} ${(-n*.02).toFixed(1)}q${(h*.5).toFixed(1)} ${(n*.07).toFixed(1)} ${h.toFixed(1)} ${(n*.06).toFixed(1)}z"/>`;}
  return `<g transform="translate(${x} ${y}) rotate(${a})" fill="${c}"><path d="M0 0V${-n}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>${l}</g>`;
};
const bush=(x,y,n=30,c)=>frond(x,y,n,-52,c)+frond(x,y,n,52,c)+frond(x,y,n*1.100,-18,c)+frond(x,y,n*1.100,18,c);
const palm=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 20q-1-18 4-30l6 2q-6 12-3 28z" fill="#c08a62"/><path d="M-3 12h6M-2 4h6M0-3h6" stroke="#a9705a" stroke-width="1.600"/><g fill="#5fb37a"><path d="M2-10q-14-12-24 2 12-4 24-2zM2-10q14-12 24 2-12-4-24-2z"/><path d="M2-10q-16-2-17 14 7-11 17-14zM2-10q16-2 17 14-7-11-17-14z" fill="#7cc48a"/><path d="M2-10q-6-16-18-14 10 4 18 14zM2-10q6-16 18-14-10 4-18 14z" fill="#8ed39a"/></g><circle cx="0" cy="-7" r="3" fill="#a9705a"/><circle cx="5" cy="-6" r="3" fill="#b97b4e"/></g>`;
export const deco=(x,y,s)=>palm(x,y,s);

// Khủng long cổ dài đứng nghiêng, đầu ở bên trái, lưng gần phẳng từ x=22 tới x=150
const longNeck=(c='#8fd0c0',d='#6db8a8')=>`
  <path d="M150 28q34 2 40 30-22-8-46 6z" fill="${c}"/>
  <path d="M8 66q-2-34 26-38 52-10 100-2 30 6 32 40 0 26-30 26H38Q10 92 8 66z" fill="${c}"/>
  <path d="M38 74Q8 70 8 34L4-34h22l6 50q2 16 24 14z" fill="${c}"/>
  <path d="M-16-42q-2-24 22-24 24 0 24 22 0 16-20 16h-12q-13 0-14-14z" fill="${c}"/>
  <g fill="${d}"><circle cx="60" cy="50" r="6"/><circle cx="84" cy="44" r="4"/><circle cx="108" cy="52" r="7"/><circle cx="136" cy="46" r="5"/><circle cx="20" cy="4" r="3.500"/><circle cx="18" cy="-14" r="2.500"/></g>
  ${eye(4,-50,.85)}${cheek(-4,-39,5)}${smile(-9,-36,8)}<circle cx="-11" cy="-46" r="1.200" fill="${C.ink}"/>`;
// Khủng long con ba sừng, tâm giữa thân
const baby=(x,y,s,c='#b9a2ea',d='#9a80d8')=>`<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M24 8q22 2 26-12 4 26-24 24z" fill="${c}"/><rect x="-14" y="14" width="12" height="18" rx="6" fill="${d}"/><rect x="12" y="14" width="12" height="18" rx="6" fill="${d}"/>
  <ellipse cx="6" cy="8" rx="28" ry="18" fill="${c}"/><g fill="#ffc4d9"><circle cx="-46" cy="-20" r="7"/><circle cx="-34" cy="-34" r="7"/><circle cx="-18" cy="-38" r="7"/><circle cx="-2" cy="-32" r="7"/><circle cx="6" cy="-18" r="7"/></g><circle cx="-20" cy="-12" r="26" fill="${d}"/>
  <ellipse cx="-22" cy="-4" rx="22" ry="18" fill="${c}"/><path d="M-36-18l-2-13 9 9zM-8-18l2-13-9 9z" fill="#fff4dc"/><path d="M-26-5l4-9 4 9z" fill="#fff4dc"/>
  ${eye(-33,-6,.75)}${eye(-11,-6,.75)}${cheek(-38,3,4)}${cheek(-6,3,4)}${smile(-22,3,9)}</g>`;

const floor=(y,c,d)=>`<path d="M0 ${y}h360v${200-y}H0z" fill="${c}"/><path d="M0 ${y}h360v5H0z" fill="${d}"/>`;

export const scenes={
  // Đồ chơi xếp hàng rồi lên cabin vòng đu quay
  toys(round,o){
    const cab=[[61,70],[120,27],[179,70],[156,134],[84,134]], tone=['#ffd86b','#8fd0c0','#ffb06b','#c5b6f7','#ff9dbd'];
    return svg(360,200,`
      <rect width="360" height="200" fill="#d9f0ff"/>${cloud(236,26)}${cloud(28,30,.7)}
      <path d="M0 152q90-22 180-8t180-6v62H0z" fill="#c4e8b8"/><path d="M0 162h360v38H0z" fill="#ffe3c2"/><path d="M0 162h360v4H0z" fill="#ffd0a3"/>
      <g transform="translate(284 34)"><path d="M-26 20L0 0l26 20z" fill="#ff8fb5"/><path d="M-9 20L0 0l9 20z" fill="#fff"/><path d="M0 0v-9" stroke="#a693ea" stroke-width="2.500"/><path d="M0-10l12 4-12 4z" fill="#ffd86b"/></g>
      <path d="M120 82L88 164M120 82l32 82" stroke="#a693ea" stroke-width="7" stroke-linecap="round"/>
      <circle cx="120" cy="82" r="57" fill="none" stroke="#ff8fb5" stroke-width="6"/><circle cx="120" cy="82" r="47" fill="none" stroke="#ffc4d9" stroke-width="2.500"/>
      <path d="${cab.map(([x,y])=>`M120 82L${x} ${y}`).join('')}" stroke="#ffb0cb" stroke-width="4"/>
      <circle cx="120" cy="82" r="11" fill="#ffd86b"/>${star(120,82,.6,'#fff')}
      ${cab.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="19" fill="#fff"/><path d="M-17-8a19 19 0 0 1 34 0q-17-6-34 0z" fill="${tone[i]}"/><circle r="19" fill="none" stroke="${tone[i]}" stroke-width="3.500"/></g>`).join('')}
      ${sadCat(o,196,62)}${child(o,258,44)}
      ${round.map((w,i)=>item(i,pic(w,26),30+i*40,175,cab[i][0],cab[i][1]+3)).join('')}`,'scene toys','Khu vui chơi');
  },
  // Đồ dùng trên bàn được dán lên bảng
  school(round,o){
    return svg(360,200,`
      <rect width="360" height="200" fill="#fff0d9"/><path d="M0 110h360v52H0z" fill="#ffe0bd"/><path d="M0 108h360v4H0z" fill="#f5c795"/>${floor(162,'#e8b98d','#d9a273')}
      <rect x="18" y="20" width="56" height="50" rx="8" fill="#fff"/><rect x="23" y="25" width="46" height="40" rx="5" fill="#bfe6ff"/><path d="M46 25v40M23 45h46" stroke="#fff" stroke-width="3"/>
      <rect x="88" y="12" width="176" height="84" rx="9" fill="#d99a72"/><rect x="95" y="19" width="162" height="70" rx="5" fill="#5f9f86"/>
      <path d="M106 32h30M144 32h18" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".7"/><circle cx="240" cy="32" r="6" fill="none" stroke="#fff2b8" stroke-width="2.200"/><path d="M240 22v-2M240 44v2M230 32h-2M250 32h2" stroke="#fff2b8" stroke-width="2" stroke-linecap="round"/>
      ${round.map((_,i)=>`<rect x="${98.500+i*31.500}" y="47" width="29" height="34" rx="6" fill="#78b59c" stroke="#fff" stroke-width="1.800" stroke-dasharray="3 3"/>`).join('')}
      <path d="M150 96h16v-4h-16z" fill="#fff"/><path d="M172 96h12v-4h-12z" fill="#ffc4d9"/>
      <circle cx="306" cy="26" r="15" fill="#fff" stroke="#ff9dbd" stroke-width="4"/><path d="M306 18v8l6 4" fill="none" stroke="${C.ink}" stroke-width="2.500" stroke-linecap="round"/>
      ${sadCat(o,2,62,.37)}${child(o,257,44)}
      <path d="M100 152h9v36h-9zM243 152h9v36h-9z" fill="#b97b4e"/><rect x="88" y="142" width="176" height="13" rx="6" fill="#d99a72"/><rect x="88" y="142" width="176" height="5" rx="2.500" fill="#eab48c"/><rect x="122" y="155" width="108" height="16" rx="4" fill="#c98a5f"/><circle cx="176" cy="163" r="3" fill="#ffd86b"/>
      ${round.map((w,i)=>item(i,`<g class="heal"><circle cy="-15" r="3.500" fill="#ff6f9c"/></g>${pic(w,26)}`,109+i*33.500,128,113+i*31.500,65)).join('')}`,'scene school','Lớp học');
  },
  // Món trên kệ được bày ra bàn tiệc trà
  tea(round,o){
    return svg(360,200,`
      <rect width="360" height="200" fill="#efe5ff"/><g fill="#e4d6fb">${[...Array(12)].map((_,i)=>`<path d="M${i*32} 0h14v136h-14z"/>`).join('')}</g>${floor(158,'#e7c3a8','#fff')}
      <ellipse cx="180" cy="184" rx="150" ry="13" fill="#ffc4d9"/><ellipse cx="180" cy="184" rx="136" ry="9" fill="#ffe0ea"/>
      <rect x="282" y="16" width="44" height="34" rx="6" fill="#ffd86b"/><rect x="287" y="21" width="34" height="24" rx="3" fill="#fff"/><path transform="translate(304 33) scale(.8)" d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="#ff6f9c"/>
      <path d="M46 6v20" stroke="#d9a32c" stroke-width="2.500"/><path d="M28 46q2-22 18-22t18 22z" fill="#ffb06b"/><path d="M34 46q12 7 24 0z" fill="#fff2b8"/>
      <rect x="92" y="60" width="176" height="8" rx="4" fill="#d99a72"/><path d="M108 68v9q10 0 12-9zM252 68v9q-10 0-12-9z" fill="#c98a5f"/>
      <path d="M8 110q0-20 20-20h32q20 0 20 20v56H8z" fill="#8fd0c0"/><path d="M2 128q0-9 9-9t9 9v46H8q-6 0-6-6zM68 128q0-9 9-9t9 9v40q0 6-6 6H68z" fill="#6db8a8"/>
      ${sadCat(o,4,58,.36)}<path d="M18 158h52v18H18z" fill="#a5ddd0"/>${child(o,260,44)}
      <path d="M88 146h174l3 32H85z" fill="#ffe6ef"/><path d="M85 174q8 9 15 1 7 10 15 2 7 10 15 2 7 10 15 1 8 10 16 1 7 10 15 1 8 9 15 0 8 9 15-1 7 9 15-1 8 8 15-1 9 8 21 0v-9H85z" fill="#ffd0e0"/>
      <ellipse cx="175" cy="146" rx="88" ry="11" fill="#fff8fb" stroke="#ffd0e0" stroke-width="2.500"/>
      <g transform="translate(108 132)"><path d="M-9-12q0-9 9-9t9 9z" fill="#ffb7cf"/><circle cy="-22" r="2.800" fill="#ffd86b"/><path d="M-12-9q-13-2-10 9 3 6 11 4" fill="none" stroke="#ff8fb5" stroke-width="3.500"/><path d="M11-1l10-10 3 3-9 14z" fill="#ff8fb5"/><path d="M-13-11h26q4 21-6 23h-14q-10-2-6-23z" fill="#ff8fb5"/><circle r="4" fill="#fff" opacity=".8"/></g>
      ${round.map((_,i)=>`<ellipse cx="${142+i*27.500}" cy="147" rx="13" ry="4" fill="#fff" stroke="#c5b6f7" stroke-width="1.800"/>`).join('')}
      ${round.map((w,i)=>item(i,pic(w,25)+shine,112+i*34,46,142+i*27.500,134)).join('')}`,'scene tea','Phòng khách nhà cô');
  },
  // Đạo cụ treo trên dây được thả xuống bục diễn
  stage(round,o){
    const pod=[[242,136],[278,136],[314,136],[261,96],[295,96]];
    return svg(360,200,`
      <rect width="360" height="200" fill="#7d5a9c"/><path d="M0 0h360v160H0z" fill="#8a68ab"/>
      <g fill="#fff2b8" opacity=".22"><path d="M130 14h20l60 156h-90z"/><path d="M262 14h22l56 150H216z"/><path d="M72 14h20l24 156H26z"/></g>
      <path d="M0 158h360v42H0z" fill="#d99a72"/><path d="M0 158h360v5H0z" fill="#eab48c"/><path d="M0 178h360" stroke="#c98a5f" stroke-width="2"/>
      <ellipse cx="170" cy="176" rx="42" ry="8" fill="#fff2b8" opacity=".75"/><ellipse cx="72" cy="184" rx="44" ry="8" fill="#fff2b8" opacity=".6"/>
      <path d="M116 38q100 -10 212 0" fill="none" stroke="#ffd86b" stroke-width="2.500"/>
      ${round.map((_,i)=>`<path d="M${128+i*46} ${36-(i%4?2:0)}v7" stroke="#ffd86b" stroke-width="2.500" stroke-linecap="round"/>`).join('')}
      <rect x="244" y="110" width="68" height="50" rx="5" fill="#ff9dbd"/><rect x="244" y="110" width="68" height="6" rx="3" fill="#ffd0df"/><rect x="225" y="150" width="107" height="26" rx="5" fill="#ff8fb5"/><rect x="225" y="150" width="107" height="6" rx="3" fill="#ffc4d9"/>${star(278,166,.6)}${star(248,166,.4)}${star(308,166,.4)}
      ${sadCat(o,130,62,.36)}${child(o,24,46)}
      <g fill="#ff6f9c"><path d="M0 0h30q10 90-6 128 8 34 2 72H0zM360 0h-30q-10 90 6 128-8 34-2 72h26z"/></g><path d="M9 10q8 80-1 186M20 10q8 70 0 112M351 10q-8 80 1 186M340 10q-8 70 0 112" fill="none" stroke="#e8558a" stroke-width="3"/>
      <path d="M0 126q14 8 26 0v8q-12 8-26 0zM360 126q-14 8-26 0v8q12 8 26 0z" fill="#ffd86b"/>
      <path d="M0 0h360v16q-18 17-36 0-18 17-36 0-18 17-36 0-18 17-36 0-18 17-36 0-18 17-36 0-18 17-36 0-18 17-36 0-18 17-36 0-18 17-36 0z" fill="#ff8fb5"/><path d="M0 15q18 17 36 0 18 17 36 0 18 17 36 0 18 17 36 0 18 17 36 0 18 17 36 0 18 17 36 0 18 17 36 0 18 17 36 0 18 17 36 0" fill="none" stroke="#ffd86b" stroke-width="2.500"/>
      ${round.map((w,i)=>item(i,pic(w,27)+shine,128+i*46,56,...pod[i])).join('')}`,'scene stage','Sân khấu');
  },
  // Đồ đạc ngoài sân được dọn vào từng phòng
  newhouse(round,o){
    const rm=[[70,138],[138,138],[70,97],[138,97],[104,55]], wall=['#ffe9c9','#d9f0ff','#ffe0ea','#e9e2ff','#e2f5dc'];
    return svg(360,200,`
      <rect width="360" height="200" fill="#d6f0f7"/>${cloud(226,28,.9)}${cloud(318,22,.7)}<circle cx="26" cy="26" r="13" fill="#ffd86b"/>
      <path d="M0 150q180-14 360 0v50H0z" fill="#b5e2aa"/><path d="M0 160h360v40H0z" fill="#a9dca0"/>
      <path d="M146 48V16h15v44z" fill="#d9774a"/>
      <path d="M36 76h136v82H36z" fill="#fff"/><path d="M104 12L22 72q-3 8 6 8h152q9 0 6-8z" fill="#ff9a6b"/><path d="M104 27L56 74h96z" fill="${wall[4]}"/>
      <path d="M41 80h60v34H41z" fill="${wall[2]}"/><path d="M107 80h60v34h-60z" fill="${wall[3]}"/><path d="M41 120h60v34H41z" fill="${wall[0]}"/><path d="M107 120h60v34h-60z" fill="${wall[1]}"/>
      <path d="M36 114h136v6H36zM101 78h6v80h-6zM36 153h136v6H36zM50 72h108v6H50z" fill="#f3c9a4"/>
      <g fill="#fff" stroke="#f3c9a4" stroke-width="1.500"><rect x="45" y="86" width="9" height="11" rx="2"/><rect x="154" y="86" width="9" height="11" rx="2"/><rect x="45" y="126" width="9" height="11" rx="2"/></g><path d="M156 134h8v19h-8z" fill="#8fc7e8"/>
      ${sadCat(o,188,50,.37)}
      <path d="M194 138l-9 15 9 5zM266 138l9 15-9 5z" fill="#d9a066"/><path d="M194 138h72v42q0 4-4 4h-64q-4 0-4-4z" fill="#e8b67c"/><path d="M194 138h72v6h-72z" fill="#d9a066"/><path d="M224 144h12v14h-12z" fill="#f7dcb2"/><path transform="translate(247 168) scale(.6)" d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="#ff6f9c"/>
      ${child(o,266,46,.31)}
      ${round.map((w,i)=>item(i,pic(w,28),24+i*36,175,...rm[i])).join('')}`,'scene newhouse','Nhà mới');
  },
  // Đồ rơi trên đồi được mang về ổ
  nest(round,o){
    return svg(360,200,`
      <rect width="360" height="200" fill="#ffeecf"/><circle cx="312" cy="30" r="15" fill="#ffd86b"/>${cloud(92,26,.8)}
      ${palm(30,56,1.700)}${palm(336,92,1.300)}
      <g transform="translate(184 52)"><path d="M-24 14h48l12 62h-72z" fill="#8ed39a"/><path d="M-13 32q13 6 26 0l4 44h-34z" fill="#d6f0c4"/><path d="M-20-30q0-13 10-9 2-11 10-11t10 11q10-4 10 9z" fill="#ffb06b"/><path d="M-40-4q0-32 40-32t40 32q4 30-40 30T-40-4z" fill="#8ed39a"/><ellipse cy="9" rx="27" ry="14" fill="#b5e4b0"/><g fill="#6fbf83"><circle cx="-12" cy="-27" r="3"/><circle cx="-3" cy="-30" r="2"/><circle cx="14" cy="-26" r="3.500"/></g>${eye(-19,-9,1.100)}${eye(19,-9,1.100)}${cheek(-31,4,6)}${cheek(31,4,6)}${smile(0,11,16)}<circle cx="-4" cy="3" r="1.400" fill="${C.ink}"/><circle cx="4" cy="3" r="1.400" fill="${C.ink}"/></g>
      <path d="M0 122q90-30 180-24t180 20v82H0z" fill="#c9e6a8"/><path d="M0 160q180-20 360 0v40H0z" fill="#b2d98f"/>
      ${bush(14,186,24,'#7cc48a')}
      ${child(o,14,44)}${sadCat(o,272,58,.36)}
      <path d="M277 146l8 7 8-8 9 8 9-8 9 8 9-8 9 8 8-7q4 38-34 40-38-2-35-40z" fill="#fff8ea" stroke="#f0dcb8" stroke-width="1.800" stroke-linejoin="round"/><g fill="#ffc4d9"><circle cx="294" cy="168" r="5"/><circle cx="330" cy="166" r="4"/><circle cx="313" cy="176" r="4"/></g>
      <ellipse cx="184" cy="164" rx="80" ry="17" fill="#b07a4c"/>
      <ellipse cx="266" cy="139" rx="9" ry="12" fill="#ffe0ea" stroke="#f3c9d6" stroke-width="1.500"/><g fill="#ff9dbd"><circle cx="263" cy="135" r="2.200"/><circle cx="269" cy="142" r="2.200"/></g>
      ${round.map((w,i)=>item(i,pic(w,27)+shine,120+i*32,[112,106,104,106,112][i],128+i*28,[154,150,149,150,154][i])).join('')}
      <path d="M103 162q81 20 162 0-2 26-34 27h-94q-32-1-34-27z" fill="#d09a62"/><path d="M110 172q30 8 60 6M196 178q34 0 62-9M124 182q40 6 72 2M206 185q24 0 42-6M100 164l12 8M268 164l-14 9" fill="none" stroke="#a97444" stroke-width="2.800" stroke-linecap="round"/>`,'scene nest','Ổ trứng khủng long');
  },
  // Núi lửa hắt hơi làm đồ bay lên mây, rồi đồ đáp xuống đá
  volcano(round,o){
    const up=[[106,52],[140,34],[180,26],[220,34],[254,52]];
    return svg(360,200,`
      <rect width="360" height="200" fill="#ffe3d6"/><circle cx="40" cy="26" r="13" fill="#fff2b8"/>
      <path d="M0 130q60-40 120-12T240 116t120 12v72H0z" fill="#f7c9b8"/>
      <g fill="#fff"><circle cx="180" cy="62" r="15"/>${up.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?22:21}"/><circle cx="${x+(i<2?14:i>2?-14:0)}" cy="${y+9}" r="15"/>`).join('')}</g>
      <path d="M148 72h64l54 92H94z" fill="#c98f8a"/><path d="M148 72h64l9 15q-7 12-14 2-5 18-13 3-7 14-14 0-8 15-14-2-8 10-13-4l-5 1z" fill="#ff8a5c"/><ellipse cx="180" cy="72" rx="33" ry="7" fill="#ffb06b"/><ellipse cx="180" cy="72" rx="24" ry="4" fill="#ffd86b"/>
      <path d="M112 150l14-22M246 150l-12-20" stroke="#b87a76" stroke-width="4" stroke-linecap="round"/>
      ${eye(165,114,1.150)}${eye(195,114,1.150)}${cheek(153,126,7)}${cheek(207,126,7)}<path d="M172 125h16q-1 11-8 11t-8-11z" fill="#a84a56"/>
      <path d="M0 158q180-14 360 0v42H0z" fill="#d9cf9a"/><path d="M96 162q84-10 168 0 6 22-4 32H100q-10-12-4-32z" fill="#ffb58a"/><path d="M110 164q70-7 140 0" fill="none" stroke="#ffd6a8" stroke-width="3" stroke-linecap="round"/>
      ${bush(348,176,24,'#8fbf72')}${bush(10,180,22,'#8fbf72')}
      ${round.map((_,i)=>`<ellipse cx="${112+i*34}" cy="185" rx="15.500" ry="6" fill="#a98d92"/><ellipse cx="${112+i*34}" cy="183" rx="15.500" ry="5.500" fill="#c9b1b4"/>`).join('')}
      ${child(o,10,44)}<ellipse cx="311" cy="180" rx="35" ry="9" fill="#b99da0"/><ellipse cx="311" cy="177" rx="35" ry="8" fill="#d2bcbe"/>${sadCat(o,272,60,.36,'<g fill="#9a8288" opacity=".55"><circle cx="66" cy="112" r="8"/><circle cx="84" cy="104" r="5"/><circle cx="144" cy="256" r="9"/><circle cx="126" cy="272" r="6"/></g>')}
      ${round.map((w,i)=>item(i,pic(w,27)+shine,...up[i],112+i*34,170)).join('')}`,'scene volcano','Núi lửa thân thiện');
  },
  // Đồ trôi trên lá sen được khủng long cổ dài cõng qua thác
  falls(round,o){
    return svg(360,200,`
      <rect width="360" height="200" fill="#d6f2ff"/>${cloud(316,24,.8)}
      <path d="M0 40q50-18 96-8 30-12 70-8h50q40-4 60 12 40 0 84 26v100H0z" fill="#b5a08f"/><path d="M0 40q50-18 96-8 30-12 70-8h50q40-4 60 12 40 0 84 26v12q-40-22-86-22-24-14-58-12h-50q-44-4-70 10-50-8-96 10z" fill="#9fd68f"/>
      <path d="M150 24h84l10 130H140z" fill="#8fd6f2"/><path d="M160 24h10l-4 126h-14zM186 24h12l2 126h-18zM216 24h9l8 126h-12z" fill="#fff" opacity=".7"/>
      <path d="M0 140h360v60H0z" fill="#8ed3ee"/><path d="M0 140h360v5H0z" fill="#b9e8f8"/><g fill="#fff" opacity=".85"><ellipse cx="150" cy="142" rx="17" ry="7"/><ellipse cx="180" cy="144" rx="20" ry="7"/><ellipse cx="212" cy="143" rx="20" ry="7"/><ellipse cx="238" cy="142" rx="13" ry="6"/></g>
      <g transform="translate(111 92) scale(.95)">${longNeck()}</g>
      <path d="M96 158h200v42H96z" fill="#8ed3ee"/><path d="M98 158q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#d6f4ff" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 160q60-10 96 14 6 14 0 26H0z" fill="#a9dca0"/><path d="M278 178q34-14 82-6v28h-78q-12-10-4-22z" fill="#d8c4a8"/><path d="M278 178q34-14 82-6v6q-46-8-82 6z" fill="#a9dca0"/>
      ${child(o,-1,42)}${sadCat(o,280,60,.35)}
      ${round.map((_,i)=>`<g transform="translate(${116+i*36} 184)"><path d="M-15 0a15 5 0 1 0 30 0a15 5 0 1 0-30 0" fill="#7cc48a"/><path d="M0 0L14-3 15 1z" fill="#8ed3ee"/></g>`).join('')}
      ${round.map((w,i)=>item(i,pic(w,25)+shine,116+i*36,172,157+i*26,[110,107,105,106,108][i])).join('')}`,'scene falls','Thác nước và khủng long cổ dài');
  },
  // Đồ kẹt trong hốc đá được chở ra bằng xe goòng
  cave(round,o){
    const hole=[[112,52],[146,36],[182,30],[218,36],[252,52]];
    const gem=(x,y,s,c,d,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-7 0l-2-20 9-12 9 12-2 20z" fill="${c}"/><path d="M0-32l9 12-2 20H0z" fill="${d}"/></g>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#6a5896"/><path d="M22 200Q0 60 84 24q96-36 192 0 84 36 62 176z" fill="#8672b4"/><path d="M60 170q-10-90 60-118 60-18 120 0 70 28 60 118z" fill="#9a86c6"/>
      <path d="M0 0h360v14l-20 22-14-20-16 12-14-18-30 6-40-8-50 6-46-6-34 8-26-6-14 18-18-12-14 24L0 18z" fill="#57477f"/>
      <g fill="none" stroke="#f3e6d4" stroke-linecap="round"><path d="M134 100q34-22 74-6 20 8 34-4" stroke-width="4"/><path d="M152 94q-3 11 2 18M164 90q-3 13 3 22M177 89q-2 13 4 22M190 91q-1 11 4 18" stroke-width="3"/><path d="M146 98l-6 18M200 96l6 18" stroke-width="3.500"/></g><path d="M108 96q0-13 15-13 14 0 14 11 0 9-12 10h-11q-6 0-6-8z" fill="#f3e6d4"/><circle cx="125" cy="92" r="3" fill="#7a66a8"/><path d="M110 99h10" stroke="#7a66a8" stroke-width="1.500"/>
      <g transform="translate(80 56)" fill="none" stroke="#f3e6d4" stroke-width="3" stroke-linecap="round"><path d="M0 0q3-4 6 0t-4 8q-10 0-10-9t12-10q13 1 12 14"/></g>
      ${hole.map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="17" fill="#6a5896"/><path d="M${x-18} ${y+3}a18 14 0 0 0 36 0q-18 14-36 0z" fill="#b3a1da"/>`).join('')}
      <path d="M0 166q180-14 360 0v34H0z" fill="#73609f"/>
      <g class="glow">${gem(96,166,1,'#8fe6e0','#5fc7c8',-12)}${gem(268,166,1,'#ffb3d9','#ff8fc0',12)}${gem(256,166,.65,'#ffe08a','#ffc850',-6)}${gem(106,167,.6,'#ffb3d9','#ff8fc0',10)}${gem(20,90,.8,'#ffb3d9','#ff8fc0',50)}${gem(342,96,.8,'#8fe6e0','#5fc7c8',-50)}</g>
      ${star(64,34,.35,'#fff6cf')}${star(284,40,.35,'#fff6cf')}${star(304,64,.25,'#fff')}
      ${sadCat(o,16,58,.37)}<g><circle cx="28" cy="178" r="11" fill="#a793cf"/><circle cx="48" cy="181" r="12" fill="#b9a7dd"/><circle cx="70" cy="180" r="11" fill="#a793cf"/><circle cx="86" cy="183" r="7" fill="#b9a7dd"/></g>
      ${child(o,258,44)}
      <path d="M96 190h172" stroke="#d99a72" stroke-width="4" stroke-linecap="round"/><path d="M110 190v6M140 190v6M182 190v6M224 190v6M254 190v6" stroke="#b97b4e" stroke-width="5"/>
      <path d="M108 146h148v10H108z" fill="#5a4a80"/>
      ${round.map((w,i)=>item(i,`<circle r="15.500" fill="#fff6dc" opacity=".9"/>${pic(w,25)}`,...hole[i],124+i*29,139)).join('')}
      <path d="M102 148h160l-10 30q-2 5-8 5H120q-6 0-8-5z" fill="#ffb06b"/><path d="M102 148h160l-2 7H104z" fill="#ffd0a3"/>${star(182,168,.75,'#fff2b8')}<g fill="#5a4a80"><circle cx="138" cy="184" r="7"/><circle cx="226" cy="184" r="7"/></g><g fill="#d9cffb"><circle cx="138" cy="184" r="3"/><circle cx="226" cy="184" r="3"/></g>`,'scene cave','Hang hóa thạch lấp lánh');
  },
  // Đồ vướng trên ngọn dương xỉ rớt xuống thành lối đi tới chỗ mèo
  fern(round,o){
    const top=[[114,40],[148,60],[184,36],[220,60],[254,40]], way=[[116,172],[150,166],[184,163],[218,166],[250,172]];
    return svg(360,200,`
      <rect width="360" height="200" fill="#dff5e4"/><g fill="#fff2b8" opacity=".6"><path d="M150 0h34L120 170H60zM236 0h26l30 170h-60z"/></g>
      ${[[20,150,130,-8],[70,150,120,10],[128,150,128,-14],[184,150,134,0],[240,150,128,14],[300,150,126,-8],[346,150,126,10]].map(a=>frond(...a,'#b9e3bd')).join('')}
      <path d="M0 146q180-18 360 0v54H0z" fill="#a6d89c"/>
      ${top.map(([x,y],i)=>`<path d="M${184+(i-2)*22} 150Q${184+(i-2)*20} ${y+60} ${x} ${y+15}" fill="none" stroke="#5fae76" stroke-width="5" stroke-linecap="round"/>`).join('')}
      ${top.map(([x,y])=>`<path d="M${x-17} ${y+10}q17 14 34 0-3 13-17 13t-17-13z" fill="#5fae76"/>`).join('')}
      <path d="M92 190q30-28 92-28t92 28q-20 14-92 14t-92-14z" fill="#f3dcb0"/>
      ${baby(190,124,.68)}
      ${bush(98,164,30,'#6fbf83')}${bush(268,164,30,'#6fbf83')}
      ${child(o,10,44)}${sadCat(o,274,56,.37)}
      ${frond(284,196,44,-24,'#58a86f')}${frond(300,198,36,10,'#6fbf83')}${frond(326,198,36,-10,'#6fbf83')}${frond(344,196,46,18,'#58a86f')}
      ${round.map((w,i)=>item(i,pic(w)+shine,...top[i],...way[i])).join('')}`,'scene fern','Rừng dương xỉ khổng lồ');
  },
  // Đồ trên băng chuyền được nạp vào khoang năng lượng
  herobase(round,o){
    const x=i=>123+i*31.500;
    return svg(360,200,`
      <rect width="360" height="200" fill="#4f6fb0"/><path d="M0 0h360v158H0z" fill="#6488c9"/><g fill="none" stroke="#7a9cd8" stroke-width="2.500"><path d="M0 44h84v-44M0 118h70l18-20M360 44h-84V0M360 118h-70l-18-20"/></g>${floor(158,'#48639f','#86a6e0')}
      <path d="M8 186h344" stroke="#5a78b8" stroke-width="3" stroke-dasharray="16 10"/>
      <g transform="translate(186 24)"><path d="M-34-12h68l-9 12 9 12h-68l9-12z" fill="#ff6b6b"/><circle r="18" fill="#ffd86b"/><circle r="14" fill="#fff6d6"/><g fill="#4fae8a"><ellipse cy="4" rx="6" ry="5"/><ellipse cx="-6" cy="-4" rx="2.800" ry="4" transform="rotate(-24 -6 -4)"/><ellipse cy="-6" rx="2.800" ry="4.300"/><ellipse cx="6" cy="-4" rx="2.800" ry="4" transform="rotate(24 6 -4)"/></g></g>
      <rect x="102" y="50" width="168" height="62" rx="12" fill="#3f5a96"/>
      ${round.map((_,i)=>`<g transform="translate(${x(i)} 80)"><rect x="-15" y="-23" width="29" height="46" rx="14" fill="#c9f3ff"/><path d="M-9-12q1-6 6-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-15 16h29v2q0 8-7 8H-7q-8 0-8-8z" fill="${['#ff8a8a','#ffd86b','#7fd6a5','#ffb06b','#c5b6f7'][i]}"/></g>`).join('')}
      <g transform="translate(46 26)"><rect x="-26" y="-14" width="52" height="28" rx="6" fill="#2f477e"/><circle r="10" fill="none" stroke="#7fd6a5" stroke-width="2"/><path d="M0 0l7-7" stroke="#7fd6a5" stroke-width="2.500" stroke-linecap="round"/><circle cx="-4" cy="3" r="1.800" fill="#ffd86b"/></g>
      <g transform="translate(314 26)"><rect x="-26" y="-14" width="52" height="28" rx="6" fill="#2f477e"/><path d="M-20 8v-8h7v8zM-10 8v-14h8v14zM1 8V-2h7v10zM11 8v-12h8v12z" fill="#8fc7f0"/><circle cx="14" cy="-9" r="2.500" fill="#ffe9a8"/></g>
      ${child(o,6,44)}
      <path d="M296 128q-20 22-20 50 14 8 34 4 20 4 36-4 0-28-20-50z" fill="#ff6b6b"/><path d="M276 178q14 8 34 4 20 4 36-4v5q-16 8-36 4-20 4-34-4z" fill="#ffd86b"/>${sadCat(o,272,58,.36)}
      <rect x="102" y="158" width="168" height="24" rx="12" fill="#2f477e"/><rect x="102" y="158" width="168" height="8" rx="4" fill="#ffd86b"/><path d="M126 158l-6 8M146 158l-6 8M166 158l-6 8M186 158l-6 8M206 158l-6 8M226 158l-6 8M246 158l-6 8M264 158l-6 8" stroke="#4a5a86" stroke-width="4"/><g fill="#8fa8dc">${[...Array(5)].map((_,i)=>`<circle cx="${x(i)}" cy="174" r="4.500"/>`).join('')}</g>
      ${round.map((w,i)=>item(i,`<g class="heal"><ellipse rx="14" ry="19" fill="#fff2b8"/></g>${pic(w,26)}`,x(i),143,x(i),78)).join('')}`,'scene herobase','Căn cứ siêu anh hùng');
  }
};

// Địa điểm trên bản đồ, khung 100 x 84
export const place={
  nest:`<ellipse cx="50" cy="78" rx="42" ry="6" fill="#8fc77a"/><g stroke="#efe0c0" stroke-width="1.500"><ellipse cx="26" cy="46" rx="14" ry="19" fill="#fff8ea" transform="rotate(-12 26 46)"/><ellipse cx="75" cy="46" rx="14" ry="19" fill="#ffe0ea" transform="rotate(12 75 46)"/></g><g fill="#ffb06b"><circle cx="22" cy="40" r="3"/><circle cx="29" cy="50" r="3"/></g><g fill="#ff9dbd"><circle cx="74" cy="38" r="3"/><circle cx="80" cy="49" r="3"/></g>
    <path d="M34 60q-6-44 16-44t16 44z" fill="#8ed39a"/><path d="M42 17q3-9 8-3 5-6 8 3z" fill="#ffb06b"/>${eye(43,34,.75)}${eye(57,34,.75)}${cheek(38,42,4)}${cheek(62,42,4)}${smile(50,41,8)}
    <path d="M8 54q42 14 84 0 0 24-20 26H28Q8 78 8 54z" fill="#d09a62"/><path d="M14 63q22 8 38 6M58 70q18 0 30-8M24 74q18 4 36 0" fill="none" stroke="#a97444" stroke-width="3" stroke-linecap="round"/>`,
  volcano:`<ellipse cx="50" cy="78" rx="44" ry="6" fill="#8fc77a"/><g fill="#fff"><circle cx="50" cy="19" r="6"/><circle cx="55" cy="10" r="8"/><circle cx="65" cy="4" r="9"/><circle cx="77" cy="1" r="6"/></g><path d="M36 26h28l26 52H10z" fill="#c98f8a"/><path d="M36 26h28l6 12q-5 7-10 0-4 11-10 1-6 9-10-1-5 6-10 0z" fill="#ff8a5c"/><ellipse cx="50" cy="26" rx="14" ry="4" fill="#ffd86b"/>${eye(42,54,.8)}${eye(58,54,.8)}${cheek(34,62,4.500)}${cheek(66,62,4.500)}${smile(50,61,9)}`,
  falls:`<path d="M8 78V34q0-14 14-14h56q14 0 14 14v44z" fill="#b5a08f"/><path d="M4 34q0-18 20-18h52q20 0 20 18-12 8-22 0H26q-10 8-22 0z" fill="#7cc48a"/><path d="M32 18h36l4 52H28z" fill="#8fd6f2"/><path d="M39 18h5l-2 50h-6zM55 18h5l3 50h-6z" fill="#fff" opacity=".8"/><ellipse cx="50" cy="72" rx="45" ry="10" fill="#8ed3ee"/><g fill="#fff" opacity=".9"><ellipse cx="38" cy="67" rx="9" ry="4"/><ellipse cx="60" cy="67" rx="10" ry="4"/></g><path d="M71 74V50q-9 0-9-8t11-8q10 0 10 10v18q8 2 9 12z" fill="#a693ea"/>${eye(71,41,.5)}<path d="M60 73q5-5 10 0t10 0 10 0v7H60z" fill="#8ed3ee"/><path d="M60 72q5-5 10 0t10 0 9 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
  cave:`<ellipse cx="50" cy="78" rx="44" ry="6" fill="#8fc77a"/><path d="M6 78Q4 40 26 26 38 6 60 14q26 6 30 32 6 16 4 32z" fill="#a793cf"/><path d="M24 78q-4-42 26-44 30 2 26 44z" fill="#57477f"/><path d="M34 78l-3-16 6-9 6 9-3 16z" fill="#8fe6e0"/><path d="M58 78l-3-20 7-10 7 10-3 20z" fill="#ffb3d9"/><path d="M46 78l-2-10 5-7 5 7-2 10z" fill="#ffe08a"/>${star(50,46,.4,'#fff6cf')}<path d="M22 40q3-4 6 0t-4 7q-8 0-8-8t10-8" fill="none" stroke="#f3e6d4" stroke-width="3" stroke-linecap="round"/>`,
  fern:`<ellipse cx="50" cy="78" rx="42" ry="6" fill="#8fc77a"/>${frond(50,78,58,-58,'#6fbf83')}${frond(50,78,58,58,'#6fbf83')}${frond(50,78,70,-28,'#58a86f')}${frond(50,78,70,28,'#58a86f')}${frond(50,78,74,0,'#7ccc8f')}${baby(54,66,.42)}`,
  herobase:`<ellipse cx="50" cy="78" rx="44" ry="6" fill="#8fc77a"/><path d="M14 78V48q0-30 36-30t36 30v30z" fill="#6488c9"/><path d="M13 52V48q0-31 37-31t37 31v4q-37-12-74 0z" fill="#ff6b6b"/><path d="M50 18V4" stroke="#4f6fb0" stroke-width="3"/><circle cx="50" cy="4" r="4" fill="#ffd86b"/><circle cx="50" cy="38" r="12" fill="#ffd86b"/><g fill="#4fae8a"><ellipse cx="50" cy="41" rx="4.500" ry="4"/><ellipse cx="45" cy="35" rx="2" ry="3" transform="rotate(-24 45 35)"/><ellipse cx="50" cy="33" rx="2" ry="3"/><ellipse cx="55" cy="35" rx="2" ry="3" transform="rotate(24 55 35)"/></g><path d="M38 78V66q0-9 12-9t12 9v12z" fill="#2f477e"/><path d="M50 58v20" stroke="#8fc7f0" stroke-width="2"/><circle cx="25" cy="64" r="5" fill="#c9f3ff"/><circle cx="75" cy="64" r="5" fill="#c9f3ff"/>`
};
