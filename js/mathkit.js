// Đồ nghề chung cho các file toán: đọc số, sinh câu hỏi, đáp án nhiễu và các mảnh hình nhỏ.
const SMALL='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS=',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
// Số thành các đoạn đọc, dùng cho 0 tới 100 000: 345 → three hundred, and, forty, five
export function numWords(n){
  if(n>=10000) return [...numWords(Math.floor(n/1000)),'thousand',...n%1000?[...n%1000<100?['and']:[],...numWords(n%1000)]:[]];
  if(n<20) return [SMALL[n]];
  if(n<100) return [TENS[Math.floor(n/10)],...n%10?[SMALL[n%10]]:[]];
  const big=n>=1000, unit=big?1000:100, rest=n%unit;
  return [SMALL[Math.floor(n/unit)]+(big?' thousand':' hundred'),...rest?[...rest<100?['and']:[],...numWords(rest)]:[]];
}

// Gom các đoạn rời thành cụm đọc liền: three hundred, and, forty, five → "three hundred and" + "forty five".
// mid: cụm nằm giữa câu, thu với giọng còn nói tiếp. Mỗi cụm có một file trong audio/toan/.
export function phrases(clips){
  const out=[], unit=x=>SMALL.indexOf(x)>0&&SMALL.indexOf(x)<10;
  for(let i=0;i<clips.length;i++){
    let t=clips[i]; const has=x=>clips[i+1]===x, join=()=>{t+=' '+clips[++i]};
    if(TENS.includes(t)&&unit(clips[i+1])||t==='oh'||t==='Today is') join();
    if(has('thousand')) join(); else if(/^\w+ hundred$/.test(t)&&has('and')) join();
    if(has('of')||has('o\'clock')) join();
    out.push(t);
  }
  return out.map((text,i)=>({text,mid:i<out.length-1&&!/[.?!]$/.test(text)&&!/^[A-Z]/.test(out[i+1])}));
}

export const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
export const int=(rng,a,b)=>a+Math.floor(rng()*(b-a+1));
export const mix=(list,rng)=>{const a=[...list]; for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]]} return a};
export const pick=(list,rng)=>list[Math.floor(rng()*list.length)];
export const show=n=>n>=1000?`${Math.floor(n/1000)} ${String(n%1000).padStart(3,'0')}`:String(n);

// Đáp án đúng cùng các số sai hợp lý, thiếu thì lấy thêm số gần đó.
export function near(answer,wrong,count,rng,min=0,max=Infinity){
  const ok=n=>Number.isInteger(n)&&n!==answer&&n>=min&&n<=max, out=[...new Set(wrong.filter(ok))].slice(0,count-1);
  for(let d=1;out.length<count-1;d++) for(const n of mix([answer-d,answer+d],rng)) if(out.length<count-1&&ok(n)&&!out.includes(n)) out.push(n);
  return mix([answer,...out],rng);
}
// Lấy đủ 10 câu không trùng: nửa đầu từ nhóm dễ, nửa sau từ nhóm khó.
export const steps=(easy,hard,rng,n=5)=>[...mix(easy,rng).slice(0,n),...mix(hard,rng).slice(0,10-n)];
// Sinh câu ngẫu nhiên tới khi đủ 10 câu khác nhau. make(i) nhận thứ tự câu để tăng dần độ khó.
export function unique(make){
  const out=[], seen=new Set();
  while(out.length<10){const q=make(out.length); if(!seen.has(q.key)){seen.add(q.key); out.push(q)}}
  return out;
}

export const bap=(q,wrong,rng,max=20)=>({...q,options:near(q.answer,wrong,3,rng,0,max)});
export const gao=(q,wrong,rng,min=1)=>({...q,options:near(q.answer,wrong,4,rng,min)});
export const SHAPES={circle:'hình tròn',square:'hình vuông',triangle:'hình tam giác',rectangle:'hình chữ nhật'};
export const clockVi=(h,m)=>m?`${h} giờ ${m} phút`:`${h} giờ`;
export const clockEn=(h,m)=>[...numWords(h),...m===0?['o\'clock']:m<10?['oh',...numWords(m)]:numWords(m)];
export const hhmm=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;


// ---- Mảnh hình dùng chung ----
export const pic=(name,cls='')=>`<img class="${cls}" src="img/${name}.svg" alt="">`;
// Nhiều hình thì xếp hàng 5 cho dễ đếm
export const heap=(n,img,off=0)=>`<div class="m-heap ${n>5?'m-many':''}">${range(1,n).map(i=>pic(img,i>n-off?'m-off':'')).join('')}</div>`;
export const box='<i class="m-box">?</i>';
export const sum=(...parts)=>`<div class="m-sum">${parts.map(p=>p===null?box:`<span>${p==='-'?'−':p}</span>`).join('')}</div>`;
export const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="17" font-weight="800" fill="#a81955">${t}</text>`;

export const SHAPE={circle:'<circle cx="50" cy="35" r="30" fill="#ff8fb5"/>',square:'<rect x="22" y="7" width="56" height="56" rx="3" fill="#a693ea"/>',triangle:'<path d="M50 6L84 63H16z" fill="#ffc93d" stroke="#ffc93d" stroke-width="4" stroke-linejoin="round"/>',rectangle:'<rect x="8" y="14" width="84" height="42" rx="3" fill="#7cc48a"/>'};
export const shape=s=>`<svg class="m-shape" viewBox="0 0 100 70" role="img" aria-label="${SHAPES[s]}">${SHAPE[s]}</svg>`;
