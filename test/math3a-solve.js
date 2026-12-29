// Tự giải lại từng câu của js/math3a.js từ những gì bé nhìn thấy, không dùng q.answer.
const clean=h=>h.replace(/<i class="m-box">\?<\/i>/g,' ? ').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/−/g,'-').replace(/\s+/g,' ').trim();
const num=s=>+s.replace(/ /g,'');
const cells=h=>[...h.matchAll(/>([\d ]*\d)</g)].map(m=>num(m[1]));
const first=s=>num(s.match(/\d+(?: \d{3})*/)[0]);
const need=(ok,what)=>{if(!ok) throw new Error('đề sai: '+what)};

// Đọc ngược chữ tiếng Việt thành số
const WORD={không:0,một:1,mốt:1,hai:2,ba:3,bốn:4,tư:4,năm:5,lăm:5,sáu:6,bảy:7,tám:8,chín:9};
function parse(text){
  let total=0, sum=0, last=0;
  for(const w of text.trim().split(' ')){
    if(w==='nghìn'){total=(sum+last)*1000; sum=last=0}
    else if(w==='trăm'){sum+=last*100; last=0}
    else if(w==='mươi'){sum+=last*10; last=0}
    else if(w==='mười') sum+=10;
    else if(w!=='linh'){need(w in WORD,w); last=WORD[w]}
  }
  return total+sum+last;
}
const UNITS={'đơn vị':1,'chục':10,'trăm':100,'nghìn':1000,'chục nghìn':10000};
const ROMAN={I:1,V:5,X:10};
const fromRoman=s=>[...s].reduce((sum,c,i)=>sum+(ROMAN[c]<(ROMAN[s[i+1]]??0)?-ROMAN[c]:ROMAN[c]),0);
// Tính biểu thức: trong ngoặc trước, rồi nhân chia, rồi cộng trừ
function evaluate(s){
  while(s.includes('(')) s=s.replace(/\(([^()]+)\)/g,(_,x)=>evaluate(x));
  while(/[×:]/.test(s)) s=s.replace(/(\d+) ([×:]) (\d+)/,(_,a,op,b)=>{const v=op==='×'?a*b:a/b; need(Number.isInteger(v),s); return v});
  const t=s.trim().split(' '); let v=+t[0]; for(let i=1;i<t.length;i+=2) v+=t[i]==='+'?+t[i+1]:-t[i+1]; return v;
}
const round=(n,to)=>{const rest=n%to; return n-rest+(rest*2>=to?to:0)};
const target=q=>UNITS[q.vi.match(/đến hàng (.+)\.$/)[1]];
const STORY=[
  [/nhiều hơn/,(a,b)=>a+a+b],[/ít hơn/,(a,b)=>a+a-b],[/gấp/,(a,b)=>a+a*b],[/cứu thêm/,(a,b,c)=>a+b-c],[/làm nhẫn và/,(a,b,c)=>a-b-c],
  [/tặng thêm/,(a,b,c)=>a*b+c],[/mỗi (túi|siêu nhân)/,(a,b,c)=>a*b-c],[/chia đều số còn lại/,(a,b,c)=>(a-b)/c],[/đều (vào|lên)/,(a,b,c)=>(a+b)/c]
];

export const SOLVE={
  aBlocks:(q,h)=>[100,10,1].reduce((s,v)=>s+v*(h.match(new RegExp(`class="m-a-${v}"`,'g'))??[]).length,0),
  aRead:(q,h)=>parse(clean(h)),
  aName:(q,h)=>{const n=num(clean(h)), hit=q.options.filter(o=>parse(o)===n); need(hit.length===1,q.key); return hit[0]},
  aExpand:(q,h)=>[...h.matchAll(/<b>(\d)<\/b> ([^<]+)</g)].reduce((s,[,d,u])=>s+d*UNITS[u],0),
  aNext:(q,h)=>{const s=clean(h), back=s.startsWith('?'); need(back===/liền trước/.test(q.vi)&&first(s)===first(q.vi),q.key); return first(s)+(back?-1:1)},
  aDigit:(q,h)=>{
    const s=[...h.matchAll(/<span class="([^"]*)">(\d)</g)], at=s.findIndex(x=>x[1].includes('m-a-on')), d=s[at][2];
    need(d===q.vi.match(/chữ số (\d)/)[1]&&s.filter(x=>x[2]===d).length===1&&+s.map(x=>x[2]).join('')===first(q.vi),q.key); return d*10**(s.length-1-at);
  },
  aParts:(q,h)=>{const [n,...rest]=cells(h); return n-rest.reduce((a,b)=>a+b,0)},
  aOrder:(q,h)=>{const s=h.match(/&lt;|&gt;|m-box|<u>/g), up=s.includes('&lt;'), at=s.filter(x=>x[0]!=='&').indexOf('m-box'); need(up===/bé đến lớn/.test(q.vi),q.key); return [...q.options].sort((a,b)=>up?a-b:b-a)[at]},
  aCol:(q,h)=>{const op=clean(h)[0], [a,b]=cells(h); return {'+':a+b,'-':a-b,'×':a*b}[op]},
  aDiv:(q,h)=>{const [a,b]=cells(h); need(a%b===0,q.key); return a/b},
  aLine:(q,h)=>{
    const t=cells(h).sort((a,b)=>a-b), to=t[2]-t[0]; need(to===target(q)&&t[1]===first(q.vi),q.key);
    const x=+h.match(/<path d="M([\d.]+) 52l/)[1]; need(Math.abs((x-30)/260-(t[1]-t[0])/to)<.01,'mũi tên '+q.key); return x>=160?t[2]:t[0];
  },
  aRound:(q,h)=>{const n=first(clean(h)); need(n===first(q.vi),q.key); return round(n,target(q))},
  aRoman:(q,h)=>fromRoman(h.match(/Số La Mã ([IVX]+)/)[1]),
  aToRoman:(q,h)=>q.options.find(o=>fromRoman(o)===+clean(h)),
  aRomanClock:(q,h)=>{const [,x,y]=h.match(/M60 60L([\d.]+) ([\d.]+)" stroke="#d42a70"/); return Math.round(((Math.atan2(x-60,60-y)/Math.PI*6)+12)%12)||12},
  aShare:(q,h)=>{const n=(h.match(/<img /g)??[]).length, [a,b]=clean(h).match(/\d+/g).map(Number); need(n===a,q.key); return /còn thừa/.test(q.vi)?a%b:Math.floor(a/b)},
  aRest:(q,h)=>{
    const [,a,b]=clean(h).match(/^(\d+) : (\d+) =/).map(Number), r=a%b, d=(a-r)/b; need(r>0,q.key);
    return /^Thương/.test(q.vi)?d:/^Số dư/.test(q.vi)?r:`${d} dư ${r}`;
  },
  aTwo:q=>{const v=q.line.match(/\d+/g).map(Number); need(v.join()===q.en.match(/\d+/g).join(),q.key); const hit=STORY.find(([re])=>re.test(q.line)); need(hit,q.line); return hit[1](...v)},
  aExpr:(q,h)=>evaluate(clean(h).replace(' = ?','')),
  aScale:(q,h)=>{
    const rows=h.split('<g>').slice(1).map(s=>({parts:(s.match(/m-a-cell/g)??[]).length,value:s.match(/>(\d+|\?)<\/text>/)[1]}));
    need(rows.length===2&&rows[1].value==='?',q.key); const out=rows[0].value/rows[0].parts*rows[1].parts;
    need(clean(h+q.vi).match(/(?:gấp|lên|đi) (\d+) lần/)[1]===String(Math.max(rows[0].parts,rows[1].parts)),q.key); return out;
  },
  aRatio:(q,h)=>{const [a,b]=[...h.matchAll(/>(\d+)(?: cm)?<\/text>/g)].map(m=>+m[1]); need(a%b===0,q.key); return a/b}
};
