import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {KIDS,MAPS,TOPICS,MIXUPS,REVIEW,VOICE,PRAISE,YAY,ALMOST} from '../js/words.js';
import {makeMath,mathView,optView,numWords,SKILL_IDS} from '../js/math.js';

const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const image=f=>assert.ok(existsSync(new URL('../img/'+f,import.meta.url)),'thiếu hình '+f);
const kids=Object.keys(KIDS), places=MAPS.flatMap(m=>m.places), missions=TOPICS.flatMap(t=>t.missions);
const vocab=TOPICS.filter(t=>t.kind==='words'), sums=TOPICS.filter(t=>t.kind==='math');
const skillsOf=kid=>sums.filter(t=>t.kid===kid).flatMap(t=>t.missions.map(m=>m.math));

// Đọc ngược các đoạn tiếng Anh thành số, viết riêng để kiểm tra chéo với numWords
const VALUE=Object.fromEntries(['zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ').map((w,i)=>[w,i]),'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ').map((w,i)=>[w,20+i*10])].flat());
const one=clips=>clips.reduce((s,w)=>s+(w==='and'?0:w.includes(' ')?VALUE[w.split(' ')[0]]*(w.endsWith('thousand')?1000:100):VALUE[w]),0);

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

test('thứ tự sách: đi theo đường thì số Unit chỉ tăng, toán đi đúng trình tự bài',()=>{
  const BOOK={gao:'add1000 sub1000 times6 times7 times8 times9 divide missing problems compare4 perimeter clock5',bap:'count hear groups signs shapes add6 add10 sub6 sub10 mix10 tens sequence clock1'};
  for(const k of kids){
    const road=places.filter(p=>p.id!=='garden').map(p=>TOPICS.find(t=>t.id===p.topic[k]));
    const units=road.filter(t=>t.kind==='words').map(t=>+t.unit.match(/\d+/)[0]); assert.deepEqual(units,[...units].sort((a,b)=>a-b),k);
    assert.equal(road.flatMap(t=>t.missions.map(m=>m.math)).filter(Boolean).join(' '),BOOK[k]);
  }
});

test('cảnh: chủ đề nào cũng có hàm vẽ',async()=>{
  const files=['art','scenes-dino','scenes-castle'], all=Object.assign({},...await Promise.all(files.map(async f=>(await import(`../js/${f}.js`)).scenes)));
  for(const t of TOPICS) assert.equal(typeof all[t.scene],'function',t.scene);
});

test('mỗi bé: nửa tiếng Anh nửa toán, hai chỗ liền nhau không học cùng loại quá hai lần',()=>{
  for(const k of kids){
    const mine=places.filter(p=>p.topic?.[k]).map(p=>TOPICS.find(t=>t.id===p.topic[k]).kind), n=mine.filter(x=>x==='math').length;
    assert.equal(mine.length,21); assert.ok(n>=9&&n<=11,k+' '+n);
    mine.forEach((x,i)=>assert.ok(i<3||new Set(mine.slice(i-3,i+1)).size>1));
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
    if(t.kind==='words'){assert.equal(t.words.length%5,0); assert.equal(t.missions.length,t.words.length/5); assert.ok(t.missions.every(m=>!m.math))}
    else{assert.equal(t.words,undefined); for(const m of t.missions){assert.ok(SKILL_IDS.includes(m.math),m.math); assert.equal(m.things.length,5); m.things.forEach(image)}}
  }
  assert.equal(new Set(sums.flatMap(t=>t.missions.map(m=>m.math))).size,SKILL_IDS.length);
  assert.ok(TOPICS.filter(t=>t.scene==='forest').every(t=>t.missions.every(m=>m.who==='mimi')));
});

test('từ: đủ hình, nghĩa, câu ví dụ ngắn có chứa từ, một bé không học trùng từ',()=>{
  for(const t of vocab) for(const w of t.words){
    image(w.img); assert.ok(w.vi&&w.exVi); assert.ok(w.ex.split(' ').length<=6,w.ex); assert.match(w.ex.toLowerCase(),new RegExp('\\b'+w.en),w.ex);
  }
  for(const k of kids){const all=vocab.filter(t=>t.kid===k).flatMap(t=>t.words.map(w=>w.en)); assert.equal(new Set(all).size,all.length)}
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

test('numWords: đọc đúng mọi số từ 0 tới 9999',()=>{
  assert.deepEqual(numWords(345),['three hundred','and','forty','five']); assert.deepEqual(numWords(0),['zero']); assert.deepEqual(numWords(1000),['one thousand']);
  for(let n=0;n<10000;n++){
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

test('toán: mỗi lượt 10 câu khác nhau, đáp án đúng, lựa chọn không trùng',()=>{
  for(const kid of kids) for(const skill of skillsOf(kid)) for(let s=1;s<=300;s++){
    const qs=makeMath(skill,seeded(s*7919)), at=`${skill} #${s}`;
    assert.equal(qs.length,10,at); assert.equal(new Set(qs.map(q=>q.key)).size,10,at);
    for(const q of qs){
      const html=mathView(q), info=`${at} ${q.key}`;
      assert.equal(q.answer,SOLVE[q.t](q,html),info);
      assert.equal(q.options.length,kid==='gao'?4:3,info); assert.equal(new Set(q.options).size,q.options.length,info); assert.ok(q.options.includes(q.answer),info);
      assert.equal(new Set(q.options.map(o=>optView(q,o))).size,q.options.length,info);
      for(const o of q.options) if(typeof o==='number') assert.ok(Number.isInteger(o)&&o>=0&&o<10000,info);
      for(const c of [...q.say,...q.after]) assert.ok(VOICE.includes(c),c);
      assert.ok(q.say.length&&q.after.length&&q.vi&&q.why,info); assert.doesNotMatch(html+q.why+q.vi,/undefined|NaN|null/,info);
      if(typeof q.answer==='number'&&q.t!=='clock') assert.equal(one(q.after),q.answer,info);
      if(kid==='bap'){assert.doesNotMatch(q.vi,/[+×:=-]/,info); if(typeof q.answer==='number') assert.ok(q.answer<=20,info)}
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
