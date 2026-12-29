import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {TOPICS,MAPS,VOICE} from '../js/words.js';
import {WARDROBE} from '../js/wardrobe.js';
import {makeMath,SKILL_IDS} from '../js/math.js';
import {phrases,numWords} from '../js/mathkit.js';
import {splitRounds,missionsOf,makeQuiz,retryQuestion,makeTiles,giftsLeft,pickGift,finishRound,normalize,isDone,unitsOf,AVOID,earnPate,pickReview,learned,toggle,wearOf,route} from '../js/core.js';

const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const fake=n=>Array.from({length:n},(_,i)=>({en:'w'+i}));
const lessons=TOPICS.filter(t=>t.kind==='words'), kid=k=>normalize(null).kids[k], m=(t,i=0)=>missionsOf(t)[i];
const food=TOPICS.find(t=>t.id==='food'), body=TOPICS.find(t=>t.id==='body');

test('chia lượt: 5 từ một lượt, dư 1-2 thì gộp, dư 3-4 thì tách',()=>{
  const sizes=n=>splitRounds(fake(n)).map(r=>r.length);
  assert.deepEqual(sizes(5),[5]); assert.deepEqual(sizes(10),[5,5]);
  assert.deepEqual(sizes(6),[6]); assert.deepEqual(sizes(12),[5,7]);
  assert.deepEqual(sizes(8),[5,3]); assert.deepEqual(sizes(9),[5,4]);
});

test('ra đề lớp 3: mỗi từ một câu, 4 lựa chọn khác nhau, có đáp án đúng',()=>{
  for(let s=1;s<60;s++) for(const t of lessons) for(const round of splitRounds(t.words)){
    const qs=makeQuiz(round,t.words,seeded(s),3);
    assert.deepEqual(qs.map(q=>q.word.en).sort(),round.map(w=>w.en).sort());
    for(const q of qs){
      assert.equal(new Set(q.options.map(o=>o.en)).size,4,t.id+' '+q.word.en); assert.ok(q.options.includes(q.word));
      for(const [a,b] of AVOID) assert.ok(!(q.word.en===a&&q.options.some(o=>o.en===b)) && !(q.word.en===b&&q.options.some(o=>o.en===a)));
    }
    assert.equal(new Set(qs.map(q=>q.kind)).size,3);
  }
});

test('ra đề lớp 1: chỉ nghe hoặc xem chữ rồi chọn hình, 3 lựa chọn',()=>{
  for(let s=1;s<60;s++) for(const t of lessons) for(const q of makeQuiz(t.words.slice(0,5),t.words,seeded(s),1)){
    assert.ok(['listen','read'].includes(q.kind)); assert.equal(new Set(q.options.map(o=>o.img)).size,3,t.id+' '+q.word.en); assert.ok(q.options.includes(q.word));
  }
});

test('hỏi lại chỉ còn 2 lựa chọn, vẫn có đáp án đúng',()=>{
  const q=makeQuiz(body.words,body.words,seeded(3))[0], r=retryQuestion(q,seeded(5));
  assert.equal(r.options.length,2); assert.ok(r.options.includes(q.word)); assert.equal(r.retry,true); assert.equal(r.kind,q.kind);
});

test('ghép chữ: đủ mọi chữ cái, bỏ khoảng trắng',()=>{
  const has=(tiles,word)=>{const t=[...tiles]; return [...word.replace(/ /g,'')].every(c=>{const i=t.indexOf(c); if(i<0)return false; t.splice(i,1); return true})};
  for(let s=1;s<100;s++) for(const w of ['egg','teddy bear','chicken','ear']){
    const tiles=makeTiles(w,seeded(s));
    assert.ok(has(tiles,w)); assert.ok(!tiles.includes(' ')); assert.ok(tiles.length<=Math.max(9,w.length));
    assert.notEqual(tiles.slice(0,w.length).join(''),w);
  }
});

test('ghép chữ lớp 1: không có chữ thừa',()=>{
  for(const w of new Set(lessons.flatMap(t=>t.words.map(w=>w.en)))) assert.deepEqual(makeTiles(w,seeded(5),1).sort(),unitsOf(w).sort());
});

test('ghép từng tiếng: cụm dài như open your book thì ghép cả tiếng',()=>{
  assert.deepEqual(unitsOf('open your book'),['open','your','book']); assert.deepEqual(unitsOf('art room'),[...'artroom']); assert.deepEqual(unitsOf('basketball'),[...'basketball']);
  for(let s=1;s<60;s++){const t=makeTiles('open your book',seeded(s),3,[{en:'close your book'},{en:'sit down'}]); assert.equal(new Set(t).size,4); assert.ok(['open','your','book'].every(x=>t.includes(x))); assert.notEqual(t.slice(0,3).join(' '),'open your book')}
});

test('quà: nhiệm vụ mới luôn có, chơi lại thì cứ 2 lần được một, không trùng, hết đồ thì thôi',()=>{
  for(const k of ['gao','bap']){
    let st=kid(k); const got=new Set(st.items), free=got.size, all=TOPICS.filter(t=>t.kid===k).flatMap(missionsOf);
    const take=x=>{const g=pickGift(st,k,x.id,seeded(got.size+7)); if(g){assert.ok(!got.has(g.id)); assert.ok(g.kid===k||g.kid==='both'); got.add(g.id)} st=finishRound(st,x,{},g,1000); return !!g};
    for(const x of all){const left=giftsLeft(st,k).length; assert.equal(take(x),left>0); assert.ok(isDone(st,x.id))}
    if(giftsLeft(st,k).length>2) assert.deepEqual([take(all[0]),take(all[0]),take({...all[0],id:null}),take(all[0])],[false,true,false,true]);
    for(let i=0;i<300;i++) take(all[0]);
    assert.equal(giftsLeft(st,k).length,0); assert.equal(pickGift(st,k,all[0].id),null); assert.ok(got.size>free);
  }
});

test('tủ đồ: mỗi chỗ một món, đồ trong phòng bày thoải mái, mã không trùng',()=>{
  assert.equal(new Set(WARDROBE.map(g=>g.id)).size,WARDROBE.length);
  assert.deepEqual(toggle(['hoodie'],'princess'),['princess']); assert.deepEqual(toggle(['princess'],'princess'),[]);
  assert.deepEqual(toggle(['princess'],'crown'),['princess','crown']); assert.deepEqual(toggle(['heartlamp'],'catbed'),['heartlamp','catbed']);
  assert.deepEqual(toggle(['bow'],'mimicrown'),['mimicrown']); assert.deepEqual(toggle(['bow'],'vanghat'),['bow','vanghat']);
  assert.deepEqual(wearOf(['princess','pearl','bow']),{outfit:'princess',head:null,neck:'pearl',hand:null});
});

test('tiến độ: cộng dồn số lần gặp và số lần nhầm, không sửa trạng thái cũ',()=>{
  const a=kid('gao'), b=finishRound(a,m(body),{nose:2},null,5), c=finishRound(b,m(body),{nose:1},null,9);
  assert.deepEqual(a.words,{}); assert.deepEqual(c.words.nose,{n:2,miss:3,last:9}); assert.equal(c.words.eye.miss,0); assert.deepEqual(c.done,['body-0']);
});

test('toán: xong thì được đánh dấu, không lẫn vào danh sách từ',()=>{
  const x=m(TOPICS.find(t=>t.kind==='math')), st=finishRound(kid(x.topic.kid),x,{},null,1);
  assert.deepEqual(st.words,{}); assert.ok(isDone(st,x.id)); assert.equal(x.round.length,5);
});

test('dữ liệu lưu bị hỏng vẫn mở được game',()=>{
  const base=normalize(null);
  for(const bad of [undefined,'x',5,[],{words:7,items:'a'},{kids:7},{kids:{gao:5,bap:[]}},{kids:{gao:{words:{nose:null,x:{n:'a'}},items:['khong-co',3],done:['khong-co',1]}}}]) assert.deepEqual(normalize(bad),base);
  const ok=finishRound(base.kids.gao,m(body),{},WARDROBE.find(g=>g.id==='crown'),1), all={...base,kids:{...base.kids,gao:ok}};
  assert.deepEqual(normalize(JSON.parse(JSON.stringify(all))),all);
});

test('bản cũ chỉ có Gạo: giữ nguyên từ, pate, đồ đã có và nhiệm vụ đã xong',()=>{
  const words=Object.fromEntries(m(body).round.map(w=>[w.en,{n:1,miss:0,last:3}]));
  const {kids:{gao,bap},sfx}=normalize({v:1,words,items:['princess','bow'],on:['bow','princess'],pate:9,sfx:false,place:'clinic'});
  assert.equal(sfx,false); assert.equal(gao.pate,9); assert.deepEqual(gao.done,['body-0']); assert.ok(gao.items.includes('princess')&&gao.items.includes('bow'));
  assert.deepEqual(gao.on,['bow','princess']); assert.deepEqual(bap,kid('bap'));
});

test('pate: nhớ ngay thì được, nhầm hoặc nhờ bạn thú thì không, ít nhất 1 hộp',()=>{
  const r=m(body).round.map(w=>w.en);
  assert.equal(earnPate(r,{},new Set()),5); assert.equal(earnPate(r,{nose:1},new Set(['eye'])),3);
  assert.equal(earnPate(r,{},new Set(),2),10); assert.equal(earnPate(r,{},new Set(r)),1); assert.equal(earnPate([...r,...r.map(x=>x+2)],{},new Set(),.5),5);
  for(const p of [-3,'9',1.5,NaN,null]) assert.equal(normalize({pate:p}).kids.gao.pate,0);
  assert.equal(normalize({pate:7}).kids.gao.pate,7);
});

test('ôn tập: chỉ lấy từ đã học, từ lâu chưa gặp và hay nhầm lên trước',()=>{
  const T=[body,food]; let st=kid('gao'); assert.deepEqual(pickReview(st,T),[]);
  st=finishRound(st,m(body),{},null,1); st=finishRound(st,m(food),{egg:2},null,5);
  assert.deepEqual(pickReview(st,T).map(w=>w.en).sort(),m(body).round.map(w=>w.en).sort()); assert.equal(learned(st,T).length,10);
  st=finishRound(st,m(body),{},null,9); assert.equal(pickReview(st,T)[0].en,'egg');
});

test('giọng đọc: câu nào cũng có file thu sẵn, không câu nào trùng tên file',()=>{
  const file=x=>x.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')+'.mp3';
  assert.equal(new Set(VOICE.map(file)).size,VOICE.length);
  const missing=VOICE.filter(x=>!existsSync(new URL('../audio/'+file(x),import.meta.url))); assert.deepEqual(missing,[]);
});

test('giọng đọc toán: số nào từ 0 tới 100 000 và câu nào cũng có cụm thu sẵn',()=>{
  const need=new Set(), add=c=>phrases(c).forEach(p=>need.add((p.mid?'m-':'')+p.text.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')));
  for(let n=0;n<=100000;n+=n<10000?1:7){add(numWords(n)); add([...numWords(n),'plus'])}
  for(let k=1;k<=100;k++){add(numWords(k*1000)); add([...numWords(k*1000),'plus'])}
  for(const k of SKILL_IDS) for(let i=0;i<200;i++) for(const q of makeMath(k)){add(q.say); add(q.after)}
  assert.deepEqual([...need].filter(x=>!existsSync(new URL(`../audio/toan/${x}.mp3`,import.meta.url))),[]);
  assert.deepEqual(phrases([...numWords(345),'plus',...numWords(45020)]).map(p=>p.text),['three hundred and','forty five','plus','forty five thousand','and','twenty']);
});

test('đường đi: xong nhà này mới mở nhà kế, đi hết được cả tám bản đồ',()=>{
  const places=MAPS.flatMap(m=>m.places);
  for(const k of ['gao','bap']){
    let st=kid(k), seen=[]; assert.deepEqual([...route(st,k).open],['home']); assert.equal(route(st,k).next.id,'home');
    for(let r=route(st,k);r.next;r=route(st,k)){
      const i=places.findIndex(p=>p.id===r.next.id); assert.deepEqual([...r.open],places.slice(0,i+1).map(p=>p.id)); seen.push(r.next.id);
      const ms=missionsOf(TOPICS.find(t=>t.id===r.next.topic[k])).filter(x=>!isDone(st,x.id)); assert.ok(ms.length);
      for(const x of ms){assert.equal(route(st,k).next.id,r.next.id); st=finishRound(st,x,{},null,1)}
    }
    assert.equal(seen.length,55); assert.equal(route(st,k).open.size,places.length);
  }
  const old={...kid('gao'),done:['add1000-gao-0','add1000-gao-1','body-0']}, r=route(old,'gao'); assert.equal(r.next.id,'home'); assert.deepEqual([...r.open],['home','kitchen']); assert.ok(!route({...old,done:['zoo-gao-0']},'gao').open.has('unicorn')); // dữ liệu cũ vẫn vào lại được chỗ đã xong
});
