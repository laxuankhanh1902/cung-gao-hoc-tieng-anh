import {KIDS,MAPS,TOPICS,REVIEW,HELP,PRAISE,YAY,ALMOST} from './words.js';
import {missionsOf,makeBoss,unitsOf,makeQuiz,retryQuestion,makeTiles,giftsLeft,pickGift,finishRound,normalize,isDone,shuffle,learned,pickReview,earnPate,toggle,wearOf,ownedBy,route} from './core.js';
import {makeMath,mathView,optView} from './math.js';
import {phrases} from './mathkit.js';
import {kidSvg,wearIcon} from './kids.js';
import {room} from './room.js';
import {LINES2} from './gifts2.js';
import {cat,catSvg,catBack,catHead,canIcon,svg,scenes as village,box,place as houses,cherry} from './art.js';
import * as dino from './scenes-dino.js';
import * as castle from './scenes-castle.js';
import * as sea from './scenes-sea.js';
import * as sweet from './scenes-sweet.js';
import * as space from './scenes-space.js';
import {unlock,unlockSfx,play,say,sayVi,hush,preload,warm,setSfx} from './sound.js';

const LANDS=[dino,castle,sea,sweet,space], SCENES=Object.assign({},village,...LANDS.map(x=>x.scenes)), LOOKS=Object.assign({},houses,...LANDS.map(x=>x.place));
document.head.append(Object.assign(document.createElement('style'),{textContent:LANDS.map(x=>x.css??'').join('\n')}));
const KEY='hoc-tap-v2', OLD='be-gao-v1', app=document.getElementById('app'), fx=document.getElementById('fx'), quit=document.getElementById('quit'), pay=document.getElementById('pay');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const $=(s,r=app)=>r.querySelector(s), $$=(s,r=app)=>[...r.querySelectorAll(s)];
const pick=a=>a[Math.floor(Math.random()*a.length)];

// `all` là dữ liệu của cả hai bé, `state` là của bé đang chơi.
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const all=normalize(read(KEY)??read(OLD));
let who='gao', state=all.kids.gao;
const save=()=>{all.kids[who]=state; try{localStorage.setItem(KEY,JSON.stringify(all))}catch{}};
const me=()=>KIDS[who].name, small=()=>KIDS[who].grade===1; // lớp 1: đọc to lời dẫn, bài dễ hơn
const choose=k=>{who=k; state=all.kids[k]; document.body.className='k-'+k; $('p',quit).textContent=`Mình nghỉ một chút hả ${me()}?`};
const read1=text=>small()?[{vi:text}]:[];
let current=null;
export const peek=()=>current; // đáp án của câu đang hỏi, cho bot chơi thử
setSfx(all.sfx);

// Mỗi lần đổi màn hình thì hủy hẹn giờ và phím tắt của màn hình cũ.
let timers=[], onKey=null, onSize=null;
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const dropTimers=keepVoice=>{timers.forEach(clearTimeout); timers=[]; waiting=null; if(!keepVoice) hush()};
// Chờ khi hộp thoại "nghỉ chơi" đang mở, chơi tiếp thì mới sang bước sau.
let waiting=null;
const thenGo=(f,ms)=>later(()=>{if(quit.open) waiting=f; else f()},ms);
quit.addEventListener('close',()=>{const f=waiting; waiting=null; f?.()});
// Bỏ qua cú chạm quá sớm sau khi màn hình vừa đổi, để chạm đúp không bấm nhầm.
let openAt=0;
const hold=ms=>{openAt=performance.now()+ms}, early=()=>performance.now()<openAt;
function show(cls,html,keepVoice=false){
  dropTimers(keepVoice); onKey=onSize=null; fx.replaceChildren();
  app.className=cls; app.innerHTML=html;
}
addEventListener('keydown',e=>{if(!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!quit.open&&!pay.open) onKey?.(e)});
addEventListener('resize',()=>onSize?.());

const outfit=()=>({wear:wearOf(state.on),bow:state.on});
// Mèo và cún trùng tên Mimi: tự nói thì xưng Mimi, người khác gọi thì thêm mèo hoặc cún.
const NAME={vang:'Hạt Tiêu',mimi:'Mimi mèo',cun:'Mimi cún'}, SELF={vang:'Hạt Tiêu',mimi:'Mimi',cun:'Mimi'}, cry=c=>play(c==='cun'?'woof':'meow');
const topicOf=p=>TOPICS.find(t=>t.id===p.topic?.[who]);
const missionsAt=p=>{const t=topicOf(p); return t?missionsOf(t):[]};
const needy=p=>missionsAt(p).find(m=>!isDone(state,m.id))?.info; // nhiệm vụ đầu tiên chưa làm
const hero=(o={},cls='')=>kidSvg(who,{wear:wearOf(state.on),...o},cls);
const PETS=['vang','mimi','cun'], pals=(cats,o,cls=()=>'')=>cats.map((c,i)=>catSvg(c,{...o,bow:outfit().bow},cls(i))).join('');
const pateChip=()=>`<span class="pate" aria-label="${state.pate} hộp pate">${canIcon}<b>${state.pate}</b></span>`;
const lower=s=>s[0].toLowerCase()+s.slice(1).replace('\n',' ');
const ICON={
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l5 5L19.500 7" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="4" y="10.500" width="16" height="11" rx="3.500" fill="currentColor"/></svg>',
  sound:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.500q3 3.500 0 7M18.500 6q5 6 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  mute:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  closet:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 10V8q3-1 3-3a3 3 0 0 0-6 0" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><path d="M12 10l9 7q1 2-1 2H4q-2 0-1-2z" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/></svg>',
  gift:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18v4H3zM5 13h14v8H5z" fill="currentColor"/><path d="M12 8v13M12 8C6 8 7 2 12 7c5-5 6 1 0 1z" fill="none" stroke="#fff" stroke-width="1.800"/></svg>'
};
const muteBtn=()=>`<button class="round" id="mute" aria-pressed="${!all.sfx}" aria-label="${all.sfx?'Tắt hiệu ứng âm thanh':'Bật hiệu ứng âm thanh'}">${all.sfx?ICON.sound:ICON.mute}</button>`;
app.addEventListener('click',e=>{
  if(!e.target.closest('#mute')) return;
  all.sfx=!all.sfx; setSfx(all.sfx); save(); $('#mute').outerHTML=muteBtn(); play('pop');
});

// ---------- Kéo bằng chuột ----------
// Điện thoại vuốt sẵn được rồi, phần này cho chuột: giữ rồi kéo tủ đồ lên xuống, kéo hàng bản đồ qua lại.
const strip=e=>e.target.closest?.('.rail,.maps');
let drag=null;
app.addEventListener('pointerdown',e=>{const s=strip(e); drag=s&&e.pointerType==='mouse'&&!e.button?{s,x:e.clientX,y:e.clientY,left:s.scrollLeft,top:s.scrollTop,on:false}:null});
addEventListener('pointermove',e=>{
  if(!drag) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
  if(!drag.on&&Math.hypot(dx,dy)<8) return;
  if(!drag.on){drag.on=true; drag.s.classList.add('dragging'); drag.s.setPointerCapture(e.pointerId)}
  drag.s.scrollLeft=drag.left-dx; drag.s.scrollTop=drag.top-dy;
});
for(const end of ['pointerup','pointercancel']) addEventListener(end,()=>{const d=drag; if(d) setTimeout(()=>{d.s.classList.remove('dragging'); if(drag===d) drag=null})});
app.addEventListener('click',e=>{if(drag?.on){e.stopPropagation(); e.preventDefault()}},true); // kéo xong không tính là bấm
app.addEventListener('dragstart',e=>{if(strip(e)) e.preventDefault()});
app.addEventListener('wheel',e=>{const s=strip(e); if(s&&s.scrollWidth>s.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault(); s.scrollLeft+=e.deltaY}},{passive:false});

// ---------- Hiệu ứng bay ----------
const HEART='<svg viewBox="0 0 24 24"><path d="M12 21C-2 12 4 2 12 8c8-6 14 4 0 13z" fill="FILL"/></svg>', STAR='<svg viewBox="0 0 24 24"><path d="M12 1l3 7.500 8 .5-6 5 2 8-7-4.500L5 22l2-8-6-5 8-.5z" fill="FILL"/></svg>';
function burst(el,n=12){
  if(calm.matches) return;
  const r=el.getBoundingClientRect();
  for(let i=0;i<n;i++){
    const s=document.createElement('i'), a=Math.PI*2*i/n, d=60+Math.random()*70;
    s.className='bit'; s.innerHTML=(i%2?HEART:STAR).replace('FILL',pick(['#ff5f8f','#ffc93d','#a693ea','#ff9dbd']));
    s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-40}px`;
    fx.append(s); s.addEventListener('animationend',()=>s.remove());
  }
}
function rain(kind,n){
  if(calm.matches) return;
  for(let i=0;i<n;i++){
    const s=document.createElement('i'); s.className='drop '+kind;
    s.style.cssText=`left:${Math.random()*100}vw;background:${kind==='petal'?pick(['#ffb3cd','#ffd3e2','#ff9dbd']):pick(['#ff5f8f','#ffc93d','#a693ea','#7fd0c0','#fff'])};animation-duration:${1.800+Math.random()*1.600}s;animation-delay:${Math.random()*.9}s;--sway:${Math.random()*120-60}px`;
    fx.append(s); s.addEventListener('animationend',()=>s.remove());
  }
}

// ---------- Trò vui ----------
const move=(el,frames,duration,o={})=>{if(!el||calm.matches) return; if(o.at) el.style.transformOrigin=o.at; el.animate(frames.map(f=>typeof f==='string'?{transform:f}:f),{duration,easing:'ease-in-out',...o})};
// Thú bày trò lúc rảnh: lộn nhào, đuổi theo đuôi, lăn ra ngủ, nhún nhảy. u là cỡ của một bước nhảy.
const GAGS=[
  (el,u,mid)=>move(el,['none',`translateY(${-u}px) rotate(-190deg)`,'rotate(-360deg)'],850,{at:mid}),
  (el,u,mid)=>move(el,['none','scaleX(-1)','none','scaleX(-1)','none','scaleX(-1)','none'],1300,{at:mid}),
  (el,u,mid,foot)=>move(el,[{transform:'none'},{transform:'rotate(84deg)',offset:.18},{transform:'rotate(80deg) scale(1.04)',offset:.45},{transform:'rotate(84deg)',offset:.75},{transform:'none'}],2300,{at:foot}),
  (el,u,mid,foot)=>move(el,['none','scale(1.14,.82)','scale(.92,1.12) rotate(-8deg)','scale(1.14,.82)','scale(.92,1.12) rotate(8deg)','scale(1.14,.82)','none'],1200,{at:foot})
];
const gag=el=>{if(!el) return; const g=el.tagName==='g'; pick(GAGS)(el,g?70:16,g?'110px 200px':'50% 60%',g?'110px 315px':'50% 92%')};
const idle=sel=>{const run=()=>{if(!quit.open&&!$('.walk.go')) gag(pick([...app.querySelectorAll(sel)])); later(run,3000+Math.random()*4000)}; later(run,2500)};
// Bé phản ứng theo kết quả: đúng thì nhảy cẫng, nhầm thì lắc lư nghĩ, đúng nhiều câu liền thì xoay vòng
const FEET='160px 445px', REACT={
  hop:b=>move(b,['none','scale(1.1,.88)','translateY(-52px) scale(.95,1.08)','scale(1.08,.9)','none'],560,{at:FEET,iterations:2}),
  tilt:b=>move(b,['none','rotate(-7deg)','rotate(6deg)','rotate(-5deg)','none'],1100,{at:FEET}),
  spin:b=>move(b,['none','translateY(-46px) scaleX(-1)','scaleX(1)','translateY(-46px) scaleX(-1)','none'],1200,{at:FEET})
};
const LINES={ // câu nói vui khi mặc đồ
  rags:'Hihi, đồ này mát lắm nha!',dinosuit:'Grào! Khủng long bạo chúa tới đây!',dino:'Gừ gừ! Khủng long nhí nè!',bathero:'Suỵt! Siêu nhân dơi ra tay!',sharksuit:'Nhoàm nhoàm! Cá mập đói quá!',
  bearsuit:'Mật ong đâu rồi ta?',beesuit:'Vo ve, vo ve!',tigersuit:'Gầm! Có sợ hổ con không?',penguinsuit:'Lạch bạch, lạch bạch!',frogsuit:'Ộp ộp! Có con ruồi kìa!',snowman:'Lạnh quá, đóng băng rồi!',
  santa:'Hô hô hô! Ai muốn quà nào?',icequeen:'Đóng băng hết nha!',snow:'Tuyết rơi rồi kìa!',herogirl:'Trái tim dũng cảm, xuất phát!',fairy:'Úm ba la, biến!',mermaid:'Bơi đi tìm ngọc trai thôi!',
  unicorn:'Kỳ lân bay lên nào!',cupcake:'Đừng ai cắn váy nha!',spider:'Vèo vèo! Bắn tơ nè!',hero:'Nhanh như tia chớp!',ninja:'Hây da!',pirate:'Kho báu ở đâu ta?',robot:'Bíp bíp! Người máy đã sẵn sàng!',
  astro:'Ba, hai, một, phóng!',knight:'Hiệp sĩ có mặt!',racer:'Brừm brừm!',firefighter:'Có cháy ở đâu, có ngay!',...LINES2
};

// Chạm vào mèo ở đâu cũng được, mèo sẽ nhảy lên
app.addEventListener('click',e=>{ // chạm vào bé cũng vui
  const b=e.target.closest('.room .be, .pair .be, .stage .be'); if(b){unlockSfx(); play('whee'); REACT[pick(['hop','spin'])](b); burst(b,8)}
});
app.addEventListener('click',e=>{
  const c=e.target.closest('.meo, .pair svg'); if(!c) return;
  unlockSfx(); cry(c.querySelector('.cho')?'cun':'mimi'); c.classList.remove('vui'); void c.getBoundingClientRect(); c.classList.add('vui'); burst(c,8);
});

// ---------- Mở đầu ----------
function start(){
  document.body.className=''; const of=k=>kidSvg(k,{wear:wearOf(all.kids[k].on)},'bob');
  show('start',`<h1><span>Học tập cùng</span><br>Bắp Gạo</h1><p>Hôm nay ai chơi nào?</p>
    <div class="choose">${['gao','bap'].map(k=>`<button class="who ${k}" data-k="${k}">${of(k)}<b>${KIDS[k].name}</b><small>Lớp ${KIDS[k].grade}</small></button>`).join('')}</div>
    <div class="pair cats">${PETS.map(c=>catSvg(c,{bow:all.kids.gao.on},'bob b2')).join('')}</div>`);
  $('.choose').onclick=e=>{
    const b=e.target.closest('[data-k]'); if(!b) return;
    choose(b.dataset.k); unlock(); play('sparkle'); map(true);
  };
}

// ---------- Bản đồ ----------
// Bảy điểm dừng, điểm cuối là trạm ôn tập. Tính theo phần trăm khung bản đồ, dọc và ngang.
const SEVEN={tall:[[20,87],[69,85],[80,64],[31,61],[19,38],[67,38],[43,18]],wide:[[8,76],[22,38],[36,76],[50,38],[64,76],[78,38],[92,70]],
  tallDeco:[[45,95],[6,70],[95,74],[56,72],[55,50],[94,48],[42,34],[8,20],[80,16],[93,24]],wideDeco:[[2,44],[15,92],[29,20],[43,96],[57,18],[71,94],[86,20],[98,92]]};
const lands=(bg,a,b,edge,road,dash,deco)=>({bg,a,b,edge,road,dash,deco});
const LAND={
  lang:lands('#ffdbe7','#ffcbdc','#ffe8ef','#f3a9bf','#fff6e6','#f7cf9b',cherry),
  pho:lands('#ffe9d2','#ffdcb8','#fff3e3','#eab98a','#fff9ee','#f7cf9b',sea.decos.pho),
  dino:lands('#d3f0d8','#bfe6c4','#e4f7e2','#d9b77e','#fff3d6','#e9c48a',dino.deco),
  castle:lands('#eadfff','#dccdfb','#f6efff','#c3a9f0','#fff4fb','#f3b6d6',castle.deco),
  sea:lands('#c9ecf8','#aee0f1','#def5fb','#7fbcd6','#fff3d6','#e9c48a',sea.decos.sea),
  candy:lands('#ffdcf0','#ffc9e6','#ffeef8','#f09cc8','#fffaf0','#ffb7d9',sweet.decos.candy),
  ice:lands('#dcecfb','#c8e0f7','#eff7ff','#9dbfe3','#ffffff','#b9d4ef',sweet.decos.ice),
  space:lands('#d8d3f7','#c6bff1','#e8e4fd','#9c91dc','#fff6e6','#c9b8f2',space.deco)
};
function curve(p){
  let d=`M${p[0]}`;
  for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c; d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c}`}
  return d;
}
const goal={}; // nơi cần tới lần trước của mỗi bé, để biết nhà nào vừa mở khóa
function map(hello=false){
  const {next,open}=route(state,who), first=!(who in goal), fresh=!first&&goal[who]!==next?.id&&!!next; goal[who]=next?.id;
  const shown=MAPS.find(m=>m.id===state.map), usable=m=>m.places.some(p=>open.has(p.id));
  const beaten=fresh&&shown&&next.map!==shown.id&&next.id===MAPS.find(m=>m.id===next.map).places[0].id?shown:null; // vừa phá đảo
  if(next&&(!shown||!usable(shown)||beaten||first)) state={...state,map:next.map};
  const locked=(x,isMap)=>`${x} chưa mở đâu! ${me()} ${isMap?`phá đảo ${MAPS.find(m=>m.id===next.map).name}`:`làm xong ở ${lower(next.name)}`} trước nha.`;
  const M=MAPS.find(m=>m.id===state.map)??MAPS[0], PLACES=M.places, L=LAND[M.id], spots=SEVEN;
  let here=Math.max(0,PLACES.findIndex(p=>p.id===state.place)), walking=false;
  const count=m=>{const x=m.places.flatMap(missionsAt); return [x.filter(q=>isDone(state,q.id)).length,x.length]};
  const [ok,n]=count(M), left=n-ok, goalHere=PLACES.find(p=>p.id===next?.id);
  const talk=!next?`${me()} phá đảo hết rồi! Thích chỗ nào thì mình chơi lại nha.`:left===0?`${me()} làm xong hết ở đây rồi! Mình qua bản đồ khác nha.`:goalHere?beaten?`Phá đảo ${beaten.name} rồi! ${M.name} mở khóa nè!`:fresh?`Mở khóa ${lower(goalHere.name)} rồi! Mình đi tiếp nào!`:`Mình đi tới ${lower(goalHere.name)} nha!`:`Ở đây còn ${left} nhiệm vụ nữa thôi!`;
  show('map',`<header><button class="round face-btn" id="swap" aria-label="Đổi bạn chơi">${hero()}</button><h2>${me()}</h2>${pateChip()}<button class="round" id="closet" aria-label="Tủ đồ">${ICON.closet}</button>${muteBtn()}</header>
    <nav class="maps">${MAPS.map(m=>{const [a,b]=count(m); return usable(m)?`<button data-m="${m.id}" aria-pressed="${m===M}"><b>${m.name}</b>${a===b?`<small class="full">${ICON.check} Phá đảo</small>`:`<small>Xong ${a}/${b}</small>`}</button>`:`<button class="shut" data-m="${m.id}" aria-disabled="true" aria-pressed="false"><b>${m.name}</b><small>${ICON.lock}</small></button>`}).join('')}</nav>
    <p class="talk" aria-live="polite">${talk}</p><div class="land"></div>`,hello);
  $('.maps [aria-pressed=true]').scrollIntoView({inline:'center',block:'nearest'});
  $('#swap').onclick=start; $('#closet').onclick=()=>{play('pop'); home()};
  $('.maps').onclick=e=>{const b=e.target.closest('[data-m]'); if(b?.classList.contains('shut')) return refuse(MAPS.find(m=>m.id===b.dataset.m).name,true); if(b&&b.dataset.m!==M.id&&!walking){state={...state,map:b.dataset.m}; save(); play('flip'); map()}};
  const refuse=(name,isMap)=>{sayVi($('.talk').textContent=locked(name.replace('\n',' '),isMap)); play('nope'); const s=$('.spot.next'); if(s){s.classList.remove('goi'); void s.offsetWidth; s.classList.add('goi')}};
  const land=$('.land');
  let pts=[], road, stops=[];
  const at=l=>{const q=road.getPointAtLength(l), w=$('.walk',land); w.style.transform=`translate(${q.x}px,${q.y}px)`};
  function draw(){
    const W=land.clientWidth, H=land.clientHeight, wide=W>H*1.15, base=wide?spots.wide:spots.tall, k=Math.min(1.500,Math.max(.72,Math.min(W/360,H/500)));
    pts=base.map(([x,y])=>[x*W/100,y*H/100+18*k]);
    const deco=wide?spots.wideDeco:spots.tallDeco;
    land.innerHTML=`<svg class="ground" width="${W}" height="${H}" aria-hidden="true">
      <rect width="${W}" height="${H}" fill="${L.bg}"/>
      ${[[.1,.75,.4],[.85,.55,.42],[.2,.35,.36],[.8,.1,.4],[.5,1,.36]].map(([x,y,r],i)=>`<ellipse cx="${x*W}" cy="${y*H}" rx="${r*W}" ry="${r*H*.42}" fill="${i%2?L.a:L.b}"/>`).join('')}
      <path d="${curve(pts)}" fill="none" stroke="${L.edge}" stroke-width="${26*k}" stroke-linecap="round" transform="translate(0 ${3*k})"/>
      <path class="road" d="${curve(pts)}" fill="none" stroke="${L.road}" stroke-width="${22*k}" stroke-linecap="round"/>
      <path class="passed" d="${curve(pts)}" fill="none" stroke="#ffd45c" stroke-width="${22*k}" stroke-linecap="round" stroke-dasharray="0 99999"/>
      <path d="${curve(pts)}" fill="none" stroke="${L.dash}" stroke-width="${3*k}" stroke-linecap="round" stroke-dasharray="${2*k} ${11*k}"/>
      ${deco.map(([x,y])=>L.deco(x*W/100,y*H/100,.75*k)).join('')}</svg>
      ${PLACES.map((p,i)=>{const ms=missionsAt(p), n=ms.filter(m=>isDone(state,m.id)).length, soon=!open.has(p.id), sos=p===goalHere&&needy(p);
        return `<button class="spot ${p.boss?'boss ':''}${soon?'soon':sos?'next':ms.length?'beaten':''}" data-i="${i}" style="left:${pts[i][0]}px;top:${pts[i][1]}px;--k:${k}${sos?`;z-index:${20-i}`:''}" ${soon?'aria-disabled="true"':''}>
          ${svg(100,84,LOOKS[p.look])}${sos?`<span class="sos ${pts[i][0]>W*.7?'left':pts[i][0]<W*.3?'right':''}">${catHead(sos.who,'sad')}<span>${sos.sos}</span></span>`:''}<b>${p.name}</b>${soon?`<em class="lock" aria-label="Chưa mở">${ICON.lock}</em>`:ms.length&&n===ms.length?`<em class="won-it"><i>${ICON.check}</i>Xong</em>`:ms.length?`<em class="play">Vào chơi!${ms.length>1?` ${n+1}/${ms.length}`:''}</em>`:`<em class="play free">${canIcon} Kiếm pate</em>`}</button>`}).join('')}
      <div class="walk" style="--k:${k}"><div class="step">${hero()}${pals(PETS)}</div></div>`;
    road=$('.road',land);
    const len=road.getTotalLength(); let from=0;
    stops=pts.map(([x,y],i)=>{ // tìm vị trí của từng nơi trên con đường
      if(i===0) return 0; let best=from,bd=1e9;
      for(let l=from;l<=len;l+=3){const q=road.getPointAtLength(l),d=(q.x-x)**2+(q.y-y)**2; if(d<bd){bd=d;best=l} else if(bd<16&&d>400) break}
      return from=best});
    stops=stops.map((l,i)=>Math.min(len,l+(i?74:88)*k)); // đứng cạnh nhà, không che cửa
    const to=goalHere?stops[PLACES.indexOf(goalHere)]:len; if(goalHere!==PLACES[0]) $('.passed',land).setAttribute('stroke-dasharray',`${to} 99999`); // đoạn đường đã đi tô vàng
    at(stops[here]);
  }
  draw(); onSize=()=>{if(!walking) draw()}; idle('.step svg+svg');
  if(fresh&&goalHere) later(()=>{const s=$('.spot.next'); if(!s) return; play(beaten?'win':'sparkle'); if(beaten) rain('confetti',70); burst(s,18); s.classList.add('goi'); sayVi(talk)},500);
  land.addEventListener('click',e=>{
    const b=e.target.closest('.spot'); if(!b||walking) return;
    const i=+b.dataset.i, p=PLACES[i], talkEl=$('.talk');
    if(b.classList.contains('soon')) return refuse(p.name);
    const go=()=>{state={...state,place:p.id}; save(); brief(p)};
    if(i===here||calm.matches) return go();
    walking=true; talkEl.textContent=`Mình đi tới ${lower(p.name)} nào!`;
    const w=$('.walk',land), a=stops[here], z=stops[i], ms=Math.min(2600,Math.max(700,Math.abs(z-a)*4)), t0=performance.now();
    w.classList.add('go'); w.classList.toggle('back',pts[i][0]<pts[here][0]);
    let lastStep=0;
    const arrive=()=>{if(!w.isConnected) return; w.classList.remove('go'); go()};
    const frame=t=>{
      if(!w.isConnected) return;
      const u=Math.min(1,Math.max(0,(t-t0)/ms)); at(a+(z-a)*(u<.5?2*u*u:1-(2-2*u)**2/2));
      if(t-lastStep>230){play('step'); lastStep=t}
      if(u<1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame); later(arrive,ms+80);
  });
}

// ---------- Giao nhiệm vụ ----------
function brief(p){
  if(p.topic==='review') return garden(p);
  const ms=missionsAt(p), topic=topicOf(p), sos=needy(p), ask=sos?.ask??`Ở đây mình làm xong hết rồi. ${me()} muốn chơi lại cho vui không?`;
  show('brief',`<header><button class="round" id="back" aria-label="Ra bản đồ">${ICON.close}</button><h2>${p.name.replace('\n',' ')}</h2>${muteBtn()}</header>
    <div class="ask">${pals([sos?.who??ms[0].info.who],{mood:sos?'sad':'happy'},()=>'bob')}<p class="bubble">${ask}</p></div>
    <div class="list">${ms.map((m,i)=>{const done=isDone(state,m.id), wait=!done&&m.info!==sos;
      return `<button class="mission-btn ${done?'done':''}" data-r="${i}" ${wait?'disabled':''}><b>${m.info.title}</b><small>${topic.kind==='math'?'10 câu toán':topic.kind==='mix'?'10 câu trộn':m.round.length+' từ'} · ${topic.unit}</small><span>${wait?ICON.lock:done?'Chơi cho vui':giftsLeft(state,who).length?`${ICON.gift} Có quà`:'Bắt đầu'}</span></button>`}).join('')}</div>`);
  $('#back').onclick=()=>map(); if(sos) cry(sos.who); if(small()) later(()=>sayVi(ask),700);
  $('.list').onclick=e=>{const b=e.target.closest('[data-r]'); if(b){play('pop'); mission(ms[+b.dataset.r])}};
}

function garden(p){
  const pool=learned(state,TOPICS.filter(t=>t.kid===who&&t.kind==='words')), ok=pool.length>=5;
  const info=Object.fromEntries(Object.entries(REVIEW).map(([k,v])=>[k,typeof v==='string'?v.replaceAll('Gạo',me()):v]));
  const ask=ok?info.ask:`Meo! Pate giấu kỹ lắm. ${me()} làm một nhiệm vụ học từ ở chỗ khác trước, rồi mình quay lại tìm nha.`;
  show('brief',`<header><button class="round" id="back" aria-label="Ra bản đồ">${ICON.close}</button><h2>${p.name}</h2>${pateChip()}${muteBtn()}</header>
    <div class="ask">${pals(['vang'],{},()=>'bob')}<p class="bubble">${ask}</p></div>
    <div class="list"><button class="mission-btn" ${ok?'':'disabled'}><b>${info.title}</b><small>Ôn 5 từ đã học</small><span>${ok?canIcon+' Gấp đôi':'Chưa mở'}</span></button></div>`);
  $('#back').onclick=()=>map(); if(small()) later(()=>sayVi(ask),500);
  $('.mission-btn').onclick=()=>{play('pop'); const uniq=[...new Map(pool.map(w=>[w.en,w])).values()];
    mission({id:null,topic:{scene:'garden',words:uniq},info,round:pickReview(state,[{words:uniq}])})};
}

// ---------- Nhiệm vụ ----------
const PRANK={scratch:'cào một phát',slap:'tát cái bốp',butt:'hích mông',tail:'vụt đuôi',toot:'xì hơi cái bủm',bite:'gặm mất một miếng'};
let turn=0, deck=[]; // bốc hết các trò rồi mới lặp lại
function mission(m){
  const {topic,info,round}=m, mix=topic.kind==='mix', math=topic.kind==='math'||mix, total=round.length*2, misses={}, helped=new Set();
  let done=0, streak=0;
  show('mission',`<header><button class="round" id="back" aria-label="Nghỉ chơi">${ICON.close}</button>
      <div class="bar" role="progressbar" aria-label="Tiến độ nhiệm vụ" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0"><i></i></div>${pateChip()}${muteBtn()}</header>
    <div class="stage">${SCENES[topic.scene](round,{...outfit(),kid:who,who:info.who??'vang'})}<p class="talk" aria-live="polite"></p></div><div class="task"></div>`);
  const task=$('.task'), talk=$('.talk'), hop=$('.pal'), mood=m=>{$('.mood').innerHTML=cat(info.who??'vang',{mood:m,bow:outfit().bow})};
  $('#back').onclick=()=>{hush(); quit.showModal()};
  preload([...math?[]:round.flatMap(w=>info.review?[w.en]:[w.en,w.ex]),...PRAISE,YAY,ALMOST]);
  const base=()=>done<round.length?'sad':'happy';
  const act=(cls,m,ms)=>{mood(m); hop.classList.remove('hop','tilt','spin'); void hop.getBoundingClientRect(); hop.classList.add(cls); REACT[cls]($('.stage .be')); later(()=>{mood(base()); hop.classList.remove(cls)},ms)};
  const settle=()=>{dropTimers(); fx.querySelectorAll('.prank,.beg').forEach(x=>x.remove()); hop.classList.remove('hop','tilt','spin'); mood(base())}; // dọn câu trước rồi mới sang câu mới
  const advance=(word,s)=>{
    const t=$(`.thing[data-i="${round.indexOf(word)}"]`); t.classList.remove('s0','s1'); t.classList.add('s'+s);
    done++; $('.bar i').style.width=done/total*100+'%'; $('.bar').setAttribute('aria-valuenow',done);
    if(done===total) $('.scene').classList.add('saved');
  };
  // Lúc nào cũng nhờ mèo được, nhờ mấy lần cũng được, mỗi lần tốn 1 hộp pate. Bạn nào đang gặp nạn thì chưa giúp được.
  const cats=PETS.filter(c=>c!==info.who), we=cats.length>2?'3 bạn':cats.includes('vang')?cats.map(c=>SELF[c]).join(' và '):'hai bạn Mimi';
  const helpBtn=()=>`<button class="btn help" id="help">${cats.map(c=>catHead(c)).join('')}<span>Nhờ ${we}</span><em>${canIcon}${HELP}</em></button>`;
  // Hỏi lại trước khi trừ pate, vì các bé hay bấm liên tục. Đồng ý rồi mới gọi go().
  const askCats=(key,go,stuck)=>{
    if(state.pate<HELP){
      const c=pick(cats), h=$('#help'); play('nope'); sayVi(talk.textContent=`Pate của ${SELF[c]} đâu?`);
      h.classList.remove('nope'); void h.offsetWidth; h.classList.add('nope');
      fx.querySelectorAll('.beg').forEach(x=>x.remove());
      const r=h.getBoundingClientRect(), d=document.createElement('div'); d.className='beg';
      d.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+6}px`; d.innerHTML=`<p>Pate của ${SELF[c]} đâu?</p>${catSvg(c,{mood:'sad',bow:outfit().bow})}`;
      fx.append(d); setTimeout(()=>d.remove(),2300); return;
    }
    const c=cats[turn%cats.length], text=stuck?`Câu này khó ha! ${me()} có muốn nhờ ${SELF[c]} giúp không? Tốn ${HELP} hộp pate đó.`:`${SELF[c]} giúp thì tốn ${HELP} hộp pate đó. ${me()} chịu không?`, openedAt=Date.now();
    $('.pay-pet',pay).innerHTML=catSvg(c,{mood:'think',bow:outfit().bow}); $('p',pay).textContent=text; $('small',pay).textContent=`${me()} đang có ${state.pate} hộp`;
    $('[data-pay=yes]',pay).innerHTML=`${canIcon} Nhờ ${SELF[c]}`; hush(); cry(c); pay.showModal(); if(small()) sayVi(text);
    pay.onclick=e=>{
      const a=e.target.closest('[data-pay]')?.dataset.pay; if(!a||Date.now()-openedAt<700) return; // bấm dồn dập thì chưa tính
      hush(); pay.close(); if(a==='yes'){spend(key); go()} else{talk.textContent=`Giỏi quá! ${me()} tự làm nè!`; act('hop','yay',1000)}
    };
  };
  // Sai 2 lần thì hỏi có muốn nhờ không. Hết pate thì gợi ý miễn phí.
  const offer=(key,go,free)=>state.pate<HELP?free():askCats(key,go,true);
  const spend=key=>{
    state={...state,pate:state.pate-HELP}; save(); $('.pate').outerHTML=pateChip(); $('.pate').classList.add('bump');
    helped.add(key); cry(cats[turn%cats.length]);
  };
  // Mèo nhảy vào quậy đáp án sai: cào, tát, hích mông hoặc vụt đuôi
  const prank=targets=>{
    const acts=targets.map((b,i)=>{
      deck=deck.length?deck:shuffle(Object.keys(PRANK)); const kind=deck.pop(), who=cats[turn++%cats.length];
      b.disabled=true;
      if(calm.matches){b.classList.add('out'); return `${NAME[who]} ${PRANK[kind]}`}
      later(()=>{
        const r=b.getBoundingClientRect(), h=Math.min(170,Math.max(104,r.height*1.9)), d=document.createElement('div');
        d.className='prank '+kind; d.style.cssText=`left:${Math.max(4,r.left-h*.16)}px;top:${r.bottom-h+6}px;height:${h}px`;
        d.innerHTML=kind==='butt'||kind==='toot'?catBack(who)+(kind==='toot'?'<i class="khoi"></i><i class="khoi"></i><i class="khoi"></i>':''):catSvg(who,{mood:'yay',bow:outfit().bow}); fx.append(d); setTimeout(()=>d.remove(),1700);
        later(()=>{play(kind); b.classList.add('hit','hit-'+kind); burst(b,6)},520);
      },i*900);
      return `${NAME[who]} ${PRANK[kind]}`;
    });
    talk.textContent=acts.length?acts.map((t,i)=>i&&cats.length===1?t.slice(NAME[cats[0]].length+1):t).join(', ')+'!':`${we} chỉ chữ cho ${me()} nè!`;
  };
  const cheer=el=>{
    streak++; burst(el);
    if(streak%3===0){play('combo'); rain('petal',26); act('spin','yay',1300); talk.textContent=`${streak} câu liền luôn! ${me()} siêu quá!`}
    else{play('right'); act('hop','yay',1200); talk.textContent=pick([`Đúng rồi! ${me()} giỏi quá!`,'Chính xác luôn!',`Hay quá ${me()} ơi!`,'Tuyệt vời!'])}
  };

  // Bước 1: xem thẻ
  function cards(i){
    if(i===round.length) return quiz();
    settle();
    hold(350);
    const w=round[i]; let flipped=false;
    app.classList.add('cards'); talk.textContent='';
    task.innerHTML=`<p class="step">Từ mới ${i+1}/${round.length}</p>
      <div class="card" aria-live="polite"><div class="face front"><img src="img/${w.img}" alt=""><b lang="en">${w.en}</b></div>
      <div class="face backside"><img src="img/${w.img}" alt=""><b>${w.vi}</b><p lang="en">${w.ex}</p><small>${w.exVi}</small></div></div>
      <div class="row"><button class="btn" id="hear">${ICON.sound} Nghe</button><button class="btn main" id="next">Lật thẻ</button></div>`;
    const flip=()=>{
      const c=$('.card'); play('flip'); c.classList.toggle('flip');
      if(!flipped){flipped=true; hold(500); $('#next').textContent=i+1<round.length?'Từ tiếp theo':'Làm nhiệm vụ!'; later(()=>say(...read1(w.vi),w.ex),450)}
    };
    $('.card').onclick=flip; $('#next').onclick=()=>{if(!early()) flipped?cards(i+1):flip()};
    $('#hear').onclick=()=>say($('.card').classList.contains('flip')?w.ex:w.en);
    onKey=e=>{if(e.key===' '&&e.target===document.body){e.preventDefault(); $('#next').click()}};
    later(()=>say(w.en),350);
  }

  // Một câu chọn đáp án, dùng chung cho từ vựng và toán. Sai lần 1 thì tự chọn lại, lần 2 thì hỏi có nhờ giúp không, lần 3 mới xem đáp án. right() trả về lời đọc khi đúng, wrong() trả về [chữ, lời đọc] khi nhầm.
  function pose({kind,view,opts,good:at,key,voice,right,wrong,next}){
    settle(); let locked=false, tries=0; hold(400); current={key,good:at}; later(()=>gag($('.pal .meo')),9000);
    task.innerHTML=`<div class="q ${kind}">${view}</div><div class="opts ${kind} n${opts.length}">${opts.map((o,i)=>`<button data-i="${i}"><kbd>${i+1}</kbd>${o}</button>`).join('')}</div><div class="after">${helpBtn()}</div>`;
    if(voice.length){later(()=>say(...voice),400); const h=$('#hear'); if(h) h.onclick=()=>say(...voice)}
    const buttons=$$('.opts button'), good=buttons[at];
    const bad=()=>buttons.filter(x=>x!==good&&!x.disabled);
    const aid=()=>{prank(shuffle(bad()).slice(0,1)); if(!bad().length) $('#help').remove()}; // chỉ còn đáp án đúng thì thôi nhờ
    $('#help').addEventListener('click',()=>{if(!locked&&!early()) askCats(key,aid)});
    const answer=b=>{
      if(locked||early()||!b||b.disabled) return; locked=true;
      if(b!==good&&++tries<3&&bad().length>1){
        streak=0; if(tries===1) misses[key]=(misses[key]??0)+1; b.classList.add('miss'); play('wrong'); act('tilt','think',1300);
        const text=tries===1?'Chưa đúng rồi. Nghĩ kỹ rồi chọn lại nha!':'Vẫn chưa đúng rồi!'; talk.textContent=text; later(()=>say(ALMOST,...read1(text),...tries===1&&kind!=='math'?voice:[]),400);
        thenGo(()=>{b.classList.remove('miss'); locked=false; if(tries===2) offer(key,aid,()=>{shuffle(bad())[0].disabled=true; sayVi(talk.textContent='Gợi ý nè: bớt một đáp án sai rồi đó!')})},tries===1?1100:1700); return;
      }
      buttons.forEach(x=>x.disabled=true); good.classList.add('good');
      if(b===good){cheer(good); const lines=tries>1?wrong()[1]:right(), count=lines.reduce((n,x)=>n+(x.sum?.length??1),0), // sai 2 lần rồi mới đúng thì cuối bài gặp lại
        wow=streak%3===0; later(()=>say(...lines,...wow?[pick(PRAISE)]:[]),650); thenGo(next,(wow?3700:2400)+Math.max(0,count-1)*700); return}
      streak=0; if(tries<2) misses[key]=(misses[key]??0)+1; b.classList.add('miss'); play('wrong'); act('tilt','think',1600);
      const [text,lines]=wrong(); talk.textContent=text; later(()=>say(ALMOST,...lines),450);
      $('.after').innerHTML='<button class="btn main" id="go">Tớ nhớ rồi</button>'; $('#go').onclick=next;
    };
    $('.opts').onclick=e=>answer(e.target.closest('button'));
    onKey=e=>{if(/^[1-4]$/.test(e.key)) answer(buttons[e.key-1])};
  }
  const hear=(label='')=>`<button class="btn hear" id="hear" aria-label="Nghe lại">${ICON.sound}${label&&`<span>${label}</span>`}</button>`;

  // Bước 2: trắc nghiệm
  const picture=w=>`<img src="img/${w.img}" alt="${w.vi}">${w.hint?`<small>${w.vi}</small>`:''}`;
  const askWord=(q,queue,next,step,key=q.word.en)=>{
      const {word:w,kind}=q, sentence=kind==='sent'||kind==='fill', byPic=kind==='listen'||kind==='read'||kind==='sent', text=`Gần được rồi! Đây là ${w.en}, nghĩa là ${w.vi}.`;
      pose({kind,key,next,good:q.options.indexOf(w),voice:kind==='pic'||kind==='fill'?[]:[kind==='sent'?w.ex:w.en],
        view:kind==='pic'?`<img src="img/${w.img}" alt="">${w.hint?`<small>${w.vi}</small>`:''}<p><b lang="en">What's this?</b> Đây là gì?</p>`
          :kind==='listen'?`${hear('Nghe lại')}<p>Nghe rồi chọn hình nhé!</p>`
          :kind==='sent'?`${hear('Nghe cả câu')}<p>Câu này nói về hình nào?</p>`
          :kind==='fill'?`<p class="fill" lang="en">${w.ex.replace(new RegExp('\\b'+w.en,'i'),'<i></i>')}</p><p>${w.exVi}</p>`:`<div class="word"><b lang="en">${w.en}</b>${hear()}</div><p>${kind==='read'?'Hình nào đúng nè?':'Từ này nghĩa là gì?'}</p>`,
        opts:q.options.map(o=>byPic?picture(o):kind==='pic'||kind==='fill'?`<span lang="en">${o.en}</span>`:o.vi),
        right:()=>{step(w); return [sentence?w.ex:w.en]},
        wrong:()=>{if(q.retry) step(w); else queue.push(retryQuestion(q)); return [text,[...read1(w.vi),sentence?w.ex:w.en]]}});
  };
  function quiz(){
    app.classList.remove('cards'); talk.textContent=info.step1+' nào!';
    const queue=makeQuiz(round,topic.words,Math.random,KIDS[who].grade);
    const ask=()=>{const q=queue.shift(); if(!q) return spell(); askWord(q,queue,ask,w=>advance(w,1))};
    ask();
  }

  // Nhiệm vụ toán: 10 câu, mỗi câu xong thì một món đồ trong cảnh nhúc nhích
  const keys=[];
  const sum=clips=>clips.length?[{sum:phrases(clips)}]:[], warmUp=list=>list.forEach(q=>warm([...phrases(q.say),...phrases(q.after)]));
  const askMath=(q,queue,next,move)=>pose({kind:'math',key:q.no,next,good:q.options.indexOf(q.answer),voice:[...read1(q.vi).map(x=>({...x,rate:.97})),...sum(q.say)],
    view:`<div class="m-ask"><p>${q.vi}</p>${hear()}</div>${mathView(q)}`,opts:q.options.map(o=>optView(q,o)),
    right:()=>{move(); return sum(q.after)},
    wrong:()=>{if(q.retry) move(); else queue.push({...q,retry:true,options:shuffle([q.answer,shuffle(q.options.filter(o=>o!==q.answer))[0]])}); return ['Gần được rồi! '+q.why,sum(q.after)]}});
  function sums(){
    talk.textContent=info.step1+' nào!';
    const queue=(mix?makeBoss(topic,Math.random,KIDS[who].grade):makeMath(info.math)).map((q,i)=>({...q,no:'câu '+i})); keys.push(...queue.map(q=>q.no)); warmUp(queue.filter(q=>!q.word));
    const move=()=>{advance(round[done%round.length],done<round.length?1:2); if(done===round.length) later(()=>{talk.textContent=info.step2+' nào!'},1500)};
    const ask=()=>{
      const q=queue.shift(); if(!q) return finish();
      if(q.word) askWord(q,queue,ask,move,q.no); else askMath(q,queue,ask,move);
    };
    ask();
  }

  // Bước 3: ghép chữ. Bấm chữ nào là chữ đó vào ô, đủ chữ mới chấm, nên bấm bừa không qua được.
  // Sai thì giữ chữ đúng và sửa chữ sai. Lần 2 thì mất pate của từ đó và hỏi có nhờ giúp không, lần 3 thì xem đáp án, cuối bài ghép lại một lần.
  function spell(){
    talk.textContent=info.step2+' nào!'; streak=0;
    const queue=shuffle(round).map(w=>({w,retry:false})); let first=true;
    const ask=()=>{
      settle();
      const item=queue.shift(); if(!item) return finish();
      const {w,retry}=item, letters=unitsOf(w.en), chunks=letters.length<w.en.replace(/ /g,'').length, tiles=makeTiles(w.en,Math.random,KIDS[who].grade,round), put=letters.map(()=>null), fixed=new Set();
      let busy=false, wrong=0; hold(400); current={key:w.en,letters}; later(()=>gag($('.pal .meo')),12000);
      task.innerHTML=`<div class="q spell ${chunks||w.vi.length>9?'phrase':''}"><img src="img/${w.img}" alt=""><div class="word"><b>${w.vi}</b><button class="btn hear" id="hear" aria-label="Nghe từ này">${ICON.sound}</button></div></div>
        <div class="slots ${chunks?'words':letters.length>7?'long':''}" aria-label="Ô ghép chữ">${chunks?letters.map(()=>'<i></i>').join(''):[...w.en].map(c=>c===' '?'<u></u>':'<i></i>').join('')}</div>
        <div class="tiles">${tiles.map(c=>`<button lang="en">${c}</button>`).join('')}</div><div class="after">${helpBtn()}</div>`;
      if(retry) talk.textContent='Ghép lại từ này nha!';
      $('#hear').onclick=()=>say(w.en); later(()=>say(w.en),400);
      const slots=$$('.slots i'), btns=$$('.tiles button');
      const mark=()=>slots.forEach((x,i)=>{x.className=fixed.has(i)?'on dung':put[i]?'on':i===put.indexOf(null)?'now':''}); mark();
      const far=(a,b)=>{const p=a.getBoundingClientRect(), q=b.getBoundingClientRect(); return [p.x-q.x+(p.width-q.width)/2,p.y-q.y]};
      const back=i=>{ // chữ rơi lộn nhào về chỗ cũ
        const b=put[i]; if(!b||fixed.has(i)) return; const [x,y]=far(slots[i],b);
        move(b,[`translate(${x}px,${y}px)`,`translate(${x*.6}px,${y-34}px) rotate(160deg)`,'rotate(360deg)','translateY(-9px) rotate(360deg)','rotate(360deg)'],560);
        b.disabled=false; put[i]=null; slots[i].textContent=''; mark();
      };
      const lit=()=>$('.tiles .hint');
      const aid=()=>{
        put.forEach((b,i)=>b&&b.textContent!==letters[i]&&back(i)); // gỡ chữ sai rồi mới chỉ chữ tiếp theo
        const need=letters.filter((_,i)=>!put[i]), next=need[0];
        prank(btns.filter(x=>{if(x.disabled) return false; const k=need.indexOf(x.textContent); if(k<0) return true; need.splice(k,1); return false}).slice(0,1));
        btns.find(x=>!x.disabled&&x.textContent===next)?.classList.add('hint');
      };
      $('#help').addEventListener('click',()=>{
        if(busy||early()) return; if(lit()){talk.textContent=`Chữ đang sáng nè ${me()}!`; return}
        askCats(w.en,aid);
      });
      const win=()=>{
        advance(w,2); $('.slots').classList.add('full'); slots.forEach((x,i)=>move(x,['none','translateY(-24px) rotate(12deg)','translateY(0) scale(1.12,.86)','none'],480,{delay:i*70})); later(()=>cheer($('.slots')),200); later(()=>say(w.en,pick(PRAISE)),700); thenGo(ask,3700);
      };
      const check=()=>{
        const ok=put.map((b,i)=>b.textContent===letters[i]), n=ok.filter(Boolean).length;
        if(n===ok.length) return win();
        wrong++; streak=0; play('wrong'); act('tilt','think',1600);
        slots.forEach((x,i)=>x.classList.add(ok[i]?'dung':'sai'));
        if(wrong===2) misses[w.en]=(misses[w.en]??0)+1;
        if(wrong<3){
          const text=n?`Đúng ${n} ${chunks?'từ':'chữ'} rồi! Nghe lại rồi sửa ${chunks?'từ':'chữ'} đỏ nha.`:'Gần được rồi! Nghe lại rồi ghép lại nha.';
          talk.textContent=text; later(()=>say(...read1(text),w.en),500);
          later(()=>{play('drop'); ok.forEach((good,i)=>good?fixed.add(i):back(i)); busy=false; mark()},1500);
          if(wrong===2) thenGo(()=>offer(w.en,aid,()=>{slots.forEach((x,i)=>x.dataset.c=letters[i]); sayVi(talk.textContent='Gợi ý nè: nhìn chữ mờ rồi ghép theo nha!')}),2600);
          return;
        }
        const text=`Nhìn kỹ nè: ${w.en}!${retry?'':' Lát nữa mình ghép lại nha.'}`; talk.textContent=text;
        later(()=>{slots.forEach((x,i)=>{x.textContent=letters[i]; x.className='on dung'}); say(ALMOST,w.en,w.en)},900);
        btns.forEach(x=>x.disabled=true);
        later(()=>{$('.after').innerHTML='<button class="btn main" id="go">Tớ nhớ rồi</button>'; $('#go').onclick=()=>{if(retry) advance(w,2); else queue.push({w,retry:true}); ask()}},1800);
      };
      const tap=b=>{
        const i=put.indexOf(null); if(!b||b.disabled||busy||i<0||early()) return;
        const h=lit(); if(h&&b!==h){b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return}
        h?.classList.remove('hint'); play('pop',i); const [x,y]=far(b,slots[i]); b.disabled=true; put[i]=b; slots[i].textContent=b.textContent; mark();
        move(slots[i],[`translate(${x}px,${y}px) rotate(${Math.random()*60-30}deg)`,'translateY(-10px) scale(1.15)','none'],300);
        if(first){first=false; talk.textContent='Bấm nhầm thì chạm vào ô để gỡ chữ ra nha!'}
        if(!put.includes(null)){busy=true; later(check,350)}
      };
      const undo=i=>{if(!busy&&put[i]&&!fixed.has(i)){play('flip'); back(i)}};
      $('.tiles').onclick=e=>tap(e.target.closest('button'));
      $('.slots').onclick=e=>undo(slots.indexOf(e.target.closest('i')));
      onKey=e=>{const k=e.key.toLowerCase(); if(k==='backspace'){e.preventDefault(); undo(put.findLastIndex((b,i)=>b&&!fixed.has(i)))} else if(/^[a-z]$/.test(k)) tap(btns.find(b=>!b.disabled&&b.textContent.toLowerCase()===k))};
    };
    ask();
  }

  function finish(){
    const gift=m.id?pickGift(state,who,m.id):null, pate=earnPate(math?keys:round.map(w=>w.en),misses,helped,info.review?2:math&&!mix?.5:1);
    state={...finishRound(state,m,misses,gift),pate:Math.min(999,state.pate+pate)}; save();
    celebrate(m,gift,pate);
  }
  math?sums():info.review?quiz():cards(0);
}
quit.addEventListener('click',e=>{const a=e.target.dataset?.quit; if(a){quit.close(); if(a==='leave') map()}});

// ---------- Ăn mừng và mở quà ----------
function celebrate({info,topic,round},gift,pate){
  show('party',`<h2>Xong nhiệm vụ!</h2><div class="pair">${hero({mood:'yay'},'dance')}${pals(info.who?[info.who]:PETS,{mood:'yay'},()=>'dance d2')}</div>
    <p class="bubble">${info.done}</p><p class="won">${canIcon} Được ${pate} hộp pate!</p>${topic.kind==='math'?`<p class="solved">Giải xong 10 câu toán!</p>`:topic.kind==='mix'?`<p class="solved">Qua trạm ôn tập rồi!</p>`:`<ul class="learned">${round.map(w=>`<li><img src="img/${w.img}" alt=""><b lang="en">${w.en}</b></li>`).join('')}</ul>`}
    <button class="btn main big">${gift?ICON.gift+' Mở quà':'Ra bản đồ'}</button>`);
  play('win'); later(()=>say(YAY),500); rain('confetti',70); later(()=>cry(info.who??'mimi'),2400);
  $('.btn').onclick=()=>gift?boxes(gift):map();
}
const TRY={outfit:'Mặc thử luôn',head:'Đội thử luôn',neck:'Đeo thử luôn',hand:'Cầm thử luôn',pet:'Mặc cho bạn ấy',room:'Đặt vào phòng'};
function boxes(gift){
  show('gift',`<h2>${me()} chọn một hộp nhé!</h2><div class="boxes">${[['#ff6f9c','#ffe08a'],['#a693ea','#ffd3e2'],['#ffb45e','#ff5f8f']].map((c,i)=>`<button aria-label="Hộp quà ${i+1}">${box(c)}</button>`).join('')}</div><div class="after"></div>`);
  let opened=false;
  $('.boxes').onclick=e=>{
    const b=e.target.closest('button'); if(!b||opened) return; opened=true;
    play('sparkle'); b.classList.add('open'); $$('.boxes button').forEach(x=>{if(x!==b) x.classList.add('gone')});
    later(()=>{
      burst(b,18); $('h2').textContent=gift.name+'!';
      $('.boxes').innerHTML=`<div class="prize">${wearIcon(gift.id)}</div>`;
      $('.after').innerHTML=`<button class="btn main big" id="use">${TRY[gift.slot]}</button><button class="btn" id="keep">Ra bản đồ</button>`;
      $('#use').onclick=()=>{state={...state,on:toggle(state.on,gift.id)}; save(); home(gift.slot)};
      $('#keep').onclick=()=>map();
    },750);
  };
}

// ---------- Phòng và tủ đồ ----------
const DRAWERS=[['outfit','Quần áo'],['head','Trên đầu'],['neck','Đeo cổ'],['hand','Cầm tay'],['pet','Mèo và Cún'],['room','Phòng']];
function home(fresh){
  const mine=ownedBy(who), inDrawer=d=>mine.filter(g=>g.slot===d);
  let tab=fresh??'outfit';
  show('home',`<header><button class="round" id="back" aria-label="Ra bản đồ">${ICON.close}</button><h2>Phòng của ${me()}</h2>${pateChip()}${muteBtn()}</header><div class="view"></div>
    <div class="closet"><nav class="tabs">${DRAWERS.map(([d,t])=>`<button data-d="${d}">${t}</button>`).join('')}</nav>
    <div class="rail"></div><p class="talk" aria-live="polite"></p>
    <button class="btn main" id="out">Ra bản đồ</button></div>`);
  const draw=()=>{$('.view').innerHTML=room(who,{...outfit(),on:state.on})};
  const fill=()=>{
    $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===tab));
    const list=inDrawer(tab), have=list.filter(g=>state.items.includes(g.id));
    $('.rail').innerHTML=[...have,...list.filter(g=>!have.includes(g))].map(g=>have.includes(g)?`<button class="thingy" data-id="${g.id}" aria-pressed="${state.on.includes(g.id)}">${wearIcon(g.id)}<b>${g.name}</b></button>`
      :`<div class="thingy none">${wearIcon(g.id)}<b>Chưa mở</b></div>`).join('');
    $$('.rail [aria-pressed=true]').at(-1)?.scrollIntoView({block:'nearest'});
    $('.talk').textContent=have.length<list.length?`Còn ${list.length-have.length} món nữa. Làm nhiệm vụ để mở nha!`:'Mở hết ngăn này rồi. Giỏi quá!';
  };
  draw(); fill(); idle('.room .meo');
  if(fresh) later(()=>{play('right'); burst($('.view'),18)},250);
  $('#back').onclick=$('#out').onclick=()=>map();
  $('.tabs').onclick=e=>{const b=e.target.closest('[data-d]'); if(b){tab=b.dataset.d; play('flip'); fill(); $('.rail').scrollTop=0}};
  $('.rail').onclick=e=>{
    const b=e.target.closest('[data-id]'); if(!b) return; const id=b.dataset.id, has=state.on.includes(id);
    state={...state,on:toggle(state.on,id)}; save(); play(has?'flip':'sparkle'); draw();
    $$('.rail [data-id]').forEach(x=>x.setAttribute('aria-pressed',state.on.includes(x.dataset.id))); if(!has){
      burst($('.view'),10); const g=mine.find(x=>x.id===id);
      if(g.slot==='pet') $$('.room .meo').forEach(x=>gag(x)); else if(g.slot!=='room') REACT.spin($('.room .be'));
      if(LINES[id]) sayVi($('.talk').textContent=LINES[id]);
    }
  };
}

start();
