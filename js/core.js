// Luật chơi thuần, không đụng tới màn hình.
import {GIFTS} from './words.js';

// Các cặp hình dễ nhầm, không để chung một câu.
export const AVOID=[['pen','pencil'],['drawing','painting'],['mother','teacher'],['sister','mother'],['brother','father'],['meat','chicken'],['bird','parrot']];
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

export function makeQuiz(round,pool,rng=Math.random,canListen=true){
  const kinds=canListen?['pic','listen','mean']:['pic','mean'];
  const start=Math.floor(rng()*kinds.length);
  return shuffle(round,rng).map((word,i)=>({
    word,kind:kinds[(start+i)%kinds.length],
    options:shuffle([word,...shuffle(pool.filter(o=>o!==word&&!clash(o.en,word.en)),rng).slice(0,3)],rng)
  }));
}

export function retryQuestion(q,rng=Math.random){
  const other=shuffle(q.options.filter(o=>o!==q.word),rng)[0];
  return {...q,retry:true,options:shuffle([q.word,other],rng)};
}

export function makeTiles(word,rng=Math.random){
  const letters=[...word.replace(/ /g,'')];
  const extra=letters.length<=5?shuffle([...'abdegilmnoprstu'].filter(c=>!letters.includes(c)),rng).slice(0,2):[];
  let t; do t=shuffle([...letters,...extra],rng); while(t.join('').startsWith(letters.join('')));
  return t;
}

// Từ lâu chưa gặp thì ôn trước, cùng lúc thì từ hay nhầm lên trước.
export const learned=(state,topics)=>topics.flatMap(t=>t.words).filter(w=>state.words[w.en]);
export const pickReview=(state,topics,rng=Math.random)=>shuffle(learned(state,topics),rng)
  .sort((a,b)=>{const x=state.words[a.en],y=state.words[b.en]; return x.last-y.last||y.miss/y.n-x.miss/x.n}).slice(0,5);

// Mỗi từ nhớ ngay, không nhờ mèo, được 1 hộp pate. Lượt nào cũng có ít nhất 1 hộp.
export const earnPate=(round,misses,helped,times=1)=>Math.max(1,round.filter(w=>!misses[w.en]&&!helped.has(w.en)).length)*times;

export const isDone=(state,round)=>round.every(w=>state.words[w.en]);
export const hasGift=(state,round,gifts)=>!isDone(state,round)&&gifts.some(g=>!state.items.includes(g.id));
export const pickGift=(state,gifts,rng=Math.random)=>shuffle(gifts.filter(g=>!state.items.includes(g.id)),rng)[0]??null;

export function finishRound(state,round,misses,gift,now=Date.now()){
  const words={...state.words};
  for(const {en} of round){const o=words[en]??{n:0,miss:0}; words[en]={n:o.n+1,miss:o.miss+(misses[en]??0),last:now}}
  return {...state,words,items:gift?[...state.items,gift.id]:state.items};
}

// Đọc dữ liệu đã lưu, bỏ mọi phần không hợp lệ.
export function normalize(raw){
  const r=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
  const words={}, num=x=>Number.isFinite(x)&&x>=0;
  if(r.words&&typeof r.words==='object') for(const [k,v] of Object.entries(r.words)) if(v&&num(v.n)&&num(v.miss)&&num(v.last)) words[k]={n:v.n,miss:v.miss,last:v.last};
  const items=Array.isArray(r.items)?[...new Set(r.items)].filter(i=>GIFTS.some(g=>g.id===i)):[];
  const on=Array.isArray(r.on)?[...new Set(r.on)].filter(i=>items.includes(i)):[];
  return {v:1,words,items,on,sfx:r.sfx!==false,pate:Number.isInteger(r.pate)&&r.pate>0?Math.min(r.pate,999):0,place:typeof r.place==='string'?r.place:'home'};
}
