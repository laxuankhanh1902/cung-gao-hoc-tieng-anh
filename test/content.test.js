import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {KIDS,MAPS,TOPICS,MIXUPS,LESSONS,REVIEW,VOICE,PRAISE,YAY,ALMOST} from '../js/words.js';
import {makeMath,mathView,optView,numWords,SKILL_IDS} from '../js/math.js';
import {splitRounds,missionsOf,makeBoss,unitsOf} from '../js/core.js';
import {SOLVE as lop1} from './math1b-solve.js';
import {SOLVE as lop3} from './math3a-solve.js';
import {SOLVE as hinh} from './math3b-solve.js';

const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const image=f=>assert.ok(existsSync(new URL('../img/'+f,import.meta.url)),'thiếu hình '+f);
const kids=Object.keys(KIDS), places=MAPS.flatMap(m=>m.places), missions=TOPICS.flatMap(t=>t.missions);
const vocab=TOPICS.filter(t=>t.kind==='words'), sums=TOPICS.filter(t=>t.kind==='math');
const skillsOf=kid=>sums.filter(t=>t.kid===kid).flatMap(t=>t.missions.map(m=>m.math));

// Đọc ngược các đoạn tiếng Anh thành số, viết riêng để kiểm tra chéo với numWords
const VALUE=Object.fromEntries(['zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ').map((w,i)=>[w,i]),'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ').map((w,i)=>[w,20+i*10])].flat());
const one=clips=>{const i=clips.indexOf('thousand'); return i>=0?one(clips.slice(0,i))*1000+one(clips.slice(i+1)):clips.reduce((s,w)=>s+(w==='and'?0:w.includes(' ')?VALUE[w.split(' ')[0]]*(w.endsWith('thousand')?1000:100):VALUE[w]),0)};

test('bản đồ: mọi địa điểm nối đúng chủ đề và cảnh của từng bé',()=>{
  assert.equal(new Set(places.map(p=>p.id)).size,places.length);
  assert.equal(new Set(TOPICS.map(t=>t.id)).size,TOPICS.length);
  for(const p of places){
    assert.ok(p.name&&p.look,p.id);
    if(p.id==='garden'){assert.equal(p.topic,'review'); continue}
    assert.deepEqual(Object.keys(p.topic).sort(),[...kids].sort());
    for(const k of kids){const t=TOPICS.find(t=>t.id===p.topic[k]); assert.ok(t,p.id); assert.equal(t.kid,k); assert.equal(t.scene,p.id)}
  }
  for(const t of TOPICS) assert.ok(places.some(p=>p.topic?.[t.kid]===t.id),t.id);
});

test('đủ sách, đúng thứ tự: đủ Unit 1 đến 20, đủ bài toán, đi theo đường thì chỉ tăng',()=>{
  // Bài mới trong Toán 1 và Toán 3, Kết nối tri thức. Các số không có ở đây là bài luyện tập chung, thực hành trải nghiệm và ôn tập.
  const to=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  const BOOK={gao:[...to(1,7),...to(9,14),...to(16,21),...to(23,28),...to(30,34),...to(36,39),...to(45,48),...to(50,52),...to(54,57),...to(59,61),63,64,66,67,68,70,71,73,74,75],bap:[1,2,3,4,5,7,8,10,11,12,14,15,21,22,23,25,26,27,29,30,31,32,33,34,35,36]};
  for(const k of kids){
    const road=places.filter(p=>p.id!=='garden').map(p=>TOPICS.find(t=>t.id===p.topic[k]));
    const units=road.filter(t=>t.kind==='words').map(t=>+t.unit.match(/\d+/)[0]); assert.deepEqual(units,to(1,20),k);
    const sums=road.filter(t=>t.kind==='math').map(t=>t.missions.flatMap(m=>LESSONS[k][m.math])); assert.deepEqual([...new Set(sums.flat())].sort((a,b)=>a-b),BOOK[k],k);
    const last=road.filter(t=>t.kind==='math').map(t=>Math.max(...LESSONS[k][t.missions[0].math])); assert.deepEqual(last,[...last].sort((a,b)=>a-b),k);
  }
});

test('cảnh: chủ đề nào cũng có hàm vẽ',async()=>{
  const files=['art','scenes-dino','scenes-castle','scenes-sea','scenes-sweet','scenes-space'], all=Object.assign({},...await Promise.all(files.map(async f=>(await import(`../js/${f}.js`)).scenes)));
  for(const t of TOPICS) assert.equal(typeof all[t.scene],'function',t.scene);
});

test('mỗi bé: 20 Unit, 27 cụm toán, 8 trạm ôn tập ở cuối bản đồ, không học cùng loại quá hai lần liền',()=>{
  for(const k of kids){
    const mine=places.filter(p=>p.topic?.[k]).map(p=>TOPICS.find(t=>t.id===p.topic[k]).kind), n=mine.filter(x=>x==='math').length;
    assert.equal(mine.length,55); assert.equal(n,27); assert.equal(mine.filter(x=>x==='mix').length,8);
    mine.forEach((x,i)=>assert.ok(i<2||new Set(mine.slice(i-2,i+1)).size>1));
    for(const m of MAPS){assert.equal(m.places.length,7,m.id); assert.ok(m.places.every((p,i)=>!!p.boss===(i===6)))}
  }
});

test('nhiệm vụ: đủ chữ, đủ số lượng, tên con vật đúng',()=>{
  const old=/(?<!huy chương )Vàng/, text=[REVIEW,...missions];
  for(const m of text) for(const k of ['title','ask','step1','step2','done']){
    assert.ok(m[k]?.length>3,k); assert.doesNotMatch(m[k],old); assert.doesNotMatch(m[k],/Cún|(?<!Mimi )cún/); assert.equal(m[k],m[k].normalize('NFC'));
  }
  for(const m of missions){
    assert.ok(['vang','mimi','cun'].includes(m.who)); assert.ok(m.sos.length<=14,m.sos);
    assert.match(m.ask,m.who==='cun'?/^Gâu gâu!/:/^Meo!/); assert.match(m.done,m.who==='cun'?/^Gâu gâu!/:/^Meo!/);
    assert.match(m.title+m.step1+m.step2,/^(?!.*Mimi(?! (mèo|cún))).*$/,m.title); // người khác nhắc tới thì ghi rõ mèo hay cún
  }
  for(const t of TOPICS){
    assert.ok(t.name&&t.unit); for(const m of t.missions) assert.match(m.ask+m.done+m.title,new RegExp(KIDS[t.kid].name),t.id);
    if(t.kind==='words'){assert.equal(t.missions.length,splitRounds(t.words).length,t.id); assert.ok(splitRounds(t.words).every(r=>r.length>=3&&r.length<=5),t.id); assert.ok(t.missions.every(m=>!m.math))}
    else{assert.equal(t.words,undefined); for(const m of t.missions){if(t.kind==='math') assert.ok(SKILL_IDS.includes(m.math),m.math); assert.equal(m.things.length,5); m.things.forEach(image)}}
  }
  assert.equal(new Set(sums.flatMap(t=>t.missions.map(m=>m.math))).size,SKILL_IDS.length);
  assert.ok(TOPICS.filter(t=>t.scene==='forest').every(t=>t.missions.every(m=>m.who==='mimi')));
});

const AGAIN=['teacher','chair','bathroom','reading','singing','dancing','running','walking','painting','school','kitchen']; // sách học lại ở Unit khác
test('từ: đủ hình, nghĩa, câu ví dụ ngắn có chứa từ, một bé không học trùng từ',()=>{
  for(const t of vocab) for(const w of t.words){
    image(w.img); assert.ok(w.vi&&w.exVi); assert.ok(w.ex.split(' ').length<=6,w.ex); assert.match(w.ex,new RegExp('\\b'+w.en,'i'),w.ex);
  }
  for(const k of kids){const all=vocab.filter(t=>t.kid===k).flatMap(t=>t.words.map(w=>w.en)); const twice=all.filter((x,i)=>all.indexOf(x)!==i); assert.deepEqual(twice.filter(x=>!AGAIN.includes(x)),[])}
});

test('hình dễ nhầm: từ nào cũng còn đủ 3 đáp án sai để chọn',async()=>{
  const {AVOID=MIXUPS}=await import('../js/core.js'), clash=(a,b)=>[...AVOID,...MIXUPS].some(p=>p.includes(a)&&p.includes(b));
  for(const t of vocab) for(const w of t.words) assert.ok(t.words.filter(o=>o!==w&&!clash(o.en,w.en)).length>=3,w.en);
  for(const w of MIXUPS.flat()) assert.ok(vocab.some(t=>t.words.some(x=>x.en===w)),w);
});

test('giọng đọc: đủ câu, không trùng, không có chữ số, không trùng tên file',()=>{
  assert.equal(new Set(VOICE).size,VOICE.length);
  const file=x=>x.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
  assert.equal(new Set(VOICE.map(file)).size,VOICE.length);
  for(const x of VOICE) assert.match(x,/^[A-Za-z' ,.!?]+$/);
  for(const x of [...PRAISE,YAY,ALMOST,"Hello! Let's play!",...vocab.flatMap(t=>t.words.flatMap(w=>[w.en,w.ex]))]) assert.ok(VOICE.includes(x),x);
});

test('numWords: đọc đúng mọi số từ 0 tới 100 000',()=>{
  assert.deepEqual(numWords(345),['three hundred','and','forty','five']); assert.deepEqual(numWords(0),['zero']); assert.deepEqual(numWords(1000),['one thousand']);
  for(let n=0;n<=100000;n+=n<10000?1:7){
    const c=numWords(n);
    assert.equal(one(c),n); for(const x of c) assert.ok(VOICE.includes(x),x);
  }
});

// Tính lại đáp án chỉ từ những gì bé nhìn thấy trên màn hình
const visible=html=>html.replace(/<i class="m-box">\?<\/i>/g,' ? ').replace(/<(svg|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,' ').replace(/−/g,'-').replace(/\s+/g,' ').trim();
const calc=(a,op,b)=>({'+':a+b,'-':a-b,'×':a*b,':':a/b})[op];
const pics=html=>(html.match(/<img /g)??[]).length, off=html=>(html.match(/m-off/g)??[]).length;
const SOLVE={
  count:(q,h)=>pics(h),
  hear:q=>one(q.say),
  groups:(q,h)=>{const [a,b]=h.split('m-heap').slice(1).map(pics), most=q.say[0]==='Which has more?'; return a===b?'same':(a>b)===most?'left':'right'},
  signs:(q,h)=>{const [a,b]=visible(h).split('?').map(Number); return a>b?'>':a<b?'<':'='},
  find:q=>q.say[1],
  object:q=>({clock:'circle',plate:'circle',coin:'circle',gift:'square',tile:'square',flag:'triangle',pizza:'triangle',roof:'triangle',door:'rectangle',ruler:'rectangle'})[q.id],
  add:(q,h)=>{const [,a,b]=visible(h).match(/(\d+) \+ (\d+) = \?/).map(Number); assert.equal(pics(h),a+b); return a+b},
  sub:(q,h)=>{const [,a,b]=visible(h).match(/(\d+) - (\d+) = \?/).map(Number); assert.equal(pics(h),a); assert.equal(off(h),b); return a-b},
  seq:(q,h)=>{const s=visible(h).split(' '), at=s.indexOf('?'), v=s.map(Number), known=v.map((x,i)=>[x,i]).filter(([,i])=>i!==at), step=(known[1][0]-known[0][0])/(known[1][1]-known[0][1]);
    for(const [x,i] of known) assert.equal(x,known[0][0]+(i-known[0][1])*step); return known[0][0]+(at-known[0][1])*step},
  tens:(q,h)=>(h.match(/r="11"/g)??[]).length,
  clock:(q,h)=>{const [hour,min]=[...h.matchAll(/M60 60L([\d.]+) ([\d.]+)/g)].map(([,x,y])=>(Math.atan2(x-60,60-y)/Math.PI*180+360)%360), m=Math.round(min/6)%60, hr=Math.round((hour-m/2+360)/30)%12||12; return typeof q.answer==='number'?(assert.equal(m,0),hr):`${hr}:${String(m).padStart(2,'0')}`},
  sum:(q,h)=>{const [,a,op,b]=visible(h).match(/(\d+) (\S) (\d+) = \?/); return calc(+a,op,+b)},
  column:(q,h)=>{const [,op,a,b]=visible(h).match(/^(\S) (\d+) (\d+)$/); return calc(+a,op,+b)},
  extreme:q=>[...q.options].sort((a,b)=>a-b).at(/biggest/.test(q.say[0])?-1:0),
  perimeter:(q,h)=>{const [a,b]=[...h.matchAll(/(\d+) cm</g)].map(x=>+x[1]); assert.equal(q.say[0],a===b?'square':'rectangle'); return a+b+a+b},
  missing:(q,h)=>{const [,a,op,b,end]=visible(h).match(/^(\S+) (\S) (\S+) = (\d+)$/), fits=Array.from({length:1001},(_,x)=>x).filter(x=>calc(a==='?'?x:+a,op,b==='?'?x:+b)===+end); assert.equal(fits.length,1); return fits[0]},
  story:q=>{const [a,b]=q.en.match(/\d+/g).map(Number); assert.deepEqual(q.line.match(/\d+/g).map(Number),[a,b]);
    const op=q.say[0]==='How many are left?'?'-':q.say[0]==='How many for each?'?':':/Each/.test(q.en)?'×':'+'; return calc(a,op,b)}
};
Object.assign(SOLVE,lop1,lop3,hinh);

test('toán: mỗi lượt 10 câu khác nhau, đáp án đúng, lựa chọn không trùng',()=>{
  for(const kid of kids) for(const skill of skillsOf(kid)) for(let s=1;s<=120;s++){
    const qs=makeMath(skill,seeded(s*7919)), at=`${skill} #${s}`;
    assert.equal(qs.length,10,at); assert.equal(new Set(qs.map(q=>q.key)).size,10,at);
    for(const q of qs){
      const html=mathView(q), info=`${at} ${q.key}`;
      assert.equal(q.answer,SOLVE[q.t](q,html),info);
      assert.equal(q.options.length,kid==='gao'?4:3,info); assert.equal(new Set(q.options).size,q.options.length,info); assert.ok(q.options.includes(q.answer),info);
      assert.equal(new Set(q.options.map(o=>optView(q,o))).size,q.options.length,info);
      for(const o of q.options) if(typeof o==='number') assert.ok(Number.isInteger(o)&&o>=0&&o<=200000,info);
      for(const c of [...q.say,...q.after]) assert.ok(VOICE.includes(c),c);
      assert.ok(q.say.length&&q.after.length&&q.vi&&q.why,info); assert.doesNotMatch(html+q.why+q.vi,/undefined|NaN|null/,info);
      if(typeof q.answer==='number'&&q.t!=='clock') assert.equal(one(q.after),q.answer,info);
      if(kid==='bap'){assert.doesNotMatch(q.vi,/[+×:=-]/,info); if(typeof q.answer==='number') assert.ok(q.answer<=100,info)}
      for(const [,f] of html.matchAll(/img\/([\w-]+\.svg)/g)) image(f);
    }
  }
});

test('toán: đáp án đúng không nằm mãi một chỗ',()=>{
  for(const kid of kids) for(const skill of skillsOf(kid)){
    const at=new Set(); for(let s=1;s<60;s++) for(const q of makeMath(skill,seeded(s*31))) at.add(q.options.indexOf(q.answer)); assert.equal(at.size,kid==='gao'?4:3,skill);
  }
});

test('toán lớp 3: có đủ cộng, trừ, nhân, chia và phép tính có nhớ',()=>{
  const ops=new Set(skillsOf('gao').flatMap(k=>makeMath(k,seeded(5))).flatMap(q=>q.op??q.text?.match(/[×:]/)?.[0]??[])); assert.deepEqual([...ops].sort(),['+','-','×',':'].sort());
  for(let s=1;s<100;s++){const q=makeMath('add1000',seeded(s)); assert.ok(q.slice(0,5).every(x=>x.a%10+x.b%10<10)); assert.ok(q.every(x=>x.answer<=1000))}
});

test('trạm ôn tập: 10 câu trộn từ, câu và toán của đúng bản đồ, không trùng',()=>{
  for(const t of TOPICS.filter(t=>t.kind==='mix')) for(let s=1;s<=60;s++){
    const grade=KIDS[t.kid].grade, qs=makeBoss(t,seeded(s*7919),grade), at=t.id+' #'+s, mine=t.from.flatMap(x=>x.missions.map(m=>m.math)); assert.equal(qs.length,10,at);
    const words=qs.filter(q=>q.word), math=qs.filter(q=>q.skill); assert.equal(words.length,5,at); assert.equal(math.length,5,at);
    assert.equal(new Set(words.map(q=>q.word.en)).size,5,at); assert.equal(new Set(math.map(q=>q.skill+q.key)).size,5,at);
    for(const q of words){
      const n=grade===1?3:4; assert.equal(new Set(q.options.map(o=>o.en)).size,n,at+q.word.en); assert.ok(q.options.includes(q.word)); assert.ok(t.from.some(x=>x.words?.includes(q.word)));
      if(q.kind==='fill') assert.notEqual(q.word.ex.replace(new RegExp('\\b'+q.word.en,'i'),'_'),q.word.ex);
    }
    assert.equal(words.filter(q=>q.kind===(grade===1?'sent':'fill')).length,2,at);
    for(const q of math){assert.ok(mine.includes(q.skill),at); assert.ok(q.options.includes(q.answer))}
  }
});
