// Bản đồ vũ trụ và 8 bạn khổng lồ gác cổng cuối mỗi bản đồ, khung 360 x 200.
import {C,nid,svg,kid,bowAt,heart} from './kids.js';
import {cat} from './art.js';

const item=(i,inner,x1,y1,x2=x1,y2=y1)=>`<g class="thing s0" data-i="${i}" style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px">${inner}</g>`;
const pic=(w,s=26)=>`<image href="img/${w.img}" x="${-s/2}" y="${-s/2}" width="${s}" height="${s}"/>`;
const child=(o,x,y,s=.31)=>`<g transform="translate(${x} ${y}) scale(${s})">${kid(o.kid,{wear:o.wear})}</g>`;
// Thú cưng xoay quanh tâm (x,y): lớp kg-lat do css xoay hoặc dời khi xong, kg-troi lơ lửng, kg-run run cầm cập
const pet=(o,x,y,s,{move='',extra='',back=''}={})=>`<g transform="translate(${x} ${y})"><g class="kg-lat"><g class="${move}"><g transform="scale(${s}) translate(-110 -185)"><g class="pal">${back}<g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g>${extra}</g></g></g></g></g>`;
const before=a=>`<g class="kg-truoc">${a}</g>`, after=a=>`<g class="kg-sau" opacity="0">${a}</g>`;
const both=(a,b)=>before(a)+after(b); // vẻ mặt lúc đầu, lúc xong
const only=a=>a; // hình bản đồ chỉ cần vẻ mặt lúc đầu
// Rải n món đều giữa a và b, cách nhau tối đa max
const spread=(n,a,b,max=38)=>{const g=Math.min(max,(b-a)/Math.max(n-1,1)), s=(a+b)/2-g*(n-1)/2; return i=>+(s+i*g).toFixed(1)};
const size=(n,s=26)=>n>5?s-4:s;
const slot=(n,s=27)=>n>5?19:s; // bề ngang mỗi ô chứa
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');

const star=(x,y,s,c='#ffd86b')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 6.500 7 .8-5.200 4.700 1.500 7L0 5.500-6.300 9l1.500-7L-10-2.700l7-.8z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
const spark=(x,y,s,c='#fff')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-8q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8z" fill="${c}"/>`;
const cloud=(x,y,s=1,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse rx="26" ry="9"/><ellipse cx="14" cy="-7" rx="15" ry="9"/><ellipse cx="-7" cy="-6" rx="11" ry="8"/></g>`;
const eye=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="5" ry="6.500" fill="${C.ink}"/><circle cx="1.700" cy="-2.500" r="2" fill="#fff"/></g>`;
const cheek=(x,y,r=5)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.65}" fill="#ff7da3" opacity=".5"/>`;
const smile=(x,y,w=10)=>`<path d="M${x-w/2} ${y}q${w/2} ${w*.6} ${w} 0" fill="none" stroke="${C.ink}" stroke-width="2.200" stroke-linecap="round"/>`;
const shine=`<g class="heal">${star(0,-18,.36)}</g>`;
const spots=(n,x,y,c)=>many(n,i=>`<ellipse cx="${x(i)}" cy="${y}" rx="15" ry="4" fill="${c}"/>`);
// Trời sao
const sky=(c='#5f5aa6',d='#746dbb')=>`<rect width="360" height="200" fill="${c}"/><path d="M0 60q90-50 190-18t170-22v90q-90 40-180 8T0 140z" fill="${d}" opacity=".6"/><g fill="#fff">${[[16,22],[52,10],[98,26],[128,8],[236,12],[262,34],[338,14],[350,64],[12,82],[108,70],[246,72],[214,28]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.200:2}" opacity="${i%2?.7:1}"/>`).join('')}</g>${spark(74,28,.5,'#fff2b8')}${spark(326,40,.5,'#fff2b8')}`;
const planet=(x,y,r,c,d,ring)=>`<g transform="translate(${x} ${y}) scale(${r/10})"><circle r="10" fill="${c}"/><path d="M-9.500-3q9 4 19 0a10 10 0 0 1 0 6q-10 4-19 0a10 10 0 0 1 0-6z" fill="${d}"/>${ring?`<path d="M-9.700-2.500Q-17 2-14 4.500-5 8 8 2.500 18-2 15-4.500 13-6 8.700-5" fill="none" stroke="${ring}" stroke-width="2.200" stroke-linecap="round"/>`:''}</g>`;
export const deco=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${planet(0,0,13,'#ffb7cf','#ffd0df','#ffe08a')}${star(17,-15,.5)}${star(-18,12,.32,'#fff2b8')}${spark(-14,-15,.6)}</g>`;

// Mũ phi hành gia to đùng, vẽ theo khung thú cưng 220 x 330
const helmet=`<circle cx="110" cy="132" r="112" fill="#d6f3ff" opacity=".32"/><circle cx="110" cy="132" r="112" fill="none" stroke="#fff" stroke-width="13"/><path d="M34 100q14-44 56-54" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".9"/><rect x="42" y="222" width="136" height="24" rx="12" fill="#ffb06b"/><path d="M196 54l20-30" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="218" cy="20" r="13" fill="#ff8fb5"/>`;
const flame=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0q-13-4-11-18 1-9 6-14 0 6 4 8 0-14 9-20-1 10 5 16 6 7 2 18-4 9-15 10z" fill="#ff9a5c"/><path d="M1-2q-8-3-6-11 1-5 4-8 1 5 4 5 1 5 3 7 0 6-5 7z" fill="#ffe08a"/></g>`;

// ---------- Các bạn khổng lồ ----------
// Mắt quạu (mí sụp, mày chau) lúc đầu, mắt cười lúc xong
const eyes=(two,dx,y,r,lid)=>two([-1,1].map(k=>`<g transform="translate(${k*dx} ${y}) scale(${k} 1)"><ellipse rx="${r}" ry="${r*1.100}" fill="#fff"/><circle cx="${-r*.18}" cy="${r*.3}" r="${r*.64}" fill="${C.ink}"/><circle cx="${k*r*.22}" cy="${r*.12}" r="${r*.2}" fill="#fff"/><path d="M${-r*1.080} ${-r*.05}Q${-r*1.080} ${-r*1.180} 0 ${-r*1.180} ${r*1.080} ${-r*1.180} ${r*1.080} ${-r*.45}z" fill="${lid}"/><path d="M${-r} ${-r*1.150}q${r*.8} ${-r*.75} ${r*1.700} ${-r*.55}" fill="none" stroke="${C.ink}" stroke-width="${r*.3}" stroke-linecap="round"/></g>`).join(''),
  [-1,1].map(k=>`<path d="M${k*dx-r} ${y+r*.4}q${r} ${-r*1.700} ${r*2} 0" fill="none" stroke="${C.ink}" stroke-width="${r*.42}" stroke-linecap="round"/>`).join(''));
const mouth=(two,y,w)=>two(`<path d="M${-w} ${y+w*.6}q${w*.5} ${-w*.8} ${w} ${-w*.5}t${w} ${w*.5}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,
  `<path d="M${-w*1.100} ${y-w*.2}h${w*2.200}q0 ${w*1.500}${-w*1.100} ${w*1.500}t${-w*1.100}${-w*1.500}z" fill="#c43d62"/><path d="M${-w*.6} ${y+w*.95}q${w*.6}${-w*.6} ${w*1.200} 0-${w*.6} ${w*.6}-${w*1.200} 0z" fill="#ff9db0"/>`);

// Mỗi đầu vẽ quanh gốc (0,0), rộng chừng 90 tới 120
const HEAD={
  bosslang:two=>`<g fill="#ff7d8c"><circle cx="24" cy="-30" r="9"/><circle cx="34" cy="-20" r="8"/></g><circle r="37" fill="#fffaf0"/>
    <g fill="#ff7d8c"><ellipse cx="-6" cy="28" rx="6" ry="10"/><ellipse cx="6" cy="28" rx="6" ry="10"/></g>
    ${eyes(two,15,0,8,'#f6e3c4')}${two(`<path d="M-13 12Q0 0 13 12 6 22 0 25-6 22-13 12z" fill="#ffb84d"/><path d="M-12 12.500q12-5 24 0" fill="none" stroke="#d98a2c" stroke-width="2.200" stroke-linecap="round"/>`,`<path d="M-11 13q11 26 22 0z" fill="#e8963a"/><path d="M-7 14q7 12 14 0z" fill="#c43d62"/><path d="M-13 13Q0-2 13 13 0 18-13 13z" fill="#ffc35c"/>`)}${cheek(-25,10,6)}${cheek(25,10,6)}
    <path d="M-34-15Q-30-54 2-58 40-60 56-22q2 8-4 10-14-22-30-20 8 8 11 17z" fill="#8fb4f0"/><g fill="#fff2b8"><circle cx="-14" cy="-32" r="3"/><circle cx="6" cy="-44" r="3"/><circle cx="12" cy="-28" r="2.500"/><circle cx="32" cy="-42" r="2.500"/></g><path d="M-35-17q35-14 70 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="55" cy="-10" r="9" fill="#fff"/>`,
  bosspho:two=>`<path d="M-46-6h-8v16h8zM46-6h8v16h-8z" fill="#ffb06b"/><rect x="-46" y="-25" width="92" height="54" rx="17" fill="#ffe7ae"/><rect x="-37" y="-16" width="74" height="38" rx="13" fill="#fff8e2"/>
    ${eyes(two,18,1,8,'#ffd98c')}${two(`<path d="M-15 17l5-5 5 5 5-5 5 5 5-5 5 5" fill="none" stroke="${C.ink}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`,`<path d="M-14 11h28q0 11-14 11t-14-11z" fill="#c43d62"/>`)}${cheek(-31,10,5)}${cheek(31,10,5)}
    <path d="M-40-26q-10-24 6-27 34-8 68 0 16 3 6 27z" fill="#6f95dd"/><path d="M-42-28h84v7q-42-8-84 0z" fill="#4c6db5"/><path d="M-36-24q36-9 72 0-6 9-36 9t-36-9z" fill="#3f5a96"/>${star(0,-40,.85)}`,
  bossdino:two=>`<g fill="#ffc76b"><path d="M-46-20l-14-8 6 16zM46-20l14-8-6 16z"/></g><ellipse rx="56" ry="41" fill="#93d6a0"/><ellipse cy="15" rx="42" ry="23" fill="#c4ecc2"/><g fill="#72bf86"><circle cx="-34" cy="-22" r="4"/><circle cx="-26" cy="-29" r="3"/><circle cx="35" cy="-21" r="5"/></g>
    ${eyes(two,22,-9,11,'#72bf86')}<g fill="#5aa572"><circle cx="-5" cy="6" r="2"/><circle cx="5" cy="6" r="2"/></g>
    ${two(`<ellipse cx="35" cy="15" rx="16" ry="14" fill="#ff9d9d"/><path d="M-20 24q8-7 16-2t16-1" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><path d="M-9 20.500l4 7 4-6z" fill="#fff"/><g fill="none" stroke="#fff" stroke-linecap="round"><path d="M0-43Q-56-42-53 2-46 36 0 39 46 36 53 2 56-42 0-43z" stroke="#e8dff0" stroke-width="14"/><path d="M0-43Q-56-42-53 2-46 36 0 39 46 36 53 2 56-42 0-43z" stroke-width="10.500"/></g><g transform="translate(0 -46)" fill="#fff" stroke="#e8dff0" stroke-width="2"><path d="M0 0q-10-16-24-9-4 12 24 9zM0 0q10-16 24-9 4 12-24 9z"/><path d="M-3 2l-12 12M3 2l13 11" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle r="5"/></g>`,
      `<path d="M-26 13q26 7 52 0-2 21-26 21T-26 13z" fill="#c43d62"/><path d="M-22 14.500l4.500 7 4.500-6zM-10 16l4.500 7 4.500-7zM2 16l4.500 7 4.500-7.500zM13 15.500l4.500 6 4-7z" fill="#fff"/><path d="M-11 31q11-9 22 0-11 6-22 0z" fill="#ff9db0"/>${cheek(-42,8,7)}${cheek(42,8,7)}`)}`,
  bosscastle:two=>`<path d="M-48-14q-26-4-26-22 18-2 32 12zM48-14q26-4 26-22-18-2-32 12z" fill="#ff9dbd"/><path d="M-50-16q-14-3-18-14 11 0 21 8zM50-16q14-3 18-14-11 0-21 8z" fill="#ffd3e2"/><ellipse rx="59" ry="41" fill="#ffb3cd"/><ellipse cy="19" rx="36" ry="20" fill="#ffd9e6"/><g fill="#e8769f"><ellipse cx="-11" cy="10" rx="3" ry="2.200"/><ellipse cx="11" cy="10" rx="3" ry="2.200"/></g>
    ${eyes(two,25,-9,11,'#f58fb3')}<g transform="translate(0 20)">${mouth(two,0,11)}</g>${cheek(-46,8,7)}${cheek(46,8,7)}`,
  bosssea:two=>`<path d="M-46 30Q-60-52 0-54 60-52 46 30q-46 16-92 0z" fill="#ffa79c"/><path d="M-30-24q6-16 20-20" fill="none" stroke="#ffd2ca" stroke-width="7" stroke-linecap="round"/><g fill="#ff8d84"><circle cx="24" cy="-34" r="5"/><circle cx="34" cy="-22" r="3.500"/><circle cx="13" cy="-42" r="3"/></g>
    ${eyes(two,18,-4,11,'#f58a80')}<g transform="translate(0 16)">${mouth(two,0,9)}</g>${cheek(-34,12,6)}${cheek(34,12,6)}`,
  bosscandy:two=>`<g fill="#ff8fb0"><circle cx="-31" cy="-28" r="15"/><circle cx="31" cy="-28" r="15"/></g><g fill="#ffc0d2"><circle cx="-31" cy="-28" r="8"/><circle cx="31" cy="-28" r="8"/></g><ellipse rx="45" ry="35" fill="#ff9fbc"/><path d="M-34-12q6-14 20-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/><ellipse cy="14" rx="20" ry="14" fill="#ffc6d6"/><ellipse cy="6" rx="6" ry="4.500" fill="#d94a7c"/>
    ${eyes(two,20,-6,9,'#f5789f')}<g transform="translate(0 15)">${mouth(two,0,8)}</g>${two('<g fill="#b9e08f" opacity=".75"><ellipse cx="-32" cy="10" rx="8" ry="6"/><ellipse cx="32" cy="10" rx="8" ry="6"/></g>',cheek(-32,10,7)+cheek(32,10,7))}`,
  bossice:two=>`<g fill="#fff">${many(16,i=>`<circle cx="${(Math.cos(i*Math.PI/8)*44).toFixed(1)}" cy="${(Math.sin(i*Math.PI/8)*37).toFixed(1)}" r="13"/>`)}<ellipse rx="48" ry="40"/></g><path d="M-6-46q-4-12 6-16 0 8 8 8 4 6-2 10z" fill="#fff"/><path d="M0 28q-40 0-38-26 4-20 24-17 8 1 14 6 6-5 14-6 20-3 24 17 2 26-38 26z" fill="#c3e3f8"/>
    ${eyes(two,17,-1,9,'#a5d0ee')}${two(`<circle cy="9" r="9.500" fill="#ff7272"/><circle cx="-3" cy="6" r="3" fill="#ffc4c4"/><path d="M5 17q5 6 1 9-5-1-3-8z" fill="#e4f6ff"/><path d="M-13 23q5-5 9-1" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`,`<circle cy="7" r="6" fill="#ffb0b8"/><path d="M-11 14h22q0 13-11 13t-11-13z" fill="#c43d62"/>`)}${cheek(-29,11,6)}${cheek(29,11,6)}`,
  bossspace:two=>`<path d="M-24-34q-8-10-14-18M24-34q8-10 14-18" stroke="#9a80d8" stroke-width="6" stroke-linecap="round"/>${star(-39,-55,.8)}${star(39,-55,.8)}<path d="M-50 34Q-58-42 0-44 58-42 50 34q-50 14-100 0z" fill="#b79df0"/><g fill="#9f83e0"><circle cx="-39" cy="-8" r="4"/><circle cx="-34" cy="-19" r="3"/><circle cx="39" cy="-6" r="5"/></g>
    <circle cy="-10" r="24" fill="#fff"/>${two(`<circle cy="-5" r="13" fill="#7fc9c0"/><circle cy="-4" r="8" fill="${C.ink}"/><circle cx="4" cy="-9" r="3.500" fill="#fff"/><path d="M-26-12a26 25 0 0 1 52 0q-26-9-52 0z" fill="#9f83e0"/><path d="M-22-33q12-6 19 4M22-33q-12-6-19 4" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/><path d="M19 10q8 11 1 14-8-2-1-14z" fill="#a8dcff"/>`,`<circle cy="-11" r="15" fill="#7fc9c0"/><circle cy="-11" r="10" fill="${C.ink}"/><circle cx="4" cy="-16" r="4.500" fill="#fff"/><circle cx="-4" cy="-6" r="2.500" fill="#fff"/>`)}
    <g transform="translate(0 23)">${mouth(two,0,10)}</g>${cheek(-34,16,7)}${cheek(34,16,7)}`
};

// Khung chung: nền, bạn khổng lồ (gốc ở giữa chân, y=170), bé bên trái, thú cưng run bên phải, quà
const scribble=(x,y)=>before(`<g transform="translate(${x} ${y})"><ellipse rx="17" ry="11" fill="#fff" opacity=".9"/><path transform="translate(0 1) scale(.62)" d="M0 0q4-6 8 0t-6 11-15-7 9-18 21 7" fill="none" stroke="#8a6f9a" stroke-width="4.500" stroke-linecap="round"/></g>`);
const joy=c=>after(`${[[104,46,1],[258,40,1.100],[116,86,.7],[250,82,.8],[132,20,.8],[232,14,.7]].map(([x,y,s],i)=>i%2?star(x,y,s*.7):spark(x,y,s*1.200,c)).join('')}`);
const BOW=['#ff6f9c','#a693ea','#4fb3c8','#ffb06b','#7cc48a','#ff8fb5','#8fb4f0'];
const boss=(round,o,id,label,{bg,road,body,goal,front='',glow='#fff',top='',cover=''})=>{
  const n=round.length, x=spread(n,104,256), s=size(n,25);
  return svg(360,200,`${bg}<path d="M152 120h56l78 80H74z" fill="${road}"/>
    <ellipse cx="180" cy="169" rx="80" ry="9" fill="#4a2338" opacity=".13"/>${spots(n,x,195,'rgba(74,35,56,.12)')}
    <g transform="translate(180 170)"><g class="kg-mua">${body}</g></g>${front}${joy(glow)}${top}
    ${child(o,-8,46,.31)}${pet(o,316,121,.335,{move:'kg-run',extra:before('<g fill="#8fd0f5" stroke="#fff" stroke-width="3"><path d="M22 104q-14 20 0 26 14-6 0-26zM200 96q-14 20 0 26 14-6 0-26z"/></g>')})}
    ${round.map((w,i)=>item(i,`<g class="heal"><circle r="${n>5?s*.5:s*.6}" fill="#fff" opacity=".88"/></g>${pic(w,s)}<g class="heal">${bowAt(0,-s*.52,.24,0,BOW[i%7])}</g>`,x(i),181,...goal(i,n))).join('')}${cover}`,`scene ${id}`,label);
};
const head=(id,y,s=1)=>`<g transform="translate(0 ${y}) scale(${s})">${HEAD[id](both)}</g>`;
const cottage=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22-2h44v32h-44z" fill="${c}"/><path d="M-30 0L0-26 30 0z" fill="${d}"/><path d="M-6 30V14q0-6 6-6t6 6v16z" fill="${d}"/></g>`;
// Vòi bạch tuộc: viền đậm, lòng sáng
const arm=(d,w=13)=>`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#ea7f76" stroke-width="${w+3.500}"/><path d="${d}" stroke="#ffa79c" stroke-width="${w}"/><path d="${d}" stroke="#ffdcd6" stroke-width="3.500" stroke-dasharray=".1 9"/></g>`;

export const scenes={
  // Đồ dưới đất được chất vào các ô của tên lửa
  launch(round,o){
    const n=round.length, x=spread(n,122,322,42), h=spread(n,130,248,29), s=size(n,25), u=nid();
    return svg(360,200,`${sky('#6b66b3','#8a82cb')}${planet(320,38,17,'#ffc9a3','#ffdcc0','#fff2b8')}
      <path d="M0 158q180-16 360 0v42H0z" fill="#a79bd8"/><path d="M0 170q180-12 360 0v30H0z" fill="#bcb1e6"/>
      <g fill="none" stroke="#ffb7cf" stroke-width="5" stroke-linecap="round"><path d="M292 164V58M322 164V58"/><path d="M292 62l30 24-30 24 30 24-30 24M322 62l-30 24 30 24-30 24 30 24" stroke-width="2.500"/></g><path d="M262 80h48v7h-48zM262 126h48v7h-48z" fill="#ff8fb5"/><path d="M284 52h46v8h-46z" fill="#ff8fb5"/><circle cx="307" cy="47" r="5" fill="#ffd86b" class="glow"/>
      ${after(`<g class="kg-lua">${flame(162,152,1,180)}${flame(189,150,1.250,180)}${flame(216,152,1,180)}</g>`)}
      <path d="M122 104q-30 18-26 58 18-12 38-10zM256 104q30 18 26 58-18-12-38-10z" fill="#ff8fb5"/>
      <path d="M189 3q66 36 70 104 0 30-14 47H133q-14-17-14-47Q123 39 189 3z" fill="#fff8fb"/><path d="M189 3q30 17 48 42-48-16-96 0Q159 20 189 3z" fill="#ff8fb5" stroke="#ff8fb5" stroke-width="1.500"/><path d="M133 154q-4-5-7-12h126q-3 7-7 12z" fill="#ffb06b"/>
      <circle cx="189" cy="74" r="40" fill="#ffd86b"/><circle cx="189" cy="74" r="35" fill="#8fd6f2"/>
      <clipPath id="cuaso${u}"><circle cx="189" cy="74" r="35"/></clipPath><g clip-path="url(#cuaso${u})">${pet(o,189,74,.235,{move:'kg-troi',extra:helmet})}</g><path d="M163 62q5-13 16-17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      ${many(n,i=>`<rect x="${h(i)-slot(n)/2}" y="114" width="${slot(n)}" height="27" rx="8" fill="#6b66b3" stroke="${BOW[i%7]}" stroke-width="2.500"/>`)}
      ${child(o,-2,44,.315)}${spots(n,x,194,'#9d91d0')}
      ${round.map((w,i)=>item(i,pic(w,s)+shine,x(i),181,h(i),127.500)).join('')}`,'scene launch','Bệ phóng');
  },
  // Thú cưng cầm cờ nảy tưng tưng, đồ trên đất được chất lên xe mặt trăng
  moon(round,o){
    const n=round.length, x=spread(n,104,256), g=spread(n,122,232,28), s=size(n,25);
    return svg(360,200,`${sky()}<g transform="translate(62 34)"><circle r="17" fill="#8fd0f0"/><path d="M-13-10q8-7 14-4 2 6-5 8-8 6-9-4zM2 3q9-4 13 1-2 9-10 11-6-5-3-12z" fill="#a9dca0"/></g>
      <path d="M0 142q90-24 190-10t170-8v76H0z" fill="#e3def2"/><path d="M0 160q180-18 360 0v40H0z" fill="#f3effb"/>
      <g fill="#cfc7e6"><ellipse cx="258" cy="146" rx="15" ry="4"/><ellipse cx="108" cy="150" rx="12" ry="3.500"/><ellipse cx="312" cy="180" rx="34" ry="8"/></g><path d="M282 178q30-9 60 0" fill="none" stroke="#b5abd6" stroke-width="3" stroke-linecap="round"/>
      ${before('<g fill="none" stroke="#fff2b8" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 8"><path d="M250 142q8-70 34-62M296 172v-32M328 172v-32"/></g><g fill="#fff" opacity=".9"><circle cx="282" cy="174" r="6"/><circle cx="292" cy="178" r="5"/><circle cx="342" cy="174" r="6"/><circle cx="332" cy="178" r="5"/></g>')}
      <g transform="translate(177 0)"><path d="M56 128V92" stroke="#a693ea" stroke-width="4" stroke-linecap="round"/><path d="M42 80q14 16 28 0-2 16-14 16T42 80z" fill="#ffd86b"/><circle cx="56" cy="80" r="3.500" fill="#ff8fb5"/><rect x="-72" y="126" width="144" height="19" rx="9" fill="#ff8fb5"/><path d="M-72 134q0-8 9-8H63q9 0 9 8z" fill="#ffc4d9"/><path d="M-64 121h110" stroke="#a693ea" stroke-width="4" stroke-linecap="round"/><path d="M-64 121v7M-28 121v7M8 121v7M46 121v7" stroke="#a693ea" stroke-width="3"/>${[-50,0,50].map(a=>`<circle cx="${a}" cy="149" r="13" fill="#7f78c9"/><circle cx="${a}" cy="149" r="6" fill="#fff2b8"/><circle cx="${a}" cy="149" r="10" fill="none" stroke="#a79fe2" stroke-width="3" stroke-dasharray="3 4"/>`).join('')}</g>
      ${pet(o,308,84,.32,{move:'kg-nay',extra:'<path d="M184 262V6" stroke="#d99a72" stroke-width="9" stroke-linecap="round"/><path d="M184 8q28-16 50 0t38 0v52q-18 14-40 0t-48 0z" fill="#ff8fb5"/><path transform="translate(228 34) scale(1.700)" d="M0-10l3 6.500 7 .8-5.200 4.700 1.500 7L0 5.500-6.300 9l1.500-7L-10-2.700l7-.8z" fill="#ffd86b"/><ellipse cx="180" cy="196" rx="17" ry="14" fill="#fff" stroke="#e6d8ee" stroke-width="3"/>'})}
      ${child(o,-4,44)}${spots(n,x,194,'#dcd5ee')}
      ${round.map((w,i)=>item(i,pic(w,s)+shine,x(i),181,g(i),108)).join('')}`,'scene moon','Mặt trăng');
  },
  // Đồ bay lơ lửng được cất vào ngăn tủ
  station(round,o){
    const n=round.length, x=spread(n,114,246,34), g=spread(n,115,245,32), s=size(n,25), dy=i=>[0,-14,6,-10,4,-14,2][i%7];
    return svg(360,200,`<rect width="360" height="200" fill="#d5e4f5"/><path d="M0 0h360v14H0zM0 172h360v28H0z" fill="#a9c1e2"/><path d="M0 172h360v5H0z" fill="#c9dbf0"/><g fill="#e6f0fb"><rect x="6" y="22" width="86" height="142" rx="14"/><rect x="268" y="22" width="86" height="142" rx="14"/></g><g fill="#a9c1e2"><circle cx="16" cy="32" r="2.500"/><circle cx="82" cy="32" r="2.500"/><circle cx="278" cy="32" r="2.500"/><circle cx="344" cy="32" r="2.500"/><circle cx="344" cy="154" r="2.500"/><circle cx="278" cy="154" r="2.500"/></g>
      <rect x="98" y="18" width="164" height="82" rx="38" fill="#fff"/><rect x="105" y="25" width="150" height="68" rx="31" fill="#5f5aa6"/><g fill="#fff"><circle cx="128" cy="46" r="1.500"/><circle cx="160" cy="36" r="1.500"/><circle cx="150" cy="78" r="2"/><circle cx="236" cy="70" r="1.500"/><circle cx="206" cy="34" r="1.500"/></g>${planet(214,62,14,'#ffb7cf','#ffd0df','#ffe08a')}
      <rect x="96" y="108" width="168" height="62" rx="12" fill="#8fb4e6"/><path d="M108 164h144" stroke="#7299d2" stroke-width="3" stroke-linecap="round"/>
      ${many(n,i=>`<rect x="${g(i)-slot(n,29)/2}" y="118" width="${slot(n,29)}" height="34" rx="7" fill="#eaf4ff"/><rect x="${g(i)-slot(n,29)/2}" y="118" width="${slot(n,29)}" height="34" rx="7" fill="none" stroke="${BOW[i%7]}" stroke-width="2.500"/><circle cx="${g(i)}" cy="159" r="2.500" fill="${BOW[i%7]}"/>`)}
      ${before('<path d="M360 60q-34-10-38 16t-12 30" fill="none" stroke="#e8963a" stroke-width="9" stroke-linecap="round"/><path d="M360 60q-34-10-38 16t-12 30" fill="none" stroke="#ffc35c" stroke-width="6" stroke-linecap="round"/>')}
      ${after('<g transform="translate(311 46)" fill="none" stroke="#ffc35c" stroke-width="5"><circle r="16"/><circle r="10"/><path d="M0-22v8" stroke="#a9c1e2" stroke-linecap="round"/></g>')}
      <circle cx="352" cy="60" r="9" fill="#ff8fb5"/>
      ${pet(o,310,100,.33,{move:'kg-troi',extra:before(`${['#e8963a','#ffc35c'].map((c,i)=>`<path d="M44 236q62 44 132-4M50 276q60 40 122-2M44 236q-22 22 6 40M176 232q24 22-4 42M40 126q-26 60 34 92 50 26 98 14" fill="none" stroke="${c}" stroke-width="${i?14:21}" stroke-linecap="round"/>`).join('')}<path d="M44 236q62 44 132-4M50 276q60 40 122-2" fill="none" stroke="#e8963a" stroke-width="14" stroke-dasharray="3 14"/>`)})}
      ${child(o,-2,40)}
      ${round.map((w,i)=>item(i,pic(w,s)+shine,x(i),62+dy(i),g(i),135)).join('')}`,'scene station','Trạm vũ trụ');
  },
  // Người máy ôm chặt không buông, đồ dưới đất được đặt lên băng chuyền
  robotland(round,o){
    const n=round.length, x=spread(n,104,246,36), g=spread(n,120,234,29), s=size(n,25);
    const tube=d=>`<path d="${d}" fill="none" stroke="#7299d2" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#a9cbf2" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#7299d2" stroke-width="10" stroke-dasharray="2 7"/>`;
    const claw=(a,b)=>`<circle cx="${a}" cy="${b}" r="9" fill="#ffb06b"/><circle cx="${a}" cy="${b}" r="4" fill="#ffd9b0"/>`;
    return svg(360,200,`<rect width="360" height="200" fill="#ffe3cf"/><circle cx="142" cy="30" r="16" fill="#fff2b8"/>${planet(222,28,11,'#c5b6f7','#ddd3fb','#ff9dbd')}
      <path d="M0 110l22-14V64h20v26l24-12V48h16v66l30-20 26 16V80h18v32l34-20 28 20 24-14 118 20v80H0z" fill="#f8cdb4"/><g fill="#ffe9a8"><rect x="27" y="70" width="9" height="7" rx="2"/><rect x="70" y="56" width="7" height="9" rx="2"/><rect x="142" y="86" width="9" height="7" rx="2"/></g>
      <path d="M0 158h360v42H0z" fill="#e8b79c"/><path d="M0 158h360v5H0z" fill="#f6d0b8"/>
      <g transform="translate(177 0)"><path d="M-58 126l-8 38M58 126l8 38M0 126v38" stroke="#7299d2" stroke-width="6" stroke-linecap="round"/><rect x="-78" y="112" width="156" height="20" rx="10" fill="#6d7fb8"/><rect x="-78" y="112" width="156" height="7" rx="3.500" fill="#ffd86b"/><g fill="#c9d6f2">${many(6,i=>`<circle cx="${-65+i*26}" cy="125" r="4.500"/>`)}</g></g>
      ${many(n,i=>`<path d="M${g(i)-s/2-1} 107h${s+2}l-3 6h${-s+4}z" fill="${BOW[i%7]}"/>`)}
      <g><path d="M306 14V4" stroke="#7299d2" stroke-width="4"/><circle cx="306" cy="5" r="5" fill="#ff8fb5"/><rect x="282" y="160" width="20" height="20" rx="8" fill="#7299d2"/><rect x="310" y="160" width="20" height="20" rx="8" fill="#7299d2"/><rect x="259" y="62" width="94" height="106" rx="24" fill="#8fb4e6"/><rect x="268" y="72" width="76" height="86" rx="18" fill="#bcd6f5"/>
        <rect x="262" y="12" width="88" height="48" rx="18" fill="#a9cbf2"/><rect x="270" y="19" width="72" height="34" rx="13" fill="#fff"/><path d="M258 28h5v16h-5zM349 28h5v16h-5z" fill="#ffb06b"/>
        ${both(`<path d="M280 35q7-9 14 0M318 35q7-9 14 0" fill="none" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/><path d="M299 40q3.500 6 7 0 3.500 6 7 0" fill="none" stroke="${C.ink}" stroke-width="2.800" stroke-linecap="round"/>${heart(250,14,.7)}${heart(238,32,.45)}`,`${eye(287,33)}${eye(325,33)}<path d="M297 38h18q0 11-9 11t-9-11z" fill="#c43d62"/>`)}${cheek(278,43,5)}${cheek(334,43,5)}</g>
      ${after(tube('M264 84Q240 78 246 52')+claw(246,50)+tube('M348 84q10 14 0 40')+claw(347,126))}
      ${pet(o,306,130,.27)}
      ${before(tube('M262 84Q246 138 296 142')+tube('M350 84Q366 144 318 148')+claw(298,142)+claw(318,148))}
      ${child(o,-6,44)}${spots(n,x,194,'#d9a488')}
      ${round.map((w,i)=>item(i,pic(w,s)+shine,x(i),181,g(i),94)).join('')}`,'scene robotland','Hành tinh người máy');
  },
  // Đồ trên đám bụi sao được xếp dọc vành đai hành tinh
  ring(round,o){
    const n=round.length, x=spread(n,106,254), s=size(n,25), at=i=>{const a=Math.PI*(n<2?.5:.88-.76*i/(n-1)); return [+(172+84*Math.cos(a)).toFixed(1),+(92+27*Math.sin(a)).toFixed(1)]};
    return svg(360,200,`${sky('#5b559f','#7a70bd')}
      <path d="M88 92a84 27 0 0 1 168 0" fill="none" stroke="#e8b84f" stroke-width="13"/><path d="M88 92a84 27 0 0 1 168 0" fill="none" stroke="#ffe08a" stroke-width="7"/>
      <circle cx="172" cy="74" r="50" fill="#ffb7cf"/><path d="M125 57q46 16 94 0 5 12 3 24-50 14-100 0-1-12 3-24z" fill="#ffcfde"/><path d="M152 36q20 7 40 0" fill="none" stroke="#ffcfde" stroke-width="6" stroke-linecap="round"/>${eye(154,64,1.100)}${eye(190,64,1.100)}${cheek(142,76,6)}${cheek(202,76,6)}${smile(172,74,14)}
      <path d="M88 92a84 27 0 0 0 168 0" fill="none" stroke="#e8b84f" stroke-width="16"/><path d="M88 92a84 27 0 0 0 168 0" fill="none" stroke="#ffe08a" stroke-width="10"/><path d="M88 92a84 27 0 0 0 168 0" fill="none" stroke="#fff6d6" stroke-width="2.500" stroke-dasharray="14 9"/>
      <g fill="#8d84cf"><ellipse cx="180" cy="192" rx="100" ry="13"/><circle cx="104" cy="190" r="13"/><circle cx="256" cy="190" r="14"/></g><g fill="#a49ce0"><ellipse cx="180" cy="196" rx="94" ry="10"/></g>
      <path d="M-6 178q4-14 46-14t52 14q-6 24-50 22t-48-22z" fill="#b7a5d8"/><g fill="#a08cc8"><ellipse cx="18" cy="182" rx="8" ry="4"/><ellipse cx="66" cy="188" rx="9" ry="4"/></g>
      <g class="kg-troi">
        ${both(`<path d="M298 118q34-22 62-20v52q-26 8-60-2z" fill="#ff9a5c"/><path d="M302 124q30-14 58-12v26q-26 6-56-2z" fill="#ffd86b"/>`,`<path d="M298 118q34-22 62-20v52q-26 8-60-2z" fill="#a8dcff"/><path d="M302 124q30-14 58-12v26q-26 6-56-2z" fill="#e4f6ff"/>${star(334,114,.5)}${star(350,132,.4)}`)}
        <ellipse cx="290" cy="137" rx="34" ry="22" fill="#8fd0e6"/><g fill="#74b8d4"><circle cx="272" cy="146" r="5"/><circle cx="296" cy="150" r="4"/><circle cx="310" cy="140" r="4"/></g>${eye(264,134,.6)}${eye(276,134,.6)}${smile(270,140,6)}
      ${pet(o,302,84,.31,{back:before(flame(206,250,2.700,14)),extra:before('<g fill="#5d505b" stroke="#d9cfe0" stroke-width="2.500" stroke-dasharray="7 9"><g opacity=".62"><ellipse cx="62" cy="168" rx="17" ry="11"/><ellipse cx="152" cy="178" rx="14" ry="10"/><ellipse cx="122" cy="112" rx="18" ry="10"/><ellipse cx="96" cy="256" rx="18" ry="13"/><ellipse cx="138" cy="284" rx="13" ry="10"/><circle cx="84" cy="106" r="7"/></g></g><g fill="none" stroke="#54464f" stroke-width="5" stroke-linecap="round"><path d="M96 92q-10-16 2-28M110 90q8-18-2-34M124 92q14-12 6-28"/></g><g fill="#cfc4d6" opacity=".85"><circle cx="112" cy="34" r="10"/><circle cx="126" cy="18" r="8"/><circle cx="138" cy="6" r="5"/></g>')})}</g>
      ${child(o,-6,34)}
      ${round.map((w,i)=>item(i,pic(w,s)+shine,x(i),174,at(i)[0],at(i)[1]-4)).join('')}`,'scene ring','Vành đai sao');
  },
  // Đĩa bay hút thú cưng, đồ dưới đất được bày lên quầy của các bạn ba mắt
  alien(round,o){
    const n=round.length, x=spread(n,104,246,36), g=spread(n,118,236,29), s=size(n,25);
    const alien=(a,b,c,d)=>`<g transform="translate(${a} ${b})"><path d="M-9-17l-6-11M9-17l6-11" stroke="${d}" stroke-width="3" stroke-linecap="round"/><circle cx="-15" cy="-29" r="3.500" fill="#ffd86b"/><circle cx="15" cy="-29" r="3.500" fill="#ffd86b"/><path d="M-21 48V8Q-20-19 0-20 20-19 21 8v40z" fill="${c}"/>${[-11,0,11].map((k,i)=>`<circle cx="${k}" cy="${i%2?-8:-4}" r="6" fill="#fff"/><circle cx="${k}" cy="${i%2?-7:-3}" r="3.300" fill="${C.ink}"/><circle cx="${k+1}" cy="${i%2?-8.500:-4.500}" r="1.200" fill="#fff"/>`).join('')}${smile(0,6,9)}${cheek(-14,6,3.500)}${cheek(14,6,3.500)}</g>`;
    return svg(360,200,`<rect width="360" height="200" fill="#8f7fce"/><path d="M0 0h360v90q-90 40-180 10T0 96z" fill="#7d6dc0"/><g fill="#fff">${[[20,20],[66,12],[104,24],[250,18],[348,60],[12,64]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.600"/>`).join('')}</g>${planet(38,34,12,'#ffc9a3','#ffdcc0')}
      <g fill="#a797dd"><path d="M-6 160V100q0-22 22-22t22 22v60zM60 160v-44q0-16 16-16t16 16v44zM250 160v-56q0-18 18-18t18 18v56zM324 160v-70q0-20 20-20t20 20v70z"/></g><g fill="#ffe9a8"><circle cx="16" cy="98" r="6"/><circle cx="76" cy="116" r="5"/><circle cx="268" cy="104" r="5"/><circle cx="346" cy="92" r="5"/></g>
      <path d="M0 156h360v44H0z" fill="#b9e0c4"/><path d="M0 156h360v5H0z" fill="#d6f0dc"/>
      <path d="M100 46h6v114h-6zM248 46h6v114h-6z" fill="#fff"/><path d="M106 60h142v70H106z" fill="#6b5cae"/>
      ${alien(134,83,'#a5e0b0','#7cc48a')}${alien(177,79,'#ffc48f','#f0a063')}${alien(220,83,'#9fdcec','#6cbfd6')}
      <path d="M96 34h162l8 18H88z" fill="#ff8fb5"/>${many(4,i=>`<path d="M${116+i*40} 34h20l${[-1,0,1,2][i]} 18h-22z" fill="#fff"/>`)}<path d="M88 52${many(9,i=>'q9.900 14 19.780 0')}z" fill="#ff8fb5"/>
      <rect x="94" y="128" width="166" height="38" rx="8" fill="#ffd86b"/><rect x="90" y="124" width="174" height="9" rx="4.500" fill="#fff2b8"/>${many(5,i=>star(117+i*30,149,.6,'#fff2b8'))}
      ${both('<path d="M286 44h44l24 134h-92z" fill="#fff6b8" opacity=".55"/><g fill="none" stroke="#fff" stroke-width="2.500" opacity=".7"><path d="M282 70q26 8 52 0M274 112q34 10 68 0M268 150q40 10 80 0"/></g>','<ellipse cx="308" cy="176" rx="38" ry="6" fill="#8fcaa0"/>')}
      ${pet(o,308,114,.29,{move:'kg-troi'})}
      <g class="kg-troi"><path d="M284 26q0-24 24-24t24 24z" fill="#d6f3ff"/><path d="M296 28q-2-18 12-18t12 18z" fill="#a5e0b0"/><circle cx="303" cy="17" r="2.200" fill="${C.ink}"/><circle cx="308" cy="15.500" r="2.200" fill="${C.ink}"/><circle cx="313" cy="17" r="2.200" fill="${C.ink}"/><path d="M304 21q4 3 8 0" fill="none" stroke="${C.ink}" stroke-width="1.600" stroke-linecap="round"/><path d="M262 36q0-12 46-12t46 12q-10 14-46 14t-46-14z" fill="#ff9dbd"/><path d="M262 36q0-12 46-12t46 12q-46 9-92 0z" fill="#ffc4d9"/><g fill="#ffe08a" class="glow"><circle cx="276" cy="40" r="3.500"/><circle cx="297" cy="43" r="3.500"/><circle cx="319" cy="43" r="3.500"/><circle cx="340" cy="40" r="3.500"/></g></g>
      ${child(o,-6,44)}${spots(n,x,194,'#9ccfaa')}
      ${round.map((w,i)=>item(i,pic(w,s),x(i),181,g(i),117)).join('')}`,'scene alien','Phố người ngoài hành tinh');
  },
  // Gà trống khổng lồ đội mũ ngủ, bực vì bị đánh thức; quà thành vòng đeo cổ
  bosslang(round,o){
    const y=a=>+(130-Math.pow((a-180)/60,2)*30).toFixed(1);
    return boss(round,o,'bosslang','Anh Gà Trống gác cổng làng',{road:'#ffe9c4',glow:'#fff2b8',
      bg:`<rect width="360" height="200" fill="#ffe6d3"/><circle cx="66" cy="42" r="17" fill="#ffd86b"/>${cloud(116,24,.6)}${cloud(300,24,.8)}<path d="M0 116q90-22 180-8t180-6v98H0z" fill="#c4e6b0"/>${cottage(28,92,.8,'#fff','#ff9d8a')}${cottage(296,86,.8,'#fff4dc','#a693ea')}${cottage(340,94,.7,'#fff','#7fc0d8')}<path d="M0 146q180-14 360 0v54H0z" fill="#aedb9c"/>`,
      body:`<g>${[[-72,'#8fd0c0'],[-52,'#ffb06b'],[-32,'#a693ea'],[72,'#8fd0c0'],[52,'#ffb06b'],[32,'#a693ea']].map(([r,c])=>`<ellipse cx="0" cy="-84" rx="13" ry="42" transform="rotate(${r} 0 -42)" fill="${c}"/>`).join('')}</g>
        <path d="M-24-4v6M24-4v6" stroke="#ffb06b" stroke-width="8"/><path d="M-38 3h26M12 3h26" stroke="#ffb06b" stroke-width="7" stroke-linecap="round"/><path d="M0-112q34 2 44 42 22 28 10 50-14 18-54 18t-54-18q-12-22 10-50 10-40 44-42z" fill="#fffaf0"/><path d="M-26-20q8 9 16 0 8 10 18 0 8 8 18 0M-18-10q8 8 18 0 8 8 18 0" fill="none" stroke="#f3dfc0" stroke-width="3" stroke-linecap="round"/>
        ${both('<path d="M-52-66q-26 14-20 42 6 16 22 8 14-24-2-50zM52-66q26 14 20 42-6 16-22 8-14-24 2-50z" fill="#ffd9ae"/>','<path d="M-46-62q-22-34-40-30-6 26 18 48 14 6 22-18zM46-62q22-34 40-30 6 26-18 48-14 6-22-18z" fill="#ffd9ae"/>')}
        <path d="M-40-66l7 13 9-10 8 15 8-12 8 12 8-12 8 12 8-15 9 10 7-13-14-26h-52z" fill="#ffc35c"/>${head('bosslang',-104)}`,
      goal:(i,n)=>{const a=spread(n,122,238,29)(i); return [a,y(a)]},front:after('<path d="M122 100q58 60 116 0" fill="none" stroke="#ff8fb5" stroke-width="3.500"/>'),top:scribble(250,34)});
  },
  // Người máy đồ chơi gác ngã tư; quà vào các ô cửa trước bụng
  bosspho(round,o){
    const g=n=>spread(n,122,238,28);
    return boss(round,o,'bosspho','Chú người máy gác ngã tư',{road:'#d3cfe2',
      bg:`<rect width="360" height="200" fill="#d8eefc"/>${cloud(100,22,.7)}<g><path d="M4 140V64h40v76zM52 140V84h34v56z" fill="#ffc4d9"/><path d="M270 140V60h36v80zM312 140V40h44v100z" fill="#c5b6f7"/><g fill="#fff">${[[12,72],[28,72],[12,92],[28,92],[60,92],[72,92],[278,70],[292,70],[320,52],[338,52],[320,72],[338,72]].map(([a,b])=>`<rect x="${a}" y="${b}" width="9" height="11" rx="2"/>`).join('')}</g></g><path d="M0 134h360v66H0z" fill="#bfe6b8"/><path d="M0 150h360v24H0z" fill="#d3cfe2"/>`,
      body:`<g transform="translate(70 -62)"><path d="M0 0h16" stroke="#d99a4a" stroke-width="5"/><path d="M14 0q4-14 12-8 4 8-6 8 10 0 6 8-8 6-12-8z" fill="none" stroke="#ffc35c" stroke-width="4.500" stroke-linejoin="round"/></g>
        <rect x="-60" y="-14" width="46" height="18" rx="9" fill="#5c6fae"/><rect x="14" y="-14" width="46" height="18" rx="9" fill="#5c6fae"/><g fill="#c9d6f2"><circle cx="-48" cy="-5" r="4"/><circle cx="-26" cy="-5" r="4"/><circle cx="48" cy="-5" r="4"/><circle cx="26" cy="-5" r="4"/></g>
        ${both(`<path d="M-66-62q-22-6-14-32" fill="none" stroke="#7299d2" stroke-width="11" stroke-linecap="round"/><path d="M-80-90v-20" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="-80" cy="-122" r="16" fill="#fff"/><circle cx="-80" cy="-122" r="13" fill="#ff7d7d"/><path d="M-88-122h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M68-62q30 14 2 36" fill="none" stroke="#7299d2" stroke-width="11" stroke-linecap="round"/>`,`<path d="M-66-62q-22-6-18-36M66-62q22-6 18-36" fill="none" stroke="#7299d2" stroke-width="11" stroke-linecap="round"/><circle cx="-84" cy="-100" r="9" fill="#ffb06b"/><circle cx="84" cy="-100" r="9" fill="#ffb06b"/>`)}
        <rect x="-13" y="-82" width="26" height="14" fill="#7299d2"/><rect x="-74" y="-72" width="148" height="60" rx="18" fill="#8fc4ec"/><path d="M-74-54q0-18 18-18H56q18 0 18 18v2q-74-10-148 0z" fill="#b3dcf7"/>${star(0,-61,.55)}
        ${many(round.length,i=>`<rect x="${g(round.length)(i)-180-slot(round.length,26)/2}" y="-49" width="${slot(round.length,26)}" height="30" rx="8" fill="#eef8ff" stroke="#6b9fd2" stroke-width="2"/>`)}
        ${head('bosspho',-106)}<path d="M0-158v-4" stroke="#4c6db5" stroke-width="5"/>${both('<circle cy="-163" r="5" fill="#ff7d7d"/>','<circle cy="-163" r="5" fill="#7fd68a"/>')}`,
      goal:(i,n)=>[g(n)(i),136],top:scribble(252,32)});
  },
  // Khủng long bạo chúa con đau răng; quà vào giỏ
  bossdino(round,o){
    return boss(round,o,'bossdino','Bé khủng long đau răng',{road:'#f3dcb0',glow:'#fff2b8',
      bg:`<rect width="360" height="200" fill="#ffeecf"/><circle cx="104" cy="28" r="13" fill="#ffd86b"/>${cloud(262,24,.7)}<path d="M296 58h26l38 84h-104z" fill="#d9a79c"/><path d="M296 58h26l8 18q-8 8-12-2-6 12-12 0-8 10-16 0z" fill="#ff9a6b"/><path d="M0 128q90-26 180-12t180-2v86H0z" fill="#c9e6a8"/><path d="M0 150q180-14 360 0v50H0z" fill="#b2d98f"/><g fill="#7cc48a"><path d="M2 124q8-60 34-66-6 40-22 70zM60 124q0-44 24-60 4 36-12 64z"/></g>`,
      body:`<path d="M40-40q46 0 52-36 8 60-50 66z" fill="#93d6a0"/><path d="M58-36l8-12 6 9zM74-46l12-8 0 12z" fill="#ffc76b"/><ellipse cy="-42" rx="50" ry="42" fill="#93d6a0"/><ellipse cy="-36" rx="33" ry="34" fill="#d3f0c8"/>${head('bossdino',-104)}
        ${both('<path d="M-42-62q-16-6-16-22M42-62q12-10 6-24" fill="none" stroke="#72bf86" stroke-width="12" stroke-linecap="round"/>','<path d="M-42-62q-22-4-24-22M42-62q22-4 24-22" fill="none" stroke="#72bf86" stroke-width="12" stroke-linecap="round"/>')}
        <path d="M-74-29h148v12H-74z" fill="#b97b4e"/>`,
      goal:(i,n)=>[spread(n,122,238,28)(i),133],top:scribble(258,54),cover:'<path d="M102 141h156l-10 23q-68 10-136 0z" fill="#d09a62"/><path d="M102 141h156l-2 7H104z" fill="#e8b67c"/><path d="M112 154h136M117 162h126" stroke="#a97444" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="12 7"/>'});
  },
  // Rồng hồng mất vương miện; quà thành đá quý trên vương miện mới
  bosscastle(round,o){
    const n=round.length, g=spread(n,116,244,29), pts=Array.from({length:n},(_,i)=>g(i)-180);
    const crown=`M-68-109${pts.map((a,i)=>`L${a}-131${i<n-1?`L${(a+pts[i+1])/2}-118`:''}`).join('')}L68-109L60-97q-60 12-120 0z`;
    return boss(round,o,'bosscastle','Cô rồng mất vương miện',{road:'#ffe3ee',glow:'#ffd86b',
      bg:`<rect width="360" height="200" fill="#e6ddff"/>${cloud(64,20,.7)}${cloud(300,18,.7)}<path d="M4 140V70h26v70zM56 140V60h28v80zM274 140V60h28v80zM328 140V70h28v70z" fill="#fff"/><path d="M30 92h26v48H30zM302 92h26v48h-26z" fill="#fff4f9"/><path d="M0 72l17-30 17 30zM52 62l18-32 18 32zM270 62l18-32 18 32zM324 72l18-30 18 30z" fill="#ff9dbd"/><path d="M0 134q180-20 360 0v66H0z" fill="#cbe9bd"/><path d="M0 152q180-12 360 0v48H0z" fill="#b8e0ab"/>`,
      body:`${both('<path d="M-40-40q-34-26-50 0 4 14 10 12 4 14 14 10 8 10 26-4zM40-40q34-26 50 0-4 14-10 12-4 14-14 10-8 10-26-4z" fill="#c5b0f5"/>','<path d="M-40-34q-26-62-54-46-2 20 6 24 0 18 12 20 6 14 36 14zM40-34q26-62 54-46 2 20-6 24 0 18-12 20-6 14-36 14z" fill="#c5b0f5"/>')}
        <path d="M34-14q34 10 44-10 4 26-20 28-24 0-34-8z" fill="#ff9dbd"/><path d="M72-24l8-14 8 14-8 8z" fill="#ffd86b"/><ellipse cy="-28" rx="48" ry="32" fill="#ffb3cd"/><path d="M-26-50h52q12 24 0 48h-52q-12-24 0-48z" fill="#ffe4ee"/><path d="M-30-32q30 6 60 0M-31-18q31 6 62 0" stroke="#ffc4d9" stroke-width="3" fill="none"/><ellipse cx="-30" cy="-2" rx="18" ry="9" fill="#ff9dbd"/><ellipse cx="30" cy="-2" rx="18" ry="9" fill="#ff9dbd"/>
        ${head('bosscastle',-76)}
        ${both(`<path d="M-34-113l-8-28 21 14 21-21 21 21 21-14-8 28q-34 9-68 0z" fill="#fff" fill-opacity=".35" stroke="#b79df0" stroke-width="3" stroke-dasharray="6 6" stroke-linejoin="round"/><path d="M-31-67q-9 14 0 18 9-4 0-18zM31-67q-9 14 0 18 9-4 0-18z" fill="#a8dcff" stroke="#fff" stroke-width="1.500"/>`,`<path transform="translate(0 -4)" d="${crown}" fill="#ffd86b" stroke="#e8b84f" stroke-width="2.500" stroke-linejoin="round"/>${many(5,i=>`<circle cx="${-44+i*22}" cy="${[-106,-104,-103.500,-104,-106][i]}" r="4" fill="${BOW[i]}"/>`)}`)}`,
      goal:i=>[g(i),24],top:scribble(258,44)});
  },
  // Bạch tuộc bị rối tay; hết rối thì mỗi tay cầm một món quà
  bosssea(round,o){
    const at=(i,n)=>{const a=Math.PI*(n<2?.5:.97-.94*i/(n-1)); return [+(180+82*Math.cos(a)).toFixed(1),+(100+48*Math.sin(a)).toFixed(1)]};
    const n=round.length;
    return boss(round,o,'bosssea','Bác bạch tuộc rối tay',{road:'#fbe6bd',
      bg:`<rect width="360" height="200" fill="#a9dff2"/><path d="M60 0h34L50 150H0zM230 0h40l60 150h-70z" fill="#fff" opacity=".18"/><g fill="none" stroke="#fff" stroke-width="2" opacity=".8"><circle cx="110" cy="30" r="5"/><circle cx="120" cy="14" r="3"/><circle cx="262" cy="22" r="6"/><circle cx="274" cy="44" r="3.500"/><circle cx="92" cy="60" r="3"/></g><path d="M0 142q90-18 180-8t180-4v70H0z" fill="#f7dca8"/><path d="M0 160q180-12 360 0v40H0z" fill="#fbe6bd"/><g fill="none" stroke="#6fbf9a" stroke-width="8" stroke-linecap="round"><path d="M12 150q-10-22 2-40t-2-36M350 150q10-22-2-40t2-40"/></g><g fill="#ff9dbd"><path d="M272 146q-8-26 4-40 4 10 2 20 8-14 14-10 0 18-10 30z"/><path d="M84 146q8-26-4-40-4 10-2 20-8-14-14-10 0 18 10 30z"/></g>`,
      body:`${after(round.map((_,i)=>{const [a,b]=at(i,n), x=a-180, y=b-170, k=x<-4?-1:x>4?1:0; return arm(k?`M${x*.35} -72Q${(x*.55).toFixed(1)} ${(y+42).toFixed(1)} ${(x+k*2).toFixed(1)} ${(y+17).toFixed(1)}q${k*17}-5 ${k*13}-19`:`M0-70V${y+16}`)}).join('')+arm('M-24-70Q-34-8-62-2')+arm('M24-70Q34-8 62-2'))}
        ${before(arm('M-36-70Q-70-30-34-6 10 12 44-22')+arm('M36-70Q74-26 30-4-14 8-44-28')+arm('M-20-66Q-26-20 26-24 74-26 74 0')+arm('M20-66Q30-34-22-36-78-36-74 0')+arm('M-8-60Q-40-40-14-16 14 4 26-16 34-38 4-42-24-40-22-14-10 2 2 0')+'<path d="M-40-52l-8-6M44-50l8-6M0 8v6" stroke="#ffd86b" stroke-width="3.500" stroke-linecap="round"/>')}
        ${head('bosssea',-108)}`,
      goal:at,top:scribble(252,46)});
  },
  // Gấu dẻo khổng lồ đau bụng ngồi trên bánh kem; quà trang trí quanh bánh
  bosscandy(round,o){
    return boss(round,o,'bosscandy','Gấu dẻo đau bụng',{road:'#fff3d6',glow:'#fff',
      bg:`<rect width="360" height="200" fill="#ffe4f0"/>${cloud(100,24,.8)}${cloud(284,22,.7)}<path d="M0 130q90-28 180-12t180-4v86H0z" fill="#d6f0dc"/><g><path d="M30 130V74M322 126V66" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="30" cy="62" r="21" fill="#a693ea"/><path d="M30 62q4-6 8 0t-6 11-15-7 9-18 21 7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="322" cy="52" r="22" fill="#8fd0c0"/><path d="M322 52q4-6 8 0t-6 11-15-7 9-18 21 7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g><path d="M0 150q180-14 360 0v50H0z" fill="#ffd3e2"/><g fill="#fff">${[[20,170],[66,192],[92,158],[270,192],[344,190],[262,158]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3"/>`).join('')}</g>`,
      body:`<ellipse cy="2" rx="92" ry="9" fill="#fff"/><path d="M-80-44H80V-6q-80 14-160 0z" fill="#ffc48f"/><path d="M-80-14q80 14 160 0v8q-80 14-160 0z" fill="#ff9dbd"/><ellipse cy="-46" rx="80" ry="11" fill="#fff6fa"/><path d="M-80-46v8q9 9 18 0 9 12 18 0 9 9 18 0 9 12 17 2 9 8 18-1 9 11 18-1 9 9 18 0 9 12 18 0 8 8 17 0v-8q-80 14-160 0z" fill="#fff6fa"/>
        <g fill="#ff8fb0"><ellipse cx="-27" cy="-50" rx="17" ry="12"/><ellipse cx="27" cy="-50" rx="17" ry="12"/></g><g fill="#ffc0d2"><ellipse cx="-27" cy="-49" rx="9" ry="6"/><ellipse cx="27" cy="-49" rx="9" ry="6"/></g><ellipse cy="-72" rx="40" ry="28" fill="#ff9fbc"/>
        ${both(`<ellipse cy="-68" rx="25" ry="19" fill="#ffd0dd"/><path d="M0-68q4-5 7 0t-6 9-13-6 8-14 17 6" fill="none" stroke="#9ccf7c" stroke-width="3.500" stroke-linecap="round"/><path d="M-38-80q-12 14 14 18M38-80q12 14-14 18" fill="none" stroke="#ff7fa5" stroke-width="13" stroke-linecap="round"/>`,`<ellipse cy="-68" rx="25" ry="19" fill="#ffd0dd"/>${heart(0,-70,.9)}<path d="M-36-80q-20-6-28-24M36-80q20-6 28-24" fill="none" stroke="#ff7fa5" stroke-width="13" stroke-linecap="round"/>`)}
        ${head('bosscandy',-119,.94)}`,
      goal:(i,n)=>[spread(n,118,242,30)(i),148],top:scribble(256,42)});
  },
  // Người tuyết lông xù sổ mũi; quà xếp trên đôi tay khoanh
  bossice(round,o){
    const fluff=(rx,ry,k,r)=>many(k,i=>`<circle cx="${(Math.cos(i*2*Math.PI/k)*rx).toFixed(1)}" cy="${(Math.sin(i*2*Math.PI/k)*ry).toFixed(1)}" r="${r}"/>`);
    return boss(round,o,'bossice','Người tuyết sổ mũi',{road:'#fdfdff',glow:'#ffd86b',
      bg:`<rect width="360" height="200" fill="#bfe0f5"/><path d="M0 130L50 44l40 60 34-40 60 66 50-70 36 46 38-66 52 90z" fill="#a5cfec"/><path d="M50 44l-16 28 12-6 8 8 12-6zM308 40l-14 25 10-4 8 7 12-5z" fill="#fff"/><path d="M0 128q90-22 180-10t180-4v86H0z" fill="#e3f2fc"/><path d="M0 150q180-12 360 0v50H0z" fill="#d3e8f7"/><g fill="#fff">${[[20,20],[90,34],[130,14],[250,20],[284,48],[340,24],[14,90],[348,96]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.500"/>`).join('')}</g>`,
      body:`<g fill="#f0f6ff"><g transform="translate(0 -52)">${fluff(60,44,20,15)}<ellipse rx="64" ry="48"/></g></g><g fill="#a5d0ee"><ellipse cx="-28" cy="0" rx="22" ry="8"/><ellipse cx="28" cy="0" rx="22" ry="8"/></g>
        ${head('bossice',-112,.98)}
        ${before('<path d="M-46-78q46 20 92 0l3 13q-49 20-98 0z" fill="#ff8a9c"/><path d="M-30-71v12M-10-67v12M10-67v12M30-71v12" stroke="#ffc4cc" stroke-width="5"/><g transform="translate(17 -87) rotate(24)"><rect x="-1" y="-3" width="28" height="6" rx="3" fill="#fff" stroke="#8fb4d8" stroke-width="1.500"/><path d="M12 0h12" stroke="#ff7272" stroke-width="2.500" stroke-linecap="round"/></g>')}
        <g fill="#fff"><path d="M-72-46q-12 34 20 32H52q32 2 20-32-8-6-16 4-56 12-112 0-8-10-16-4z"/>${many(9,i=>`<circle cx="${-56+i*14}" cy="${i%2?-16:-14}" r="9"/>`)}</g><path d="M-58-32q58 10 116 0" fill="none" stroke="#d6e6f5" stroke-width="3" stroke-linecap="round"/>`,
      goal:(i,n)=>[spread(n,122,238,28)(i),118],top:scribble(258,40)+before('<g fill="#fff" stroke="#c9dff0" stroke-width="1.500"><path d="M92 172q8-8 14 0 6 6-4 9-12 0-10-9z"/><path d="M262 168q8-7 13 0 5 7-5 8-10 0-8-8z"/></g>')});
  },
  // Quái vật tím một mắt nhớ nhà; quà bay quanh như các hành tinh quê nhà
  bossspace(round,o){
    const at=(i,n)=>{const a=Math.PI*(n<2?.5:.92-.84*i/(n-1)); return [+(180+78*Math.cos(a)).toFixed(1),+(118+24*Math.sin(a)).toFixed(1)]};
    return boss(round,o,'bossspace','Quái vật tím nhớ nhà',{road:'#d9cffb',glow:'#ffe08a',
      bg:`${sky()}<path d="M0 138q90-22 180-10t180-4v76H0z" fill="#9c90d8"/><path d="M0 156q180-14 360 0v44H0z" fill="#b1a6e4"/><g fill="#8a7dcb"><ellipse cx="96" cy="152" rx="14" ry="4"/><ellipse cx="272" cy="150" rx="12" ry="3.500"/></g>`,
      body:`<path d="M-78-52a78 24 0 0 1 156 0" fill="none" stroke="#fff2b8" stroke-width="3" stroke-dasharray=".1 8" stroke-linecap="round"/><g fill="#9f83e0"><ellipse cx="-30" cy="0" rx="20" ry="9"/><ellipse cx="30" cy="0" rx="20" ry="9"/></g><path d="M-48-80Q-72-20-46-4q46 12 92 0 26-16 2-76z" fill="#b79df0"/><ellipse cy="-28" rx="34" ry="24" fill="#d9cbfa"/>
        ${both('<path d="M-52-64q-18 20 8 34M52-64q18 20-8 34" fill="none" stroke="#9f83e0" stroke-width="13" stroke-linecap="round"/>','<path d="M-50-64q-24-8-30-34M50-64q24-8 30-34" fill="none" stroke="#9f83e0" stroke-width="13" stroke-linecap="round"/>')}${head('bossspace',-96)}`,
      goal:at,front:'<path d="M102 118a78 24 0 0 0 156 0" fill="none" stroke="#fff2b8" stroke-width="3" stroke-dasharray=".1 8" stroke-linecap="round"/>',
      top:before(`<g fill="#fff"><circle cx="238" cy="60" r="3"/><circle cx="246" cy="51" r="4.500"/><ellipse cx="266" cy="28" rx="25" ry="20"/></g>${planet(266,28,10,'#8fd0c0','#b5e6da','#ff9dbd')}`)});
  }
};

// Địa điểm trên bản đồ, khung 100 x 84
const podium=(id,c,d,l,y,s)=>`<ellipse cx="50" cy="79" rx="45" ry="5" fill="${d}" opacity=".45"/><path d="M20 72V38a30 28 0 0 1 60 0v34z" fill="#fff" opacity=".7"/><path d="M9 78V36a41 38 0 0 1 82 0v42H77V38a27 25 0 0 0-54 0v40z" fill="${c}"/><path d="M9 78V36a41 38 0 0 1 82 0v42" fill="none" stroke="${d}" stroke-width="2.500"/><g fill="${l}">${[[16,66],[16,50],[17,34],[27,16],[73,16],[83,34],[84,50],[84,66]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3"/>`).join('')}</g><path d="M20 66h60l6 14H14z" fill="${d}"/><path d="M18 64h64v6H18z" fill="${l}"/><g transform="translate(50 ${y}) scale(${s})">${HEAD[id](only)}</g>${star(50,1,1.250,'#e8a92c')}${star(50,1,1)}`;
export const place={
  launch:`<ellipse cx="50" cy="78" rx="42" ry="6" fill="#a79bd8"/><g fill="none" stroke="#ffb7cf" stroke-width="3" stroke-linecap="round"><path d="M80 76V26M90 76V26M80 30l10 12-10 12 10 12-10 10M90 30L80 42l10 12-10 12 10 10"/></g>${flame(40,64,.42,180)}${flame(50,63,.5,180)}${flame(60,64,.42,180)}<path d="M31 44q-15 8-14 27 9-6 18-5zM69 44q15 8 14 27-9-6-18-5z" fill="#ff8fb5"/><path d="M50 0q22 16 22 44 0 13-7 22H35q-7-9-7-22Q28 16 50 0z" fill="#fff8fb"/><path d="M50 0q11 8 17 20-17-6-34 0Q39 8 50 0z" fill="#ff8fb5"/><circle cx="50" cy="38" r="13" fill="#ffd86b"/><circle cx="50" cy="38" r="9.500" fill="#8fd6f2"/><path d="M44 35q1-4 5-5" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/><path d="M32 60h36l-3 6H35z" fill="#ffb06b"/>`,
  moon:`<ellipse cx="50" cy="78" rx="42" ry="6" fill="#a79bd8"/><path d="M62 4a37 37 0 1 0 25 58A32 32 0 0 1 62 4z" fill="#fff2b8" stroke="#f0d98a" stroke-width="2.500"/><g fill="#f0d98a"><circle cx="24" cy="38" r="5"/><circle cx="34" cy="58" r="6.500"/><circle cx="37" cy="24" r="3.500"/><circle cx="56" cy="68" r="3.500"/></g>${eye(35,42,.7)}${eye(47,44,.7)}${smile(41,50,7)}<path d="M72 58V22" stroke="#d99a72" stroke-width="3" stroke-linecap="round"/><path d="M73 22q8-5 13 0t10 0v14q-6 4-11 0t-12 0z" fill="#ff8fb5"/>${star(85,29,.45)}`,
  station:`<ellipse cx="50" cy="78" rx="36" ry="5" fill="#a79bd8"/><path d="M50 58v18M38 76h24" stroke="#8fb4e6" stroke-width="5" stroke-linecap="round"/><path d="M22 38h56" stroke="#8fb4e6" stroke-width="6"/><g fill="#7f9fe0"><rect x="0" y="20" width="22" height="36" rx="4"/><rect x="78" y="20" width="22" height="36" rx="4"/></g><path d="M11 20v36M0 32h22M0 44h22M89 20v36M78 32h22M78 44h22" stroke="#d3e2fb" stroke-width="2"/><rect x="28" y="16" width="44" height="44" rx="19" fill="#fff"/><path d="M28 46h44q-3 14-19 14h-6q-16 0-19-14z" fill="#ffc4d9"/><circle cx="50" cy="34" r="11" fill="#ffd86b"/><circle cx="50" cy="34" r="8" fill="#8fd6f2"/><path d="M50 16V6" stroke="#8fb4e6" stroke-width="3"/><circle cx="50" cy="5" r="4" fill="#ff8fb5"/>`,
  robotland:`<ellipse cx="50" cy="78" rx="40" ry="6" fill="#e0a98c"/><path d="M50 14V5" stroke="#7299d2" stroke-width="3.500"/><circle cx="50" cy="5" r="4.500" fill="#ff8fb5"/><path d="M24 56q-14-2-13-18M76 56q14-2 13-18" fill="none" stroke="#7299d2" stroke-width="7" stroke-linecap="round"/><circle cx="11" cy="36" r="6" fill="#ffb06b"/><circle cx="89" cy="36" r="6" fill="#ffb06b"/><rect x="32" y="70" width="13" height="10" rx="4" fill="#7299d2"/><rect x="55" y="70" width="13" height="10" rx="4" fill="#7299d2"/><rect x="24" y="48" width="52" height="26" rx="9" fill="#8fb4e6"/>${heart(50,61,.8)}<rect x="19" y="13" width="62" height="36" rx="13" fill="#a9cbf2"/><rect x="25" y="18" width="50" height="26" rx="9" fill="#fff"/>${eye(38,29,.75)}${eye(62,29,.75)}${smile(50,34,10)}${cheek(31,37,3.500)}${cheek(69,37,3.500)}`,
  ring:`<ellipse cx="50" cy="78" rx="36" ry="5" fill="#a79bd8"/><g transform="rotate(-10 50 40)"><path d="M4 44a46 13 0 0 1 92 0" fill="none" stroke="#ffe08a" stroke-width="7"/><circle cx="50" cy="38" r="29" fill="#ffb7cf"/><path d="M23 28q27 9 54 0 3 7 2 15-29 8-58 0-1-8 2-15z" fill="#ffcfde"/>${eye(40,31,.8)}${eye(60,31,.8)}${smile(50,37,9)}<path d="M4 44a46 13 0 0 0 92 0" fill="none" stroke="#e8b84f" stroke-width="10"/><path d="M4 44a46 13 0 0 0 92 0" fill="none" stroke="#ffe08a" stroke-width="6.500"/></g>${star(16,12,.5)}${star(88,14,.4,'#fff2b8')}`,
  alien:`<ellipse cx="50" cy="78" rx="38" ry="6" fill="#8fcaa0"/><path d="M36 42h28l16 36H20z" fill="#fff6b8" opacity=".75"/><path d="M27 27Q27 2 50 2t23 25z" fill="#d6f3ff"/><path d="M36 29q-2-22 14-22t14 22z" fill="#a5e0b0"/>${[42,50,58].map((a,i)=>`<circle cx="${a}" cy="${i%2?15:18}" r="4" fill="#fff"/><circle cx="${a}" cy="${i%2?15.500:18.500}" r="2.200" fill="${C.ink}"/>`).join('')}<path d="M4 37q0-14 46-14t46 14q-10 14-46 14T4 37z" fill="#ff9dbd"/><path d="M4 37q0-14 46-14t46 14q-46 10-92 0z" fill="#ffc4d9"/><g fill="#ffe08a"><circle cx="20" cy="41" r="3.500"/><circle cx="40" cy="44.500" r="3.500"/><circle cx="60" cy="44.500" r="3.500"/><circle cx="80" cy="41" r="3.500"/></g>${star(50,68,.6)}`,
  bosslang:podium('bosslang','#ffd9ae','#f0a86a','#fff2d9',49,.62),
  bosspho:podium('bosspho','#b3dcf7','#6b9fd2','#eef8ff',47,.62),
  bossdino:podium('bossdino','#d3f0c8','#72bf86','#ffe9b8',42,.55),
  bosscastle:podium('bosscastle','#ffd3e2','#e8769f','#fff2b8',42,.54),
  bosssea:podium('bosssea','#a9dff2','#5fb0cf','#fff3d6',44,.6),
  bosscandy:podium('bosscandy','#e3d8ff','#a693ea','#ffd86b',44,.64),
  bossice:podium('bossice','#d3ecfb','#7db8de','#fff',42,.6),
  bossspace:podium('bossspace','#8d84cf','#5f5aa6','#ffe08a',47,.6)
};

// Chuyển động riêng: kg-truoc là lúc gặp rắc rối, kg-sau là lúc đã xong
const TURN={launch:['rotate(180deg)','none'],moon:['rotate(-14deg)','translateY(48px)'],station:['rotate(170deg)','translateY(27px)'],robotland:['scale(.86,1.05)','none'],ring:['rotate(9deg)','none'],alien:['rotate(-24deg)','translateY(21px)']};
export const css=Object.keys(scenes).map(id=>{const [a,b]=TURN[id]??['none','none'], c='.'+id;
  return `${c} .kg-truoc,${c} .kg-sau{transition:opacity 1s}${c} .kg-sau,${c}.saved .kg-truoc{opacity:0}${c}.saved .kg-sau{opacity:1}
${c} .kg-lat{transform:${a};transition:transform 1s ease-in-out}${c}.saved .kg-lat{transform:${b}}
${TURN[id]?`${c} .kg-troi{animation:kgtroi 1.800s infinite alternate ease-in-out}`:`${c} .kg-run{animation:kgrun .16s infinite alternate}${c}.saved .kg-run{animation:kgnhay .45s infinite alternate ease-out}${c}.saved .kg-mua{animation:kgmua .5s infinite alternate ease-in-out}`}`}).join('\n')+`
.moon .kg-nay{animation:kgnay .7s infinite alternate ease-out}.moon.saved .kg-nay{animation:none}
${['launch','moon','station','alien'].map(id=>`.${id}:not(.saved) .mood>ellipse:first-child,.${id}:not(.saved) .cho>ellipse:first-child{opacity:0}`).join('\n')}
.launch .kg-lua{animation:kglua .3s infinite alternate}
@keyframes kgtroi{from{transform:translateY(-3px)}to{transform:translateY(3px)}}
@keyframes kgnay{from{transform:translateY(16px)}to{transform:translateY(-14px)}}
@keyframes kgrun{from{transform:translateX(-1px)}to{transform:translateX(1px)}}
@keyframes kgnhay{to{transform:translateY(-7px)}}
@keyframes kgmua{from{transform:rotate(-2deg)}to{transform:rotate(2deg) translateY(-2px)}}
@keyframes kglua{to{transform:translateY(3px)}}`;
