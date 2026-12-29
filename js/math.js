// Bài toán theo sách Toán 1 (Bắp) và Toán 3 (Gạo), Kết nối tri thức. Câu hỏi và đáp án đọc bằng tiếng Anh,
// ghép từ các đoạn ngắn trong VOICE. Không đụng tới màn hình, mathView và optView chỉ trả về HTML.
const SMALL='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS=',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
// Số thành các đoạn đọc, dùng cho 0 tới 9999: 345 → three hundred, and, forty, five
export function numWords(n){
  if(n<20) return [SMALL[n]];
  if(n<100) return [TENS[Math.floor(n/10)],...n%10?[SMALL[n%10]]:[]];
  const big=n>=1000, unit=big?1000:100, rest=n%unit;
  return [SMALL[Math.floor(n/unit)]+(big?' thousand':' hundred'),...rest?[...rest<100?['and']:[],...numWords(rest)]:[]];
}

const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const int=(rng,a,b)=>a+Math.floor(rng()*(b-a+1));
const mix=(list,rng)=>{const a=[...list]; for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]]} return a};
const pick=(list,rng)=>list[Math.floor(rng()*list.length)];
const show=n=>n>=1000?`${Math.floor(n/1000)} ${String(n%1000).padStart(3,'0')}`:String(n);

// Đáp án đúng cùng các số sai hợp lý, thiếu thì lấy thêm số gần đó.
function near(answer,wrong,count,rng,min=0,max=Infinity){
  const ok=n=>Number.isInteger(n)&&n!==answer&&n>=min&&n<=max, out=[...new Set(wrong.filter(ok))].slice(0,count-1);
  for(let d=1;out.length<count-1;d++) for(const n of mix([answer-d,answer+d],rng)) if(out.length<count-1&&ok(n)&&!out.includes(n)) out.push(n);
  return mix([answer,...out],rng);
}
// Lấy đủ 10 câu không trùng: nửa đầu từ nhóm dễ, nửa sau từ nhóm khó.
const steps=(easy,hard,rng,n=5)=>[...mix(easy,rng).slice(0,n),...mix(hard,rng).slice(0,10-n)];
// Sinh câu ngẫu nhiên tới khi đủ 10 câu khác nhau. make(i) nhận thứ tự câu để tăng dần độ khó.
function unique(make){
  const out=[], seen=new Set();
  while(out.length<10){const q=make(out.length); if(!seen.has(q.key)){seen.add(q.key); out.push(q)}}
  return out;
}

// ---- Toán 1 ----
const bap=(q,wrong,rng,max=20)=>({...q,options:near(q.answer,wrong,3,rng,0,max)});
const addPic=img=>(a,b,rng)=>bap({t:'add',a,b,img,vi:`${a} cộng ${b} bằng mấy?`,say:[...numWords(a),'plus',...numWords(b)],answer:a+b,why:`${a} + ${b} = ${a+b}`,after:numWords(a+b),key:`${a}+${b}`},mix([a+b-1,a+b+1],rng),rng);
const subPic=img=>(a,b,rng)=>bap({t:'sub',a,b,img,vi:`${a} trừ ${b} bằng mấy?`,say:[...numWords(a),'minus',...numWords(b)],answer:a-b,why:`${a} - ${b} = ${a-b}`,after:numWords(a-b),key:`${a}-${b}`},mix([a-b-1,a-b+1,b],rng),rng);
const pairs=(lo,hi)=>range(lo,hi).flatMap(s=>range(1,s-1).map(a=>[a,s-a]));
const takes=(lo,hi)=>range(lo,hi).flatMap(a=>range(1,a-1).map(b=>[a,b]));
const SHAPES={circle:'hình tròn',square:'hình vuông',triangle:'hình tam giác',rectangle:'hình chữ nhật'};
const OBJECTS=[['clock','circle','Đồng hồ'],['plate','circle','Cái đĩa'],['coin','circle','Đồng xu'],['gift','square','Hộp quà'],['tile','square','Viên gạch hoa'],['flag','triangle','Lá cờ'],['pizza','triangle','Miếng pizza'],['roof','triangle','Mái nhà'],['door','rectangle','Cánh cửa'],['ruler','rectangle','Cây thước']];

// ---- Toán 3 ----
const gao=(q,wrong,rng,min=1)=>({...q,options:near(q.answer,wrong,4,rng,min)});
const times=(k,a,b,rng)=>gao({t:'sum',text:`${a} × ${b}`,vi:`${a} × ${b} bằng bao nhiêu?`,say:[...numWords(a),'times',...numWords(b)],answer:a*b,why:`${a} × ${b} = ${a*b}`,after:numWords(a*b),key:`${a}x${b}`},mix([a*b+k,a*b-k,a*b+1,a*b-2,a*b+10],rng),rng);
const table=k=>rng=>{const row=(list)=>list.flatMap(b=>[[k,b],...b!==k?[[b,k]]:[]]); return steps(row([2,3,4,5]),row([6,7,8,9]),rng).map(([a,b])=>times(k,a,b,rng))};
const clockVi=(h,m)=>m?`${h} giờ ${m} phút`:`${h} giờ`;
const clockEn=(h,m)=>[...numWords(h),...m===0?['o\'clock']:m<10?['oh',...numWords(m)]:numWords(m)];
const hhmm=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;

// Bài toán có lời văn: câu tiếng Anh thật dễ, bên dưới là câu tiếng Việt.
const PROBLEMS=[
  {op:'+',ask:'How many in all?',en:(a,b)=>`Gạo has ${a} stickers. Bắp has ${b} stickers.`,vi:(a,b)=>`Gạo có ${a} hình dán, Bắp có ${b} hình dán. Cả hai bé có bao nhiêu hình dán?`},
  {op:'+',ask:'How many in all?',en:(a,b)=>`There are ${a} red roses and ${b} white roses.`,vi:(a,b)=>`Có ${a} bông hồng đỏ và ${b} bông hồng trắng. Có tất cả bao nhiêu bông hồng?`},
  {op:'+',ask:'How many in all?',en:(a,b)=>`The princess has ${a} gems. She gets ${b} more.`,vi:(a,b)=>`Công chúa có ${a} viên ngọc, được tặng thêm ${b} viên. Công chúa có tất cả bao nhiêu viên ngọc?`},
  {op:'-',ask:'How many are left?',en:(a,b)=>`Hạt Tiêu has ${a} fish. He eats ${b}.`,vi:(a,b)=>`Hạt Tiêu có ${a} con cá, ăn hết ${b} con. Còn lại bao nhiêu con?`},
  {op:'-',ask:'How many are left?',en:(a,b)=>`There are ${a} balloons. ${b} fly away.`,vi:(a,b)=>`Có ${a} quả bóng bay, ${b} quả bay mất. Còn lại bao nhiêu quả?`},
  {op:'-',ask:'How many are left?',en:(a,b)=>`Gạo has ${a} beads. She uses ${b}.`,vi:(a,b)=>`Gạo có ${a} hạt cườm, đã dùng ${b} hạt. Còn lại bao nhiêu hạt?`},
  {op:'×',ask:'How many in all?',en:(a,b)=>`There are ${a} dresses. Each dress has ${b} bows.`,vi:(a,b)=>`Có ${a} chiếc váy, mỗi chiếc có ${b} cái nơ. Có tất cả bao nhiêu cái nơ?`},
  {op:'×',ask:'How many in all?',en:(a,b)=>`There are ${a} boxes. Each box has ${b} rings.`,vi:(a,b)=>`Có ${a} chiếc hộp, mỗi hộp có ${b} chiếc nhẫn. Có tất cả bao nhiêu chiếc nhẫn?`},
  {op:'×',ask:'How many in all?',en:(a,b)=>`There are ${a} heroes. Each hero has ${b} stars.`,vi:(a,b)=>`Có ${a} siêu nhân, mỗi siêu nhân có ${b} ngôi sao. Có tất cả bao nhiêu ngôi sao?`},
  {op:':',ask:'How many for each?',en:(a,b)=>`${a} candies for ${b} children.`,vi:(a,b)=>`Chia đều ${a} cái kẹo cho ${b} bạn. Mỗi bạn được bao nhiêu cái?`},
  {op:':',ask:'How many for each?',en:(a,b)=>`${a} flowers in ${b} vases.`,vi:(a,b)=>`Cắm đều ${a} bông hoa vào ${b} bình. Mỗi bình có bao nhiêu bông?`},
  {op:':',ask:'How many for each?',en:(a,b)=>`${a} cakes on ${b} plates.`,vi:(a,b)=>`Xếp đều ${a} cái bánh lên ${b} đĩa. Mỗi đĩa có bao nhiêu cái?`}
];

const SKILLS={
  count(rng){
    const food=mix(['egg','cookie','fish','cake','bread','apple'],rng);
    return steps(range(1,5),range(6,10),rng).map((n,i)=>bap({t:'count',n,img:food[i%food.length],vi:'Có mấy món nè?',say:['How many?'],answer:n,why:`Đếm từng món: có ${n} món.`,after:numWords(n),key:'n'+n},mix([n-1,n+1],rng),rng,10));
  },
  hear:rng=>steps(range(1,5),range(6,10),rng).map(n=>({...bap({t:'hear',vi:'Bé nghe thấy số mấy?',say:numWords(n),answer:n,why:`${numWords(n)[0]} là số ${n}.`,after:numWords(n),key:'n'+n},[],rng,10),options:mix([n,...mix(range(n<6?1:4,n<6?6:10).filter(x=>x!==n),rng).slice(0,2)],rng)})),
  groups(rng){
    const things=['cookie','candy','cake','apple'];
    return unique(i=>{
      const max=i<4?5:9, more=i%3!==2, same=i===4||i===7, a=int(rng,1,max); let b=a; while(!same&&b===a) b=int(rng,1,max);
      const answer=a===b?'same':(a>b)===more?'left':'right';
      return {t:'groups',a,b,img:things[i%4],vi:more?'Đĩa nào có nhiều hơn?':'Đĩa nào có ít hơn?',say:[more?'Which has more?':'Which has fewer?'],options:['left','same','right'],answer,
        why:a===b?`Hai đĩa bằng nhau, đều có ${a}.`:`${a} ${a>b?'nhiều':'ít'} hơn ${b}.`,after:[...numWords(a),a===b?'is equal to':a>b?'is bigger than':'is smaller than',...numWords(b)],key:`${a}${more?'>':'<'}${b}`};
    });
  },
  signs:rng=>unique(i=>{
    const [lo,hi]=i<4?[1,5]:i<8?[3,10]:[10,20], same=i===3||i===6, a=int(rng,lo,hi); let b=a; while(!same&&b===a) b=int(rng,lo,hi);
    const answer=a>b?'>':a<b?'<':'=';
    return {t:'signs',a,b,vi:'Đặt dấu nào vào ô trống?',say:[...numWords(a),'and',...numWords(b)],options:['>','=','<'],answer,why:a===b?`${a} bằng ${b}.`:`${a} ${a>b?'lớn':'bé'} hơn ${b}.`,
      after:[...numWords(a),{'>':'is bigger than','<':'is smaller than','=':'is equal to'}[answer],...numWords(b)],key:`${a}?${b}`};
  }),
  shapes(rng){
    // Hình vuông cũng là hình chữ nhật đặc biệt, nên câu hỏi hình chữ nhật không có lựa chọn hình vuông.
    const opts=s=>mix([s,...mix(Object.keys(SHAPES).filter(x=>x!==s&&!(s==='rectangle'&&x==='square')),rng).slice(0,2)],rng);
    return [...mix(Object.keys(SHAPES),rng).map(s=>({t:'find',shape:s,vi:`${SHAPES[s][0].toUpperCase()+SHAPES[s].slice(1)} ở đâu nè?`,say:['Find the shape.',s],options:opts(s),answer:s,why:`Đây là ${SHAPES[s]}.`,after:[s],key:s})),
      ...mix(OBJECTS,rng).slice(0,6).map(([id,s,name])=>({t:'object',id,vi:`${name} giống hình gì?`,say:['What shape is this?'],options:opts(s),answer:s,why:`${name} giống ${SHAPES[s]}.`,after:[s],key:id}))];
  },
  add6:rng=>steps(pairs(2,4),pairs(5,6),rng).map(([a,b])=>addPic('dino-egg')(a,b,rng)),
  add10:rng=>steps(pairs(5,7),pairs(8,10),rng).map(([a,b])=>addPic('dino')(a,b,rng)),
  sub6:rng=>steps(takes(2,4),takes(5,6),rng).map(([a,b])=>subPic('dino')(a,b,rng)),
  sub10:rng=>steps(takes(5,7),takes(8,10),rng).map(([a,b])=>subPic('bone')(a,b,rng)),
  mix10(rng){
    const add=steps(pairs(3,6),pairs(7,10),rng), sub=steps(takes(3,6),takes(7,10),rng), img=['star','heart','candy'];
    return range(0,9).map(i=>(i%2?subPic:addPic)(img[i%3])(...(i%2?sub:add)[i],rng));
  },
  sequence:rng=>unique(i=>{
    const step=i<3?1:i<6?-1:i<8?1:2, max=i<6?10:20, start=step===-1?int(rng,4,max):step===2?int(rng,1,5)*2:int(rng,i<6?0:9,max-3), seq=range(0,3).map(k=>start+k*step), at=int(rng,1,3), n=seq[at];
    return bap({t:'seq',seq,at,vi:'Số nào còn thiếu?',say:['What number is missing?'],answer:n,why:`Dãy số là ${seq.join(', ')}.`,after:numWords(n),key:seq.join()+'@'+at},mix([n-1,n+1,seq[3]+step],rng).filter(x=>!seq.includes(x)),rng);
  }).map(q=>({...q,options:q.options.some(o=>o!==q.answer&&q.seq.includes(o))?mix([q.answer,...range(0,20).filter(n=>!q.seq.includes(n)).sort((a,b)=>Math.abs(a-q.answer)-Math.abs(b-q.answer)).slice(0,2)],rng):q.options})),
  tens:rng=>steps(range(11,15),range(16,20),rng).map(n=>bap({t:'tens',n,vi:'Có bao nhiêu hạt ngọc?',say:['How many?'],answer:n,why:n===20?'2 chục là 20.':`1 chục và ${n-10} đơn vị là ${n}.`,after:numWords(n),key:'n'+n},mix([n-1,n+1,n-10],rng),rng)),
  clock1:rng=>steps([1,2,3,4,5,9,10],[6,7,8,11,12],rng).map(h=>({t:'clock',h,m:0,vi:'Đồng hồ chỉ mấy giờ?',say:['What time is it?'],options:mix([h,h%12+1,h===12?6:h===11?10:12],rng),answer:h,why:`Kim ngắn chỉ số ${h}, kim dài chỉ số 12: ${h} giờ.`,after:clockEn(h,0),key:'h'+h})),

  times6:table(6),times7:table(7),times8:table(8),times9:table(9),
  divide(rng){
    const all=(ks,bs)=>ks.flatMap(k=>bs.map(b=>[k*b,k]));
    return steps(all([6,7],[2,3,4,5]),all([6,7,8,9],[6,7,8,9]),rng).map(([a,k])=>gao({t:'sum',text:`${a} : ${k}`,vi:`${a} : ${k} bằng bao nhiêu?`,say:[...numWords(a),'divided by',...numWords(k)],answer:a/k,why:`${a} : ${k} = ${a/k}, vì ${k} × ${a/k} = ${a}.`,after:numWords(a/k),key:`${a}:${k}`},mix([a/k-1,a/k+1,a/k+2,a/k-2],rng),rng));
  },
  // Dễ: không nhớ. Khó: có nhớ. Tổng không quá 1000.
  add1000:rng=>unique(i=>{
    let a,b; do{a=int(rng,i<5?101:120,i<5?500:700); b=int(rng,i<3?11:101,i<3?80:i<5?400:300)}while(a+b>1000||(a%10+b%10>9||a%100+b%100>99)!==(i>=5)||b%10===0);
    return gao({t:'column',a,b,op:'+',vi:'Phép cộng này bằng bao nhiêu?',say:[...numWords(a),'plus',...numWords(b)],answer:a+b,why:`${a} + ${b} = ${show(a+b)}`,after:numWords(a+b),key:`${a}+${b}`},mix([a+b-10,a+b+10,a+b+100,a+b-100],rng),rng);
  }),
  sub1000:rng=>unique(i=>{
    let a,b; do{a=int(rng,i<5?150:300,999); b=int(rng,i<3?11:101,i<3?80:a-50)}while(b>=a-9||(a%10<b%10||a%100<b%100)!==(i>=5)||b%10===0);
    return gao({t:'column',a,b,op:'-',vi:'Phép trừ này bằng bao nhiêu?',say:[...numWords(a),'minus',...numWords(b)],answer:a-b,why:`${a} - ${b} = ${a-b}`,after:numWords(a-b),key:`${a}-${b}`},mix([a-b-10,a-b+10,a-b+100,a-b-100],rng),rng);
  }),
  compare4:rng=>unique(i=>{
    const big=i%2===0, base=i<4?int(rng,1,8)*100:int(rng,1,8)*1000+int(rng,0,8)*100, answers=new Set();
    // Các số chỉ khác nhau ở hàng chục và đơn vị nên phải so từng hàng.
    while(answers.size<4) answers.add(base+(i<2||i>3&&i<7?int(rng,0,1)*100:0)+int(rng,10,99));
    const options=[...answers], answer=big?Math.max(...options):Math.min(...options);
    return {t:'extreme',big,vi:big?'Số nào lớn nhất?':'Số nào bé nhất?',say:[big?'Which number is the biggest?':'Which number is the smallest?'],options,answer,
      why:`So sánh từng hàng từ trái sang phải: ${show(answer)} ${big?'lớn':'bé'} nhất.`,after:numWords(answer),key:[big,...[...options].sort((a,b)=>a-b)].join()};
  }),
  perimeter:rng=>unique(i=>{
    const sq=i%2===0, a=int(rng,i<4?2:6,i<4?6:15); let b=a; while(!sq&&b>=a) b=int(rng,Math.max(1,Math.ceil(a/3)),a);
    const answer=sq?a*4:(a+b)*2;
    return gao({t:'perimeter',a,b:sq?a:b,vi:`Chu vi ${sq?SHAPES.square:SHAPES.rectangle} là bao nhiêu?`,say:[sq?'square':'rectangle','What is the perimeter?'],answer,why:sq?`Chu vi hình vuông: ${a} × 4 = ${answer} (cm).`:`Chu vi hình chữ nhật: (${a} + ${b}) × 2 = ${answer} (cm).`,after:numWords(answer),key:`${a}x${sq?a:b}`},mix(sq?[a*a,a*2,a*3,answer+4]:[a*b,a+b,answer-2,answer+2],rng),rng);
  }),
  missing:rng=>unique(i=>{
    const op=['+','-','×',':'][i<4?i%2:i<8?2+i%2:int(rng,0,3)], hard=i>=8, first=rng()<.5, k=int(rng,6,9), n=int(rng,2,9), big=hard?200:50;
    let x,left,right,end,why; // x là số cần tìm
    if(op==='+'){x=int(rng,11,big); const b=int(rng,11,big); end=x+b; [left,right]=first?[null,b]:[b,null]; why=`${end} - ${b} = ${x}`}
    else if(op==='-'&&first){x=int(rng,30,big*2); right=int(rng,11,x-10); left=null; end=x-right; why=`${end} + ${right} = ${x}`}
    else if(op==='-'){left=int(rng,40,big*2); x=int(rng,11,left-10); right=null; end=left-x; why=`${left} - ${end} = ${x}`}
    else if(op==='×'){x=n; end=n*k; [left,right]=first?[null,k]:[k,null]; why=`${end} : ${k} = ${x}`}
    else if(first){x=n*k; left=null; right=k; end=n; why=`${n} × ${k} = ${x}`}
    else{x=n; left=n*k; right=null; end=k; why=`${left} : ${k} = ${x}`}
    return gao({t:'missing',left,right,op,end,vi:'Số nào còn thiếu trong ô trống?',say:['What number is missing?'],answer:x,why:`Số cần tìm là ${x}, vì ${why}.`,after:numWords(x),key:[left,op,right,end].join()},mix(op==='×'||op===':'?[x-1,x+1,x+k,x-k]:[x-10,x+10,x+1,x-1],rng),rng);
  }),
  problems(rng){
    const by=op=>mix(PROBLEMS.filter(p=>p.op===op),rng), [p,m,t,d]=['+','-','×',':'].map(by);
    return [p[0],m[0],p[1],m[1],t[0],d[0],t[1],d[1],t[2],d[2]].map((s,i)=>{
      const k=int(rng,3,9), n=int(rng,3,9), hard=i>1, big=int(rng,hard?120:20,hard?500:60), small=int(rng,11,hard?90:19);
      const [a,b]=s.op==='×'?[k,n]:s.op===':'?[k*n,k]:[big,small], answer={'+':a+b,'-':a-b,'×':a*b,':':a/b}[s.op];
      return gao({t:'story',en:s.en(a,b)+' '+s.ask,line:s.vi(a,b),vi:'Đọc đề rồi tính nhé!',say:[s.ask],answer,why:`${a} ${s.op} ${b} = ${answer}`,after:numWords(answer),key:s.op+PROBLEMS.indexOf(s)},mix(s.op==='×'?[a+b,answer-a,answer+a]:s.op===':'?[answer-1,answer+1,a-b]:s.op==='+'?[a-b,answer+10,answer-10]:[a+b,answer+10,answer-10],rng),rng);
    });
  },
  clock5:rng=>unique(i=>{
    const h=int(rng,1,12), m=i<2?0:i<4?pick([15,30],rng):int(rng,1,11)*5, answer=hhmm(h,m), all=new Set([answer]);
    // Nhầm hai kim, nhầm giờ kế bên, nhầm 5 phút
    for(const o of mix([hhmm(m/5||12,h%12*5),hhmm(h%12+1,m),hhmm(h,(m+5)%60),hhmm(h,(m+30)%60)],rng)) if(all.size<4) all.add(o);
    return {t:'clock',h,m,vi:'Đồng hồ chỉ mấy giờ?',say:['What time is it?'],options:mix([...all],rng),answer,why:`Kim dài chỉ số ${m/5||12}: ${clockVi(h,m)}.`,after:clockEn(h,m),key:answer};
  })
};
export const SKILL_IDS=Object.keys(SKILLS);
export const makeMath=(skill,rng=Math.random)=>SKILLS[skill](rng);

// ---- Hình vẽ ----
const pic=(name,cls='')=>`<img class="${cls}" src="img/${name}.svg" alt="">`;
// Nhiều hình thì xếp hàng 5 cho dễ đếm
const heap=(n,img,off=0)=>`<div class="m-heap ${n>5?'m-many':''}">${range(1,n).map(i=>pic(img,i>n-off?'m-off':'')).join('')}</div>`;
const box='<i class="m-box">?</i>';
const sum=(...parts)=>`<div class="m-sum">${parts.map(p=>p===null?box:`<span>${p==='-'?'−':p}</span>`).join('')}</div>`;
const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="17" font-weight="800" fill="#a81955">${t}</text>`;

export function clockFace(h,m){
  const hand=(a,n,wide,c)=>`<path d="M60 60L${(60+n*Math.sin(a)).toFixed(1)} ${(60-n*Math.cos(a)).toFixed(1)}" stroke="${c}" stroke-width="${wide}" stroke-linecap="round"/>`, turn=Math.PI*2;
  return `<svg class="m-clock" viewBox="0 0 120 120" role="img" aria-label="Đồng hồ"><circle cx="60" cy="60" r="57" fill="#ff8fb5"/><circle cx="60" cy="60" r="51" fill="#fff"/>
    ${range(0,59).map(i=>`<path d="M60 ${i%5?12:11}v${i%5?2:4}" stroke="${i%5?'#e9a9bf':'#a81955'}" stroke-width="${i%5?1:2}" transform="rotate(${i*6} 60 60)"/>`).join('')}
    ${range(1,12).map(i=>`<text x="${(60+37*Math.sin(i/12*turn)).toFixed(1)}" y="${(64.5-37*Math.cos(i/12*turn)).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="800" fill="#5b2142">${i}</text>`).join('')}
    ${hand((h%12+m/60)/12*turn,20,6,'#d42a70')}${hand(m/60*turn,30,4,'#6d59c4')}<circle cx="60" cy="60" r="4.500" fill="#5b2142"/></svg>`;
}
const SHAPE={circle:'<circle cx="50" cy="35" r="30" fill="#ff8fb5"/>',square:'<rect x="22" y="7" width="56" height="56" rx="3" fill="#a693ea"/>',triangle:'<path d="M50 6L84 63H16z" fill="#ffc93d" stroke="#ffc93d" stroke-width="4" stroke-linejoin="round"/>',rectangle:'<rect x="8" y="14" width="84" height="42" rx="3" fill="#7cc48a"/>'};
const shape=s=>`<svg class="m-shape" viewBox="0 0 100 70" role="img" aria-label="${SHAPES[s]}">${SHAPE[s]}</svg>`;
const OBJ={
  clock:'<circle cx="50" cy="50" r="44" fill="#8fd0c0"/><circle cx="50" cy="50" r="36" fill="#fff"/><path d="M50 28v22l14 10" fill="none" stroke="#5b2142" stroke-width="5" stroke-linecap="round"/>',
  plate:'<circle cx="50" cy="50" r="45" fill="#bfe0ff"/><circle cx="50" cy="50" r="30" fill="#e6f3ff"/>',
  coin:'<circle cx="50" cy="50" r="44" fill="#e0ab45"/><circle cx="50" cy="50" r="37" fill="#ffd86b"/><path d="M50 27l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#e0ab45"/>',
  gift:'<rect x="10" y="10" width="80" height="80" rx="4" fill="#ff8fb5"/><path d="M43 10h14v80H43zM10 43h80v14H10z" fill="#ffd86b"/><circle cx="50" cy="50" r="11" fill="#d42a70"/>',
  tile:'<rect x="9" y="9" width="82" height="82" rx="3" fill="#a693ea"/><g fill="#e9e2ff"><circle cx="50" cy="32" r="11"/><circle cx="50" cy="68" r="11"/><circle cx="32" cy="50" r="11"/><circle cx="68" cy="50" r="11"/></g><circle cx="50" cy="50" r="9" fill="#ffd86b"/>',
  flag:'<path d="M14 6v90" stroke="#a9705a" stroke-width="6" stroke-linecap="round"/><path d="M18 10l74 32-74 32z" fill="#ff6f9c"/>',
  pizza:'<path d="M50 95L8 18h84z" fill="#ffd86b"/><path d="M6 20q44-22 88 0" fill="none" stroke="#d99a72" stroke-width="11" stroke-linecap="round"/><g fill="#e8544f"><circle cx="38" cy="38" r="8"/><circle cx="62" cy="42" r="8"/><circle cx="50" cy="66" r="7"/></g>',
  roof:'<path d="M22 56h56v38H22z" fill="#fff"/><path d="M50 8L94 58H6z" fill="#ff9a5c"/><path d="M42 94V74h16v20z" fill="#d99a72"/>',
  door:'<rect x="24" y="4" width="52" height="92" rx="3" fill="#d99a72"/><rect x="32" y="12" width="36" height="32" rx="2" fill="#efbd94"/><rect x="32" y="52" width="36" height="36" rx="2" fill="#efbd94"/><circle cx="68" cy="50" r="4" fill="#ffd86b"/>',
  ruler:'<rect x="3" y="34" width="94" height="32" rx="3" fill="#ffd86b"/><path d="M13 34v14M23 34v9M33 34v14M43 34v9M53 34v14M63 34v9M73 34v14M83 34v9" stroke="#a9705a" stroke-width="3"/>'
};
// Chuỗi 10 hạt và các hạt rời
const beads=n=>{
  const bead=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><circle cx="${x-3.500}" cy="${y-4}" r="3" fill="#fff" opacity=".8"/>`;
  const row=(k,y,c)=>`<path d="M4 ${y}h272" stroke="#e0ab45" stroke-width="3" stroke-linecap="round"/>${range(0,k-1).map(i=>bead(17+i*26+(i>4?12:0),y,c)).join('')}`;
  const loose=n-10;
  return `<svg class="m-beads" viewBox="0 0 280 ${loose>5&&loose<10?88:62}" role="img" aria-label="Các hạt ngọc">${row(10,16,'#ff6f9c')}${loose===10?row(10,46,'#ff6f9c'):range(0,loose-1).map(i=>bead(17+i%5*26,46+Math.floor(i/5)*27,'#8d78e0')).join('')}</svg>`;
};
const fence=(a,b)=>{
  const k=Math.min(130/a,78/b), w=a*k, h=b*k, x=(220-w)/2, y=26;
  return `<svg class="m-fence" viewBox="0 0 220 ${(h+34).toFixed(0)}" role="img" aria-label="${a===b?'Hình vuông cạnh '+a:`Hình chữ nhật dài ${a}, rộng ${b}`} xăng-ti-mét">
    <rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#c4e8b8" stroke="#ff6f9c" stroke-width="5" stroke-linejoin="round"/>${label(110,17,a+' cm')}<g>${`<text x="${(x+w+9).toFixed(1)}" y="${(y+h/2+6).toFixed(1)}" font-size="17" font-weight="800" fill="#a81955">${b} cm</text>`}</g></svg>`;
};

const VIEW={
  count:q=>heap(q.n,q.img),
  hear:q=>`<div class="m-hear" lang="en">${q.say[0]}</div>`,
  groups:q=>`<div class="m-two">${heap(q.a,q.img)}${heap(q.b,q.img)}</div>`,
  signs:q=>sum(q.a,null,q.b),
  find:q=>`<div class="m-hear" lang="en">${q.shape}</div>`,
  object:q=>`<svg class="m-obj" viewBox="0 0 100 100" aria-hidden="true">${OBJ[q.id]}</svg>`,
  add:q=>`<div class="m-two m-plus">${heap(q.a,q.img)}<b>+</b>${heap(q.b,q.img)}</div>${sum(q.a,'+',q.b,'=',null)}`,
  sub:q=>`${heap(q.a,q.img,q.b)}${sum(q.a,'-',q.b,'=',null)}`,
  seq:q=>`<div class="m-seq">${q.seq.map((n,i)=>i===q.at?box:`<span>${n}</span>`).join('')}</div>`,
  tens:q=>beads(q.n),
  clock:q=>clockFace(q.h,q.m),
  sum:q=>sum(q.text,'=',null),
  column:q=>`<div class="m-col"><b>${q.op==='-'?'−':q.op}</b><span>${q.a}</span><span>${q.b}</span></div>`,
  extreme:q=>`<div class="m-hear" lang="en">${q.big?'the biggest':'the smallest'}</div>`,
  perimeter:q=>fence(q.a,q.b),
  missing:q=>sum(q.left,q.op,q.right,'=',q.end),
  story:q=>`<div class="m-story"><p lang="en">${q.en}</p><small>${q.line}</small></div>`
};
export const mathView=q=>`<div class="m-view m-t-${q.t}">${VIEW[q.t](q)}</div>`;
export function optView(q,o){
  if(SHAPE[o]) return shape(o);
  if(q.t==='groups') return `<span class="m-side m-${o}">${o==='same'?'<b>=</b><small>bằng nhau</small>':`<b>${o==='left'?'←':'→'}</b><small>${o==='left'?'bên trái':'bên phải'}</small>`}</span>`;
  if(q.t==='clock'&&typeof o==='number') return `<span class="m-num">${o} <small>giờ</small></span>`;
  if(q.t==='perimeter') return `<span class="m-num">${o} <small>cm</small></span>`;
  return `<span class="m-num">${typeof o==='number'?show(o):o}</span>`;
}
