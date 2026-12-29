// Toán 3 (Gạo), sách Kết nối tri thức: các bài về số và phép tính. Đủ kiểu câu: bảng nhân, đặt tính, làm tròn, số La Mã.
import {numWords,range,int,mix,pick,show,near,steps,unique,pic,box} from './mathkit.js';

const TOP=100000;
const ask=(q,wrong,rng,min=1)=>({...q,options:near(q.answer,wrong,4,rng,min,TOP)});
const digits=n=>String(n).split('').map(Number);
const PLACE=['đơn vị','chục','trăm','nghìn','chục nghìn'];
const cap=s=>s[0].toUpperCase()+s.slice(1);

// ---- Đọc số bằng tiếng Việt: 1 305 → một nghìn ba trăm linh năm ----
const D='không một hai ba bốn năm sáu bảy tám chín'.split(' ');
const unit=(t,u)=>t>1&&u===1?'mốt':t>1&&u===4?'tư':t&&u===5?'lăm':D[u];
function three(n,full){
  const h=Math.floor(n/100), t=Math.floor(n/10)%10, u=n%10, out=[];
  if(h||full) out.push(D[h],'trăm');
  if(t) out.push(...t===1?['mười']:[D[t],'mươi']); else if(u&&out.length) out.push('linh');
  if(u) out.push(unit(t,u));
  return out.join(' ');
}
export const readVi=n=>n===0?D[0]:n<1000?three(n):`${three(Math.floor(n/1000))} nghìn${n%1000?' '+three(n%1000,true):''}`;

// Số hay viết nhầm: đổi chỗ hai chữ số, bỏ sót hoặc thêm số 0.
function mixups(n,rng){
  const s=String(n), out=[];
  for(let i=0;i+1<s.length;i++) out.push(+(s.slice(0,i)+s[i+1]+s[i]+s.slice(i+2)));
  if(s.includes('0')) out.push(+s.replace('0',''));
  const a=mix(out.filter(x=>x!==n&&String(x).length>=s.length-1&&x>9),rng);
  return [...a,n+10,n+100,n-10];
}
// Số có đúng len chữ số, zero: có chữ số 0 ở giữa.
function number(len,rng,zero){
  for(;;){const n=int(rng,10**(len-1),10**len-1), inner=String(n).slice(1); if(inner.includes('0')===zero&&n%10**(len-1)) return n}
}

// ---- Các kiểu câu hỏi về số ----
const read=(n,rng)=>ask({t:'aRead',n,vi:'Số này viết như thế nào?',say:numWords(n),answer:n,why:`${cap(readVi(n))} viết là ${show(n)}.`,after:numWords(n),key:'read'+n},mixups(n,rng),rng);
function name(n,rng){
  const options=near(n,mixups(n,rng),4,rng,10,TOP).map(readVi);
  return {t:'aName',n,vi:'Số này đọc như thế nào?',say:['What number is this?'],options,answer:readVi(n),why:`${show(n)} đọc là ${readVi(n)}.`,after:numWords(n),key:'name'+n};
}
const expand=(n,rng)=>{
  const s=digits(n), full=s.map((d,i)=>`${d} ${PLACE[s.length-1-i]}`).join(', ');
  return ask({t:'aExpand',n,vi:'Ghép lại thành số nào?',say:['What number is this?'],answer:n,why:`${full} là ${show(n)}.`,after:numWords(n),key:'expand'+n},mixups(n,rng),rng);
};
const next=(n,back,rng)=>{
  const answer=back?n-1:n+1;
  return ask({t:'aNext',n,back,vi:`Số liền ${back?'trước':'sau'} của ${show(n)} là số nào?`,say:[back?'What number comes before?':'What number comes next?'],answer,why:back?`Số liền trước thì bớt 1: ${show(n)} - 1 = ${show(answer)}.`:`Số liền sau thì thêm 1: ${show(n)} + 1 = ${show(answer)}.`,after:numWords(answer),key:`next${back}${n}`},
    [back?n+1:n-1,...mix([back?n-10:n+10,back?n-100:n+100,back?n-11:n+9],rng)],rng);
};
const digit=(n,rng)=>{
  const s=digits(n), len=s.length, at=pick(range(0,len-1).filter(i=>s[i]&&s.filter(d=>d===s[i]).length===1),rng), d=s[at], place=len-1-at, answer=d*10**place;
  const wrong=range(0,Math.max(3,len-1)).map(k=>d*10**k).filter(x=>x!==answer);
  return ask({t:'aDigit',n,at,vi:`Trong số ${show(n)}, chữ số ${d} có giá trị là bao nhiêu?`,say:['What is this digit worth?'],answer,why:`Chữ số ${d} ở hàng ${PLACE[place]} nên có giá trị là ${show(answer)}.`,after:numWords(answer),key:`digit${n}@${at}`},mix(wrong,rng),rng);
};
const hasSolo=n=>digits(n).some((d,i,s)=>d&&s.filter(x=>x===d).length===1);
const parts=(n,rng)=>{
  const s=digits(n), len=s.length, all=s.map((d,i)=>d*10**(len-1-i)).filter(Boolean), at=int(rng,0,all.length-1), answer=all[at], d=+String(answer)[0];
  return ask({t:'aParts',n,at,vi:'Số nào còn thiếu trong ô trống?',say:['What number is missing?'],answer,why:`${show(n)} = ${all.map(show).join(' + ')}.`,after:numWords(answer),key:`parts${n}@${at}`},mix(range(0,Math.max(3,len-1)).map(k=>d*10**k).filter(x=>x!==answer),rng),rng);
};
const order=(base,span,rng)=>{
  const set=new Set(); while(set.size<4) set.add(base+int(rng,0,span));
  const options=mix([...set],rng), up=rng()<.5, at=int(rng,1,2), row=[...options].sort((a,b)=>up?a-b:b-a);
  return {t:'aOrder',up,at,vi:up?'Xếp từ bé đến lớn. Số nào ở ô có dấu hỏi?':'Xếp từ lớn đến bé. Số nào ở ô có dấu hỏi?',say:['Put the numbers in order.'],options,answer:row[at],why:`Xếp đúng là ${row.map(show).join(up?' < ':' > ')}.`,after:numWords(row[at]),key:`order${up}${at}${row}`};
};
const extreme=(base,span,big,rng)=>{
  const set=new Set(); while(set.size<4) set.add(base+int(rng,0,span));
  const options=[...set], answer=big?Math.max(...options):Math.min(...options);
  return {t:'extreme',big,vi:big?'Số nào lớn nhất?':'Số nào bé nhất?',say:[big?'Which number is the biggest?':'Which number is the smallest?'],options,answer,why:`So sánh từng hàng từ trái sang phải: ${show(answer)} ${big?'lớn':'bé'} nhất.`,after:numWords(answer),key:['extreme',big,...[...options].sort((a,b)=>a-b)].join()};
};
const blocks=(n,rng)=>ask({t:'aBlocks',n,vi:'Các khối này ghép thành số nào?',say:['What number is this?'],answer:n,why:`${Math.floor(n/100)} trăm, ${Math.floor(n/10)%10} chục, ${n%10} đơn vị là ${n}.`,after:numWords(n),key:'blocks'+n},mixups(n,rng),rng);
const solo=(len,rng,zero=false)=>{let n; do n=number(len,rng,zero); while(!hasSolo(n)); return n};

// ---- Phép tính ----
const EN={'+':'plus','-':'minus','×':'times',':':'divided by'};
const calc=(a,op,b)=>({'+':a+b,'-':a-b,'×':a*b,':':a/b})[op];
const VERB={'+':'cộng','-':'trừ','×':'nhân',':':'chia'};
function sum(a,op,b,rng,wrong){
  const answer=calc(a,op,b);
  return ask({t:'sum',text:`${a} ${op} ${b}`,vi:`${a} ${op} ${b} bằng bao nhiêu?`,say:[...numWords(a),EN[op],...numWords(b)],answer,why:op===':'?`${a} : ${b} = ${answer}, vì ${b} × ${answer} = ${a}.`:`${a} ${op} ${b} = ${answer}`,after:numWords(answer),key:`${a}${op}${b}`},mix(wrong,rng),rng);
}
const tables=ks=>rng=>{
  const by=op=>(bs,n)=>mix(ks.flatMap(k=>bs.map(b=>op==='×'?[ks.includes(b)||rng()<.5?k:b,k,b]:[k*b,k,b])),rng).slice(0,n).map(([a,k,b])=>op==='×'?sum(a,'×',a===k?b:k,rng,[k*b+k,k*b-k,k+b,k*b+1]):sum(a,':',k,rng,[b+1,b-1,b+2,a-k]));
  const t=by('×'), d=by(':'), easy=[2,3,4,5], hard=[6,7,8,9];
  return [...t(easy,3),...d(easy,2),...mix([...t(hard,3),...d(hard,2)],rng)];
};
// Từng cột đều không nhớ
const col=(a,b)=>range(0,4).map(i=>[Math.floor(a/10**i)%10,Math.floor(b/10**i)%10]);
const flat=(a,op,b)=>op==='×'?digits(a).every(d=>d*b<10):col(a,b).every(([x,y])=>op==='+'?x+y<10:x>=y);
// Lỗi hay gặp: quên nhớ, hoặc lấy số lớn trừ số bé trong từng cột
const slip=(a,op,b)=>op==='×'?digits(a).reduce((s,d)=>s*10+d*b%10,0):col(a,b).reduce((s,[x,y],i)=>s+(op==='+'?(x+y)%10:Math.abs(x-y))*10**i,0);
function column(a,op,b,rng){
  const answer=calc(a,op,b), big=answer>=2000?[1000,-1000]:[], hop=[10,-10,...answer>=200?[100,-100]:[],...big].map(d=>answer+d);
  return ask({t:a<1000&&b<1000?'column':'aCol',a,b,op,vi:`Phép ${VERB[op]} này bằng bao nhiêu?`,say:[...numWords(a),EN[op],...numWords(b)],answer,why:`${show(a)} ${op} ${show(b)} = ${show(answer)}`,after:numWords(answer),key:`${a}${op}${b}`},[...flat(a,op,b)?[]:[slip(a,op,b)],...mix(op==='×'?[...hop,answer+b,answer-b]:hop,rng)],rng);
}
const adds=(lo,max)=>rng=>unique(i=>{
  for(;;){
    const a=int(rng,lo,max-lo/10), b=int(rng,i<3||i>7?lo/10:lo,i<3?lo-1:max-lo);
    if(a+b<=max&&b%10&&a%10&&flat(a,'+',b)===(i<5)) return column(a,'+',b,rng);
  }
});
const subs=(lo,max)=>rng=>unique(i=>{
  for(;;){
    const a=int(rng,lo*2,max-1), b=int(rng,i<3?lo/10:lo,i<3?lo-1:max-lo);
    if(a-b>lo/10&&b%10&&flat(a,'-',b)===(i<5)) return column(a,'-',b,rng);
  }
});
const muls=(lo,max,limit)=>rng=>unique(i=>{
  for(;;){
    const b=int(rng,2,i<4?4:9), a=int(rng,lo,Math.min(max,Math.floor(limit/b)));
    if(a*b<=limit&&a%10&&flat(a,'×',b)===(i<4)) return column(a,'×',b,rng);
  }
});
// Chia hết. Dễ: chữ số nào cũng chia hết cho số chia. Khó: có số dư chuyển sang hàng sau.
const divs=(lo,max)=>rng=>unique(i=>{
  for(;;){
    const b=int(rng,2,i<4?4:9), q=int(rng,Math.ceil(lo/b),Math.floor(max/b)), a=q*b;
    if(q<10||flat(q,'×',b)!==(i<4)||q%10===0) continue;
    const drop=String(q).includes('0')?[+String(q).replace('0','')]:[];
    return ask({t:'aDiv',a,b,op:':',vi:'Phép chia này bằng bao nhiêu?',say:[...numWords(a),'divided by',...numWords(b)],answer:q,why:`${show(a)} : ${b} = ${show(q)}, vì ${show(q)} × ${b} = ${show(a)}.`,after:numWords(q),key:`${a}:${b}`},[...drop,...mix([q+1,q-1,q+10,q-10,...q>200?[q+100,q-100]:[]],rng)],rng);
  }
});
// Tìm số còn thiếu, dùng lại hình của math.js
function gap(left,op,right,end,answer,how,wrong,rng){
  return ask({t:'missing',left,right,op,end,vi:'Số nào còn thiếu trong ô trống?',say:['What number is missing?'],answer,why:`Số cần tìm là ${answer}, vì ${how}.`,after:numWords(answer),key:[left,op,right,end].join()},wrong,rng);
}

// ---- Làm tròn ----
const PLACES={10:['chục','Round to the nearest ten.'],100:['trăm','Round to the nearest hundred.'],1000:['nghìn','Round to the nearest thousand.'],10000:['chục nghìn','Round to the nearest ten thousand.']};
const rounding=(plan)=>rng=>unique(i=>{
  const [to,lo,hi,line]=plan[i]; let n; do n=int(rng,lo,hi); while(n%to===0||n%10===0&&to===10);
  // Thỉnh thoảng gặp đúng số ở giữa để nhớ quy tắc: ở giữa thì làm tròn lên
  if(i%5===3) n=Math.floor(n/to)*to+to/2;
  if(n%to===0) n+=to/10;
  const low=Math.floor(n/to)*to, up=low+to, answer=n-low<up-n?low:up, next=Math.floor(n/(to/10))%10;
  return ask({t:line?'aLine':'aRound',n,to,vi:`Làm tròn ${show(n)} đến hàng ${PLACES[to][0]}.`,say:[PLACES[to][1]],answer,why:`Chữ số hàng ${PLACE[String(to).length-2]} là ${next}, ${next<5?'bé hơn 5 nên làm tròn xuống':'từ 5 trở lên nên làm tròn lên'} ${show(answer)}.`,after:numWords(answer),key:`${n}~${to}`},
    [answer===low?up:low,...mix([answer===low?low-to:up+to,...to<10000&&n>to*10?[Math.round(n/to/10)*to*10]:[],answer===low?up+to:low-to],rng),answer+2*to,answer+3*to],rng,0);
});

// ---- Số La Mã ----
const roman=n=>'X'.repeat(Math.floor(n/10))+['','I','II','III','IV','V','VI','VII','VIII','IX'][n%10];
const FLIP={4:6,6:4,9:11,11:9,14:16,16:14,5:10,10:5,12:7,19:20,20:19,1:5};
const romanWrong=(n,rng)=>[...FLIP[n]?[FLIP[n]]:[],...mix([n-1,n+1,n+5,n-5,n+2],rng)].filter(x=>x>0&&x<=20);

// ---- Chia có dư ----
const THINGS=[['ring','chiếc nhẫn','hộp'],['candy','cái kẹo','túi'],['cookie','cái bánh','đĩa'],['pearl','viên ngọc trai','hộp'],['bone','khúc xương','bát'],['fish','con cá','đĩa']];

// ---- Gấp, giảm, so sánh số lần: người thứ nhất, người thứ hai, đơn vị, đồ vật ----
const PAIRS=[['Mimi mèo','Hạt Tiêu','con','cá'],['Gạo','Công chúa','viên','ngọc'],['Bắp','Siêu nhân','ngôi','sao'],['Hạt Tiêu','Mimi cún','khúc','xương'],['Gạo','Bắp','cái','kẹo'],['Mimi cún','Mimi mèo','cái','nơ']];

// ---- Bài toán hai bước: f trả về [bước 1, bước 2], cả hai là [số, dấu, số] ----
const STORIES=[
  {ask:'How many are left?',make:r=>[int(r,30,60),int(r,11,30),int(r,12,29)],f:(a,b,c)=>[[a,'+',b],[a+b,'-',c]],en:(a,b,c)=>`A superhero saves ${a} cats. Then he saves ${b} more. ${c} cats go home.`,vi:(a,b,c)=>`Siêu nhân cứu ${a} chú mèo, rồi cứu thêm ${b} chú. ${c} chú đã về nhà. Còn lại bao nhiêu chú?`},
  {ask:'How many are left?',make:r=>[int(r,70,99),int(r,12,30),int(r,11,29)],f:(a,b,c)=>[[a,'-',b],[a-b,'-',c]],en:(a,b,c)=>`The princess has ${a} beads. She uses ${b} for a ring and ${c} for a crown.`,vi:(a,b,c)=>`Công chúa có ${a} hạt cườm, dùng ${b} hạt làm nhẫn và ${c} hạt làm vương miện. Còn lại bao nhiêu hạt?`},
  {ask:'How many in all?',make:r=>[int(r,12,40),int(r,5,19)],f:(a,b)=>[[a,'+',b],[a,'+',a+b]],en:(a,b)=>`Gạo has ${a} bows. The princess has ${b} more than Gạo.`,vi:(a,b)=>`Gạo có ${a} cái nơ, công chúa có nhiều hơn Gạo ${b} cái. Cả hai có bao nhiêu cái nơ?`},
  {ask:'How many in all?',make:r=>[int(r,25,48),int(r,5,19)],f:(a,b)=>[[a,'-',b],[a,'+',a-b]],en:(a,b)=>`Mimi mèo has ${a} fish. Hạt Tiêu has ${b} fewer than Mimi mèo.`,vi:(a,b)=>`Mimi mèo có ${a} con cá, Hạt Tiêu có ít hơn Mimi mèo ${b} con. Cả hai có bao nhiêu con cá?`},
  {ask:'How many in all?',make:r=>[int(r,4,9),int(r,3,6)],f:(a,b)=>[[a,'×',b],[a,'+',a*b]],en:(a,b)=>`Gạo has ${a} gems. The princess has ${b} times as many.`,vi:(a,b)=>`Gạo có ${a} viên ngọc, công chúa có gấp ${b} lần Gạo. Cả hai có bao nhiêu viên ngọc?`},
  {ask:'How many in all?',make:r=>[int(r,5,9),int(r,2,5)],f:(a,b)=>[[a,'×',b],[a,'+',a*b]],en:(a,b)=>`Mimi cún finds ${a} bones on Monday. On Tuesday he finds ${b} times as many.`,vi:(a,b)=>`Thứ Hai Mimi cún đào được ${a} khúc xương, thứ Ba đào được gấp ${b} lần. Cả hai ngày được bao nhiêu khúc?`},
  {ask:'How many in all?',make:r=>[int(r,3,9),int(r,4,9),int(r,3,19)],f:(a,b,c)=>[[a,'×',b],[a*b,'+',c]],en:(a,b,c)=>`Gạo has ${a} boxes. Each box has ${b} rings. She gets ${c} more rings.`,vi:(a,b,c)=>`Gạo có ${a} hộp, mỗi hộp ${b} chiếc nhẫn. Gạo được tặng thêm ${c} chiếc. Gạo có tất cả bao nhiêu chiếc nhẫn?`},
  {ask:'How many are left?',make:r=>[int(r,4,9),int(r,5,9),int(r,3,15)],f:(a,b,c)=>[[a,'×',b],[a*b,'-',c]],en:(a,b,c)=>`There are ${a} bags. Each bag has ${b} bones. Mimi cún eats ${c}.`,vi:(a,b,c)=>`Có ${a} túi, mỗi túi ${b} khúc xương. Mimi cún gặm hết ${c} khúc. Còn lại bao nhiêu khúc xương?`},
  {ask:'How many are left?',make:r=>[int(r,4,9),int(r,5,9),int(r,3,15)],f:(a,b,c)=>[[a,'×',b],[a*b,'-',c]],en:(a,b,c)=>`There are ${a} superheroes. Each one has ${b} stars. They give Bắp ${c} stars.`,vi:(a,b,c)=>`Có ${a} siêu nhân, mỗi siêu nhân có ${b} ngôi sao. Họ tặng Bắp ${c} ngôi sao. Họ còn lại bao nhiêu ngôi sao?`},
  {ask:'How many for each?',make:r=>{const c=int(r,3,9), b=int(r,3,15); return [c*int(r,3,9)+b,b,c]},f:(a,b,c)=>[[a,'-',b],[a-b,':',c]],en:(a,b,c)=>`Bắp has ${a} candies. He eats ${b}. Then ${c} friends share the rest.`,vi:(a,b,c)=>`Bắp có ${a} cái kẹo, ăn hết ${b} cái rồi chia đều số còn lại cho ${c} bạn. Mỗi bạn được bao nhiêu cái?`},
  {ask:'How many for each?',make:r=>{const c=int(r,3,8), s=c*int(r,5,9), a=int(r,6,s-6); return [a,s-a,c]},f:(a,b,c)=>[[a,'+',b],[a+b,':',c]],en:(a,b,c)=>`There are ${a} red roses and ${b} white roses in ${c} vases.`,vi:(a,b,c)=>`Có ${a} bông hồng đỏ và ${b} bông hồng trắng, cắm đều vào ${c} bình. Mỗi bình có bao nhiêu bông?`},
  {ask:'How many for each?',make:r=>{const c=int(r,3,8), s=c*int(r,5,9), a=int(r,6,s-6); return [a,s-a,c]},f:(a,b,c)=>[[a,'+',b],[a+b,':',c]],en:(a,b,c)=>`Hạt Tiêu has ${a} big fish and ${b} small fish. He puts them on ${c} plates.`,vi:(a,b,c)=>`Hạt Tiêu có ${a} con cá to và ${b} con cá nhỏ, xếp đều lên ${c} đĩa. Mỗi đĩa có bao nhiêu con?`}
];

// ---- Biểu thức: [các số], cách viết, cách tính từng bước, kết quả hay nhầm ----
const EXPR=[
  [r=>{const c=int(r,5,30); return [int(r,30,80),int(r,11,40),c]},(a,b,c)=>[`${a} + ${b} - ${c}`,`${a+b} - ${c}`,a+b-c,a+b+c]],
  [r=>{const b=int(r,11,40); return [int(r,b+10,90),b,int(r,5,40)]},(a,b,c)=>[`${a} - ${b} + ${c}`,`${a-b} + ${c}`,a-b+c,a-b-c]],
  [r=>{const c=int(r,2,6), k=int(r,2,5); return [c*int(r,1,Math.floor(9/c)),k,c]},(a,b,c)=>[`${a} × ${b} : ${c}`,`${a*b} : ${c}`,a*b/c,a*b-c]],
  [r=>[int(r,11,50),int(r,3,9),int(r,3,9)],(a,b,c)=>[`${a} + ${b} × ${c}`,`${a} + ${b*c}`,a+b*c,(a+b)*c]],
  [r=>{const b=int(r,2,8), c=int(r,3,9); return [int(r,b*c+5,99),b,c]},(a,b,c)=>[`${a} - ${b} × ${c}`,`${a} - ${b*c}`,a-b*c,(a-b)*c]],
  [r=>{const c=int(r,3,9); return [int(r,11,60),c*int(r,3,9),c]},(a,b,c)=>[`${a} + ${b} : ${c}`,`${a} + ${b/c}`,a+b/c,(a+b)/c]],
  [r=>{const a=int(r,3,20); return [a,int(r,3,30-a),int(r,3,6)]},(a,b,c)=>[`(${a} + ${b}) × ${c}`,`${a+b} × ${c}`,(a+b)*c,a+b*c]],
  [r=>{const c=int(r,3,20); return [int(r,3,9),c+int(r,2,9),c]},(a,b,c)=>[`${a} × (${b} - ${c})`,`${a} × ${b-c}`,a*(b-c),a*b-c]],
  [r=>{const b=int(r,6,30), c=int(r,3,9); return [c*int(r,3,9)+b,b,c]},(a,b,c)=>[`(${a} - ${b}) : ${c}`,`${a-b} : ${c}`,(a-b)/c,a-b/c]],
  [r=>{const b=int(r,11,40), c=int(r,5,30); return [int(r,b+c+5,99),b,c]},(a,b,c)=>[`${a} - (${b} + ${c})`,`${a} - ${b+c}`,a-(b+c),a-b+c]]
];

export const SKILLS={
  num1000(rng){
    const n=zero=>number(3,rng,zero);
    return [blocks(int(rng,1,3)*100+int(rng,1,5)*10+int(rng,1,9),rng),blocks(int(rng,1,3)*100+int(rng,1,9),rng),read(n(false),rng),expand(n(true),rng),next(int(rng,2,9)*100+int(rng,1,8),rng()<.5,rng),
      name(n(rng()<.5),rng),digit(solo(3,rng),rng),next(int(rng,2,9)*100,true,rng),extreme(int(rng,1,8)*100,99,rng()<.5,rng),order(int(rng,1,8)*100,99,rng)];
  },
  missAdd:rng=>unique(i=>{
    const max=i<5?90:900, kind=i%3, first=rng()<.5, x=int(rng,i<5?11:101,Math.floor(max/2)), b=int(rng,i<5?11:101,Math.floor(max/2)), near10=mix([x+10,x-10,x+1,x-1,...i<5?[]:[x+100]],rng);
    if(kind===0) return first?gap(null,'+',b,x+b,x,`${x+b} - ${b} = ${x}`,[x+2*b,...near10],rng):gap(b,'+',null,x+b,x,`${x+b} - ${b} = ${x}`,[x+2*b,...near10],rng);
    if(kind===1) return gap(null,'-',b,x,x+b,`${x} + ${b} = ${x+b}`,[Math.abs(x-b),...near10.map(v=>v+b)],rng);
    return gap(x+b,'-',null,b,x,`${x+b} - ${b} = ${x}`,[x+2*b,...near10],rng);
  }),
  table25:tables([2,5]),
  table34:tables([3,4]),
  missMul:rng=>unique(i=>{
    const kind=i<3?0:i<5?1:i<7?2:int(rng,0,2), k=int(rng,i<5?2:6,i<5?5:9), x=int(rng,i<3?2:3,9), p=k*x;
    if(kind===0) return rng()<.5?gap(null,'×',k,p,x,`${p} : ${k} = ${x}`,mix([x+1,x-1,p-k,x+2],rng),rng):gap(k,'×',null,p,x,`${p} : ${k} = ${x}`,mix([x+1,x-1,p-k,x+2],rng),rng);
    if(kind===1) return gap(null,':',k,x,p,`${x} × ${k} = ${p}`,mix([p+k,p-k,x+k,p+1],rng),rng);
    return gap(p,':',null,k,x,`${p} : ${k} = ${x}`,mix([x+1,x-1,p-k,x+2],rng),rng);
  }),
  mul2:muls(11,99,1000),
  scale:rng=>unique(i=>{
    const up=i%2===0, n=int(rng,2,i<4?6:9), k=int(rng,i<4?2:3,i<4?5:9), from=up?n:n*k, answer=up?n*k:n, story=i>4, [a,b,one,thing]=pick(PAIRS,rng);
    return ask({t:'aScale',up,from,k,who:story?up?[a,b]:['Lúc đầu','Lúc sau']:null,line:story?`${a} có ${from} ${one} ${thing}. ${up?`${b} có số ${thing} gấp ${k} lần ${a}`:`Đem tặng bạn, số ${thing} giảm đi ${k} lần`}.`:'',vi:story?`${up?b+' có':a+' còn'} bao nhiêu ${one} ${thing}?`:up?`Gấp ${from} lên ${k} lần được bao nhiêu?`:`Giảm ${from} đi ${k} lần được bao nhiêu?`,
      say:[...numWords(from),up?'times':'divided by',...numWords(k)],answer,why:up?`Gấp lên ${k} lần thì nhân với ${k}: ${from} × ${k} = ${answer}.`:`Giảm đi ${k} lần thì chia cho ${k}: ${from} : ${k} = ${answer}.`,after:numWords(answer),key:`${from}${up?'x':':'}${k}`},
      [up?from+k:from-k,...mix(up?[answer+from,answer-from,answer+1]:[answer+1,answer-1,answer+2],rng)],rng);
  }),
  remainder:rng=>{const things=mix(THINGS,rng); return unique(i=>{
    const b=int(rng,i<4?3:4,i<4?6:9), q=int(rng,2,i<4?Math.floor(18/b):9), r=int(rng,1,b-1), a=b*q+r, why=`${a} : ${b} = ${q} (dư ${r}), vì ${b} × ${q} = ${b*q}, thêm ${r} là ${a}.`;
    const spoken=[...numWords(a),'divided by',...numWords(b)], both=[...numWords(q),'remainder',...numWords(r)], key=`${a}:${b}`;
    if(i<4){
      const [img,thing,tray]=things[i], left=i%2===0;
      return ask({t:'aShare',a,b,img,left,line:`${a} ${thing}, mỗi ${tray} xếp ${b} ${thing.split(' ')[0]}.`,vi:left?`Xếp đầy các ${tray} rồi còn thừa mấy ${thing.split(' ')[0]}?`:`Xếp đầy được mấy ${tray}?`,say:[left?'How many are left?':'How many?'],answer:left?r:q,why,after:numWords(left?r:q),key},left?[q,...mix([r+1,r-1,b],rng)]:[r,...mix([q+1,q-1,q+2],rng)],rng,left?0:1);
    }
    if(i<7) return ask({t:'aRest',a,b,left:i!==5,vi:i===5?'Thương là số nào?':'Số dư là số nào?',say:i===5?spoken:['What is the remainder?'],answer:i===5?q:r,why,after:numWords(i===5?q:r),key},i===5?[q+1,q-1,r]:[q,...mix([r+1,r-1,b-r,b],rng)],rng,0);
    const pair=(x,y)=>`${x} dư ${y}`;
    // Số dư lớn hơn số chia là lỗi hay gặp nhất
    const wrong=[...new Set([pair(q-1,r+b),...mix([pair(q+1,r),pair(q,r===1?2:r-1),pair(q-1,r),pair(q,r+1)],rng)])].slice(0,3);
    return {t:'aRest',a,b,vi:`${a} : ${b} bằng mấy, dư mấy?`,say:spoken,options:mix([pair(q,r),...wrong],rng),answer:pair(q,r),why:`${a} : ${b} = ${q} (dư ${r}). Số dư phải bé hơn ${b}.`,after:both,key};
  })},
  div2:divs(20,99),
  twoStep(rng){
    return steps(STORIES.slice(0,7),STORIES.slice(7),rng).map(s=>{
      const v=s.make(rng), [one,two]=s.f(...v), mid=calc(...one), answer=calc(...two), text=p=>p.join(' ');
      return ask({t:'aTwo',en:`${s.en(...v)} ${s.ask}`,line:s.vi(...v),vi:'Bài này tính hai bước nhé!',say:[s.ask],answer,why:`${text(one)} = ${mid}, rồi ${text(two)} = ${answer}.`,after:numWords(answer),key:'two'+STORIES.indexOf(s)},[mid,...mix([answer+10,answer-10,answer+1,answer-1,v[0]+v[1]],rng)],rng);
    });
  },
  mul3:muls(101,499,1000),
  div3:divs(100,999),
  express:rng=>[...mix([0,1,2],rng),...mix([3,4,5],rng),...mix([6,7,8,9],rng)].map(k=>{
    const [make,show2]=EXPR[k]; let v,r; do{v=make(rng); r=show2(...v)}while(r[2]<2||r[2]===r[3]);
    const [expr,mid,answer,slip2]=r;
    return ask({t:'aExpr',expr,vi:'Biểu thức này bằng bao nhiêu?',say:['What is the answer?'],answer,why:`${k<3?'Tính từ trái sang phải':k<6?'Nhân chia trước, cộng trừ sau':'Tính trong ngoặc trước'}: ${expr} = ${mid} = ${answer}.`,after:numWords(answer),key:expr},[slip2,...mix([answer+10,answer-10,answer+1,answer-1,answer+2],rng)],rng);
  }),
  howMany:rng=>unique(i=>{
    const k=int(rng,2,i<5?5:9), n=int(rng,i<5?2:4,i<5?6:9), a=n*k, kind=i%3, [p,o,,thing]=pick(PAIRS,rng);
    return ask({t:'aRatio',a,b:n,who:kind===2?[p,o]:kind===1?['Số lớn','Số bé']:['Ruy băng hồng','Ruy băng tím'],unit:kind===0?'cm':'',vi:kind===0?'Ruy băng hồng dài gấp mấy lần ruy băng tím?':kind===1?`Số ${a} gấp mấy lần số ${n}?`:`Số ${thing} của ${p} gấp mấy lần của ${o}?`,say:['How many times bigger?'],answer:k,why:`Lấy số lớn chia cho số bé: ${a} : ${n} = ${k} (lần).`,after:numWords(k),key:`${a}/${n}`},[a-n,...mix([k+1,k-1,k+2],rng)],rng);
  }),
  num10000(rng){
    const n=zero=>number(4,rng,zero);
    return [read(n(false),rng),expand(n(false),rng),next(int(rng,1,9)*1000+int(rng,11,98),rng()<.5,rng),parts(n(false),rng),digit(solo(4,rng),rng),
      name(n(true),rng),expand(n(true),rng),next(...rng()<.5?[int(rng,2,10)*1000,true]:[int(rng,1,9)*1000+999,false],rng),order(int(rng,1,8)*1000+int(rng,0,8)*100,199,rng),read(n(true),rng)];
  },
  roman(rng){
    const easy=mix(range(1,10),rng), hard=mix(range(11,20),rng), seen=n=>ask({t:'aRoman',n,vi:'Số La Mã này là số mấy?',say:['What number is this?'],answer:n,why:`${roman(n)} là số ${n}.`,after:numWords(n),key:'r'+n},romanWrong(n,rng),rng);
    const write=n=>({t:'aToRoman',n,vi:`Số ${n} viết bằng số La Mã thế nào?`,say:numWords(n),options:near(n,romanWrong(n,rng),4,rng,1,20).map(roman),answer:roman(n),why:`${n} viết là ${roman(n)}.`,after:numWords(n),key:'w'+n});
    const clock=h=>({t:'aRomanClock',h,vi:'Đồng hồ chỉ mấy giờ?',say:['What time is it?'],options:near(h,[h%12+1,12,h===1?11:h-1,(h+5)%12+1],4,rng,1,12),answer:h,why:`Kim ngắn chỉ số ${roman(h)}: ${h} giờ.`,after:numWords(h),key:'c'+h});
    return [seen(easy[0]),seen(easy[1]),write(easy[2]),write(easy[3]),clock(int(rng,1,11)),seen(hard[0]),seen(hard[1]),seen(hard[2]),write(hard[3]),write(hard[4])];
  },
  round100:rounding([[10,21,99,1],[10,101,999,1],[100,110,990,1],[100,110,990,1],[10,101,999,1],[100,1101,9890,1],[10,1101,9890,0],[100,1101,9890,0],[10,1101,9890,0],[100,1101,9890,0]]),
  add10k:adds(1000,10000),
  sub10k:subs(1000,10000),
  mul4:muls(1001,4999,10000),
  div4:divs(1000,9999),
  num100k(rng){
    const n=zero=>number(5,rng,zero), base=int(rng,1,8)*10000;
    return [read(n(false),rng),expand(n(false),rng),extreme(base,9999,rng()<.5,rng),digit(solo(5,rng),rng),next(int(rng,1,9)*10000+int(rng,11,98),rng()<.5,rng),
      name(n(true),rng),parts(n(true),rng),expand(n(true),rng),order(base+int(rng,0,8)*1000,400,rng),next(...rng()<.5?[int(rng,2,10)*10000,true]:[int(rng,1,9)*10000+9999,false],rng)];
  },
  round1000:rounding([[1000,1100,9900,1],[1000,1100,9900,1],[1000,11000,98000,1],[1000,11000,98000,1],[10000,11000,89000,1],[10000,11000,89000,1],[1000,11000,98000,0],[10000,11000,89000,0],[10000,11000,89000,0],[1000,11000,98000,0]]),
  add100k:adds(10000,100000),
  sub100k:subs(10000,100000),
  mul5:muls(10001,49999,100000),
  div5:divs(10000,99999)
};

// ---- Hình vẽ ----
const INK='#5b2142', DEEP='#a81955';
const text=(x,y,t,size=16,fill=DEEP,at='middle')=>`<text x="${x}" y="${y}" text-anchor="${at}" font-size="${size}" font-weight="800" fill="${fill}">${t}</text>`;
const svg=(w,h,name,body,cls='m-a-svg')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}">${body}</svg>`;

// Tấm 100, thanh 10 và ô 1
function blockPic(n){
  const h=Math.floor(n/100), t=Math.floor(n/10)%10, u=n%10, S=60; let x=0, out='';
  const grid=(x,w)=>{let d=''; for(let i=1;i<10;i++) d+=`M${x} ${i*6}h${w}`+(w>9?`M${x+i*6} 0v${S}`:''); return `<path d="${d}" stroke="#fff" stroke-width=".9" opacity=".85"/>`};
  const under=(from,to,s)=>text(Math.max((from+to)/2,s.length*3.500),S+18,s,14);
  let from=x; for(let i=0;i<h;i++,x+=S+5) out+=`<rect class="m-a-100" x="${x}" y="0" width="${S}" height="${S}" rx="3" fill="#ff8fb5"/>${grid(x,S)}`;
  out+=under(from,x-5,'mỗi tấm 100'); x+=10; from=x;
  if(t){for(let i=0;i<t;i++,x+=10) out+=`<rect class="m-a-10" x="${x}" y="0" width="7" height="${S}" rx="2" fill="#a693ea"/>${grid(x,7)}`; x=Math.max(x,from+30); out+=under(from,x-3,'10'); x+=12; from=x}
  for(let i=0;i<u;i++) out+=`<rect class="m-a-1" x="${x+Math.floor(i/5)*12}" y="${i%5*12.500}" width="9" height="9" rx="2" fill="#ffc93d"/>`;
  x+=Math.ceil(u/5)*12; out+=under(from,x-3,'1');
  return svg(Math.max(x,150),S+22,'Các khối trăm, chục, đơn vị',out,'m-a-svg m-a-blocks');
}
// Tia số giữa hai số tròn, có 10 vạch
function linePic(n,to){
  const low=Math.floor(n/to)*to, X=v=>30+(v-low)/to*260, x=X(n);
  const at=Math.min(280,Math.max(40,x));
  return svg(320,92,`Tia số có số ${show(n)}`,`<path d="M12 56h296" stroke="#a693ea" stroke-width="5" stroke-linecap="round"/>${range(0,10).map(i=>`<path d="M${30+i*26} ${i%5?50:46}v${i%5?12:20}" stroke="#6d59c4" stroke-width="${i%5?2:4}" stroke-linecap="round"/>`).join('')}
    ${text(30,86,show(low),17)}${text(290,86,show(low+to),17)}<path d="M${x.toFixed(1)} 52l-7-13h14z" fill="#ff6f9c" stroke="#ff6f9c" stroke-width="3" stroke-linejoin="round"/><rect x="${(at-36).toFixed(1)}" y="4" width="72" height="28" rx="12" fill="#ff6f9c"/>${text(at.toFixed(1),24,show(n),18,'#fff')}<path d="M${x.toFixed(1)} 30v12" stroke="#ff6f9c" stroke-width="4"/>`);
}
// Sơ đồ đoạn thẳng cho gấp và giảm
function scalePic({up,from,k,who}){
  const top=who?17:2, H=26, W=296, gapY=who?24:14, cell=W/k, bar=(y,parts,fill,name,t)=>{
    const w=cell*parts;
    return `${name?text(2,y-5,name,14,INK,'start'):''}<g>${range(0,parts-1).map(i=>`<rect class="m-a-cell" x="${(2+i*cell).toFixed(1)}" y="${y}" width="${(cell-2).toFixed(1)}" height="${H}" rx="6" fill="${fill}"/>`).join('')}</g>${parts>1?`<rect x="${(2+w/2-19).toFixed(1)}" y="${y+2}" width="36" height="${H-4}" rx="9" fill="#fff"/>`:''}${text((1+w/2).toFixed(1),y+19,t,18,t==='?'?'#d42a70':DEEP)}`;
  };
  const y2=top+H+gapY;
  return svg(300,y2+H+2,'Sơ đồ so sánh hai thanh',bar(top,up?1:k,'#ff9dbd',who?.[0],from)+bar(y2,up?k:1,'#b9a9f2',who?.[1],'?'));
}
function ratioPic({a,b,who,unit}){
  const W=236, bar=(y,v,fill,edge,name)=>{const w=v/a*W; return `${text(4,y-5,name,14,INK,'start')}<rect x="4" y="${y}" width="${w.toFixed(1)}" height="22" rx="6" fill="${fill}"/><path d="M8 ${y+5}h${Math.max(2,w-8).toFixed(1)}M8 ${y+17}h${Math.max(2,w-8).toFixed(1)}" stroke="${edge}" stroke-width="1.500" stroke-dasharray="4 4"/>${text((w+11).toFixed(1),y+17,v+(unit?' '+unit:''),18,DEEP,'start')}`};
  return svg(300,92,'Hai thanh dài ngắn khác nhau',bar(18,a,'#ff9dbd','#fff',who[0])+bar(66,b,'#b9a9f2','#fff',who[1]));
}
// Chữ số La Mã vẽ bằng nét, có chân ở trên và dưới
const GLYPH={I:[16,'M8 4v32M3 4h10M3 36h10'],V:[32,'M7 4l9 32 9-32M2 4h10M20 4h10'],X:[32,'M7 4l18 32M25 4L7 36M2 4h10M20 4h10M2 36h10M20 36h10']};
const glyphs=s=>{let x=0; const d=[...s].map(c=>{const g=`<path d="${GLYPH[c][1]}" transform="translate(${x} 0)"/>`; x+=GLYPH[c][0]+4; return g}).join(''); return [d,x-4]};
const romanSvg=(s,cls)=>{const [d,w]=glyphs(s); return svg(w,40,'Số La Mã '+s,`<g fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round">${d}</g>`,cls)};
function romanClock(h){
  const at=(i,r)=>[60+r*Math.sin(i/6*Math.PI),60-r*Math.cos(i/6*Math.PI)], [x,y]=at(h,21);
  return svg(120,120,'Đồng hồ số La Mã',`<circle cx="60" cy="60" r="57" fill="#a693ea"/><circle cx="60" cy="60" r="51" fill="#fff"/>${range(1,12).map(i=>{const [d,w]=glyphs(roman(i)), [a,b]=at(i,40), k=.265; return `<g transform="translate(${(a-w*k/2).toFixed(1)} ${(b-20*k).toFixed(1)}) scale(${k})" fill="none" stroke="${INK}" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round">${d}</g>`}).join('')}
    <path d="M60 60L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#d42a70" stroke-width="6" stroke-linecap="round"/><path d="M60 60L60 32" stroke="#6d59c4" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4.500" fill="${INK}"/>`,'m-clock');
}
const expandPic=n=>`<div class="m-a-chips">${digits(n).map((d,i,s)=>d?`<span class="m-a-p${s.length-1-i}"><b>${d}</b> ${PLACE[s.length-1-i]}</span>`:'').join('')}</div>`;
const minus=s=>s.replaceAll('-','−');

export const VIEW={
  aBlocks:q=>blockPic(q.n),
  aRead:q=>`<div class="m-a-words">${readVi(q.n)}</div>`,
  aName:q=>`<div class="m-hear">${show(q.n)}</div>`,
  aExpand:q=>expandPic(q.n),
  aNext:q=>`<div class="m-a-next">${q.back?`${box}<span>${show(q.n)}</span>`:`<span>${show(q.n)}</span>${box}`}</div>`,
  aDigit:q=>{const s=String(q.n), at=q.at; return `<div class="m-a-digit">${[...s].map((d,i)=>`<span class="${i===at?'m-a-on':''}${s.length>3&&i===s.length-4?' m-a-th':''}">${d}</span>`).join('')}</div>`},
  aParts:q=>{const s=digits(q.n), all=s.map((d,i)=>d*10**(s.length-1-i)).filter(Boolean); return `<div class="m-a-parts"><b>${show(q.n)}</b><div><i>=</i>${all.map((v,i)=>i===q.at?box:`<span>${show(v)}</span>`).join('<i>+</i>')}</div></div>`},
  aOrder:q=>`<div class="m-a-order">${range(0,3).map(i=>i===q.at?box:'<u></u>').join(`<i>${q.up?'&lt;':'&gt;'}</i>`)}</div>`,
  aCol:q=>`<div class="m-col"><b>${minus(q.op)}</b><span>${show(q.a)}</span><span>${show(q.b)}</span></div>`,
  aDiv:q=>`<div class="m-a-div"><span>${show(q.a)}</span><div><span>${q.b}</span>${box}</div></div>`,
  aLine:q=>linePic(q.n,q.to),
  aRound:q=>`<div class="m-a-round"><span>${show(q.n)}</span><i>→</i>${box}</div>`,
  aRoman:q=>romanSvg(roman(q.n),'m-a-roman'),
  aToRoman:q=>`<div class="m-hear">${q.n}</div>`,
  aRomanClock:q=>romanClock(q.h),
  aShare:q=>`<div class="m-a-share">${range(1,q.a).map(()=>pic(q.img)).join('')}</div><p class="m-a-cap">${q.line}</p>`,
  aRest:q=>`<div class="m-a-expr"><span>${q.a} : ${q.b} =</span>${q.left===true?'<u></u>':box}<span>dư</span>${q.left===false?'<u></u>':box}</div>`,
  aTwo:q=>`<div class="m-story m-a-two"><p lang="en">${q.en}</p><small>${q.line}</small></div>`,
  aExpr:q=>`<div class="m-a-expr"><span>${minus(q.expr)} =</span>${box}</div>`,
  aScale:q=>`${q.line?`<p class="m-a-cap">${q.line}</p>`:''}${scalePic(q)}`,
  aRatio:q=>ratioPic(q)
};
export const OPT={
  aName:(q,o)=>`<span class="m-a-txt">${o}</span>`,
  aToRoman:(q,o)=>romanSvg(o,'m-a-ro'),
  aRomanClock:(q,o)=>`<span class="m-num">${o} <small>giờ</small></span>`,
  aRatio:(q,o)=>`<span class="m-num">${o} <small>lần</small></span>`
};
export const CLIPS=['thousand','remainder','What number is this?','What number comes next?','What number comes before?','What is this digit worth?','Put the numbers in order.','Round to the nearest ten.','Round to the nearest hundred.','Round to the nearest thousand.','Round to the nearest ten thousand.','What is the remainder?','What is the answer?','How many times bigger?'];
