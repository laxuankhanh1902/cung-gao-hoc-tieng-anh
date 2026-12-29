// Luật chơi thuần, không đụng tới màn hình.
import {MIXUPS,TOPICS,MAPS} from './words.js';
import {WARDROBE,SINGLE} from './wardrobe.js';
import {makeMath} from './math.js';

// Các cặp hình dễ nhầm, không để chung một câu.
export const AVOID=[['pen','pencil'],['drawing','painting'],['mother','teacher'],['sister','mother'],['brother','father'],['meat','chicken'],['bird','parrot'],...MIXUPS];
const clash=(a,b)=>AVOID.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));

export function shuffle(list,rng=Math.random){
  const a=[...list];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]]}
  return a;
}

export function splitRounds(words){
  const out=[];
  for(let i=0;i<words.length;i+=5) out.push(words.slice(i,i+5));
  if(out.length>1&&out.at(-1).length<3) out.splice(-2,2,[...out.at(-2),...out.at(-1)]);
  return out;
}

// Lớp 1 chưa đọc nhanh: chỉ nghe hoặc xem chữ rồi chọn hình, 3 lựa chọn. Lớp 3 thêm câu chọn chữ và chọn nghĩa.
export function makeQuiz(round,pool,rng=Math.random,grade=3){
  const kinds=grade===1?['listen','read']:['pic','listen','mean'], others=grade===1?2:3;
  const start=Math.floor(rng()*kinds.length);
  return shuffle(round,rng).map((word,i)=>({
    word,kind:kinds[(start+i)%kinds.length],
    options:shuffle([word,...shuffle(pool.filter(o=>o.en!==word.en&&!clash(o.en,word.en)),rng).slice(0,others)],rng)
  }));
}

export function retryQuestion(q,rng=Math.random){
  const other=shuffle(q.options.filter(o=>o!==q.word),rng)[0];
  return {...q,retry:true,options:shuffle([q.word,other],rng)};
}

// Từ ngắn thì ghép từng chữ cái. Cụm dài hơn 9 chữ như "open your book" thì ghép từng tiếng cho đỡ mệt.
export const unitsOf=en=>en.includes(' ')&&en.replace(/ /g,'').length>9?en.split(' '):[...en.replace(/ /g,'')];
export function makeTiles(word,rng=Math.random,grade=3,others=[]){
  const letters=unitsOf(word);
  if(letters.length<word.replace(/ /g,'').length){
    const spare=shuffle([...new Set(others.flatMap(w=>w.en.split(' ')))].filter(x=>!letters.includes(x)),rng).slice(0,letters.length<3?2:1);
    let t, n=0; do t=shuffle([...letters,...spare],rng); while(t.slice(0,letters.length).join()===letters.join()&&++n<20);
    return t;
  }
  const extra=letters.length<=5&&grade>1?shuffle([...'abdegilmnoprstu'].filter(c=>!letters.includes(c)),rng).slice(0,2):[];
  let t, n=0; do t=shuffle([...letters,...extra],rng); while(t.join('').startsWith(letters.join(''))&&++n<20);
  return t;
}

// Trạm ôn tập: 10 câu trộn cả bản đồ, 5 câu tiếng Anh (3 câu từ, 2 câu trong mẫu câu) xen với 5 câu toán.
export function makeBoss(topic,rng=Math.random,grade=3){
  const units=topic.from.filter(t=>t.kind==='words'), skills=shuffle(topic.from.filter(t=>t.kind==='math').flatMap(t=>t.missions.map(m=>m.math)),rng);
  const picked=shuffle(units.flatMap((t,i)=>shuffle(t.words,rng).slice(0,5).map(word=>({word,pool:t.words,turn:i}))),rng).sort((a,b)=>a.turn-b.turn), order=[];
  for(let i=0;order.length<5;i++){const t=i%units.length, k=picked.findIndex(p=>p.turn===t&&!order.some(o=>o.word.en===p.word.en)); order.push(picked.splice(k,1)[0])}
  const words=order.map(({word,pool},i)=>{
    if(i<3) return makeQuiz([word],pool,rng,grade)[0];
    const near=pool.filter(o=>o.en!==word.en&&!clash(o.en,word.en)&&!new RegExp('\\b'+o.en,'i').test(word.ex));
    return {word,kind:grade===1?'sent':'fill',options:shuffle([word,...shuffle(near,rng).slice(0,grade===1?2:3)],rng)};
  });
  const sums=Array.from({length:5},(_,i)=>{const skill=skills[i%skills.length]; return {skill,...shuffle(makeMath(skill,rng).slice(2),rng)[0]}});
  // Bản đồ có ít dạng toán thì có thể bốc trúng câu giống nhau, đổi câu khác.
  sums.forEach((q,i)=>{for(let n=0;n<30&&sums.some((o,j)=>j<i&&o.skill===sums[i].skill&&o.key===sums[i].key);n++) sums[i]={skill:q.skill,...shuffle(makeMath(q.skill,rng),rng)[0]}});
  return words.flatMap((w,i)=>[w,sums[i]]);
}

// Từ lâu chưa gặp thì ôn trước, cùng lúc thì từ hay nhầm lên trước.
export const learned=(state,topics)=>topics.flatMap(t=>t.words).filter(w=>state.words[w.en]);
export const pickReview=(state,topics,rng=Math.random)=>shuffle(learned(state,topics),rng)
  .sort((a,b)=>{const x=state.words[a.en],y=state.words[b.en]; return x.last-y.last||y.miss/y.n-x.miss/x.n}).slice(0,5);

// Danh sách nhiệm vụ của một chủ đề. Bài toán và trạm ôn tập không có từ mới, `round` chỉ là 5 món đồ để vẽ trong cảnh.
export function missionsOf(topic){
  const rounds=topic.kind!=='words'?topic.missions.map(m=>m.things.map(img=>({img}))):splitRounds(topic.words);
  return topic.missions.map((info,i)=>({id:topic.id+'-'+i,topic,info,round:rounds[i]}));
}

// Mỗi câu nhớ ngay, không nhờ mèo, được 1 hộp pate. Bài toán 10 câu nên tính nửa. Lượt nào cũng có ít nhất 1 hộp.
export const earnPate=(keys,misses,helped,times=1)=>Math.max(1,Math.round(keys.filter(k=>!misses[k]&&!helped.has(k)).length*times));

export const isDone=(state,id)=>state.done.includes(id);

// Đường đi: xong hết nhiệm vụ ở nhà này thì nhà kế mới mở, xong hết bản đồ này thì bản đồ sau mới mở.
// Trong bản đồ đã mở, nơi làm xong rồi thì lúc nào cũng vào lại được.
const ROAD=MAPS.flatMap(m=>m.places.map(p=>({...p,map:m.id})));
export function route(state,kid){
  const todo=p=>{const t=TOPICS.find(t=>t.id===p.topic?.[kid]); return t?missionsOf(t).filter(m=>!isDone(state,m.id)).length:0};
  const at=ROAD.findIndex(todo), end=at<0?ROAD.length:at, last=ROAD.findLastIndex(p=>p.map===ROAD[at]?.map);
  return {next:ROAD[at]??null,open:new Set(ROAD.filter((p,i)=>i<=end||i<=last&&p.topic!=='review'&&!todo(p)).map(p=>p.id))};
}
export const giftsLeft=(state,kid)=>ownedBy(kid).filter(g=>!state.items.includes(g.id));
// Nhiệm vụ mới luôn có quà. Chơi lại hoặc ôn bài thì cứ 2 lần được một món.
export const willGift=(state,id)=>!!id&&!isDone(state,id)||state.again%2===1;
export const pickGift=(state,kid,id,rng=Math.random)=>willGift(state,id)?shuffle(giftsLeft(state,kid),rng)[0]??null:null;

export function finishRound(state,m,misses,gift,now=Date.now()){
  const words={...state.words};
  for(const {en} of m.round) if(en){const o=words[en]??{n:0,miss:0}; words[en]={n:o.n+1,miss:o.miss+(misses[en]??0),last:now}}
  const fresh=m.id&&!isDone(state,m.id);
  return {...state,words,again:state.again+(fresh?0:1),done:!m.id||isDone(state,m.id)?state.done:[...state.done,m.id],items:gift?[...state.items,gift.id]:state.items};
}

// ---------- Tủ đồ ----------
const itemOf=id=>WARDROBE.find(g=>g.id===id);
export const ownedBy=kid=>WARDROBE.filter(g=>g.kid===kid||g.kid==='both');
// Hai món cùng chỗ thì chỉ mặc được một. Đồ trong phòng bày bao nhiêu cũng được.
const spotOf=id=>{const g=itemOf(id); return g.slot==='pet'?g.pet+g.part:SINGLE.includes(g.slot)?g.slot:id};
export const toggle=(on,id)=>on.includes(id)?on.filter(x=>x!==id):[...on.filter(x=>spotOf(x)!==spotOf(id)),id];
export const wearOf=on=>Object.fromEntries(SINGLE.map(s=>[s,on.find(id=>itemOf(id)?.slot===s)??null]));

// ---------- Dữ liệu đã lưu ----------
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{}, num=x=>Number.isFinite(x)&&x>=0, text=(x,or)=>typeof x==='string'?x:or;
function normalizeKid(raw,kid){
  const r=obj(raw), words={}, mine=ownedBy(kid), list=(x,ok)=>[...new Set(Array.isArray(x)?x:[])].filter(ok);
  for(const [k,v] of Object.entries(obj(r.words))) if(v&&num(v.n)&&num(v.miss)&&num(v.last)) words[k]={n:v.n,miss:v.miss,last:v.last};
  const items=[...new Set([...mine.filter(g=>g.free).map(g=>g.id),...list(r.items,i=>mine.some(g=>g.id===i))])];
  const on=list(r.on,i=>items.includes(i)).reduce((o,id)=>toggle(o,id),[]);
  const all=TOPICS.filter(t=>t.kid===kid).flatMap(missionsOf);
  // Bản cũ chưa lưu nhiệm vụ đã xong, suy ra từ các từ đã học.
  const done=Array.isArray(r.done)?list(r.done,id=>all.some(m=>m.id===id)):all.filter(m=>m.topic.kind==='words'&&m.round.every(w=>words[w.en])).map(m=>m.id);
  return {words,done,items,on,again:Number.isInteger(r.again)&&r.again>0?r.again:0,pate:Number.isInteger(r.pate)&&r.pate>0?Math.min(r.pate,999):0,place:text(r.place,'home'),map:text(r.map,'lang')};
}
// Đọc dữ liệu, bỏ mọi phần không hợp lệ. Bản đầu tiên chỉ có Gạo nên cả cục dữ liệu là của Gạo.
export function normalize(raw){
  const r=obj(raw), kids=r.kids?obj(r.kids):{gao:r};
  return {v:2,sfx:r.sfx!==false,kids:{gao:normalizeKid(kids.gao,'gao'),bap:normalizeKid(kids.bap,'bap')}};
}
