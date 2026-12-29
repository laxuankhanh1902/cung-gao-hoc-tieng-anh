// Tính lại đáp án của js/math1b.js chỉ từ những gì bé nhìn thấy trên màn hình.
import assert from 'node:assert/strict';
const count=(h,re)=>(h.match(re)??[]).length, nums=s=>(s.match(/\d+/g)??[]).map(Number);
const visible=h=>h.replace(/<i class="m-box">\?<\/i>/g,' ? ').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,' ').replace(/−/g,'-').replace(/\s+/g,' ').trim();
const texts=h=>[...h.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)</g)].map(([,x,y,t])=>({x:+x,y:+y,t}));
const fronts=h=>[...h.matchAll(/m-c-front" x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"/g)].map(([,w,k])=>w===k?'cube':'cuboid');
const only=list=>{assert.equal(list.length,1); return list[0]};
const DAYS=['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'], dayAfter=(d,k)=>{const i=DAYS.findIndex(x=>x.toLowerCase()===d.toLowerCase()); assert.ok(i>=0,d); return DAYS[(i+k+7)%7]};
const NAMES={'chú mèo':'cat','chú cún':'dog','chú thỏ':'rabbit','rô bốt':'robot','khủng long':'dino','chú chim':'bird','gấu bông':'teddy-bear','quả bóng':'ball','ô tô':'car','cặp sách':'school-bag','bánh kem':'cake'};
const spots=h=>{
  const box=h.indexOf('m-c-box'), top=+(h.match(/<rect x="76" y="(\d+)" width="168"/)?.[1]??0);
  return [...h.matchAll(/<image href="img\/([\w-]+)\.svg" x="([\d.]+)" y="([\d.]+)" width="(\d+)"/g)].map(m=>({name:m[1],x:+m[2],mid:+m[2]+m[4]/2,y:+m[3],end:+m[3]+ +m[4],front:m.index>box})).map(p=>({...p,
    place:top?(p.mid<76||p.mid>244?'cạnh bàn':p.end<=top+4?'trên bàn':p.y>top&&'dưới bàn'):box>0?(p.x+2*(p.mid-p.x)<=112||p.x>=216?'cạnh hộp':p.front?'trước hộp':'sau hộp'):''}));
};
const rowPlace=(all,p)=>{const i=[...all].sort((a,b)=>a.x-b.x).indexOf(p); return ['bên trái','ở giữa','bên phải'][i]};
const shapeOf=s=>s.startsWith('<circle')?'circle':s.startsWith('<path')?'triangle':(([,w,h])=>w===h?'square':'rectangle')(s.match(/ width="([\d.]+)" height="([\d.]+)"/));
const rods=h=>count(h,/class="m-c-ten"/g)*10+count(h,/class="m-c-one"/g), cut=h=>count(h,/class="m-c-ten" opacity/g)*10+count(h,/rx="2" fill="#ffc93d" opacity/g);
const calc=(a,op,b)=>op==='+'?a+b:a-b;

export const SOLVE={
  csplit:(q,h)=>{const [n,a]=texts(h).map(x=>x.t).filter(x=>x!=='?').map(Number); assert.deepEqual(nums(q.vi),[n,a]); if(/m-c-dot/.test(h)){assert.equal(count(h,/m-c-dot/g),n); assert.equal(count(h,/m-c-new/g),n-a)} return n-a},
  cpat:(q,h)=>{
    const cells=[...h.matchAll(/<g class="m-c-cell"[^>]*>(<[^>]+>)|stroke-dasharray/g)].map(m=>m[1]?shapeOf(m[1]):null), at=cells.indexOf(null); assert.equal(only(cells.filter(x=>!x)),null);
    // Thử mọi chu kỳ 2 hoặc 3, chu kỳ nào khớp cũng phải cho cùng một hình
    const fits=[2,3].filter(p=>cells.every((x,i)=>!x||cells.every((y,j)=>!y||(i-j)%p||x===y))).map(p=>cells.find((x,i)=>x&&(i-at)%p===0)); return only([...new Set(fits)]);
  },
  cfig:(q,h)=>shapeOf(only(h.match(/<(circle|rect|path)[^>]*m-c-gap[^>]*>/g))),
  csolid:q=>({'Khối lập phương':'cube','Khối hộp chữ nhật':'cuboid'})[q.vi.replace(' ở đâu nè?','')],
  cthing:(q,h)=>only(fronts(h)),
  cshelf:(q,h)=>fronts(h).filter(x=>x==='cube').length,
  cstack:(q,h)=>{assert.ok(fronts(h).every(x=>x==='cube')); return fronts(h).length},
  cwho:(q,h)=>{
    const all=spots(h), at=q.vi.match(/^Ai ở (.+)\?$/)[1], side=at.match(/^bên (trái|phải) (.+)$/);
    if(at==='giữa') return all.find(p=>rowPlace(all,p)==='ở giữa').name;
    if(!side) return only(all.filter(p=>p.place===at)).name;
    const ref=all.find(p=>p.name===NAMES[side[2]]); return only(all.filter(p=>side[1]==='trái'?p.x<ref.x:p.x>ref.x)).name;
  },
  cspot:(q,h)=>{const all=spots(h), p=all.find(x=>x.name===NAMES[q.vi.replace(' ở đâu?','').toLowerCase()]); return p.place||rowPlace(all,p)},
  ctens:(q,h)=>{const n=count(h,/m-c-bunch/g); assert.equal(texts(h).filter(x=>x.t==='10').length,n); return n*10+count(h,/m-c-stick/g)},
  cplace:(q,h)=>{const [,t,u]=visible(h).match(/^chục (\d) đơn vị (\d)$/).map(Number); assert.deepEqual(nums(q.vi),[t,u]); return t*10+u},
  cdigit:(q,h)=>{const n=visible(h); assert.equal(+n,nums(q.vi)[0]); return +n[/chục/.test(q.vi)?0:1]},
  csigns:(q,h)=>{const [a,b]=visible(h).split('?').map(Number); if(/m-c-one|m-c-ten/.test(h)) assert.equal(rods(h),a+b); return a>b?'>':a<b?'<':'='},
  cchart:(q,h)=>{const t=texts(h), gap=t.find(x=>x.t==='?'), known=t.filter(x=>x!==gap), of=k=>Math.round(+k.t-(Math.round((k.x-gap.x)/62)+Math.round((k.y-gap.y)/42)*10)); return only([...new Set(known.map(of))])},
  clong:(q,h)=>{
    const items=[...h.matchAll(/data-c="(\w+)" data-size="([\d.]+)"/g)].map(([,c,s])=>[c,+s]).sort((a,b)=>a[1]-b[1]); if(items[0][1]===items[1][1]){assert.equal(items.length,2); return 'same'}
    return items.at(/dài|cao/.test(q.vi.split(' nào ')[1])?-1:0)[0];
  },
  ccm:(q,h)=>{const [,a,b]=h.match(/m-c-guide" d="M(\d+) 0V52M(\d+)/).map(Number), at=x=>+texts(h).find(k=>k.x===x&&/^\d+$/.test(k.t)).t; return at(b)-at(a)},
  cspan:(q,h)=>{const xs=[...h.matchAll(/m-c-unit" transform="translate\((\d+)/g)].map(m=>+m[1]), wide=+h.match(/m-c-thing"[^>]* width="(\d+)"/)[1], n=wide/(xs[1]-xs[0]); if(!/khoảng/.test(q.vi)) assert.equal(xs.length,n); return n},
  csum:(q,h)=>{
    const v=visible(h), [,a,op,b]=v.match(/^(\d+) (\S) (\d+) = \?$/)??(([,o,x,y])=>[0,x,o,y])(v.match(/^(\S) (\d+) (\d+)$/)); assert.deepEqual(nums(q.vi),[+a,+b]);
    if(/m-c-rods/.test(h)){assert.equal(rods(h),op==='+'?+a+ +b:+a); assert.equal(cut(h),op==='+'?0:+b)} return calc(+a,op,+b);
  },
  cstory:(q,h)=>{const [a,b]=nums(q.vi), all=count(h,/<img /g), gone=count(h,/m-off/g), more=/thêm/.test(q.vi); assert.equal(/thêm/.test(visible(h)),more); assert.equal(all,more?a+b:a); assert.equal(gone,more?0:b); return all-gone},
  ctale:(q,h)=>{const [,a,w,b]=visible(h).match(/^(\d+) (thêm|bớt) (\d+)$/); assert.deepEqual(nums(q.vi),[+a,+b]); assert.equal(/thêm/.test(q.vi),w==='thêm'); return calc(+a,w==='thêm'?'+':'-',+b)},
  cweek:(q,h)=>{const t=texts(h).map(x=>x.t); assert.equal(t.length,7); return DAYS[t.indexOf('?')]},
  cseven:(q,h)=>texts(h).length,
  cday:(q,h)=>{const m=q.vi.match(/^Hôm nay là (.+)\. (Ngày mai|Hôm qua)/); assert.ok(visible(h).includes('Hôm nay '+m[1])&&visible(h).includes(m[2]+' ?')); return dayAfter(m[1],m[2]==='Ngày mai'?1:-1)},
  cpage:(q,h)=>{const [,n,d]=texts(h).map(x=>x.t), k=/^Hôm qua/.test(q.vi)?-1:/^Ngày mai/.test(q.vi)?1:0; return /thứ/.test(q.vi)?dayAfter(d,k):+n+k}
};
