// Tính lại đáp án toán 3 (js/math3b.js) chỉ từ hình và chữ bé nhìn thấy.
import {OPT} from '../js/math3b.js';

const all=(h,re)=>[...h.matchAll(re)].map(m=>m.slice(1)), nums=s=>(s.match(/-?\d+(\.\d+)?/g)??[]).map(Number), sum=a=>a.reduce((s,x)=>s+x,0);
const flat=h=>h.replace(/<i class="m-box">\?<\/i>/g,' ? ').replace(/<[^>]+>/g,' ').replace(/−/g,'-').replace(/\s+/g,' ').trim();
const money=s=>Number(s.replace(/\s/g,'')), texts=h=>all(h,/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)</g).map(([x,y,t])=>({x:+x,y:+y,t}));
const only=(q,ok)=>{const hit=q.options.filter(o=>ok(OPT[q.t]?OPT[q.t](q,o):String(o),o)); return hit.length===1?hit[0]:`${hit.length} đáp án đúng`};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), WEEK=['thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy','chủ nhật'];
const days=m=>new Date(Date.UTC(2025,m,0)).getUTCDate();
// Đa giác đầu tiên trong hình và các góc của nó
const corners=h=>{const d=h.match(/<path d="M([^"zA-Z]+(?:L[^"zA-Z]+)+)z"/); return d?d[1].split('L').map(nums):[]};
const angle=(p,a,b)=>{const u=[a[0]-p[0],a[1]-p[1]], v=[b[0]-p[0],b[1]-p[1]]; return Math.acos((u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v))/Math.PI*180};
const angles=P=>P.map((p,i)=>angle(p,P.at(i-1),P[(i+1)%P.length])), right=a=>Math.abs(a-90)<2.5, rights=h=>angles(corners(h)).filter(right).length;
const sides=P=>P.map((p,i)=>dist(p,P[(i+1)%P.length])), equal=(a,b)=>Math.abs(a-b)<1;
// Diện tích từng phần và phần nào được tô
const parts=h=>{
  const circle=all(h,/<path d="M50 35L([\d.]+) ([\d.]+)A32 32 0 0 1 ([\d.]+) ([\d.]+)z" fill="(#\w+)"/g).map(([a,b,c,d,f])=>[Math.round((Math.atan2(c-50,35-d)-Math.atan2(a-50,35-b))/Math.PI*180+720)%360,f]);
  return circle.length?circle:all(h,/<rect [^>]*width="([\d.]+)" height="([\d.]+)" fill="(#\w+)"/g).map(([w,g,f])=>[w*g,f]);
};
const isPart=(h,n)=>{const p=parts(h), s=sum(p.map(x=>x[0])), on=sum(p.filter(x=>x[1]!=='#fff').map(x=>x[0])); return Math.abs(on/s-1/n)<.02};
const cells=h=>(h.replace(/<rect[^>]*fill="#ffe9a8"[^>]*>/g,'').match(/<rect /g)??[]).length;
const WORD={hai:2,ba:3,tư:4,năm:5,sáu:6};
const lines=h=>all(h,/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)"/g).map(l=>l.map(Number)).map(([a,b,c,d])=>[[a,b],[c,d]]);
const nearest=(h,p,r=99)=>texts(h).filter(t=>/^[A-Z]$/.test(t.t)).map(t=>[dist([t.x,t.y-5],p),t.t]).filter(x=>x[0]<r).sort((a,b)=>a[0]-b[0])[0]?.[1];
const grams=s=>sum([...s.matchAll(/([+-]?) ?(\d+) (cm|mm|kg|g|lít|ml)(?!\p{L})/gu)].map(([,op,n,u])=>(op==='-'?-1:1)*n*({cm:10,mm:1,kg:1000,g:1,lít:1000,ml:1})[u]));
const calendar=h=>all(h,/<td>(\d*)<\/td>/g).map(([n],i)=>({n:+n,k:i%7})).filter(c=>c.n), weekday=t=>WEEK.findIndex(d=>t.toLowerCase().includes(d));
const board=h=>h.includes('m-b-table')?(([names,v])=>names.map((n,i)=>[n,v[i]]))([all(h,/<th>([^<]*)<\/th>/g).map(x=>x[0]).filter(x=>x!=='Bạn'&&!x.startsWith('Số ')),all(h,/<td>(\d+)</g).map(x=>+x[0])]):
  (([u])=>all(h,/<div><b>([^<]+)<\/b><span>(.*?)<\/span>/g).map(([n,row])=>[n,row.match(/<img/g).length*u]))(nums(flat(h.match(/<small>.*<\/small>/)[0])));
const stats=(q,h)=>{
  const t=board(h), v=t.map(x=>x[1]), who=t.filter(([n])=>q.vi.includes(n)).sort((a,b)=>q.vi.indexOf(a[0])-q.vi.indexOf(b[0]));
  return /ít .* nhất/.test(q.vi)?t.find(x=>x[1]===Math.min(...v))[0]:/nhất/.test(q.vi)?t.find(x=>x[1]===Math.max(...v))[0]:/tất cả/.test(q.vi)?sum(v):/nhiều hơn/.test(q.vi)?who[0][1]-who[1][1]:who[0][1];
};
const COLOUR={'#f0506e':'đỏ','#ffc93d':'vàng','#58a6ee':'xanh','#9a7fe0':'tím'}, bag=h=>all(h,/class="m-b-b"[^>]*fill="(#\w+)"/g).map(x=>COLOUR[x[0]]);
const chance=(list,c)=>list.every(x=>x===c)?'chắc chắn':list.includes(c)?'có thể':'không thể';
const LIFE={'Sau thứ Hai là thứ Ba':'chắc chắn','Một tuần có 7 ngày':'chắc chắn','Tháng 1 có 31 ngày':'chắc chắn','Mặt Trời mọc ở phía đông':'chắc chắn','Cục đá thả vào nước nóng sẽ tan':'chắc chắn',
  'Mimi mèo đẻ ra trứng':'không thể','Con voi chui lọt hộp sữa':'không thể','Tháng 2 có 31 ngày':'không thể','Con cá lái xe máy đi chợ':'không thể','Một ngày có 30 giờ':'không thể','Sau thứ Hai là Chủ nhật':'không thể',
  'Ngày mai trời mưa':'có thể','Bữa tối nay có món cá':'có thể','Bắp chọn kem dâu':'có thể','Tung đồng xu được mặt ngửa':'có thể','Hạt Tiêu ngủ trưa trên ghế':'có thể'};
const FITS={mèo:'kg',chó:'kg',táo:'g','trứng gà':'g',chì:'cm',kiến:'mm',voi:'kg',sữa:'ml',Xô:'l',Thìa:'ml',cửa:'m',xu:'mm'}, ABOUT={'Cặp sách':'3 kg','trái cây':'200 ml',sách:'24 cm',chó:'8 kg','bánh mì':'100 g',tẩy:'4 cm'}, WARM={sôi:100,tan:0,'khỏe mạnh':37,hè:36,đông:6};
const lookup=(map,s)=>map[Object.keys(map).sort((a,b)=>b.length-a.length).find(k=>s.includes(k))];

export const SOLVE={
  bline:(q,h)=>sum(all(h,/>(\d+) cm</g).map(x=>+x[0])),
  bdial:(q,h)=>{const [,[x,y]]=lines(h.split('m-b-hand')[1])[0]; return Math.round(((Math.atan2(x-80,98-y)/Math.PI*180+360)%360)/36)%10},
  bbal:(q,h)=>{const [l,r]=h.split('m-b-l')[1].split('m-b-r').map(s=>sum(all(s,/>(\d+) k?g</g).map(x=>+x[0]))); return r-l},
  bjug:(q,h)=>sum(h.split('m-b-water').slice(1).map(s=>{const y=+s.match(/d="M[\d.]+ ([\d.]+)/)[1], t=texts(s).filter(t=>/^\d+$/.test(t.t)), [a,b]=t; return Math.round(+a.t+(y-(a.y-5))/(b.y-a.y)*(b.t-a.t))})),
  bfrac:(q,h)=>{const p=parts(h); return new Set(p.map(x=>Math.round(x[0]/3))).size<=2&&p.filter(x=>x[1]!=='#fff').length===1?'1/'+p.length:'?'},
  bfpick:(q,h)=>only(q,o=>isPart(o,nums(flat(h))[1])),
  bpart:(q,h)=>{const n=nums(flat(h))[1]; return WORD[q.vi.match(/Một phần (\S+)/)[1]]===n?h.match(/<img/g).length/n:NaN},
  bsome:(q,h)=>{const n=h.match(/<img/g).length; return `1/${n/(n-h.match(/m-off/g).length)}`},
  bseg:(q,h)=>{const [half,whole]=texts(h).filter(t=>/cm|\?/.test(t.t)).sort((a,b)=>a.y-b.y).map(t=>parseInt(t.t)); return half?half*2:whole/2},
  bmid:(q,h)=>{const c=all(h,/<circle cx="([\d.]+)" cy="38"/g).map(x=>+x[0]), m=(Math.min(...c)+Math.max(...c))/2; return texts(h).find(t=>'MNPQ'.includes(t.t)&&Math.abs(t.x-m)<2).t},
  bcirc:(q,h)=>{const [r,d]=texts(h).filter(t=>/cm|\?/.test(t.t)).sort((a,b)=>a.y-b.y).map(t=>parseInt(t.t)); return r?r*2:d/2},
  bname:(q,h)=>{const o=nearest(h,[80,72]), name=l=>l.map(p=>dist(p,[80,72])<2?o:nearest(h,p,16)), want=lines(h).filter(([a,b])=>/đường kính/.test(q.vi)?dist(a,b)>103:dist(a,[80,72])<2); return want.length===1?name(want[0]).join(''):'?'},
  bcentre:(q,h)=>{const t=texts(h).find(t=>dist([t.x-12,t.y+6],[100,72])<1); return t.t},
  bangle:q=>only(q,o=>{const [a,b]=lines(o); return right(angle(a[0],a[1],b[1]))!==/không vuông/.test(q.vi)}),
  bhas:q=>only(q,o=>rights(o)>0),bcount:(q,h)=>rights(h),
  bcorner:(q,h)=>{const P=corners(h), i=angles(P).findIndex(right); return nearest(h,P[i])},
  bsides:(q,h)=>corners(h).length,
  bfind:(q,h)=>only(q,o=>{const P=corners(o), s=sides(P), r=rights(o); return {triangle:P.length===3,quadrilateral:P.length===4,square:P.length===4&&r===4&&equal(s[0],s[1]),rectangle:P.length===4&&r===4}[flat(h)]}),
  bfact:(q,h)=>only(q,o=>{const P=corners(h), s=sides(P), r=rights(h), t=flat(o), [n]=nums(t); return /cạnh dài|cạnh ngắn/.test(t)?equal(s[0],s[2])&&equal(s[1],s[3])&&!equal(s[0],s[1]):/cạnh bằng nhau/.test(t)?s.every(x=>equal(x,s[0])):/Không có góc vuông/.test(t)?r===0:/góc vuông/.test(t)?r===n:P.length===n}),
  bside:(q,h)=>{const v=texts(h).filter(t=>/cm/.test(t.t)).map(t=>[t.y,parseInt(t.t)]); const top=v.find(x=>x[0]<20)[1], left=v.find(x=>x[0]>20)?.[1]; return /DC/.test(q.vi)?top:left??top},
  bsolid:(q,h)=>{if(h.includes('<ellipse')) return /r="60"/.test(h)?'sphere':'cylinder'; const s=sides(corners(h)); return equal(s[0],s[1])?'cube':'cuboid'},
  bframe:(q,h)=>h.includes('dasharray')?{mặt:6,cạnh:12,đỉnh:(h.match(/<circle/g)??[]).length}[q.vi.match(/mặt|cạnh|đỉnh/)[0]]:0,
  bstack:(q,h)=>h.match(/<g>/g).length,
  bruler:(q,h)=>{const [a,b]=all(h,/m-b-end" d="M([\d.]+) /g).map(x=>+x[0]), t=texts(h).filter(t=>/^\d$/.test(t.t)), cm=(b-a)/(t[1].x-t[0].x), mm=/mm<\/small>/.test(OPT.bruler(q,1)); return Math.round(mm?cm*10:cm)},
  bconv:(q,h)=>{const [a,to]=flat(h).split('= ?'); return grams(a)/grams('1'+to)},
  bunit:(q,h)=>lookup(FITS,flat(h)),bguess:q=>lookup(ABOUT,q.vi),
  bheat:(q,h)=>{const x=+h.match(/m-b-red" d="M26 24H([\d.]+)/)[1], t=texts(h).filter(t=>/^\d+$/.test(t.t)); return Math.round((x-t[0].x)/(t[1].x-t[0].x)*10)},
  bcity:(q,h)=>{const t=texts(h).map(x=>x.t), c=t.filter((_,i)=>i%2).map((n,i)=>[n,parseInt(t[i*2])]).sort((a,b)=>a[1]-b[1]); return c.at(/nóng/.test(q.vi)?-1:0)[0]},
  bfeel:q=>lookup(WARM,q.vi),bshift:(q,h)=>{const [a,b]=nums(flat(h)); return /tăng/.test(h)?a+b:a-b},
  barea:(q,h)=>cells(h),bsame:(q,h)=>only(q,o=>cells(o)===nums(flat(h))[0]),brect:(q,h)=>{const [a,b]=all(h,/>(\d+) cm</g).map(x=>+x[0]); return a*b},
  bdays:q=>{const n=nums(q.vi)[0]; return /bao nhiêu/.test(q.vi)?days(n):only(q,(_,o)=>days(nums(o)[0])===n)},
  bmonth:(q,h)=>{
    const c=calendar(h), n=nums(q.vi)[0], k=weekday(q.vi), name=d=>q.options.find(o=>weekday(String(o))===d);
    if(/tuần/.test(q.vi)){const a=c.findIndex(x=>x.n===n); return c.find((x,i)=>i>a&&x.k===c[a].k).n}
    if(/đầu tiên/.test(q.vi)) return c.find(x=>x.k===k).n;
    if(/mấy ngày/.test(q.vi)) return c.filter(x=>x.k===k).length;
    return name(/cuối cùng/.test(q.vi)?c.at(-1).k:c.find(x=>x.n===n).k);
  },
  bnext:(q,h)=>{const [a,m]=nums(flat(h)), [b,to]=nums(q.vi); return to===m+1?q.options.find(o=>weekday(o)===(weekday(flat(h))+days(m)-a+b)%7):'?'},
  btop:(q,h)=>{const v=q.options.map(o=>money(flat(OPT.btop(q,o)))); return /biggest/.test(h)?Math.max(...v):Math.min(...v)},
  bcash:(q,h)=>sum(texts(h).map(t=>money(t.t))),bexact:(q,h)=>only(q,o=>sum(texts(o).map(t=>money(t.t)))===money(flat(h).replace('đồng',''))),
  bbuy:(q,h)=>sum(all(h,/<b>([\d ]+) đồng</g).map(x=>money(x[0]))),bback:(q,h)=>money(texts(h)[0].t)-money(h.match(/<b>([\d ]+) đồng</)[1]),
  btable:stats,bpict:stats,
  bbag:(q,h)=>{const [,c]=q.vi.match(/bóng (đỏ|vàng|xanh|tím)/); return only(q,o=>chance(bag(o),c)===flat(h))},
  bsay:(q,h)=>only(q,o=>{const [,k,c]=flat(o).match(/^(Chắc chắn|Có thể|Không thể) .* (\S+)$/); return chance(bag(h),c)===k.toLowerCase()}),
  bevent:(q,h)=>only(q,(_,o)=>LIFE[o]===flat(h)),
  bdie:q=>only(q,(_,o)=>{const n=nums(o)[0], hit=[1,2,3,4,5,6].filter(x=>/bé hơn/.test(o)?x<n:x===n).length; return hit===(/chắc chắn/.test(q.vi)?6:0)})
};
