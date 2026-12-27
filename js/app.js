import {TOPICS,PLACES,GIFTS,REVIEW,HELP,PRAISE,YAY,ALMOST} from './words.js';
import {splitRounds,makeQuiz,retryQuestion,makeTiles,hasGift,pickGift,finishRound,normalize,isDone,shuffle,learned,pickReview,earnPate} from './core.js';
import {gaoSvg,cat,catSvg,catBack,catHead,canIcon,svg,scenes,room,giftIcon,box,place,cherry} from './art.js';
import {unlock,unlockSfx,play,say,sayVi,hush,preload,setSfx} from './sound.js';

const KEY='be-gao-v1', app=document.getElementById('app'), fx=document.getElementById('fx'), quit=document.getElementById('quit');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const $=(s,r=app)=>r.querySelector(s), $$=(s,r=app)=>[...r.querySelectorAll(s)];
const pick=a=>a[Math.floor(Math.random()*a.length)];

let state;
try{state=normalize(JSON.parse(localStorage.getItem(KEY)))}catch{state=normalize(null)}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
setSfx(state.sfx);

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
addEventListener('keydown',e=>{if(!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!quit.open) onKey?.(e)});
addEventListener('resize',()=>onSize?.());

const outfit=()=>({dress:state.on.includes('princess')?'princess':null,bow:state.on.includes('bow'),lamp:state.on.includes('heartlamp'),bed:state.on.includes('catbed')});
const NAME={vang:'Vàng',mimi:'Mimi'};
const needy=p=>{const r=roundsOf(p), t=TOPICS.find(t=>t.id===p.topic); return t?.missions.find((m,i)=>!isDone(state,r[i]))}; // nhiệm vụ đầu tiên chưa làm
const BOTH=['vang','mimi'], pals=(cats,o,cls=()=>'')=>cats.map((c,i)=>catSvg(c,{...o,bow:outfit().bow},cls(i))).join('');
const pateChip=()=>`<span class="pate" aria-label="${state.pate} hộp pate">${canIcon}<b>${state.pate}</b></span>`;
const ICON={
  sound:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.500q3 3.500 0 7M18.500 6q5 6 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  mute:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  gift:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18v4H3zM5 13h14v8H5z" fill="currentColor"/><path d="M12 8v13M12 8C6 8 7 2 12 7c5-5 6 1 0 1z" fill="none" stroke="#fff" stroke-width="1.800"/></svg>'
};
const muteBtn=()=>`<button class="round" id="mute" aria-pressed="${!state.sfx}" aria-label="${state.sfx?'Tắt hiệu ứng âm thanh':'Bật hiệu ứng âm thanh'}">${state.sfx?ICON.sound:ICON.mute}</button>`;
app.addEventListener('click',e=>{
  if(!e.target.closest('#mute')) return;
  state={...state,sfx:!state.sfx}; setSfx(state.sfx); save(); $('#mute').outerHTML=muteBtn(); play('pop');
});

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

// Chạm vào mèo ở đâu cũng được, mèo sẽ nhảy lên
app.addEventListener('click',e=>{
  const c=e.target.closest('.meo, .pair svg'); if(!c) return;
  unlockSfx(); play('meow'); c.classList.remove('vui'); void c.getBoundingClientRect(); c.classList.add('vui'); burst(c,8);
});

// ---------- Mở đầu ----------
function start(){
  show('start',`
    <h1>Cùng Gạo<br><span>học Tiếng Anh</span></h1>
    <div class="pair">${pals(['vang'],{},()=>'bob b2')}${gaoSvg({dress:outfit().dress},'bob')}${pals(['mimi'],{},()=>'bob b2')}</div>
    <form><p>Mimi và Vàng đang chờ Gạo nè!</p>
    <button class="btn main big">Chơi nào!</button></form>`);
  $('form').addEventListener('submit',e=>{
    e.preventDefault(); unlock();
    play('sparkle'); map(true);
  });
}

// ---------- Bản đồ ----------
const TALL=[[20,87],[66,90],[82,71],[47,67],[17,55],[50,46],[82,48],[81,27],[47,26],[18,17]];
const WIDE=[[7,76],[17,38],[29,76],[39,36],[50,76],[60,36],[70,76],[79,36],[89,78],[94,36]];
const roundsOf=p=>{const t=TOPICS.find(t=>t.id===p.topic); return t?splitRounds(t.words):[]};
function curve(p){
  let d=`M${p[0]}`;
  for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c; d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c}`}
  return d;
}
function map(hello=false){
  let here=Math.max(0,PLACES.findIndex(p=>p.id===state.place)), walking=false;
  const open=PLACES.filter(p=>p.topic), all=open.flatMap(roundsOf), left=all.filter(r=>!isDone(state,r)).length;
  const talk=left===0?'Gạo làm xong hết nhiệm vụ rồi! Các nơi khác sắp mở đó.':left===all.length?'Nghe tiếng meo meo kìa! Mimi và Vàng cần Gạo giúp đó.':`Còn ${left} nhiệm vụ nữa thôi! Mình đi đâu tiếp?`;
  show('map',`<header><h2>Làng của Gạo</h2>${pateChip()}${muteBtn()}</header><p class="talk" aria-live="polite">${talk}</p><div class="land"></div>`,hello);
  const land=$('.land');
  let pts=[], road, stops=[];
  const at=l=>{const q=road.getPointAtLength(l), w=$('.walk',land); w.style.transform=`translate(${q.x}px,${q.y}px)`};
  function draw(){
    const W=land.clientWidth, H=land.clientHeight, base=W>H*1.15?WIDE:TALL, k=Math.min(1.500,Math.max(.72,Math.min(W/360,H/500)));
    pts=base.map(([x,y])=>[x*W/100,y*H/100+18*k]);
    const deco=(base===TALL?[[7,72],[93,87],[30,80],[93,60],[33,57],[66,58],[64,38],[30,36],[6,36],[64,14],[93,13]]:[[2,48],[24,20],[34,92],[45,18],[57,94],[66,20],[76,92],[84,18],[12,94],[98,62]]);
    land.innerHTML=`<svg class="ground" width="${W}" height="${H}" aria-hidden="true">
      <rect width="${W}" height="${H}" fill="#ffdbe7"/>
      ${[[.1,.75,.4],[.85,.55,.42],[.2,.35,.36],[.8,.1,.4],[.5,1,.36]].map(([x,y,r],i)=>`<ellipse cx="${x*W}" cy="${y*H}" rx="${r*W}" ry="${r*H*.42}" fill="${i%2?'#ffcbdc':'#ffe8ef'}"/>`).join('')}
      <path d="${curve(pts)}" fill="none" stroke="#f3a9bf" stroke-width="${26*k}" stroke-linecap="round" transform="translate(0 ${3*k})"/>
      <path class="road" d="${curve(pts)}" fill="none" stroke="#fff6e6" stroke-width="${22*k}" stroke-linecap="round"/>
      <path d="${curve(pts)}" fill="none" stroke="#f7cf9b" stroke-width="${3*k}" stroke-linecap="round" stroke-dasharray="${2*k} ${11*k}"/>
      ${deco.map(([x,y])=>cherry(x*W/100,y*H/100,.75*k)).join('')}</svg>
      ${PLACES.map((p,i)=>{const r=roundsOf(p), n=r.filter(x=>isDone(state,x)).length, soon=!p.topic&&p.id!=='home';
        return `<button class="spot ${soon?'soon':''}" data-i="${i}" style="left:${pts[i][0]}px;top:${pts[i][1]}px;--k:${k}" ${soon?'aria-disabled="true"':''}>
          ${svg(100,84,place[p.look])}${needy(p)?`<span class="sos ${pts[i][0]>W*.6?'left':''}">${catHead(needy(p).who,'sad')}<span>${needy(p).sos}</span></span>`:''}<b>${p.name}</b>${soon?'<em>Sắp mở</em>':r.length?`<em class="hearts" aria-label="Xong ${n} trên ${r.length} nhiệm vụ">${r.map((_,j)=>`<i class="${j<n?'on':''}">${HEART.replace('FILL','currentColor')}</i>`).join('')}</em>`:''}</button>`}).join('')}
      <div class="walk" style="--k:${k}"><div class="step">${gaoSvg({dress:outfit().dress})}${pals(BOTH.filter(c=>!PLACES.some(p=>needy(p)?.who===c)))}</div></div>`;
    road=$('.road',land);
    const L=road.getTotalLength(); let from=0;
    stops=pts.map(([x,y],i)=>{ // tìm vị trí của từng nơi trên con đường
      if(i===0) return 0; let best=from,bd=1e9;
      for(let l=from;l<=L;l+=3){const q=road.getPointAtLength(l),d=(q.x-x)**2+(q.y-y)**2; if(d<bd){bd=d;best=l} else if(bd<16&&d>400) break}
      return from=best});
    stops=stops.map(l=>Math.min(L,l+50*k)); // đứng cạnh nhà, không che cửa
    at(stops[here]);
  }
  draw(); onSize=()=>{if(!walking) draw()};
  land.addEventListener('click',e=>{
    const b=e.target.closest('.spot'); if(!b||walking) return;
    const i=+b.dataset.i, p=PLACES[i], talkEl=$('.talk');
    if(!p.topic&&p.id!=='home'){talkEl.textContent=`${p.name} sắp mở rồi. Mình đi chỗ khác trước nha!`; play('wrong'); return}
    const go=()=>{state={...state,place:p.id}; save(); p.id==='home'?home():brief(p)};
    if(i===here||calm.matches) return go();
    walking=true; talkEl.textContent=`Mình đi tới ${p.name[0].toLowerCase()+p.name.slice(1)} nào!`;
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
  const topic=TOPICS.find(t=>t.id===p.topic), rounds=splitRounds(topic.words), sos=needy(p);
  show('brief',`<header><button class="round" id="back" aria-label="Ra bản đồ">${ICON.close}</button><h2>${p.name}</h2>${muteBtn()}</header>
    <div class="ask">${pals([sos?.who??topic.missions[0].who],{mood:sos?'sad':'happy'},()=>'bob')}<p class="bubble">${!sos?'Ở đây mình làm xong hết rồi. Gạo muốn chơi lại cho vui không?':sos.ask}</p></div>
    <div class="list">${rounds.map((r,i)=>{const done=isDone(state,r);
      return `<button class="mission-btn ${done?'done':''}" data-r="${i}"><b>${topic.missions[i].title}</b><small>${r.length} từ · Tiếng Anh 3, ${topic.unit}</small><span>${done?'Chơi cho vui':hasGift(state,r,GIFTS)?`${ICON.gift} Có quà`:'Bắt đầu'}</span></button>`}).join('')}</div>`);
  $('#back').onclick=()=>map(); if(sos) play('meow');
  $('.list').onclick=e=>{const b=e.target.closest('[data-r]'); if(b){play('pop'); mission(topic,+b.dataset.r,rounds[+b.dataset.r])}};
}

function garden(p){
  const pool=learned(state,TOPICS), ok=pool.length>=5;
  show('brief',`<header><button class="round" id="back" aria-label="Ra bản đồ">${ICON.close}</button><h2>${p.name}</h2>${pateChip()}${muteBtn()}</header>
    <div class="ask">${pals(['vang'],{},()=>'bob')}<p class="bubble">${ok?REVIEW.ask:'Meo! Pate giấu kỹ lắm. Gạo làm một nhiệm vụ ở chỗ khác trước, rồi mình quay lại tìm nha.'}</p></div>
    <div class="list"><button class="mission-btn" ${ok?'':'disabled'}><b>${REVIEW.title}</b><small>Ôn 5 từ đã học</small><span>${ok?canIcon+' Gấp đôi':'Chưa mở'}</span></button></div>`);
  $('#back').onclick=()=>map();
  $('.mission-btn').onclick=()=>{play('pop'); mission({scene:'garden',words:pool,missions:[REVIEW]},0,pickReview(state,TOPICS))};
}

// ---------- Nhiệm vụ ----------
const PRANK={scratch:'cào một phát',slap:'tát cái bốp',butt:'hích mông',tail:'vụt đuôi'};
let turn=0, deck=[]; // bốc hết 4 trò rồi mới lặp lại
function mission(topic,index,round){
  const info=topic.missions[index], total=round.length*2, misses={}, helped=new Set();
  let done=0, streak=0;
  show('mission',`<header><button class="round" id="back" aria-label="Nghỉ chơi">${ICON.close}</button>
      <div class="bar" role="progressbar" aria-label="Tiến độ nhiệm vụ" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0"><i></i></div>${pateChip()}${muteBtn()}</header>
    <div class="stage">${scenes[topic.scene](round,{...outfit(),who:info.who})}<p class="talk" aria-live="polite"></p></div><div class="task"></div>`);
  const task=$('.task'), talk=$('.talk'), hop=$('.pal'), mood=m=>{$('.mood').innerHTML=cat(info.who??'vang',{mood:m,bow:outfit().bow})};
  $('#back').onclick=()=>{hush(); quit.showModal()};
  preload([...round.flatMap(w=>info.review?[w.en]:[w.en,w.ex]),...PRAISE,YAY,ALMOST]);
  const base=()=>done<round.length?'sad':'happy';
  const act=(cls,m,ms)=>{mood(m); hop.classList.remove('hop','tilt','spin'); void hop.getBoundingClientRect(); hop.classList.add(cls); later(()=>{mood(base()); hop.classList.remove(cls)},ms)};
  const settle=()=>{dropTimers(); fx.querySelectorAll('.prank,.beg').forEach(x=>x.remove()); hop.classList.remove('hop','tilt','spin'); mood(base())}; // dọn câu trước rồi mới sang câu mới
  const advance=(word,s)=>{
    const t=$(`.thing[data-i="${round.indexOf(word)}"]`); t.classList.remove('s0','s1'); t.classList.add('s'+s);
    done++; $('.bar i').style.width=done/total*100+'%'; $('.bar').setAttribute('aria-valuenow',done);
    if(done===total) $('.scene').classList.add('saved');
  };
  // Lúc nào cũng nhờ mèo được, nhờ mấy lần cũng được, mỗi lần tốn 1 hộp pate. Bạn nào đang gặp nạn thì chưa giúp được.
  const cats=BOTH.filter(c=>c!==info.who), we=cats.map(c=>NAME[c]).join(' và ');
  const helpBtn=()=>`<button class="btn help" id="help">${cats.map(c=>catHead(c)).join('')}<span>Nhờ ${we}</span><em>${canIcon}${HELP}</em></button>`;
  const askCats=word=>{ // trả về false nếu chưa đủ pate
    if(state.pate<HELP){
      const c=pick(cats), h=$('#help'); play('nope'); sayVi(talk.textContent=`Pate của ${NAME[c]} đâu?`);
      h.classList.remove('nope'); void h.offsetWidth; h.classList.add('nope');
      fx.querySelectorAll('.beg').forEach(x=>x.remove());
      const r=h.getBoundingClientRect(), d=document.createElement('div'); d.className='beg';
      d.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+6}px`; d.innerHTML=`<p>Pate của ${NAME[c]} đâu?</p>${catSvg(c,{mood:'sad',bow:outfit().bow})}`;
      fx.append(d); setTimeout(()=>d.remove(),2300); return false;
    }
    state={...state,pate:state.pate-HELP}; save(); $('.pate').outerHTML=pateChip(); $('.pate').classList.add('bump');
    helped.add(word.en); play('meow'); return true;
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
        d.innerHTML=kind==='butt'?catBack(who):catSvg(who,{mood:'yay',bow:outfit().bow}); fx.append(d); setTimeout(()=>d.remove(),1700);
        later(()=>{play(kind); b.classList.add('hit','hit-'+kind); burst(b,6)},520);
      },i*900);
      return `${NAME[who]} ${PRANK[kind]}`;
    });
    talk.textContent=acts.length?acts.map((t,i)=>i&&cats.length===1?t.slice(NAME[cats[0]].length+1):t).join(', ')+'!':`${we} chỉ chữ cho Gạo nè!`;
  };
  const cheer=el=>{
    streak++; burst(el);
    if(streak%3===0){play('combo'); rain('petal',26); act('spin','yay',1300); talk.textContent=`${streak} câu liền luôn! Gạo siêu quá!`}
    else{play('right'); act('hop','yay',1200); talk.textContent=pick(['Đúng rồi! Gạo nhớ giỏi quá!','Chính xác luôn!','Hay quá Gạo ơi!','Tuyệt vời!'])}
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
      if(!flipped){flipped=true; hold(500); $('#next').textContent=i+1<round.length?'Từ tiếp theo':'Làm nhiệm vụ!'; later(()=>say(w.ex),450)}
    };
    $('.card').onclick=flip; $('#next').onclick=()=>{if(!early()) flipped?cards(i+1):flip()};
    $('#hear').onclick=()=>say($('.card').classList.contains('flip')?w.ex:w.en);
    onKey=e=>{if(e.key===' '&&e.target===document.body){e.preventDefault(); $('#next').click()}};
    later(()=>say(w.en),350);
  }

  // Bước 2: trắc nghiệm
  function quiz(){
    app.classList.remove('cards'); talk.textContent=info.step1+' nào!';
    const queue=makeQuiz(round,topic.words);
    const ask=()=>{
      settle();
      const q=queue.shift(); if(!q) return spell();
      const {word:w,kind}=q; let locked=false; hold(400);
      const hear=`<button class="btn hear" id="hear" aria-label="Nghe lại">${ICON.sound}${kind==='listen'?'<span>Nghe lại</span>':''}</button>`;
      task.innerHTML=`<div class="q ${kind}">${kind==='pic'?`<img src="img/${w.img}" alt="">${w.hint?`<small>${w.vi}</small>`:''}<p><b lang="en">What's this?</b> Đây là gì?</p>`
        :kind==='listen'?`${hear}<p>Nghe rồi chọn hình nhé!</p>`:`<div class="word"><b lang="en">${w.en}</b>${hear}</div><p>Từ này nghĩa là gì?</p>`}</div>
        <div class="opts ${kind}">${q.options.map((o,i)=>`<button data-i="${i}"><kbd>${i+1}</kbd>${kind==='listen'?`<img src="img/${o.img}" alt="${o.vi}">${o.hint?`<small>${o.vi}</small>`:''}`:kind==='pic'?`<span lang="en">${o.en}</span>`:o.vi}</button>`).join('')}</div><div class="after">${helpBtn()}</div>`;
      if(kind!=='pic'){$('#hear').onclick=()=>say(w.en); later(()=>say(w.en),q.retry?500:350)}
      const buttons=$$('.opts button');
      $('#help')?.addEventListener('click',()=>{
        if(locked||early()) return;
        const wrong=()=>buttons.filter((x,i)=>q.options[i]!==w&&!x.disabled);
        if(askCats(w)) prank(shuffle(wrong()).slice(0,1));
        if(!wrong().length) $('#help').remove(); // chỉ còn đáp án đúng
      });
      const answer=b=>{
        if(locked||early()||!b||b.disabled) return; locked=true;
        const good=buttons[q.options.indexOf(w)]; buttons.forEach(x=>x.disabled=true); good.classList.add('good');
        if(b===good){cheer(good); advance(w,1); const wow=streak%3===0; later(()=>wow?say(w.en,pick(PRAISE)):say(w.en),650); thenGo(ask,wow?2900:1900); return}
        streak=0; misses[w.en]=(misses[w.en]??0)+1; b.classList.add('miss'); play('wrong'); act('tilt','think',1600);
        talk.textContent=`Gần được rồi! Đây là ${w.en}, nghĩa là ${w.vi}.`;
        later(()=>say(ALMOST,w.en),450);
        if(q.retry) advance(w,1); else queue.push(retryQuestion(q));
        $('.after').innerHTML='<button class="btn main" id="go">Tớ nhớ rồi</button>'; $('#go').onclick=ask;
      };
      $('.opts').onclick=e=>answer(e.target.closest('button'));
      onKey=e=>{if(/^[1-4]$/.test(e.key)) answer(buttons[e.key-1])};
    };
    ask();
  }

  // Bước 3: ghép chữ
  function spell(){
    talk.textContent=info.step2+' nào!'; streak=0;
    const queue=shuffle(round);
    const ask=()=>{
      settle();
      const w=queue.shift(); if(!w) return finish();
      const letters=[...w.en.replace(/ /g,'')], tiles=makeTiles(w.en); let n=0, bad=0, stuck=false, slip=null, slipAt=0; hold(400);
      task.innerHTML=`<div class="q spell"><img src="img/${w.img}" alt=""><div class="word"><b>${w.vi}</b><button class="btn hear" id="hear" aria-label="Nghe từ này">${ICON.sound}</button></div></div>
        <div class="slots" aria-label="Ô ghép chữ">${[...w.en].map(c=>c===' '?'<u></u>':'<i></i>').join('')}</div>
        <div class="tiles">${tiles.map(c=>`<button lang="en">${c}</button>`).join('')}</div><div class="after">${helpBtn()}</div>`;
      $('#hear').onclick=()=>say(w.en); later(()=>say(w.en),400);
      const slots=$$('.slots i'), btns=$$('.tiles button'); slots[0].classList.add('now');
      const light=()=>btns.find(x=>!x.disabled&&x.textContent===letters[n]).classList.add('hint');
      $('#help')?.addEventListener('click',()=>{if(n===letters.length||early()) return; if($('.tiles .hint')){talk.textContent='Chữ đang sáng nè Gạo!'; return}
        if(!askCats(w)) return;
        const need=letters.slice(n); prank(btns.filter(x=>{if(x.disabled) return false; const k=need.indexOf(x.textContent); if(k<0) return true; need.splice(k,1); return false}).slice(0,1)); light()});
      const tap=b=>{
        if(!b||b.disabled||n===letters.length||early()) return;
        if(b.textContent!==letters[n]){
          const now=performance.now(); if(b===slip&&now-slipAt<400) return; slip=b; slipAt=now;
          bad++; play('wrong'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
          if(bad>=2){stuck=true; light(); talk.textContent='Chữ đang sáng nè Gạo!'}
          return;
        }
        play('pop',n); b.disabled=true; btns.forEach(x=>x.classList.remove('hint'));
        slots[n].textContent=letters[n]; slots[n].className='on'; n++; bad=0;
        if(n<letters.length){slots[n].classList.add('now'); return}
        if(stuck){misses[w.en]=(misses[w.en]??0)+1; streak=0}
        advance(w,2); $('.slots').classList.add('full'); later(()=>cheer($('.slots')),200); later(()=>say(w.en,pick(PRAISE)),700); thenGo(ask,3000);
      };
      $('.tiles').onclick=e=>tap(e.target.closest('button'));
      onKey=e=>{const k=e.key.toLowerCase(); if(/^[a-z]$/.test(k)) tap(btns.find(b=>!b.disabled&&b.textContent===k))};
    };
    ask();
  }

  function finish(){
    const gift=hasGift(state,round,GIFTS)?pickGift(state,GIFTS):null;
    const pate=earnPate(round,misses,helped,info.review?2:1);
    state={...finishRound(state,round,misses,gift),pate:Math.min(999,state.pate+pate)}; save();
    celebrate(info,round,gift,pate);
  }
  info.review?quiz():cards(0);
}
quit.addEventListener('click',e=>{const a=e.target.dataset?.quit; if(a){quit.close(); if(a==='leave') map()}});

// ---------- Ăn mừng và mở quà ----------
function celebrate(info,round,gift,pate){
  const o=outfit();
  show('party',`<h2>Xong nhiệm vụ!</h2><div class="pair">${gaoSvg({mood:'yay',dress:o.dress},'dance')}${pals(info.who?[info.who]:BOTH,{mood:'yay'},()=>'dance d2')}</div>
    <p class="bubble">${info.done}</p><p class="won">${canIcon} Được ${pate} hộp pate!</p><ul class="learned">${round.map(w=>`<li><img src="img/${w.img}" alt=""><b lang="en">${w.en}</b></li>`).join('')}</ul>
    <button class="btn main big">${gift?ICON.gift+' Mở quà':'Ra bản đồ'}</button>`);
  play('win'); later(()=>say(YAY),500); rain('confetti',70); later(()=>play('meow'),2400);
  $('.btn').onclick=()=>gift?boxes(gift):map();
}
function boxes(gift){
  show('gift',`<h2>Gạo chọn một hộp nhé!</h2><div class="boxes">${[['#ff6f9c','#ffe08a'],['#a693ea','#ffd3e2'],['#ffb45e','#ff5f8f']].map((c,i)=>`<button aria-label="Hộp quà ${i+1}">${box(c)}</button>`).join('')}</div><div class="after"></div>`);
  let opened=false;
  $('.boxes').onclick=e=>{
    const b=e.target.closest('button'); if(!b||opened) return; opened=true;
    play('sparkle'); b.classList.add('open'); $$('.boxes button').forEach(x=>{if(x!==b) x.classList.add('gone')});
    later(()=>{
      burst(b,18); $('h2').textContent=gift.name+'!';
      $('.boxes').innerHTML=`<div class="prize">${giftIcon[gift.id]}</div>`;
      $('.after').innerHTML=`<button class="btn main big" id="use">${gift.kind==='room'?'Đặt vào phòng':gift.kind==='cat'?'Đeo cho Mimi':'Mặc thử luôn'}</button><button class="btn" id="keep">Ra bản đồ</button>`;
      $('#use').onclick=()=>{state={...state,on:[...state.on,gift.id],place:'home'}; save(); home(true)};
      $('#keep').onclick=()=>map();
    },750);
  };
}

// ---------- Phòng của bé Gạo ----------
function home(fresh=false){
  show('home',`<header><button class="round" id="back" aria-label="Ra bản đồ">${ICON.close}</button><h2>Phòng của bé Gạo</h2>${pateChip()}${muteBtn()}</header><div class="view"></div>
    <div class="closet"><p class="talk" aria-live="polite">${state.items.length?'Chạm vào món đồ để mặc hoặc cất nhé!':'Làm nhiệm vụ để có đồ đẹp nha Gạo!'}</p>
    <div class="row">${GIFTS.map(g=>state.items.includes(g.id)?`<button class="thingy" data-id="${g.id}" aria-pressed="${state.on.includes(g.id)}">${giftIcon[g.id]}<b>${g.name}</b></button>`:'<div class="thingy none"><span>?</span><b>Chưa mở</b></div>').join('')}</div>
    <button class="btn main big" id="out">Ra bản đồ</button></div>`);
  const draw=()=>{$('.view').innerHTML=room(outfit())}; draw();
  if(fresh) later(()=>{play('right'); burst($('.view'),18)},250);
  $('#back').onclick=$('#out').onclick=()=>map();
  $('.closet .row').onclick=e=>{
    const b=e.target.closest('[data-id]'); if(!b) return; const id=b.dataset.id, has=state.on.includes(id);
    state={...state,on:has?state.on.filter(x=>x!==id):[...state.on,id]}; save(); b.setAttribute('aria-pressed',!has); play(has?'flip':'sparkle'); draw();
  };
}

start();
