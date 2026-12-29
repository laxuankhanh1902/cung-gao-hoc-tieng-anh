// Toán 1 cho Bắp, phần bổ sung cho đủ sách Kết nối tri thức: tách số, xếp hình, khối, vị trí, số tới 100, độ dài, ngày tháng.
import {numWords,range,int,mix,pick,near,unique,bap,SHAPES,pic,heap,box,sum,SHAPE,shape} from './mathkit.js';

const INK='#a81955', DARK='#5b2142', up=s=>s[0].toUpperCase()+s.slice(1);
const svg=(cls,w,h,name,body)=>`<svg class="m-c-pic ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${name}">${body}</svg>`;
const text=(x,y,t,size=17,fill=INK)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill}">${t}</text>`;
const hole=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="#e07fa3" stroke-width="3" stroke-dasharray="7 5"/>${text(x+w/2,y+h/2+8,'?',24,'#e07fa3')}`;
const img=(name,x,y,s)=>`<image href="img/${name}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;

// ---- Xếp hình ----
// Hình vuông cũng là hình chữ nhật đặc biệt nên hai hình này không bao giờ cùng nằm trong ba lựa chọn.
const shapeOpts=(s,rng)=>mix(['circle','triangle',s==='square'||s==='rectangle'?s:pick(['square','rectangle'],rng)],rng);
const RHYTHM=['ab','ab','aab','abb','abc','aab','abb','abc'];
// Mỗi mảnh: [hình, x, y, rộng, cao, màu, hướng của tam giác]. holes: những mảnh có thể bị thiếu.
const FIGS={
  house:{name:'Ngôi nhà',holes:[0,1,2],parts:[['square',47,60,66,66,'#ffe0a8'],['triangle',28,6,104,52,'#ff8fb5','up'],['rectangle',69,84,22,42,'#a693ea']],extra:'<circle cx="138" cy="20" r="11" fill="#ffc93d"/>'},
  truck:{name:'Xe tải',holes:[0,1,2],parts:[['rectangle',10,26,88,66,'#7cc48a'],['square',101,48,44,44,'#ff8fb5'],['circle',24,84,34,34,'#8d78e0'],['circle',102,84,34,34,'#8d78e0']],extra:'<rect x="122" y="56" width="16" height="14" rx="3" fill="#fff"/>'},
  rocket:{name:'Tên lửa',holes:[0,1,2],parts:[['rectangle',58,40,44,72,'#9fd0f5'],['triangle',54,4,52,34,'#ff8fb5','up'],['circle',68,52,24,24,'#ffc93d'],['triangle',34,82,22,30,'#a693ea','up'],['triangle',104,82,22,30,'#a693ea','up']],extra:'<path d="M68 116q12 16 24 0z" fill="#ff9a5c"/>'},
  fish:{name:'Con cá',holes:[0,1],parts:[['circle',18,20,90,90,'#ff9a5c'],['triangle',110,34,40,62,'#ffc93d','left']],extra:'<circle cx="44" cy="52" r="8" fill="#fff"/><circle cx="43" cy="53" r="4" fill="#5b2142"/><path d="M30 78q8 8 18 3" fill="none" stroke="#5b2142" stroke-width="4" stroke-linecap="round"/>',hide:0},
  cream:{name:'Cây kem',holes:[0,1],parts:[['circle',49,4,62,62,'#ff8fb5'],['triangle',50,64,60,62,'#e8b07a','down']],extra:''},
  robot:{name:'Bạn rô bốt',holes:[0,1],parts:[['square',56,8,48,48,'#9fd0f5'],['rectangle',40,60,80,48,'#a693ea'],['circle',44,108,20,20,'#ffc93d'],['circle',96,108,20,20,'#ffc93d']],extra:'<circle cx="70" cy="28" r="5" fill="#5b2142"/><circle cx="90" cy="28" r="5" fill="#5b2142"/><path d="M70 42q10 8 20 0" fill="none" stroke="#5b2142" stroke-width="4" stroke-linecap="round"/>',hide:0}
};
const piece=([s,x,y,w,h,fill,to],gap)=>{
  const paint=gap?'fill="#fff" stroke="#e07fa3" stroke-width="3" stroke-dasharray="7 5" class="m-c-gap"':`fill="${fill}"`;
  if(s==='circle') return `<circle cx="${x+w/2}" cy="${y+h/2}" r="${w/2}" ${paint}/>`;
  if(s!=='triangle') return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" ${paint}/>`;
  return `<path d="${{up:`M${x+w/2} ${y}L${x+w} ${y+h}H${x}z`,down:`M${x} ${y}h${w}L${x+w/2} ${y+h}z`,left:`M${x} ${y+h/2}L${x+w} ${y}v${h}z`}[to]}" stroke-linejoin="round" ${paint}/>`;
};
const figure=q=>{
  const f=FIGS[q.fig], [,x,y,w,h,,to]=f.parts[q.gap];
  return svg('',160,130,f.name+' còn thiếu một mảnh',f.parts.map((p,i)=>i===q.gap?'':piece(p)).join('')+(f.hide===q.gap?'':f.extra)+piece(f.parts[q.gap],true)+(q.fig==='house'&&q.gap===0?piece(f.parts[2]):q.fig==='rocket'&&q.gap===0?piece(f.parts[2]):'')+(q.gap===0&&(q.fig==='house'||q.fig==='rocket')?'':text(x+w/2,y+h/2+(to==='up'?15:to==='down'?0:8),'?',22,'#e07fa3')));
};

// ---- Khối ----
const SOLIDS={cube:'khối lập phương',cuboid:'khối hộp chữ nhật',ball:'khối tròn',can:'khối trụ',square:'hình vuông',rectangle:'hình chữ nhật'};
// Hộp vẽ xiên: mặt trước w x h, cạnh sâu d
const block=(x,y,w,h,d,[a,b,c],deco='')=>`<g stroke="#fff" stroke-width="1.500" stroke-linejoin="round"><path d="M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}z" fill="${b}"/><path d="M${x+w} ${y}l${d} ${-d}v${h}l${-d} ${d}z" fill="${c}"/><rect class="m-c-front" x="${x}" y="${y}" width="${w}" height="${h}" fill="${a}"/></g>${deco}`;
const PINK=['#ff8fb5','#ffc2d7','#e0648f'], VIOLET=['#a693ea','#cdc1f7','#8270cf'], GREEN=['#7cc48a','#b3e2b9','#58a468'], GOLD=['#ffc93d','#ffe28f','#e0a52a'], BLUE=['#8cc4f2','#c3e2fb','#5f9fd4'], TILE=['#e79a72','#f5bf9f','#c97a53'], MILK=['#fff3dc','#fffaf0','#e6d3b0'];
const solid=(id,x=0,c=id==='cube'?PINK:VIOLET)=>({
  cube:block(x+16,26,48,48,18,c),cuboid:block(x+6,40,66,32,18,c),
  ball:`<circle cx="${x+48}" cy="42" r="32" fill="#7cc48a"/><circle cx="${x+37}" cy="30" r="8" fill="#fff" opacity=".7"/>`,
  can:`<path d="M${x+24} 18v48a24 9 0 0048 0V18z" fill="#8cc4f2"/><ellipse cx="${x+48}" cy="18" rx="24" ry="9" fill="#c3e2fb"/>`,
  square:`<rect x="${x+18}" y="12" width="60" height="60" rx="3" fill="#ffc93d"/>`,rectangle:`<rect x="${x+6}" y="22" width="84" height="42" rx="3" fill="#ffc93d"/>`
})[id];
const dots=(list,r=6)=>`<g fill="#5b2142">${list.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
// Đồ vật quen thuộc: [tên, khối, hình vẽ trong khung 160 x 120]
const THINGS={
  dice:['Xúc xắc','cube',block(38,40,66,66,26,PINK,dots([[52,54],[90,54],[71,73],[52,92],[90,92]]))],
  gift:['Hộp quà','cube',block(38,40,66,66,26,GREEN,'<path d="M64 40h14v66H64z" fill="#ffc93d"/><path d="M90 14h14l-26 26H64z" fill="#ffd86b"/><path d="M82 26q-22-22-26-6 0 10 26 6 26 4 26-6-4-16-26 6z" fill="#ff6f9c"/>')],
  ice:['Viên đá lạnh','cube',block(38,40,66,66,26,['#bfe6fb','#e3f5fe','#94cdec'],'<path d="M50 52v26M62 52v10" stroke="#fff" stroke-width="6" stroke-linecap="round"/>')],
  toy:['Hộp đồ chơi','cube',block(38,40,66,66,26,GOLD,'<path d="M71 54l6 13 14 1.500-10.500 9.500 3 14-12.500-7-12.500 7 3-14L51 68.500 65 67z" fill="#fff"/>')],
  milk:['Hộp sữa','cuboid',block(52,28,42,84,18,MILK,'<path d="M52 66q10-9 21 0t21 0v46H52z" fill="#8cc4f2"/><path d="M84 22l8-20h12" fill="none" stroke="#ff8fb5" stroke-width="5" stroke-linecap="round"/>')],
  brick:['Viên gạch','cuboid',block(12,54,108,48,26,TILE,'<g fill="#c97a53"><circle cx="38" cy="78" r="8"/><circle cx="66" cy="78" r="8"/><circle cx="94" cy="78" r="8"/></g>')],
  fridge:['Tủ lạnh','cuboid',block(48,26,50,88,20,BLUE,'<path d="M48 58h50" stroke="#fff" stroke-width="3"/><path d="M57 38v12M57 68v18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')],
  tissue:['Hộp khăn giấy','cuboid',block(14,56,104,46,26,VIOLET,'<path d="M58 44q-4-34 14-26 8-16 14 2 14 2 2 24z" fill="#fff"/><path d="M54 80a7 7 0 0112 0 7 7 0 0112 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>')]
};
const stack=hs=>{
  const s=32, d=11, top=Math.max(...hs), w=hs.length*s+d, x0=(200-w)/2, base=top*s+d+2;
  return svg('',200,base+2,'Các khối lập phương xếp chồng',hs.map((h,i)=>range(1,h).map(k=>block(x0+i*s,base-k*s,s,s,d,[PINK,VIOLET,GREEN,GOLD,BLUE][(i+k)%5])).join('')).join(''));
};

// ---- Vị trí ----
const PALS={cat:['chú mèo','cat'],dog:['chú cún','dog'],rabbit:['chú thỏ','rabbit'],robot:['rô bốt','robot'],dino:['khủng long','dinosaur'],bird:['chú chim','bird'],'teddy-bear':['gấu bông','teddy bear']};
const TOYS={ball:'quả bóng',car:'ô tô','school-bag':'cặp sách',cake:'bánh kem'};
const PLACE={on:['trên bàn','on the table'],under:['dưới bàn','under the table'],beside:['cạnh bàn','next to the table'],front:['trước hộp','in front of the box'],behind:['sau hộp','behind the box'],near:['cạnh hộp','next to the box'],left:['bên trái','on the left'],middle:['ở giữa','in the middle'],right:['bên phải','on the right']};
const SCENES={table:['on','under','beside'],box:['front','behind','near'],row:['left','middle','right']};
const TABLE='<rect x="76" y="58" width="168" height="13" rx="6" fill="#e8b07a"/><path d="M90 71v65M230 71v65" stroke="#c98d5c" stroke-width="10" stroke-linecap="round"/>';
const CARTON='<g class="m-c-box"><rect x="112" y="58" width="104" height="80" rx="6" fill="#e8b07a"/><path d="M112 58h104v16H112z" fill="#d99a72"/><rect x="154" y="58" width="20" height="34" fill="#f7dcb8"/></g>';
const FLOOR='<ellipse cx="160" cy="138" rx="150" ry="7" fill="#c4e8b8"/>';
const spot=q=>{
  const [a,b,c]=q.who, side=q.side?8:252;
  if(q.scene==='table') return svg('',320,146,'Cái bàn và ba bạn',FLOOR+TABLE+img(a,129,0,60)+img(b,131,78,58)+img(c,side,78,60));
  if(q.scene==='box') return svg('',320,146,'Cái hộp và ba bạn',FLOOR+img(b,152,2,70)+CARTON+img(a,96,80,60)+img(c,side,78,60));
  const n=q.who.length, w=320/n;
  return svg('',320,96,'Các bạn đứng thành hàng','<ellipse cx="160" cy="86" rx="156" ry="8" fill="#c4e8b8"/>'+q.who.map((p,i)=>img(p,i*w+w/2-34,14,68)).join(''));
};

// ---- Chục và đơn vị ----
// Thanh chục 10 ô và các ô rời. offT, offU: số thanh, số ô bị gạch đi
const rods=(x,t,u,c=PINK,offT=0,offU=0)=>{
  const cut=(cx,y,w,h)=>`<path d="M${cx-2} ${y+h+1}l${w+4} ${-h-2}" stroke="#e8544f" stroke-width="3" stroke-linecap="round"/>`;
  const ten=i=>{const no=i>=t-offT, px=x+i*13; return `<g class="m-c-ten"${no?' opacity=".45"':''}><rect x="${px}" y="4" width="10" height="60" rx="2" fill="${c[0]}"/><path d="${range(1,9).map(k=>`M${px} ${4+k*6}h10`).join('')}" stroke="#fff" stroke-width="1.200"/></g>${no?cut(px,8,10,52):''}`};
  const one=i=>{const no=i>=u-offU, px=x+t*13+(t?3:0)+Math.floor(i/5)*13, y=54-i%5*12.500; return `<rect class="m-c-one" x="${px}" y="${y}" width="10" height="10" rx="2" fill="#ffc93d"${no?' opacity=".45"':''}/>${no?cut(px,y,10,10):''}`};
  return (t?range(0,t-1).map(ten).join(''):'')+(u?range(0,u-1).map(one).join(''):'');
};
const wide=n=>{const t=Math.floor(n/10), u=n%10; return t*13+(t?3:0)+Math.ceil(u/5)*13};
const twoRods=(a,b,op='')=>{
  const gap=op?38:56, x=(320-wide(a)-wide(b)-gap)/2;
  return svg('m-c-rods',320,68,'Thanh chục và ô vuông rời',`<g>${rods(x,Math.floor(a/10),a%10)}</g>${op?text(x+wide(a)+gap/2-2,44,op,30):''}<g>${rods(x+wide(a)+gap,Math.floor(b/10),b%10,VIOLET)}</g>`);
};
const cutRods=(a,b)=>svg('m-c-rods',320,68,'Thanh chục và ô vuông rời, phần bị gạch là bớt đi',rods((320-wide(a))/2,Math.floor(a/10),a%10,PINK,Math.floor(b/10),b%10));
const sticks=n=>{
  const t=Math.floor(n/10), u=n%10, tx=(320-t*31)/2, ux=(320-u*18)/2;
  const bundle=x=>`<g class="m-c-bunch">${range(0,9).map(i=>`<rect x="${(x+1+i*2.700).toFixed(1)}" y="${2+i%3*2}" width="2.300" height="${54-i%2*3}" rx="1" fill="${i%2?'#7cc48a':'#58a468'}"/>`).join('')}<rect x="${x-1}" y="20" width="30" height="20" rx="6" fill="#ff8fb5"/>${text(x+14,36,10,16,'#fff')}</g>`;
  return svg('',320,u?108:60,'Các bó que tính và que rời',range(0,t-1).map(i=>bundle(tx+i*31+1)).join('')+(u?range(0,u-1).map(i=>`<rect class="m-c-stick" x="${ux+i*18+6}" y="66" width="6" height="40" rx="3" fill="#a693ea"/>`).join(''):''));
};
const digits=n=>[Math.floor(n/10),n%10];

// ---- Dài ngắn, cao thấp ----
const TINT={pink:['hồng','#ff8fb5','#e0648f'],blue:['xanh dương','#7db9ec','#4f90c9'],green:['xanh lá','#7cc48a','#4f9a5f']};
const LONG={
  pencil:['Bút chì',(w,[,a,b])=>`<rect y="4" width="12" height="20" rx="4" fill="#ffc2d7"/><rect x="9" y="4" width="${w-25}" height="20" fill="${a}"/><path d="M9 14h${w-25}" stroke="${b}" stroke-width="3"/><path d="M${w-16} 4L${w} 14l-16 10z" fill="#ffe0b8"/><path d="M${w-6} 10.200L${w} 14l-6 3.800z" fill="#5b2142"/>`],
  worm:['Con sâu',(w,[,a,b])=>{const n=Math.max(2,Math.round((w-24)/14)), d=(w-24)/n; return `${range(0,n-1).map(i=>`<circle cx="${(10+i*d).toFixed(1)}" cy="${i%2?16:13}" r="10" fill="${i%2?b:a}"/>`).join('')}<circle cx="${w-13}" cy="13" r="13" fill="${a}"/><circle cx="${w-9}" cy="9" r="3" fill="#5b2142"/><path d="M${w-13} 17q4 5 9 1" fill="none" stroke="#5b2142" stroke-width="2.500" stroke-linecap="round"/>`}],
  ribbon:['Ruy băng',(w,[,a,b])=>`<path d="M0 4h${w}l-9 10 9 10H0l9-10z" fill="${a}"/><path d="M14 9h${w-28}M14 19h${w-28}" stroke="${b}" stroke-width="2" stroke-dasharray="5 4"/>`]
};
const TALL={
  dino:['Khủng long',(h,[,a,b])=>`<ellipse cx="34" cy="${h-22}" rx="24" ry="16" fill="${a}"/><path d="M56 ${h-22}q12 2 14 14-14 2-22-6z" fill="${a}"/><path d="M22 ${h-14}V${h-4}M44 ${h-14}V${h-4}" stroke="${b}" stroke-width="8" stroke-linecap="round"/><path d="M20 ${h-24}V14" stroke="${a}" stroke-width="13"/><rect y="0" width="28" height="19" rx="9" fill="${a}"/><circle cx="10" cy="8" r="2.800" fill="#5b2142"/><path d="M5 13q4 3 8 1" fill="none" stroke="#5b2142" stroke-width="2" stroke-linecap="round"/>`],
  tree:['Cây',(h,[,a,b])=>`<rect x="29" y="${h-24}" width="10" height="24" rx="3" fill="#c98d5c"/><ellipse cx="34" cy="${(h-14)/2}" rx="21" ry="${(h-14)/2}" fill="${a}"/><circle cx="27" cy="${h*.35}" r="4" fill="${b}"/><circle cx="42" cy="${h*.5}" r="4" fill="${b}"/><circle cx="28" cy="${h*.65}" r="4" fill="${b}"/>`],
  tower:['Tòa tháp',(h,[,a,b])=>`<rect x="14" y="26" width="40" height="${h-26}" rx="3" fill="${a}"/><path d="M34 0L62 28H6z" fill="${b}"/><rect x="27" y="38" width="14" height="16" rx="7" fill="#fff"/><path d="M25 ${h}v-9a9 9 0 0118 0v9z" fill="${b}"/>`]
};
const long=(kind,c,x,y,w)=>`<g class="m-c-long" data-c="${c}" data-size="${w}" transform="translate(${x} ${y})">${LONG[kind][1](w,TINT[c])}</g>`;
const tall=(kind,c,x,base,h)=>`<g class="m-c-tall" data-c="${c}" data-size="${h}" transform="translate(${x} ${base-h})">${TALL[kind][1](h,TINT[c])}</g>`;
const compare=q=>{
  const n=q.items.length;
  if(LONG[q.obj]) return svg('',320,n*38+4,'Các đồ vật có màu khác nhau','<path d="M14 0v'+(n*38+2)+'" stroke="#e9a9bf" stroke-width="3" stroke-dasharray="4 5"/>'+q.items.map(([c,w],i)=>long(q.obj,c,16,6+i*38,w)).join(''));
  const gap=320/n; return svg('',320,140,'Các đồ vật có màu khác nhau','<path d="M14 135h292" stroke="#c4e8b8" stroke-width="9" stroke-linecap="round"/>'+q.items.map(([c,h],i)=>tall(q.obj,c,gap*i+gap/2-34,132,h)).join(''));
};
const CM=29;
const ruler=q=>svg('',328,102,'Đồ vật đặt trên thước kẻ',`${long(q.obj,q.color,19,2,q.n*CM)}<path class="m-c-guide" d="M19 0V52M${19+q.n*CM} 0V52" stroke="#e8544f" stroke-width="2" stroke-dasharray="4 3"/><rect x="4" y="44" width="320" height="54" rx="7" fill="#ffe28f"/><path d="${range(0,10).map(i=>`M${19+i*CM} 44v17`).join('')}" stroke="#a9705a" stroke-width="2.500"/><path d="${range(0,9).map(i=>`M${19+i*CM+CM/2} 44v9`).join('')}" stroke="#a9705a" stroke-width="1.500"/>${range(0,10).map(i=>text(19+i*CM,80,i,18,DARK)).join('')}${text(309,95,'cm',15,'#a9705a')}`);
// Đo bằng gang tay, bước chân, viên gạch
const U=40;
const UNITS={
  hand:['Cái bàn','gang tay',x=>`<g class="m-c-unit" transform="translate(${x} 0)">${[['#d99a72',9,11.500],['#ffd9bd',6,10]].map(([c,w,r])=>`<path d="M17 34L5.500 27M17 31L12.500 12M20 30L20.500 7M23 31L28 12M24 34L34.500 22" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="20" cy="36" r="${r}" fill="${c}"/>`).join('')}</g>`,(x,w)=>`<rect class="m-c-thing" x="${x}" y="47" width="${w}" height="15" rx="5" fill="#e8b07a"/><path d="M${x+10} 62v28M${x+w-10} 62v28" stroke="#c98d5c" stroke-width="10" stroke-linecap="round"/>`],
  step:['Tấm thảm','bước chân',x=>`<g class="m-c-unit" transform="translate(${x} 0)"><path d="M2 34Q14 0 34 22" fill="none" stroke="#8d78e0" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M13 41V29q0-4 5-4 4 0 5 3 2 4 9 4 7 1 7 9z" fill="#ff6f9c"/><path d="M12 41h28" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,(x,w)=>`<rect class="m-c-thing" x="${x}" y="44" width="${w}" height="38" rx="6" fill="#9fd0f5"/><path d="M${x+9} 54h${w-18}M${x+9} 72h${w-18}" stroke="#fff" stroke-width="4" stroke-dasharray="9 7"/>`],
  brick:['Con sâu','viên gạch',x=>`<g class="m-c-unit" transform="translate(${x} 0)"><rect x="1" y="44" width="38" height="26" rx="4" fill="#e79a72"/><path d="M8 52h12" stroke="#f5bf9f" stroke-width="4" stroke-linecap="round"/></g>`,(x,w)=>`<g class="m-c-body" transform="translate(${x} 10)">${LONG.worm[1](w,TINT.green)}</g><rect class="m-c-thing" x="${x}" y="72" width="${w}" height="4" rx="2" fill="#c97a53"/>`]
};
const measure=q=>{const x=(328-q.n*U)/2, [name,unit,one,thing]=UNITS[q.unit]; return svg('',328,q.unit==='brick'?80:94,`${name} đo bằng ${unit}`,thing(x,q.n*U)+range(0,(q.about?2:q.n)-1).map(i=>one(x+i*U)).join(''))};

// ---- Ngày tháng ----
const DAYS=[['thứ Hai','Monday'],['thứ Ba','Tuesday'],['thứ Tư','Wednesday'],['thứ Năm','Thursday'],['thứ Sáu','Friday'],['thứ Bảy','Saturday'],['Chủ nhật','Sunday']];
const day=i=>DAYS[(i+7)%7][0], dayEn=i=>DAYS[(i+7)%7][1];
const dayOpts=(i,wrong,rng)=>mix([day(i),...mix(wrong,rng).slice(0,2).map(day)],rng);
const dayCard=(name,d)=>`<div class="m-c-day"><small>${name}</small>${d?`<b>${d}</b>`:box}</div>`;
const page=q=>svg('m-c-page',170,146,'Một tờ lịch',`<rect x="7" y="12" width="156" height="132" rx="14" fill="#e9d5de"/><rect x="5" y="8" width="160" height="130" rx="14" fill="#fff" stroke="#ffb3cd" stroke-width="3"/><path d="M5 42V22A14 14 0 0119 8h132a14 14 0 0114 14v20z" fill="#ff8fb5"/><path d="M45 2v14M125 2v14" stroke="#a81955" stroke-width="6" stroke-linecap="round"/>${text(85,34,'Tháng '+q.month,18,'#fff')}${text(85,99,q.n,62,'#d42a70')}${text(85,128,up(day(q.d)),20,DARK)}`);

// ---- Câu hỏi có phép tính ----
const calc=(a,op,b,look,rng)=>{
  const plus=op==='+', answer=plus?a+b:a-b, far=plus?a+b*10:a-b*10;
  return bap({t:'csum',a,b,op,look,vi:`${a} ${plus?'cộng':'trừ'} ${b} bằng bao nhiêu?`,say:[...numWords(a),plus?'plus':'minus',...numWords(b)],answer,why:`${a} ${op} ${b} = ${answer}`,after:numWords(answer),key:`${a}${op}${b}`},mix([answer-1,answer+1,answer-10,answer+10,...b<10&&far>0?[far,far]:[]],rng),rng,100);
};
// Không nhớ: hàng đơn vị cộng lại không quá 9, trừ thì đủ để trừ. small: số thứ hai có một chữ số
const pairOf=(op,small,hard,rng)=>{
  const t=int(rng,small?1:op==='+'?1:2,hard?8:4), u=int(rng,op==='+'?0:1,op==='+'?8:9), most=op==='+'?9-u:u, v=int(rng,Math.min(hard?2:1,most),most); // câu khó thì không trừ hay cộng 1
  if(small) return [t*10+u,v];
  return op==='+'?[t*10+u,int(rng,1,Math.min(hard?8:4,9-t))*10+int(rng,0,9-u)]:[t*10+u,int(rng,1,t-(hard?0:1))*10+int(rng,0,u)];
};
const calcs=(op,small)=>rng=>unique(i=>{let a,b; do [a,b]=pairOf(op,small,i>4,rng); while(a===b); return calc(a,op,b,i<5?'rods':'column',rng)});
// Toán đố: [phép tính, hình, lời, từ nối trong hình]
const TALES=[
  ['+','fish',(a,b)=>`Có ${a} chú cá, thêm ${b} chú bơi tới. Có tất cả mấy chú cá?`],
  ['+','bird',(a,b)=>`Có ${a} chú chim, thêm ${b} chú bay tới. Có tất cả mấy chú chim?`],
  ['+','candy',(a,b)=>`Bắp có ${a} cái kẹo, chị Gạo cho thêm ${b} cái. Có tất cả mấy cái kẹo?`],
  ['+','dino-egg',(a,b)=>`Khủng long có ${a} quả trứng, đẻ thêm ${b} quả. Có tất cả mấy quả trứng?`],
  ['+','car',(a,b)=>`Bắp có ${a} ô tô, mẹ mua thêm ${b} ô tô. Có tất cả mấy ô tô?`],
  ['+','star',(a,b)=>`Bắp có ${a} ngôi sao, được thêm ${b} ngôi sao. Có tất cả mấy ngôi sao?`],
  ['-','fish',(a,b)=>`Có ${a} con cá, Hạt Tiêu ăn mất ${b} con. Còn lại mấy con cá?`],
  ['-','bone',(a,b)=>`Mimi cún có ${a} khúc xương, gặm hết ${b} khúc. Còn lại mấy khúc xương?`],
  ['-','bird',(a,b)=>`Có ${a} chú chim, ${b} chú bay đi. Còn lại mấy chú chim?`],
  ['-','ball',(a,b)=>`Có ${a} quả bóng, ${b} quả lăn mất. Còn lại mấy quả bóng?`],
  ['-','cookie',(a,b)=>`Có ${a} cái bánh, Bắp ăn ${b} cái. Còn lại mấy cái bánh?`],
  ['-','candy',(a,b)=>`Bắp có ${a} cái kẹo, cho bạn ${b} cái. Còn lại mấy cái kẹo?`]
];
const tale=(t,s,a,b,rng,max)=>{
  const [op,img,vi]=TALES[s], answer=op==='+'?a+b:a-b;
  return bap({t,a,b,op,img,vi:max>20?vi(a,b).replace(' mấy ',' bao nhiêu '):vi(a,b),say:[op==='+'?'How many in all?':'How many are left?'],answer,why:`${a} ${op} ${b} = ${answer}`,after:numWords(answer),key:`${op}${img}${a},${b}`},mix(op==='+'?[answer-1,answer+1,...a>b?[a-b]:[]]:[answer-1,answer+1,b],rng),rng,max);
};
const talesOf=(op,rng)=>mix(TALES.map((x,i)=>i).filter(i=>TALES[i][0]===op),rng);

export const SKILLS={
  split:rng=>unique(i=>{
    const n=i<5?int(rng,3,6):int(rng,7,10), a=int(rng,1,n-1), b=n-a;
    return bap({t:'csplit',n,a,left:rng()<.5,help:i<5,vi:`${n} gồm ${a} và mấy?`,say:['What number is missing?'],answer:b,why:`${n} gồm ${a} và ${b}.`,after:numWords(b),key:`${n}=${a}`},mix([b-1,b+1,a],rng),rng,10);
  }),
  pattern(rng){
    const figs=mix(Object.keys(FIGS),rng), beat=mix(RHYTHM.slice(2),rng);
    return unique(i=>{
      if([2,4,7,9].includes(i)){
        const fig=figs.pop(), {name,parts,holes}=FIGS[fig], gap=pick(holes,rng), s=parts[gap][0];
        return {t:'cfig',fig,gap,vi:`${name} còn thiếu hình gì?`,say:['Which shape is missing?'],options:shapeOpts(s,rng),answer:s,why:`${name} còn thiếu ${SHAPES[s]}.`,after:[s],key:fig};
      }
      const beatNow=i<2?'ab':beat[i%beat.length], pool=mix(['circle','triangle',pick(['square','rectangle'],rng)],rng), p=beatNow.length, len=p===2?int(rng,5,6):int(rng,7,8);
      const row=range(0,len-1).map(k=>pool['abc'.indexOf(beatNow[k%p])]), at=i<5?len-1:int(rng,p,len-1), s=row[at];
      return {t:'cpat',row,at,vi:at===len-1?'Tiếp theo là hình gì?':'Ở giữa thiếu hình gì?',say:[at===len-1?'What comes next?':'Which shape is missing?'],options:mix(pool,rng),answer:s,why:`Lặp lại: ${[...beatNow].map(x=>SHAPES[pool['abc'.indexOf(x)]]).join(', ')}.`,after:[s],key:row.join()+at};
    });
  },
  solids1(rng){
    const things=mix(Object.keys(THINGS),rng), count=(t,n,data,key,why)=>bap({t,...data,vi:'Có mấy khối lập phương?',say:['How many cubes?'],answer:n,why,after:numWords(n),key},mix([n-1,n+1],rng),rng,12);
    const find=(s,wrong)=>({t:'csolid',solid:s,vi:`${up(SOLIDS[s])} ở đâu nè?`,say:['Find the shape.',s],options:mix([s,...mix(wrong,rng).slice(0,2)],rng),answer:s,why:s==='cube'?'Khối lập phương có các mặt đều là hình vuông.':'Khối hộp chữ nhật giống cái hộp dài.',after:[s],key:s});
    return unique(i=>{
      // Khối lập phương cũng là khối hộp chữ nhật đặc biệt nên không làm đáp án sai ở câu này.
      if(i<2) return i?find('cuboid',['ball','can','rectangle']):find('cube',['cuboid','ball','square']);
      if(i<4||i===5||i===7){const id=things.pop(), [name,s]=THINGS[id]; return {t:'cthing',id,vi:`${name} giống khối gì?`,say:['What shape is this?'],options:mix(['cube','cuboid','ball'],rng),answer:s,why:`${name} giống ${SOLIDS[s]}.`,after:[s],key:id}}
      if(i===6){const n=int(rng,2,4), row=mix([...Array(n).fill('cube'),...mix(['cuboid','cuboid','ball','can'],rng).slice(0,6-n)],rng); return count('cshelf',n,{row},row.join(),`Chỉ đếm khối lập phương: có ${n} khối.`)}
      const hs=range(1,i<5?3:i<9?4:5).map(()=>int(rng,1,i<5?2:3)), n=hs.reduce((a,b)=>a+b);
      return count('cstack',n,{hs},hs.join(),`${hs.join(' + ')} = ${n}`);
    });
  },
  where(rng){
    const plan=[...mix([['table','on'],['table','under'],['row','middle']],rng),['box','front'],['table'],['box','behind'],...mix([['side','left'],['side','right']],rng),['row'],['box']];
    return plan.map(([scene,place])=>{
      const three=mix(Object.keys(PALS),rng).slice(0,3), side=rng()<.5;
      if(scene==='side'){
        const toy=pick(Object.keys(TOYS),rng), [a,b,c]=three;
        return {t:'cwho',scene,place,who:place==='left'?[a,toy,b,c]:[b,c,toy,a],vi:`Ai ở ${PLACE[place][0]} ${TOYS[toy]}?`,say:[`Who is ${PLACE[place][1]}?`],options:mix(three,rng),answer:a,why:`${up(PALS[a][0])} ở ${PLACE[place][0]} ${TOYS[toy]}.`,after:[PALS[a][1]],key:place};
      }
      const spots=SCENES[scene], k=place?spots.indexOf(place):int(rng,0,2), who=three[k], at=PLACE[spots[k]][0].replace(/^ở /,'');
      const q={scene,who:three,side,why:`${up(PALS[who][0])} ở ${at}.`};
      return place?{...q,t:'cwho',vi:`Ai ở ${at}?`,say:[`Who is ${PLACE[place][1]}?`],options:mix(three,rng),answer:who,after:[PALS[who][1]],key:place}
        :{...q,t:'cspot',vi:`${up(PALS[who][0])} ở đâu?`,say:['Where is it?'],options:mix(spots,rng).map(s=>PLACE[s][0]),answer:PLACE[spots[k]][0],after:[PLACE[spots[k]][1]],key:scene+'?'};
    });
  },
  tens100:rng=>unique(i=>{
    const t=int(rng,i<3?2:4,i<3?4:9), u=int(rng,1,9), n=i===8?100:t*10+u, wrong=mix([u*10+t,n-10,n+10,n-1,n+1],rng);
    if(i<5||i===8) return bap({t:'ctens',n,vi:'Có bao nhiêu que tính?',say:['How many?'],answer:n,why:n===100?'10 chục là 100.':`${t} chục và ${u} đơn vị là ${n}.`,after:numWords(n),key:'n'+n},wrong,rng,100);
    if(i<7){const v=Math.max(2,u), m=t*10+v; return bap({t:'cplace',tens:t,ones:v,vi:`${t} chục và ${v} đơn vị là số nào?`,say:[...numWords(t),'tens','and',...numWords(v),'ones'],answer:m,why:`${t} chục và ${v} đơn vị là ${m}.`,after:numWords(m),key:'p'+m},t===v?mix([t+v,m-1,m+10],rng):mix([v*10+t,v*10+t,t+v,m-1],rng),rng,100)}
    const ten=i===7, d=ten?t:u, other=ten?u:t; // Hỏi chữ số hàng chục hoặc hàng đơn vị
    return bap({t:'cdigit',n,ten,vi:`Số ${n} có mấy ${ten?'chục':'đơn vị'}?`,say:[ten?'How many tens?':'How many ones?'],answer:d,why:`${n} gồm ${t} chục và ${u} đơn vị.`,after:numWords(d),key:(ten?'t':'u')+n},[other,...mix([d-1,d+1],rng)],rng,9);
  }),
  signs100(rng){
    const same=[int(rng,1,2),int(rng,5,7)];
    return unique(i=>{
      let a=int(rng,i<3?11:21,i<3?59:98), b=a; const [t,u]=digits(a);
      if(i===9) b=t===u||!u?a-1:u*10+t; // đổi chỗ hai chữ số
      else if(!same.includes(i)) while(b===a) b=i===4?int(rng,2,9):i>5?t*10+int(rng,0,9):int(rng,11,i===3?100:i<3?59:99);
      if(rng()<.5) [a,b]=[b,a];
      const answer=a>b?'>':a<b?'<':'=';
      return {t:'csigns',a,b,help:i<3,vi:'Đặt dấu nào vào ô trống?',say:[...numWords(a),'and',...numWords(b)],options:['>','=','<'],answer,why:a===b?`${a} bằng ${b}.`:`${a} ${a>b?'lớn':'bé'} hơn ${b}.`,
        after:[...numWords(a),{'>':'is bigger than','<':'is smaller than','=':'is equal to'}[answer],...numWords(b)],key:`${a}?${b}`};
    });
  },
  chart100:rng=>unique(i=>{
    const rows=i<3?2:3, r=int(rng,i<3?0:2,10-rows), c=int(rng,0,5), cells=range(0,rows-1).map(y=>range(0,4).map(x=>(r+y)*10+c+x+1)), all=cells.flat(), n=pick(all,rng), [t,u]=digits(n);
    // Số nào đang hiện trên bảng thì không làm đáp án sai
    const wrong=[...new Set([...mix([u*10+t,n-10,n+10,n-1,n+1],rng),...mix([n-11,n+11,n-9,n+9,n-20,n+20,n-5,n+5],rng),...range(1,100)])].filter(x=>x>0&&x<=100&&!all.includes(x)).slice(0,2);
    return {t:'cchart',cells,n,vi:'Số nào còn thiếu?',say:['What number is missing?'],options:mix([n,...wrong],rng),answer:n,why:`Đếm tiếp từng số: ${n===1?'1, 2, 3':n===100?'98, 99, 100':`${n-1}, ${n}, ${n+1}`}.`,after:numWords(n),key:`${r},${c},${n}`};
  }),
  longer(rng){
    const kinds=[mix(Object.keys(LONG),rng),mix(Object.keys(TALL),rng)], same=int(rng,2,5);
    return unique(i=>{
      const tallOne=i%2, obj=kinds[tallOne][(i>>1)%3], more=rng()<.6, three=i>5, colors=mix(Object.keys(TINT),rng).slice(0,three?3:2), step=tallOne?(i<4?26:16):(i<4?60:30);
      const lo=tallOne?70:110, hi=tallOne?130:290, base=int(rng,lo,hi-step*(three?2:1)), sizes=i===same?[base,base]:mix(three?[base,base+step,base+step*2]:[base,base+step],rng);
      const items=colors.map((c,k)=>[c,sizes[k]]), best=[...items].sort((a,b)=>more?b[1]-a[1]:a[1]-b[1])[0][0], answer=i===same?'same':best;
      const word=tallOne?(more?'cao':'thấp'):more?'dài':'ngắn', en=tallOne?(more?'tall':'short'):more?'long':'short', name=(tallOne?TALL:LONG)[obj][0];
      return {t:'clong',obj,items,vi:`${name} nào ${word} ${three?'nhất':'hơn'}?`,say:[three?`Which is the ${en}est?`:`Which is ${en}er?`],options:mix(three?colors:[...colors,'same'],rng),answer,
        why:answer==='same'?`Hai ${name.toLowerCase()} ${tallOne?'cao':'dài'} bằng nhau.`:`${name} màu ${TINT[answer][0]} ${word} ${three?'nhất':'hơn'}.`,after:[answer==='same'?'They are the same.':answer],key:`${obj}${word}${items.join()}`};
    });
  },
  cm:rng=>unique(i=>{
    const n=i<5?int(rng,2,5):int(rng,6,10), obj=Object.keys(LONG)[i%3], color=Object.keys(TINT)[(i>>1)%3];
    return bap({t:'ccm',n,obj,color,vi:`${LONG[obj][0]} dài mấy xăng ti mét?`,say:['How long is it?'],answer:n,why:`Đầu này ở số 0, đầu kia ở số ${n}: dài ${n} cm.`,after:numWords(n),key:obj+n},mix([n-1,n+1],rng),rng,12);
  }),
  span:rng=>unique(i=>{
    const about=i>6, n=about?int(rng,4,8):i<4?int(rng,2,5):int(rng,4,8), unit=Object.keys(UNITS)[i%3], [name,vi]=UNITS[unit];
    return bap({t:'cspan',n,unit,about,vi:`${name} dài ${about?'khoảng ':''}mấy ${vi}?`,say:[about?'About how many?':'How many?'],answer:n,why:about?`Đặt tiếp cho hết thì được khoảng ${n} ${vi}.`:`Đếm từng ${vi}: có ${n} ${vi}.`,after:numWords(n),key:unit+n},about?mix([[n-3,n+3],[n+3,n+6],[n-3,n+4]],rng)[0].map(x=>x<3?n+6:x):mix([n-1,n+1],rng),rng,14);
  }),
  add100a:calcs('+',true),add100b:calcs('+',false),sub100a:calcs('-',true),sub100b:calcs('-',false),
  mix100(rng){
    const plus=talesOf('+',rng), minus=talesOf('-',rng), first=int(rng,0,1);
    return unique(i=>{
      const op=(i+first)%2?'-':'+', small=i<5; let a,b; do [a,b]=pairOf(op,small,i>5,rng); while(a===b||a<b&&op==='-');
      return [3,6,9].includes(i)?tale('ctale',(op==='+'?plus:minus)[i/3-1],a,b,rng,100):calc(a,op,b,i<2?'rods':i%2?'column':'line',rng);
    });
  },
  story10(rng){
    const plus=talesOf('+',rng), minus=talesOf('-',rng), first=int(rng,0,1);
    return unique(i=>{const n=i<5?int(rng,3,5):int(rng,6,10), k=int(rng,1,n-1), op=(i+first)%2?'-':'+'; return tale('cstory',(op==='+'?plus:minus)[i>>1],op==='+'?k:n,op==='+'?n-k:k,rng,op==='+'?12:10)});
  },
  week:rng=>unique(i=>{
    const d=int(rng,0,6);
    if(i===6) return {t:'cseven',vi:'Một tuần có mấy ngày?',say:['How many days are in a week?'],options:mix([7,...mix([5,6,8],rng).slice(0,2)],rng),answer:7,why:'Đếm từ thứ Hai tới Chủ nhật: có 7 ngày.',after:numWords(7),key:'7'};
    if([0,3,8].includes(i)) return {t:'cweek',d,vi:'Ngày nào còn thiếu?',say:['Which day is missing?'],options:dayOpts(d,range(1,6).map(k=>d+k),rng),answer:day(d),why:d?`Sau ${day(d-1)} là ${day(d)}.`:'Thứ Hai đứng ngay trước thứ Ba.',after:[dayEn(d)],key:'w'+d};
    const next=[1,2,5].includes(i), a=next?d+1:d-1;
    return {t:'cday',d,next,vi:`Hôm nay là ${day(d)}. ${next?'Ngày mai':'Hôm qua'} là thứ mấy?`,say:['Today is',dayEn(d),next?'What day is tomorrow?':'What day was yesterday?'],options:dayOpts(a,[next?d-1:d+1,d,next?d+2:d-2],rng),answer:day(a),why:next?`Sau ${day(d)} là ${day(a)}.`:`Trước ${day(d)} là ${day(a)}.`,after:[dayEn(a)],key:(next?'t':'y')+d};
  }),
  calendar1:rng=>unique(i=>{
    const kind=['date','day','date','day','date1','day1','date1','day1','date1','date-1'][i], n=int(rng,2,27), d=int(rng,0,6), month=int(rng,1,12), k=/-1$/.test(kind)?-1:/1$/.test(kind)?1:0, when=['Hôm qua','Hôm nay','Ngày mai'][k+1], q={t:'cpage',n,d,month,key:[kind,n,d,month].join()};
    if(kind.startsWith('day')) return {...q,vi:`${when} là thứ mấy?`,say:[k?'What day is tomorrow?':'What day is it today?'],options:dayOpts(d+k,k?[d,d-1,d+2]:[d-1,d+1,d+2],rng),answer:day(d+k),why:k?`Hôm nay là ${day(d)}, ngày mai là ${day(d+1)}.`:`Tờ lịch ghi ${day(d)}.`,after:[dayEn(d+k)]};
    return bap({...q,vi:`${when} là ngày bao nhiêu?`,say:[k>0?'What is the date tomorrow?':k?'What was the date yesterday?':'What is the date today?'],answer:n+k,why:k?`Hôm nay là ngày ${n}, ${when.toLowerCase()} là ngày ${n+k}.`:`Số to trên tờ lịch là ${n}.`,after:numWords(n+k)},k?[n,...mix([n+2*k,n-k],rng)]:mix([month,month,n-1,n+1],rng),rng,31);
  })
};

const bond=q=>{
  const ball=(x,y,r,c,t)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${text(x,y+10,t,28,'#fff')}`, w=q.help?190:240, cx=q.help?82:120, off=q.help?48:62;
  const known=ball(cx-(q.left?off:-off),96,25,'#a693ea',q.a), miss=`<circle cx="${cx+(q.left?off:-off)}" cy="96" r="25" fill="#fff" stroke="#e07fa3" stroke-width="3" stroke-dasharray="7 5"/>${text(cx+(q.left?off:-off),106,'?',28,'#e07fa3')}`;
  // Hạt tím là phần đã biết, hạt trắng viền hồng là phần cần tìm
  const beads=q.help?range(0,q.n-1).map(i=>`<circle class="m-c-dot${i<q.a?'':' m-c-new'}" cx="${190+i%3*36}" cy="${i<3?44:84}" r="14" ${i<q.a?'fill="#a693ea"':'fill="#fff" stroke="#e07fa3" stroke-width="3" stroke-dasharray="5 4"'}/>`).join(''):'';
  return svg('',q.help?290:w,124,'Sơ đồ tách số',`<path d="M${cx} 30L${cx-off} 96M${cx} 30L${cx+off} 96" stroke="#ffb3cd" stroke-width="7" stroke-linecap="round"/>${ball(cx,29,27,'#ff6f9c',q.n)}${known}${miss}${beads}`);
};
const patternRow=q=>{
  const w=324/q.row.length, s=Math.min(.52,w/100), y=30-35*s;
  return svg('',324,62,'Dãy hình lặp lại',q.row.map((x,i)=>i===q.at?hole(i*w+2,30-(w-4)/2,w-4,w-4):`<g class="m-c-cell" transform="translate(${(i*w+w/2-50*s).toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})">${SHAPE[x]}</g>`).join(''));
};
const chart=q=>svg('',310,q.cells.length*42+2,'Một mảnh của bảng số từ 1 đến 100',q.cells.map((r,y)=>r.map((n,x)=>n===q.n?hole(x*62+2,y*42+2,58,38):`<rect x="${x*62+2}" y="${y*42+2}" width="58" height="38" rx="9" fill="${(x+y)%2?'#ffe3ec':'#e9e2ff'}"/>${text(x*62+31,y*42+29,n,22,DARK)}`).join('')).join(''));
const weekRow=q=>svg('',328,64,'Các ngày trong tuần',DAYS.map(([d],i)=>i===q.d?hole(i*47+1,8,45,46):`<rect x="${i*47+1}" y="8" width="45" height="46" rx="10" fill="${i>4?'#ffd3e2':'#e9e2ff'}"/>${text(i*47+23.500,37,i===6?'CN':d.split(' ')[1],17,DARK)}`).join(''));
const column=q=>`<div class="m-col"><b>${q.op==='-'?'−':q.op}</b><span>${q.a}</span><span>${q.b}</span></div>`;

export const VIEW={
  csplit:bond,cpat:patternRow,cfig:figure,
  csolid:q=>`<div class="m-hear" lang="en">${q.solid}</div>`,
  cthing:q=>svg('',160,120,THINGS[q.id][0],THINGS[q.id][2]),
  cshelf:q=>svg('',324,56,'Nhiều khối khác nhau',`<g transform="scale(.56)">${q.row.map((s,i)=>solid(s,i*97,[PINK,GREEN,GOLD,BLUE,VIOLET][i%5])).join('')}</g><path d="M4 50h316" stroke="#e8b07a" stroke-width="7" stroke-linecap="round"/>`),
  cstack:q=>stack(q.hs),cwho:spot,cspot:spot,
  ctens:q=>sticks(q.n),
  cplace:q=>`<div class="m-c-place"><span><small>chục</small><b>${q.tens}</b></span><span><small>đơn vị</small><b>${q.ones}</b></span></div>`,
  cdigit:q=>`<div class="m-hear">${q.n}</div>`,
  csigns:q=>(q.help?twoRods(q.a,q.b):'')+sum(q.a,null,q.b),
  cchart:chart,clong:compare,ccm:ruler,cspan:measure,
  csum:q=>q.look==='column'?column(q):(q.look==='rods'?q.op==='+'?twoRods(q.a,q.b,'+'):cutRods(q.a,q.b):'')+sum(q.a,q.op,q.b,'=',null),
  cstory:q=>q.op==='+'?`<div class="m-two m-c-tale">${heap(q.a,q.img)}<b>thêm</b>${heap(q.b,q.img)}</div>`:heap(q.a,q.img,q.b),
  ctale:q=>`<div class="m-c-cards"><span>${pic(q.img)}<b>${q.a}</b></span><i>${q.op==='+'?'thêm':'bớt'}</i><span>${pic(q.img)}<b>${q.b}</b></span></div>`,
  cweek:weekRow,cseven:()=>weekRow({d:-1}),
  cday:q=>`<div class="m-c-days">${q.next?dayCard('Hôm nay',day(q.d)):dayCard('Hôm qua')}<i>→</i>${q.next?dayCard('Ngày mai'):dayCard('Hôm nay',day(q.d))}</div>`,
  cpage:page
};

const solidOpt=(q,o)=>`<svg class="m-shape" viewBox="0 0 96 82" role="img" aria-label="${SOLIDS[o]}">${solid(o)}</svg>`;
const dayOpt=(q,o)=>typeof o==='number'?`<span class="m-num">${o}</span>`:`<span class="m-c-word"><small>${o.split(' ')[0]}</small> ${o.split(' ')[1]}</span>`;
export const OPT={
  cpat:(q,o)=>shape(o),cfig:(q,o)=>shape(o),csolid:solidOpt,cthing:solidOpt,
  cwho:(q,o)=>`<img class="m-c-pal" src="img/${o}.svg" alt="${PALS[o][0]}">`,
  cspot:(q,o)=>`<span class="m-c-word">${o}</span>`,
  ccm:(q,o)=>`<span class="m-num">${o} <small>cm</small></span>`,
  clong:(q,o)=>o==='same'?'<span class="m-side"><b>=</b><small>bằng nhau</small></span>':LONG[q.obj]?`<svg class="m-shape" viewBox="0 0 96 52" role="img" aria-label="màu ${TINT[o][0]}"><g transform="translate(8 12)">${LONG[q.obj][1](80,TINT[o])}</g></svg>`:`<svg class="m-shape m-c-mini" viewBox="0 0 70 78" role="img" aria-label="màu ${TINT[o][0]}">${TALL[q.obj][1](76,TINT[o])}</svg>`,
  cday:dayOpt,cweek:dayOpt,cpage:dayOpt
};

export const CLIPS=['What comes next?','Which shape is missing?','cube','cuboid','How many cubes?',
  ...['on','under','front','behind','left','right','middle'].map(p=>`Who is ${PLACE[p][1]}?`),...Object.values(PLACE).map(p=>p[1]),'Where is it?',...Object.values(PALS).map(p=>p[1]),
  'tens','ones','How many tens?','How many ones?','Which is longer?','Which is shorter?','Which is taller?','Which is the longest?','Which is the shortest?','Which is the tallest?','They are the same.','pink','blue','green',
  'How long is it?','About how many?',...DAYS.map(d=>d[1]),'Today is','What day is tomorrow?','What day was yesterday?','Which day is missing?','How many days are in a week?',
  'What day is it today?','What is the date today?','What is the date tomorrow?','What was the date yesterday?'];
