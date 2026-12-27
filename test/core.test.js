import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {TOPICS,PLACES,GIFTS,PRAISE,YAY,ALMOST} from '../js/words.js';
import {splitRounds,makeQuiz,retryQuestion,makeTiles,hasGift,pickGift,finishRound,normalize,isDone,AVOID,earnPate,pickReview} from '../js/core.js';

const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const fake=n=>Array.from({length:n},(_,i)=>({en:'w'+i}));
const food=TOPICS.find(t=>t.id==='food'), body=TOPICS.find(t=>t.id==='body');

test('chia lượt: 5 từ một lượt, dư 1-2 thì gộp, dư 3-4 thì tách',()=>{
  const sizes=n=>splitRounds(fake(n)).map(r=>r.length);
  assert.deepEqual(sizes(5),[5]); assert.deepEqual(sizes(10),[5,5]);
  assert.deepEqual(sizes(6),[6]); assert.deepEqual(sizes(12),[5,7]);
  assert.deepEqual(sizes(8),[5,3]); assert.deepEqual(sizes(9),[5,4]);
});

test('ra đề: mỗi từ một câu, 4 lựa chọn khác nhau, có đáp án đúng',()=>{
  for(let s=1;s<200;s++) for(const t of TOPICS) for(const round of splitRounds(t.words)){
    const qs=makeQuiz(round,t.words,seeded(s),true);
    assert.deepEqual(qs.map(q=>q.word.en).sort(),round.map(w=>w.en).sort());
    for(const q of qs){
      assert.equal(new Set(q.options.map(o=>o.en)).size,4);
      assert.ok(q.options.includes(q.word));
      for(const [a,b] of AVOID) assert.ok(!(q.word.en===a&&q.options.some(o=>o.en===b)) && !(q.word.en===b&&q.options.some(o=>o.en===a)));
    }
    assert.equal(new Set(qs.map(q=>q.kind)).size,3);
  }
});

test('máy không có giọng tiếng Anh thì không có câu nghe',()=>{
  for(let s=1;s<100;s++) assert.ok(makeQuiz(body.words,body.words,seeded(s),false).every(q=>q.kind!=='listen'));
});

test('hỏi lại chỉ còn 2 lựa chọn, vẫn có đáp án đúng',()=>{
  const q=makeQuiz(body.words,body.words,seeded(3),true)[0], r=retryQuestion(q,seeded(5));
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

test('quà: có khi còn từ chưa học, chơi lại thì không, không trùng món',()=>{
  let st=normalize(null); const rounds=TOPICS.flatMap(t=>splitRounds(t.words)); const got=[];
  for(const r of rounds){
    assert.equal(hasGift(st,r,GIFTS),true);
    const g=pickGift(st,GIFTS,seeded(got.length+7)); assert.ok(!got.includes(g.id)); got.push(g.id);
    st=finishRound(st,r,{},g,1000);
    assert.equal(isDone(st,r),true); assert.equal(hasGift(st,r,GIFTS),false);
  }
  assert.equal(got.length,GIFTS.length); assert.equal(pickGift(st,GIFTS,seeded(1)),null);
});

test('tiến độ: cộng dồn số lần gặp và số lần nhầm, không sửa trạng thái cũ',()=>{
  const a=normalize(null), b=finishRound(a,body.words,{nose:2},null,5), c=finishRound(b,body.words,{nose:1},null,9);
  assert.deepEqual(a.words,{}); assert.deepEqual(c.words.nose,{n:2,miss:3,last:9}); assert.equal(c.words.eye.miss,0);
});

test('dữ liệu lưu bị hỏng vẫn mở được game',()=>{
  const base=normalize(null);
  for(const bad of [undefined,'x',5,[],{words:7,items:'a',wear:null,room:{}},{words:{nose:null,x:{n:'a'}},items:['khong-co',3]}]){
    const s=normalize(bad); assert.deepEqual(Object.keys(s).sort(),Object.keys(base).sort());
    assert.deepEqual(s.items,[]); assert.deepEqual(s.words,{});
  }
  assert.ok(TOPICS.every(t=>t.missions.length===splitRounds(t.words).length&&t.missions.every(m=>m.who&&m.sos)));
  const ok=finishRound(base,body.words,{},GIFTS[0],1); assert.deepEqual(normalize(JSON.parse(JSON.stringify(ok))),ok);
});

test('dữ liệu từ: đủ hình, nghĩa, câu ví dụ ngắn có chứa từ',()=>{
  assert.equal(body.words.length+food.words.length,15);
  for(const t of TOPICS){
    assert.ok(PLACES.some(p=>p.topic===t.id)); assert.ok(t.words.length>=5);
    for(const w of t.words){
      assert.ok(existsSync(new URL('../img/'+w.img,import.meta.url)),w.img);
      assert.ok(w.vi&&w.ex&&w.exVi); assert.ok(w.ex.split(' ').length<=6,w.ex); assert.ok(w.ex.toLowerCase().includes(w.en),w.ex);
    }
  }
});

test('pate: nhớ ngay thì được, nhầm hoặc nhờ mèo thì không, ít nhất 1 hộp',()=>{
  const r=body.words;
  assert.equal(earnPate(r,{},new Set()),5); assert.equal(earnPate(r,{nose:1},new Set(['eye'])),3);
  assert.equal(earnPate(r,{},new Set(),2),10); assert.equal(earnPate(r,{},new Set(r.map(w=>w.en))),1);
  for(const p of [-3,'9',1.5,NaN,null]) assert.equal(normalize({pate:p}).pate,0);
  assert.equal(normalize({pate:7}).pate,7);
});

test('ôn tập: chỉ lấy từ đã học, từ lâu chưa gặp và hay nhầm lên trước',()=>{
  let st=normalize(null); assert.deepEqual(pickReview(st,TOPICS),[]);
  st=finishRound(st,body.words,{},null,1); st=finishRound(st,food.words.slice(0,5),{egg:2},null,5);
  assert.deepEqual(pickReview(st,TOPICS).map(w=>w.en).sort(),body.words.map(w=>w.en).sort());
  st=finishRound(st,body.words,{},null,9); assert.equal(pickReview(st,TOPICS)[0].en,'egg');
});

test('giọng đọc: từ, câu ví dụ và lời khen nào cũng có file thu sẵn',()=>{
  const file=x=>x.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')+'.mp3';
  for(const x of [...TOPICS.flatMap(t=>t.words.flatMap(w=>[w.en,w.ex])),...PRAISE,YAY,ALMOST,"Hello! Let's play!"]) assert.ok(existsSync(new URL('../audio/'+file(x),import.meta.url)),x);
});
