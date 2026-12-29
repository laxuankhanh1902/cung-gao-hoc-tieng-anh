// Toán 3 (Gạo): hình học, đo lường, tiền, lịch, số liệu và khả năng xảy ra. Kết nối tri thức.
import {numWords,range,int,mix,pick,show,near,unique,pic} from './mathkit.js';

const cap=s=>s[0].toUpperCase()+s.slice(1), total=a=>a.reduce((s,x)=>s+x,0);
// Câu có đáp án là số, và câu chọn 1 trong 4 chữ hoặc hình
const num=(t,data,vi,say,answer,wrong,why,key,rng,min=1)=>({t,...data,vi,say,answer,why,after:numWords(answer),key:t+key,options:near(answer,mix(wrong,rng),4,rng,min)});
const choose=(t,data,vi,say,answer,wrong,why,after,key,rng)=>({t,...data,vi,say,answer,why,after,key:t+key,options:mix([answer,...mix([...new Set(wrong)].filter(x=>x!==answer),rng).slice(0,3)],rng)});
const plan=list=>rng=>unique(i=>list[i](rng));

// ---- Độ dài, cân, lít ----
const line=(n,lo,hi)=>rng=>{
  let a; do a=range(1,n).map(()=>int(rng,lo,hi)); while(Math.max(...a)>2*Math.min(...a));
  const s=total(a), name='ABCDE'.slice(0,n+1);
  return num('bline',{a},`Đường gấp khúc ${name} dài bao nhiêu?`,['How long is the line?'],s,[s-a[0],s-a[n-1],s+10,s-1,s+2],`Cộng độ dài các đoạn: ${a.join(' + ')} = ${s} (cm).`,a,rng);
};
const HEAVY=[['dino-egg','Trứng khủng long'],['dog','Chú chó'],['cat','Chú mèo'],['monkey','Chú khỉ']];
const dial=rng=>{const n=int(rng,2,9), [img,name]=pick(HEAVY.filter(x=>x[0]!=='cat'||n>2&&n<7),rng); return num('bdial',{n,img},`${name} nặng mấy ki-lô-gam?`,['How heavy is it?'],n,[n-1,n+1,10-n,n+2],`Kim chỉ số ${n}: nặng ${n} kg.`,n,rng)};
// Cân thăng bằng, quả cân có thể nằm cả hai bên. k là số gam (hoặc kg) của một đơn vị.
const balance=(both,unit='kg',k=1)=>rng=>{
  const [img,name]=pick(unit==='kg'?HEAVY.filter(x=>x[0]!=='cat'):[['apple','Túi táo'],['bread','Túi bánh mì'],['cake','Hộp bánh'],['ball','Quả bóng']],rng), W=unit==='kg'?[1,2,5,10]:[1,2,5];
  let right,left; do{right=range(1,int(rng,2,3)).map(()=>pick(W,rng)*k).sort((a,b)=>b-a); left=both?[pick(W.slice(0,3),rng)*k]:[]}while(total(right)-total(left)<2*k||total(right)>=20*k||unit==='g'&&total(right)>900||right.includes(left[0]));
  const r=total(right), l=total(left), n=r-l;
  return num('bbal',{img,left,right,unit},`Cân thăng bằng. ${name} nặng bao nhiêu?`,['How heavy is it?'],n,[both?r+l:n+2*k,both?r:n-k,n+k,n+3*k,n-2*k].filter(x=>x>0),both?`${right.join(' + ')} - ${l} = ${n} (${unit}).`:`${right.join(' + ')} = ${n} (${unit}).`,[left,right,unit].join('|'),rng);
};
const jug=(two,unit='lít',k=1)=>rng=>{
  const a=range(0,two?1:0).map(()=>int(rng,2,9)), n=total(a)*k, wrong=[n+k,n-k,n+2*k,...two?[a[0]*k]:[],...n>2*k?[n-2*k]:[]];
  return num('bjug',{a,unit,k},two?`Hai bình có tất cả bao nhiêu ${unit} nước?`:`Bình có bao nhiêu ${unit==='ml'?'mi-li-lít':'lít'} nước?`,['How much water?'],n,wrong,two?`${a.join(' + ')} = ${n} (${unit}).`:`Mực nước ngang vạch ${n}: có ${n} ${unit}.`,[a,unit].join('|'),rng);
};

// ---- Một phần mấy ----
const FR=[,,'one half','one third','one quarter','one fifth','one sixth','one seventh','one eighth','one ninth'];
const VI=[,,'hai','ba','tư','năm','sáu','bảy','tám','chín'], DENS=range(2,9), GRID={4:[2,2],6:[3,2],8:[4,2],9:[3,3]};
const partFig=(n,rng)=>pick(n>6?['bar','grid','circle'].filter(k=>k!=='grid'||GRID[n]):['circle','bar',...GRID[n]?['grid']:[]],rng);
const FEW=[['candy','cái kẹo'],['star','ngôi sao'],['flower','bông hoa'],['cookie','cái bánh'],['gem','viên ngọc'],['heart','trái tim']];
const coloured=(lo,hi)=>rng=>{const n=int(rng,lo,hi); return choose('bfrac',{fig:`${partFig(n,rng)}:${n}:1:${int(rng,0,n-1)}`},'Đã tô màu một phần mấy của hình?',['What fraction is pink?'],'1/'+n,DENS.filter(x=>Math.abs(x-n)<=(n<4?5-n:n>8?3:2)).map(x=>'1/'+x),`Hình chia thành ${n} phần bằng nhau, tô màu 1 phần: 1/${n}.`,[FR[n]],n,rng)};
const showPart=rng=>{
  const n=int(rng,2,6), at=()=>int(rng,0,1), other=n===2?[3,4]:[n-1,n+1];
  const wrong=['skew:'+n+':1:0',...other.map(m=>`${partFig(m,rng)}:${m}:1:${at()}`)];
  return choose('bfpick',{n},`Hình nào đã tô màu một phần ${VI[n]}?`,['Find the picture.',FR[n]],`${partFig(n,rng)}:${n}:1:${at()}`,n>2&&rng()<.5?[...wrong.slice(0,1),`${partFig(n,rng)}:${n}:2:${at()}`,pick(wrong.slice(1),rng)]:wrong,`Hình đúng chia thành ${n} phần bằng nhau và tô màu 1 phần.`,[FR[n]],n,rng);
};
const partOf=rng=>{
  const n=int(rng,2,6), k=int(rng,2,n>4?4:5), all=n*k, [img,name]=pick(FEW,rng);
  return num('bpart',{n,all,cols:n>4||rng()<.5&&k<5?n:k,img},`Một phần ${VI[n]} của ${all} ${name} là mấy ${name.split(' ')[0]}?`,[FR[n],'of',...numWords(all),'How many?'],k,[n,all-n,all-k,k+1,k-1],`1/${n} của ${all} là ${all} : ${n} = ${k}.`,[n,all],rng);
};
const someOf=rng=>{
  const n=int(rng,2,6), k=int(rng,2,4), all=n*k, [img,name]=pick(FEW,rng);
  return choose('bsome',{n,k,cols:n>4?n:k,img},`Đã tô màu một phần mấy số ${name}?`,['What fraction has colour?'],'1/'+n,[...k!==n?['1/'+k]:[],...DENS.filter(x=>Math.abs(x-n)<4).map(x=>'1/'+x)].slice(0,5),`${all} ${name} chia thành ${n} phần bằng nhau, tô màu 1 phần: 1/${n}.`,[FR[n]],[n,k],rng);
};

// ---- Trung điểm, hình tròn ----
const segment=whole=>rng=>{const h=int(rng,3,whole?25:15), n=whole?h*2:h; return num('bseg',{whole,given:whole?h:h*2},`M là trung điểm của AB. ${whole?'AB':'AM'} dài bao nhiêu?`,['How long is it?'],n,whole?[h,h+2,n+2,n-2]:[h*2,h*4,n+1,n-1],whole?`AB dài gấp đôi AM: ${h} × 2 = ${n} (cm).`:`AM bằng một nửa AB: ${h*2} : 2 = ${n} (cm).`,[whole,h],rng)};
const midpoint=rng=>{const h=int(rng,4,6), i=int(rng,0,3); return {...choose('bmid',{len:h*2,at:range(0,3).map(k=>h+k-i)},'Điểm nào là trung điểm của đoạn thẳng AB?',['Find the middle point.'],'MNPQ'[i],[...'MNPQ'],`Điểm ${'MNPQ'[i]} cách A và B đều ${h} khoảng.`,['the middle point'],[h,i],rng),options:[...'MNPQ']}};
const circle=toD=>rng=>{const r=int(rng,2,toD?20:15), n=toD?r*2:r; return num('bcirc',{toD,given:toD?r:r*2},toD?'Bán kính đã biết. Đường kính dài bao nhiêu?':'Đường kính đã biết. Bán kính dài bao nhiêu?',[toD?'What is the diameter?':'What is the radius?'],n,toD?[r,r+2,n+2,r*4]:[r*2,r*4,n+1,n+2],toD?`Đường kính gấp đôi bán kính: ${r} × 2 = ${n} (cm).`:`Bán kính bằng một nửa đường kính: ${r*2} : 2 = ${n} (cm).`,[toD,r],rng)};
const nameLine=dia=>rng=>{
  const o=pick(['O','I'],rng), L=mix([...'ABCDEGHK'],rng), two=(a,b)=>[a,b].sort().join(''), names=[two(L[0],L[1]),o+L[2],two(L[3],L[4]),two(L[5],L[6])], ans=names[dia?0:1];
  return choose('bname',{o,names,turn:int(rng,0,5)*30},`Đoạn thẳng nào là ${dia?'đường kính':'bán kính'}?`,[dia?'Find the diameter.':'Find the radius.'],ans,names,dia?`${ans} đi qua tâm ${o}, hai đầu nằm trên hình tròn.`:`${ans} nối tâm ${o} với một điểm trên hình tròn.`,[dia?'diameter':'radius'],[dia,...names],rng);
};
const centre=rng=>{const L=mix([...'OIMAB'],rng).slice(0,4), turn=int(rng,0,7)*45; return choose('bcentre',{letters:L,turn},'Điểm nào là tâm của hình tròn?',['Find the centre.'],L[0],L,`Điểm ${L[0]} nằm chính giữa, cách đều mọi điểm trên hình tròn.`,['the centre'],[...L,turn],rng)};

// ---- Góc, hình phẳng ----
const POLY={
  square:[[0,0],[6,0],[6,6],[0,6]],rect:[[0,0],[9,0],[9,5],[0,5]],rtri:[[0,0],[8,6],[0,6]],tri:[[4.3,0],[8,6],[0,6]],rtrap:[[0,0],[5,0],[9,6],[0,6]],trap:[[2.5,0],[6.5,0],[9,6],[0,6]],
  para:[[3,0],[10,0],[7,5],[0,5]],rhomb:[[5,0],[10,3],[5,6],[0,3]],kite:[[0,0],[5,0],[8,7],[0,3.5]],house:[[0,2.600],[4,1],[8,2.600],[8,8],[0,8]],cut:[[0,0],[6,0],[9,3],[9,6],[0,6]],
  pent:[[4,0],[8,3],[6.500,7.600],[1.500,7.600],[0,3]],hex:[[2.300,0],[6.700,0],[9,4],[6.700,8],[2.300,8],[0,4]],circle:null
};
const RIGHT={square:4,rect:4,rtri:1,tri:0,rtrap:2,trap:0,para:0,rhomb:0,kite:1,house:2,cut:3}, NONE=['tri','trap','para','rhomb','hex'], turned=(id,rng)=>`${id}@${pick([-20,-10,0,10,20],rng)}`;
const rot=rng=>int(rng,0,23)*15, slant=rng=>pick([35,45,55,125,135,145],rng);
const anglePick=rng=>{const r=rot(rng), w=mix([35,50,125,140],rng).slice(0,3).map(a=>`${a}@${rot(rng)}`); return choose('bangle',{right:true},'Góc nào là góc vuông?',['Find the right angle.'],'90@'+r,w,'Góc vuông vừa khít với góc vuông của ê ke.',['a right angle'],r,rng)};
const angleNot=rng=>{const a=slant(rng), r=rot(rng); return choose('bangle',{right:false},'Góc nào là góc không vuông?',['Which one is not a right angle?'],`${a}@${r}`,mix(range(0,23),rng).slice(0,3).map(x=>'90@'+x*15),`Góc này ${a<90?'bé':'lớn'} hơn góc vuông của ê ke.`,['not a right angle'],[a,r],rng)};
const hasRight=rng=>{const id=pick(['rtri','rtrap','kite','house','cut'],rng), a=turned(id,rng); return choose('bhas',{},'Hình nào có góc vuông?',['Which shape has a right angle?'],a,mix(NONE,rng).slice(0,3).map(x=>turned(x,rng)),`Dùng ê ke kiểm tra: hình này có ${RIGHT[id]} góc vuông.`,['a right angle'],a,rng)};
const countRight=ids=>rng=>{const id=pick(ids,rng), n=RIGHT[id], sides=POLY[id].length; return num('bcount',{fig:turned(id,rng)},'Hình này có mấy góc vuông?',['How many right angles?'],n,[sides,n-1,n+1,sides-n],n?`Dùng ê ke kiểm tra từng góc: có ${n} góc vuông.`:'Dùng ê ke kiểm tra từng góc: không có góc vuông nào.',id,rng,0)};
const cornerName=rng=>{const s=int(rng,0,3), fig=turned('kite',rng), a='ABCD'[s]; return {...choose('bcorner',{fig,start:s},'Góc vuông nằm ở đỉnh nào?',['Find the right angle.'],a,[...'ABCD'],`Đặt ê ke vào đỉnh ${a} thì vừa khít.`,['a right angle'],[fig,s],rng),options:[...'ABCD']}};

const howMany=rng=>{
  const id=pick(['tri','rtri','trap','para','kite','pent','hex'],rng), k=pick([['cạnh','How many sides?'],['đỉnh','How many corners?']],rng), n=POLY[id].length;
  return num('bsides',{fig:turned(id,rng)},`Hình này có mấy ${k[0]}?`,[k[1]],n,[n-1,n+1,n+2,n*2],`Đếm từng ${k[0]} một vòng: có ${n} ${k[0]}.`,[id,k[0]],rng);
};
const FINDS={triangle:['hình tam giác',['tri','rtri'],['trap','rect','pent','hex','circle','kite'],'có 3 cạnh'],quadrilateral:['hình tứ giác',['trap','para','kite','rtrap'],['tri','rtri','pent','hex','circle'],'có 4 cạnh'],
  square:['hình vuông',['square'],['rect','rhomb','para','trap','rtrap'],'có 4 góc vuông và 4 cạnh bằng nhau'],rectangle:['hình chữ nhật',['rect'],['rhomb','para','trap','rtrap','kite'],'có 4 góc vuông, 2 cạnh dài và 2 cạnh ngắn bằng nhau']};
const findShape=names=>rng=>{const en=pick(names,rng), [vi,yes,no,why]=FINDS[en], a=turned(pick(yes,rng),rng); return choose('bfind',{en},`Hình nào là ${vi}?`,['Find the shape.',en],a,mix(no,rng).slice(0,3).map(x=>turned(x,rng)),`${cap(vi)} ${why}.`,[en],a,rng)};
const FACTS={square:[['Có 4 cạnh bằng nhau','Có 4 góc vuông'],['Chỉ có 2 góc vuông','Có 3 đỉnh','Có 5 cạnh','Không có góc vuông nào','Có 6 đỉnh']],rect:[['Có 4 góc vuông','Có 2 cạnh dài bằng nhau','Có 2 cạnh ngắn bằng nhau'],['Có 4 cạnh bằng nhau','Chỉ có 1 góc vuông','Có 3 cạnh','Có 5 đỉnh','Không có góc vuông nào']]};
const fact=rng=>{const id=pick(['square','rect'],rng), [yes,no]=FACTS[id], a=pick(yes,rng), vi=id==='square'?'hình vuông':'hình chữ nhật'; return choose('bfact',{fig:id+'@0'},`Câu nào đúng về ${vi}?`,['Which one is true?'],a,no,`${cap(vi)} ${a[0].toLowerCase()+a.slice(1)}.`,[id==='square'?'square':'rectangle'],[id,a],rng)};
const side=rng=>{
  const sq=rng()<.3, a=int(rng,6,20), b=sq?a:int(rng,Math.ceil(a/3),a-2), long=sq||rng()<.5, n=long?a:b;
  return num('bside',{a,b,sq,long},`${sq?'Hình vuông':'Hình chữ nhật'} ABCD có cạnh ${long?'DC':'BC'} dài bao nhiêu?`,['How long is it?'],n,sq?[a*2,a*4,a+1,a-1]:[a+b,long?b:a,n+1,n-1],sq?`Hình vuông có 4 cạnh bằng nhau, đều dài ${n} cm.`:`Hai cạnh ${long?'dài':'ngắn'} của hình chữ nhật bằng nhau: ${n} cm.`,[a,b,long],rng);
};

// ---- Khối ----
const SOLID={cube:'Khối lập phương',cuboid:'Khối hộp chữ nhật',cylinder:'Khối trụ',sphere:'Khối cầu'};
const solidName=ids=>rng=>{const id=pick(ids,rng), look=int(rng,0,2); return choose('bsolid',{id,look},'Đây là khối gì?',['What shape is this?'],id,Object.keys(SOLID),{cube:'Khối lập phương có 6 mặt đều là hình vuông.',cuboid:'Khối hộp chữ nhật có các mặt là hình chữ nhật.',cylinder:'Khối trụ có 2 đáy là hình tròn.',sphere:'Khối cầu tròn đều như quả bóng.'}[id],[id],[id,look],rng)};
const solidFact=rng=>{
  const id=pick(['cube','cuboid'],rng), [vi,say,n]=pick([['mặt','How many faces?',6],['cạnh','How many edges?',12],['đỉnh','How many corners?',8]],rng);
  return num('bframe',{id},`${SOLID[id]} có mấy ${vi}?`,[say],n,[6,8,12,4,10],{mặt:'2 mặt trên dưới và 4 mặt xung quanh: 6 mặt.',cạnh:'4 cạnh trên, 4 cạnh dưới, 4 cạnh đứng: 12 cạnh.',đỉnh:'4 đỉnh trên và 4 đỉnh dưới: 8 đỉnh.'}[vi],[id,vi],rng);
};
// Cột phía trước không bao giờ cao hơn cột phía sau, nên nhìn thấy đỉnh của mọi cột.
const stack=(w,d,h,full)=>rng=>{
  const W=int(rng,2,w), D=int(rng,Math.min(2,d),d), H=int(rng,2,h), rows=[];
  for(let y=0;y<D;y++) rows.push(range(0,W-1).reduce((r,x)=>[...r,full?H:int(rng,1,Math.min(x?r[x-1]:H,y?rows[y-1][x]:H))],[]));
  const cols=rows.flat(), n=total(cols), front=rows[D-1].reduce((s,x)=>s+x,0);
  return num('bstack',{rows},'Có bao nhiêu khối lập phương nhỏ?',['How many cubes?'],n,[n-1,n+1,D>1?n-front:n+2,n+W],full?`Mỗi tầng có ${W*D} khối, có ${H} tầng: ${W*D} × ${H} = ${n}.`:`Đếm theo từng cột: ${cols.join(' + ')} = ${n}.`,rows.join('|'),rng);
};

// ---- Đơn vị đo ----
const ruler=(mode)=>rng=>{ // cm: đo từ 0 | from: đo từ vạch khác 0 | mm: đọc mi-li-mét
  const from=mode==='from'?int(rng,1,2)*10:0, len=mode==='mm'?int(rng,1,5)*10+int(rng,2,8):int(rng,2,mode==='from'?4:6)*10, mm=mode==='mm', n=mm?len:len/10, a=Math.floor(len/10), b=len%10, thing=pick(['pencil','ribbon','worm'],rng), name={pencil:'Bút chì',ribbon:'Dải ruy băng',worm:'Chú sâu'}[thing];
  return num('bruler',{from,len,mm,thing},`${name} dài bao nhiêu?`,['How long is it?'],n,mm?[n+10,n-1,n+1,a+b,a*10]:[(from+len)/10,n+1,n-1,n+2],mm?`${a} cm ${b} mm = ${n} mm.`:from?`Từ vạch ${from/10} đến vạch ${from/10+n} là ${n} cm.`:`Bắt đầu từ vạch 0, hết ở vạch ${n}: ${n} cm.`,[mode,from,len],rng);
};
const conv=(text,to,n,wrong,why,rng)=>num('bconv',{text,to},'Số nào còn thiếu trong ô trống?',['What number is missing?'],n,wrong,why,text+to,rng);
const convEasy=rng=>{
  const k=int(rng,2,9), kind=int(rng,0,3);
  if(kind===0) return conv(`${k} cm`,'mm',k*10,[k,k*100,k*10+k,k+10],`1 cm = 10 mm nên ${k} cm = ${k*10} mm.`,rng);
  if(kind===1) return conv(`${k*10} mm`,'cm',k,[k*10,k*100,k+10],`10 mm = 1 cm nên ${k*10} mm = ${k} cm.`,rng);
  return kind===2?conv('1 kg','g',1000,[10,100,500],'1 kg = 1 000 g.',rng):conv('1 lít','ml',1000,[10,100,500],'1 lít = 1 000 ml.',rng);
};
const convHard=rng=>{
  const k=int(rng,2,9), m=int(rng,1,9), kind=int(rng,0,2), h=int(rng,1,9)*100, [big,small]=pick([['kg','g'],['lít','ml']],rng);
  if(kind===0) return conv(`${k} cm ${m} mm`,'mm',k*10+m,[k+m,k*100+m,m*10+k,k*10+m+10],`${k} cm = ${k*10} mm, thêm ${m} mm là ${k*10+m} mm.`,rng);
  if(kind===1) return conv(`1 ${big} - ${h} ${small}`,small,1000-h,[1100-h,h,1200-h,900-h,h+100],`1 ${big} = 1 000 ${small}. 1 000 - ${h} = ${1000-h} (${small}).`,rng);
  return conv(`${h} ${small} + ${1000-h} ${small}`,big,1,[10,100,1000],`${h} + ${1000-h} = 1 000 (${small}), bằng 1 ${big}.`,rng);
};
const UNIT={mm:'millimetres',cm:'centimetres',m:'metres',g:'grams',kg:'kilograms',ml:'millilitres',l:'litres'};
// [hình, câu, số, đơn vị đúng, đơn vị sai]
const NAME={mm:'mi-li-mét',cm:'xăng-ti-mét',m:'mét',g:'gam',kg:'ki-lô-gam',ml:'mi-li-lít',l:'lít'};
const UNITS=[['cat','Chú mèo nặng khoảng',4,'kg','g l cm'],['dog','Chú chó nặng khoảng',9,'kg','g ml mm'],['apple','Quả táo nặng khoảng',200,'g','kg l m'],['egg','Quả trứng gà nặng khoảng',50,'g','kg l m'],['pencil','Cây bút chì dài khoảng',18,'cm','mm m g'],['ant','Con kiến dài khoảng',5,'mm','cm m kg'],
  ['elephant','Con voi nặng khoảng',4000,'kg','g ml mm'],['milk','Cốc sữa có khoảng',200,'ml','l kg cm'],['bucket','Xô nước có khoảng',10,'l','ml mm g'],['spoon','Thìa thuốc có khoảng',5,'ml','l kg m'],['door','Cánh cửa cao khoảng',2,'m','cm mm kg'],['coin','Đồng xu dày khoảng',2,'mm','cm m l']];
const unitFit=rng=>{const [img,text,n,u,no]=pick(UNITS,rng); return choose('bunit',{img,text,n},'Chọn đơn vị đo phù hợp nhé!',['Choose the best unit.'],u,no.split(' '),`${text} ${show(n)} ${u==='l'?'lít':u}.`,[...numWords(n),UNIT[u]],img,rng)};
const GUESS=[['school-bag','Cặp sách của Gạo nặng khoảng bao nhiêu?','3 kg',['3 g','300 kg','30 g']],['juice','Hộp nước trái cây có khoảng bao nhiêu?','200 ml',['2 ml','200 lít','20 lít']],['book','Quyển sách dài khoảng bao nhiêu?','24 cm',['24 mm','24 m','2 mm']],['dog','Chú chó nặng khoảng bao nhiêu?','8 kg',['8 g','80 g','800 kg']],['bread','Ổ bánh mì nặng khoảng bao nhiêu?','100 g',['1 g','100 kg','10 kg']],['eraser','Cục tẩy dài khoảng bao nhiêu?','4 cm',['4 m','40 cm','400 cm']]];
const guess=rng=>{const [img,vi,a,no]=pick(GUESS,rng), [n,u]=a.split(' '); return choose('bguess',{img},vi,['Choose the best answer.'],a,no,`${a} là hợp lý nhất.`,[...numWords(+n),UNIT[u]],img,rng)};

// ---- Nhiệt độ ----
const heat=five=>rng=>{let n; do n=int(rng,five?1:4,five?9:48)*(five?5:1); while(!five&&n%5===0); return num('bheat',{n},'Nhiệt kế chỉ bao nhiêu độ?',['What is the temperature?'],n,five?[n+5,n-5,n+10,n+1]:[n-1,n+1,n+5,n-n%10+10-n%10,n+10],`Vạch đỏ dừng ở ${n}: nhiệt độ là ${n}°C.`,n,rng)};
const CITY=[['Sa Pa',6,16],['Đà Lạt',14,21],['Hà Nội',15,36],['Huế',20,37],['Đà Nẵng',22,37],['Cần Thơ',25,36]];
const hotter=hot=>rng=>{
  let c; do c=mix(CITY,rng).slice(0,4).map(([n,a,b])=>[n,int(rng,a,b)]); while(new Set(c.map(x=>x[1])).size<4);
  const [name,n]=[...c].sort((a,b)=>hot?b[1]-a[1]:a[1]-b[1])[0];
  return choose('bcity',{c,hot},`Nơi nào ${hot?'nóng':'lạnh'} nhất?`,[hot?'Which is the hottest?':'Which is the coldest?'],name,c.map(x=>x[0]),`${n}°C ${hot?'cao':'thấp'} nhất trong bốn nơi.`,[...numWords(n),'degrees'],[hot,...c.flat()],rng);
};
const FEEL=[['boil','Nước đang sôi thì nóng khoảng bao nhiêu độ?',100,[0,20,37],'Nước sôi ở 100°C.'],['ice','Nước đá đang tan thì khoảng bao nhiêu độ?',0,[25,37,100],'Nước đá tan ở 0°C.'],['child','Người khỏe mạnh thì cơ thể khoảng bao nhiêu độ?',37,[10,50,80],'Cơ thể người khỏe mạnh khoảng 37°C.'],
  ['sun','Trưa hè nóng nực thì trời khoảng bao nhiêu độ?',36,[5,12,90],'Trưa hè nóng khoảng 36°C, còn 90°C thì sắp sôi rồi.'],['snow','Mùa đông rất rét thì trời khoảng bao nhiêu độ?',6,[28,38,75],'Trời rất rét chỉ khoảng 6°C.']];
const feel=rng=>{const [pic,vi,n,no,why]=pick(FEEL,rng); return {...num('bfeel',{pic},vi,['What is the temperature?'],n,no,why,pic,rng,0),options:mix([n,...no],rng)}};
const change=up=>rng=>{const a=int(rng,up?18:25,up?28:36), b=int(rng,3,9), n=up?a+b:a-b; return num('bshift',{a,b,up},up?'Buổi trưa bao nhiêu độ?':'Buổi tối bao nhiêu độ?',['What is the temperature?'],n,[up?a-b:a+b,n+1,n-1,n+10],`${a} ${up?'+':'-'} ${b} = ${n} (°C).`,[a,b,up],rng)};

// ---- Diện tích ----
// Mỗi hàng là [ô bắt đầu, số ô]; hàng dưới luôn chạm hàng trên.
const cellsOf=(rows,max,rng)=>{const out=[[int(rng,0,2),int(rng,2,max)]]; while(out.length<rows){const [x,w]=out.at(-1), n=int(rng,1,max), s=int(rng,Math.max(0,x-n+1),x+w-1); if(s+n<=max+1) out.push([s,n])} return out};
const areaOf=c=>total(c.map(x=>x[1])), code=c=>c.map(x=>x.join('-')).join('/');
const cells=plain=>rng=>{
  const h=int(rng,plain?2:3,4), w=int(rng,3,7), rows=plain?range(1,h).map(()=>[1,w]):cellsOf(h,5,rng), n=areaOf(rows);
  return num('barea',{rows},'Diện tích hình tô màu là bao nhiêu?',['What is the area?'],n,[n+1,n-1,n+2,plain?(w+h)*2:n-2],plain?`Có ${h} hàng, mỗi hàng ${w} ô: ${w} × ${h} = ${n} (cm²).`:`Đếm ô từng hàng: ${rows.map(x=>x[1]).join(' + ')} = ${n} (cm²).`,code(rows),rng);
};
const sameArea=rng=>{
  const n=int(rng,5,9), of=k=>{let c; do c=cellsOf(3,4,rng); while(areaOf(c)!==k); return code(c)};
  return choose('bsame',{n},`Hình nào có diện tích ${n} cm²?`,['Find',...numWords(n),'square centimetres.'],of(n),mix([n-2,n-1,n+1,n+2].filter(x=>x>3&&x<12),rng).slice(0,3).map(of),`Đếm số ô vuông 1 cm²: hình đúng có ${n} ô.`,numWords(n),n,rng);
};
const rectArea=(sq,lo,hi)=>rng=>{const a=int(rng,lo,hi), b=sq?a:int(rng,Math.max(2,Math.ceil(a/4)),Math.min(9,a-1)), n=a*b; return num('brect',{a,b},`Diện tích ${sq?'hình vuông':'hình chữ nhật'} là bao nhiêu?`,[sq?'square':'rectangle','What is the area?'],n,[(a+b)*2,a+b,n+b,n-b,n+10],`Diện tích ${sq?'hình vuông: cạnh × cạnh':'hình chữ nhật: dài × rộng'} = ${a} × ${b} = ${n} (cm²).`,[a,b],rng)};

// ---- Lịch ----
const MON='January February March April May June July August September October November December'.split(' '), DAY='Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' '), THU=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
const LONG=[1,3,5,7,8,10,12], SHORT=[4,6,9,11], low=s=>s.replace('Thứ','thứ');
const monthDays=rng=>{const m=pick([...LONG,...SHORT],rng), n=LONG.includes(m)?31:30; return num('bdays',{m},`Tháng ${m} có bao nhiêu ngày?`,[MON[m-1],'How many days?'],n,[28,29,30,31],`Tháng ${m} có ${n} ngày. Các tháng có 31 ngày: ${LONG.join(', ')}.`,m,rng)};
const whichMonth=n=>rng=>{const [yes,no]=n===31?[LONG,[2,...SHORT]]:n===30?[SHORT,LONG]:[[2],[...LONG,...SHORT]], m=pick(yes,rng); return choose('bdays',{},`Tháng nào ${n<30?'chỉ có 28 hoặc 29':'có '+n} ngày?`,['Which month has',...numWords(n),'days?'],'Tháng '+m,mix(no,rng).slice(0,3).map(x=>'Tháng '+x),n<30?'Tháng 2 ngắn nhất, chỉ có 28 hoặc 29 ngày.':`Các tháng có ${n} ngày: ${yes.join(', ')}.`,[MON[m-1]],[n,m],rng)};
const month=kind=>rng=>{
  let y,m,w,d; do{y=int(rng,2025,2027); m=int(rng,1,12); w=(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7; d=new Date(Date.UTC(y,m,0)).getUTCDate()}while(w+d>35);
  const page={y,m,w,d}, key=[kind,y,m];
  if(kind==='day'||kind==='last'){const x=kind==='last'?d:int(rng,2,d-1), k=(w+x-1)%7; return choose('bmonth',page,kind==='last'?'Ngày cuối cùng của tháng là thứ mấy?':`Ngày ${x} là thứ mấy?`,['What day is it?'],THU[k],[1,2,5,6].map(j=>THU[(k+j)%7]),`Tìm ngày ${x} rồi nhìn lên đầu cột: ${low(THU[k])}.`,[DAY[k]],[...key,x],rng)}
  if(kind==='week'){const x=int(rng,3,d-8); return num('bmonth',page,`Sau ngày ${x} đúng một tuần là ngày mấy?`,['What day is it?'],x+7,[x+1,x+6,x+8,x+5],`Một tuần có 7 ngày: ${x} + 7 = ${x+7}.`,[...key,x],rng)}
  const k=int(rng,0,6), first=(k-w+7)%7+1;
  if(kind==='first') return num('bmonth',page,`${THU[k]} đầu tiên của tháng là ngày mấy?`,['What day is it?'],first,[first+7,first+1,first-1,first+6],`Nhìn cột ${low(THU[k])}: ngày đầu tiên là ngày ${first}.`,[...key,k],rng);
  const all=range(1,d).filter(x=>(w+x-1)%7===k); return num('bmonth',page,`Tháng này có mấy ngày ${low(THU[k])}?`,['How many?'],all.length,[3,4,5,6,7],`Đó là các ngày ${all.join(', ')}: có ${all.length} ngày.`,[...key,k],rng);
};
const nextMonth=rng=>{const m=pick([1,3,4,5,6,7,8,9,10,11],rng), end=LONG.includes(m)?31:30, a=end-int(rng,0,2), b=int(rng,1,3), k=int(rng,0,6), n=(k+end-a+b)%7; return choose('bnext',{m,a,b,k},`Ngày ${b} tháng ${m+1} là thứ mấy?`,['What day is it?'],THU[n],[1,2,5,6].map(j=>THU[(n+j)%7]),`Tháng ${m} có ${end} ngày, nên từ ${a}/${m} đến ${b}/${m+1} là ${end-a+b} ngày.`,[DAY[n]],[m,a,b,k],rng)};

// ---- Tiền Việt Nam ----
const NOTE={1000:['#e3d9f2','#8d78b8'],2000:['#f1dcc6','#b07f55'],5000:['#cfe2fb','#5488c4'],10000:['#f4eab4','#a98f2c'],20000:['#c5eef0','#3d98a0'],50000:['#ffd3e2','#cf5c8b'],100000:['#cdeec8','#4f9a55']}, NOTES=Object.keys(NOTE).map(Number);
const dong=n=>show(n)+' đồng', cash=n=>[n+1000,n+10000,n+5000,n-1000,n-5000,n-10000].filter(x=>x>=1000);
const topNote=rng=>{const big=rng()<.5, l=mix(NOTES,rng).slice(0,4), n=big?Math.max(...l):Math.min(...l); return {...num('btop',{big},`Tờ tiền nào có giá trị ${big?'lớn':'bé'} nhất?`,[big?'Which number is the biggest?':'Which number is the smallest?'],n,[],`${dong(n)} là ${big?'nhiều':'ít'} tiền nhất.`,[big,...l],rng),options:l}};
const purse=(k,top,rng)=>range(1,k).map(()=>pick(NOTES.filter(n=>n<=top),rng)).sort((a,b)=>b-a);
const count=(k,top)=>rng=>{let l; do l=purse(k,top,rng); while(total(l)>100000||new Set(l).size<2); const n=total(l); return num('bcash',{l},'Có tất cả bao nhiêu tiền?',['How much money?'],n,[...cash(n).slice(0,3),n-l.at(-1)],`${l.map(show).join(' + ')} = ${show(n)} (đồng).`,l,rng)};
const exact=rng=>{
  let l; do l=purse(int(rng,2,3),20000,rng); while(total(l)<6000);
  const n=total(l), no=new Map(); while(no.size<3){const x=purse(int(rng,2,3),20000,rng), s=total(x); if(s!==n&&!no.has(s)&&Math.abs(s-n)<=20000) no.set(s,x.join('+'))}
  return choose('bexact',{n},`Nhóm nào có đúng ${dong(n)}?`,['Find',...numWords(n),'dong.'],l.join('+'),[...no.values()],`${l.map(show).join(' + ')} = ${show(n)} (đồng).`,numWords(n),n,rng);
};
const SHOP=[['kite','cánh diều'],['doll','búp bê'],['cake','bánh kem'],['ball','quả bóng'],['book','quyển sách'],['crown','vương miện'],['school-bag','cặp sách'],['car','ô tô đồ chơi']];
const buy=rng=>{const [a,b]=mix(SHOP,rng), x=int(rng,5,48)*1000, y=int(rng,5,48)*1000, n=x+y; return num('bbuy',{img:[a[0],b[0]],price:[x,y]},`Mua ${a[1]} và ${b[1]} hết bao nhiêu tiền?`,['How much money?'],n,[Math.max(x,y),...cash(n).slice(0,3)],`${show(x)} + ${show(y)} = ${show(n)} (đồng).`,[x,y],rng)};
const back=(pays,step)=>rng=>{const [img,name]=pick(SHOP,rng), pay=pick(pays,rng), x=int(rng,1,pay/step-1)*step, n=pay-x; return num('bback',{img,price:x,pay},`Gạo mua ${name}. Cô bán hàng trả lại bao nhiêu tiền?`,['How much money is left?'],n,[x,n+10000,n+step,n-step,n+1000,n+5000].filter(v=>v>0&&v<pay+10000),`${show(pay)} - ${show(x)} = ${show(n)} (đồng).`,[pay,x],rng)};

// ---- Bảng số liệu, biểu đồ tranh ----
const KIDS=['Gạo','Bắp','Na','Tí','Bống','Khoai'], THING=[['flower','bông hoa','hoa'],['star','ngôi sao','sao'],['cookie','cái bánh','bánh'],['candy','cái kẹo','kẹo'],['book','quyển sách','sách']];
// kind: most | least | read | diff | sum. unit: mỗi hình trong biểu đồ tranh là mấy
const stats=(t,kind,unit=1)=>rng=>{
  const table=t==='btable', who=mix(KIDS,rng).slice(0,table||kind==='most'?4:3), v=mix(range(table?5:1,table?19:6),rng).slice(0,who.length).map(x=>x*unit), [img,name,noun]=pick(THING,rng), data={who,v,img,name,noun,unit}, key=[kind,who,v].join('|');
  if(kind==='most'||kind==='least'){const most=kind==='most', n=most?Math.max(...v):Math.min(...v), a=who[v.indexOf(n)]; return choose(t,data,`Bạn nào có ${most?'nhiều':'ít'} ${noun} nhất?`,[most?'Who has the most?':'Who has the fewest?'],a,who,`${a} có ${n} ${name}, ${most?'nhiều':'ít'} nhất.`,numWords(n),key,rng)}
  const i=int(rng,0,who.length-1), j=(i+1)%who.length, [a,b]=v[i]>v[j]?[i,j]:[j,i];
  if(kind==='read') return num(t,data,`${who[i]} có bao nhiêu ${name}?`,['How many?'],v[i],unit>1?[v[i]/unit,v[i]+unit,v[i]-unit,v[i]+1]:[v[j],v[i]+1,v[i]-1,v[i]+2],unit>1?`${v[i]/unit} hình, mỗi hình là ${unit}: ${v[i]/unit} × ${unit} = ${v[i]}.`:`Nhìn vào ${table?'cột':'hàng'} của ${who[i]}: ${v[i]} ${name}.`,key+i,rng);
  if(kind==='diff') return num(t,data,`${who[a]} có nhiều hơn ${who[b]} bao nhiêu ${name}?`,['How many more?'],v[a]-v[b],[v[a]+v[b],v[a],v[b],v[a]-v[b]+unit,...unit>1?[(v[a]-v[b])/unit]:[v[a]-v[b]+1]],`${v[a]} - ${v[b]} = ${v[a]-v[b]}.`,key+a,rng);
  const s=total(v); return num(t,data,`Các bạn có tất cả bao nhiêu ${name}?`,['How many in all?'],s,[s-v[0],s+unit,s-unit,s+10,...unit>1?[s/unit]:[]],`${v.join(' + ')} = ${s}.`,key,rng);
};

// ---- Khả năng xảy ra ----
const HUE={d:['đỏ','#f0506e'],v:['vàng','#ffc93d'],x:['xanh','#58a6ee'],t:['tím','#9a7fe0']}, SURE={sure:['chắc chắn','certain'],maybe:['có thể','possible'],never:['không thể','impossible']};
const bagOf=(cs,n,rng)=>[...cs,...range(1,n-cs.length).map(()=>pick(cs,rng))].sort().join('');
const bagPick=k=>rng=>{
  const [c,p,q,r]=mix(Object.keys(HUE),rng), n=()=>int(rng,3,5), all=bagOf([c],n(),rng), some=bagOf([c,p],n(),rng), more=bagOf([c,q,r],n(),rng), no=bagOf([p,q],n(),rng), none=bagOf([r],n(),rng), h=HUE[c][0];
  const [a,w,vi,why]={sure:[all,[some,more,no],`Túi nào chắc chắn lấy được bóng ${h}?`,`Túi này chỉ có toàn bóng ${h}.`],never:[no,[some,more,all],`Túi nào không thể lấy được bóng ${h}?`,`Túi này không có quả bóng ${h} nào.`],maybe:[some,[all,no,none],`Túi nào có thể lấy được bóng ${h}, nhưng không chắc chắn?`,`Túi này có bóng ${h} và cả bóng màu khác.`]}[k];
  return choose('bbag',{k,c},vi,['Take one ball.',SURE[k][1]],a,w,why,[SURE[k][1]],[k,c,a],rng);
};
const claim=(k,c)=>`${cap(SURE[k][0])} lấy được bóng ${HUE[c][0]}`;
const bagSay=k=>rng=>{
  const C=mix(Object.keys(HUE),rng), bag=bagOf(k==='sure'?[C[0]]:C.slice(0,int(rng,2,k==='never'?3:2)),5,rng), has=c=>bag.includes(c), only=c=>has(c)&&new Set(bag).size===1;
  const ok=(k,c)=>k==='sure'?only(c):k==='never'?!has(c):has(c), every=Object.keys(SURE).flatMap(k=>C.map(c=>[k,c])), c=pick(C.filter(c=>ok(k,c)),rng);
  const no=mix(every.filter(([k,c])=>!ok(k,c)),rng), kinds=['sure','maybe','never'].map(k=>no.find(x=>x[0]===k)).filter(Boolean), w=[...kinds,...no.filter(x=>!kinds.includes(x))].slice(0,3).map(x=>claim(...x));
  return choose('bsay',{bag},'Nhắm mắt lấy 1 quả bóng. Câu nào đúng?',['Take one ball.','Which one is true?'],claim(k,c),w,k==='sure'?`Trong túi chỉ có bóng ${HUE[c][0]}.`:k==='never'?`Trong túi không có bóng ${HUE[c][0]}.`:`Trong túi có bóng ${HUE[c][0]} và cả màu khác.`,[SURE[k][1]],[bag,k,c],rng);
};
const EVENTS={sure:['Sau thứ Hai là thứ Ba','Một tuần có 7 ngày','Tháng 1 có 31 ngày','Mặt Trời mọc ở phía đông','Cục đá thả vào nước nóng sẽ tan'],never:['Mimi mèo đẻ ra trứng','Con voi chui lọt hộp sữa','Tháng 2 có 31 ngày','Con cá lái xe máy đi chợ','Một ngày có 30 giờ','Sau thứ Hai là Chủ nhật'],maybe:['Ngày mai trời mưa','Bữa tối nay có món cá','Bắp chọn kem dâu','Tung đồng xu được mặt ngửa','Hạt Tiêu ngủ trưa trên ghế']};
const event=k=>rng=>{const a=pick(EVENTS[k],rng), rest=mix(Object.keys(EVENTS).filter(x=>x!==k),rng), w=[...mix(EVENTS[rest[0]],rng).slice(0,2),...mix(EVENTS[rest[1]],rng).slice(0,1)]; return choose('bevent',{k},`Việc nào ${SURE[k][0]} xảy ra${k==='maybe'?', nhưng không chắc chắn':''}?`,['Which one is',SURE[k][1]],a,w,k==='sure'?'Việc này lúc nào cũng đúng.':k==='never'?'Việc này không bao giờ xảy ra.':'Việc này có khi xảy ra, có khi không.',[SURE[k][1]],[k,a],rng)};
const die=k=>rng=>{const face=n=>`Ra mặt ${n} chấm`, in6=mix(range(1,6),rng), out=int(rng,7,9), a=k==='never'?face(out):`Số chấm bé hơn ${int(rng,7,9)}`; return choose('bdie',{n:in6[5],k},`Tung một con xúc xắc. Việc nào ${SURE[k][0]} xảy ra?`,['Which one is',SURE[k][1]],a,[face(in6[0]),face(in6[1]),k==='never'?face(in6[2]):face(out)],'Xúc xắc có 6 mặt, từ 1 đến 6 chấm.',[SURE[k][1]],[k,a],rng)};

export const SKILLS={
  polyline:plan([line(2,3,9),dial,line(3,3,9),jug(false),line(3,8,15),balance(false),line(3,10,30),jug(true),balance(true),line(4,8,16)]),
  fraction:plan([coloured(2,4),coloured(2,5),coloured(4,7),coloured(6,9),showPart,showPart,showPart,partOf,partOf,someOf]),
  midcircle:plan([midpoint,centre,segment(false),nameLine(true),nameLine(false),circle(true),segment(true),circle(false),circle(true),circle(false)]),
  angles:plan([anglePick,anglePick,angleNot,hasRight,countRight(['square','rect','rtri']),hasRight,countRight(['rtrap','tri','para']),angleNot,cornerName,countRight(['house','cut','kite','trap'])]),
  polygons:plan([findShape(['triangle','quadrilateral']),howMany,findShape(['triangle','quadrilateral']),howMany,findShape(['square']),fact,findShape(['rectangle']),side,fact,side]),
  solids:plan([solidName(['cube','cuboid']),stack(4,1,2),solidName(['cube','cuboid','cylinder','sphere']),solidFact,stack(4,1,3),solidFact,solidFact,stack(3,2,2),stack(3,2,3,true),stack(3,3,3)]),
  measure:plan([ruler('cm'),convEasy,unitFit,convEasy,guess,unitFit,rng=>(rng()<.5?balance(false,'g',100):jug(false,'ml',100))(rng),ruler('from'),convHard,ruler('mm')]),
  thermo:plan([heat(true),heat(true),hotter(true),feel,heat(false),hotter(false),feel,heat(false),change(true),change(false)]),
  area:plan([cells(true),cells(true),cells(false),sameArea,rectArea(false,4,8),rectArea(true,3,9),sameArea,rectArea(false,6,9),cells(false),rectArea(false,10,16)]),
  calendar:plan([monthDays,whichMonth(31),month('day'),month('first'),whichMonth(30),month('count'),rng=>(rng()<.5?whichMonth(28):monthDays)(rng),month('week'),month('last'),nextMonth]),
  money:plan([topNote,count(2,10000),count(2,50000),back([10000,20000],1000),count(3,20000),exact,buy,back([50000],5000),exact,back([50000,100000],1000)]),
  data:plan([stats('btable','most'),stats('btable','read'),stats('bpict','most'),stats('btable','least'),stats('btable','diff'),stats('bpict','read',2),stats('bpict','sum'),stats('bpict','diff',2),stats('btable','sum'),stats('bpict','read',5)]),
  chance:plan([bagPick('sure'),bagPick('never'),bagPick('maybe'),bagSay('sure'),event('never'),bagSay('maybe'),event('sure'),die('never'),bagSay('never'),rng=>pick([event('maybe'),die('sure')],rng)(rng)])
};

// ---- Hình vẽ ----
const f=n=>+n.toFixed(1), INK='#5b2142', DEEP='#a81955', PINK='#ff6f9c', LILAC='#8d78e0';
const svg=(w,h,name,body,cls='m-b-pic')=>`<svg class="${cls}" viewBox="0 0 ${f(w)} ${f(h)}" role="img" aria-label="${name}">${body}</svg>`;
const tx=(x,y,t,size=16,fill=DEEP,anchor='middle')=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-size="${size}" font-weight="800" fill="${fill}">${t}</text>`;
const seg=(a,b,c=PINK,w=4,more='')=>`<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${more}/>`;
const dot=(p,c=DEEP,r=4)=>`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="${c}"/>`;
const word=(en,cls='')=>`<div class="m-hear ${cls}" lang="en">${en}</div>`;
const img=(name,x,y,s)=>`<image href="img/${name}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const frac=n=>`<span class="m-b-frac"><b>1</b><b>${n}</b></span>`;
const story=html=>`<div class="m-story m-b-story">${html}</div>`;

function zigzag(a){
  const T=26*Math.PI/180, k=276/(total(a)*Math.cos(T)); let x=22, y=0; const P=[[x,y]];
  a.forEach((n,i)=>{x+=n*k*Math.cos(T); y+=(i%2?1:-1)*n*k*Math.sin(T); P.push([x,y])});
  const top=Math.min(...P.map(p=>p[1])), bot=Math.max(...P.map(p=>p[1])), Q=P.map(([x,y])=>[x,y-top+24]);
  return svg(320,bot-top+48,'Đường gấp khúc',a.map((n,i)=>seg(Q[i],Q[i+1],PINK,5)).join('')+a.map((n,i)=>{const mx=(Q[i][0]+Q[i+1][0])/2, my=(Q[i][1]+Q[i+1][1])/2, down=i===2; return tx(mx+(i%2||down?6:-6),my+(down?22:-10),n+' cm',16,DEEP,i%2||down?'start':'end')}).join('')
    +Q.map((p,i)=>dot(p)+tx(p[0]+(i===0?-10:i===a.length&&i%2===0?10:0),i%2?p[1]-9:p[1]+(i?19:19),'ABCDE'[i],16,INK)).join(''));
}
const dialFace=(n,name)=>{
  const at=(k,r)=>[80+r*Math.sin(k/10*2*Math.PI),98-r*Math.cos(k/10*2*Math.PI)];
  return svg(160,150,'Cân đồng hồ',`${img(name,57,0,44)}<path d="M36 44h88l-10 10H46z" fill="#a693ea"/><rect x="26" y="52" width="108" height="96" rx="24" fill="#c9bcf5"/><circle cx="80" cy="98" r="44" fill="#fff"/>
    ${range(0,9).map(k=>seg(at(k,43),at(k,38),DEEP,2)+tx(at(k,30)[0],at(k,30)[1]+5,k,14,INK)).join('')}<g class="m-b-hand">${seg([80,98],at(n,20),'#d42a70',5)}</g>${dot([80,98],INK,4)}${tx(121,143,'kg',14)}`);
};
const pans=q=>{
  const w=v=>q.unit==='g'?46:v>9?44:40, weight=(v,x)=>`<path d="M${x+6} 60h${w(v)-12}l5 30h${2-w(v)}z" fill="#ffd86b" stroke="#e0ab45" stroke-width="2"/><rect x="${x+w(v)/2-6}" y="52" width="12" height="9" rx="4" fill="#e0ab45"/>${tx(x+w(v)/2,82,`${v} ${q.unit}`,14,INK)}`;
  const row=(list,x)=>list.map((v,i)=>weight(v,x+total(list.slice(0,i).map(w)))).join(''), rw=total(q.right.map(w)), lw=total(q.left.map(w))+54;
  return svg(320,140,'Cân đĩa thăng bằng',`<path d="M160 72v52M80 104h160" stroke="#a693ea" stroke-width="8" stroke-linecap="round"/><path d="M124 136q36-24 72 0z" fill="#8d78e0"/><path d="M80 104v-8M240 104v-8" stroke="#a693ea" stroke-width="6"/><path d="M6 90h148q-10 10-30 10H36q-20 0-30-10zM166 90h148q-10 10-30 10h-88q-20 0-30-10z" fill="#c9bcf5"/>
    ${img(q.img,f(80-lw/2),38,52)}<g class="m-b-l">${row(q.left,f(80-lw/2+54))}</g><g class="m-b-r">${row(q.right,240-rw/2)}</g>`);
};
const jugs=q=>{
  const one=(n,x)=>{const y=k=>132-k*11.500; return `<path d="M${x+84} 40q32 0 32 34t-32 36" fill="none" stroke="#bfe0ff" stroke-width="8"/><path d="M${x} 6h84v122q0 10-10 10H${x+10}q-10 0-10-10z" fill="#fff" stroke="#9fd0f5" stroke-width="4"/><path class="m-b-water" d="M${x+2} ${f(y(n))}h80V128q0 8-8 8H${x+10}q-8 0-8-8z" fill="#8fd0ff"/>
    ${range(1,10).map(k=>`<path d="M${x+2} ${f(y(k))}h${k%2?12:20}" stroke="${DEEP}" stroke-width="2"/>`+(k%2?'':tx(x+25,y(k)+5,k*q.k,14,INK,'start'))).join('')}${tx(x+68,124,q.unit,14,INK)}`};
  return q.a.length>1?svg(300,144,'Hai bình nước',one(q.a[0],16)+one(q.a[1],168)):svg(150,144,'Bình nước',one(q.a[0],16));
};

const PCT={2:[.28,.72],3:[.5,.25,.25],4:[.5,.2,.15,.15],5:[.5,.14,.12,.12,.12],6:[.45,.11,.11,.11,.11,.11]};
function partPic(s,cls='m-b-o'){
  const [kind,ns,ks,as]=s.split(':'), [n,k,at]=[ns,ks,as].map(Number), on=i=>(i-at+n)%n<k, paint=i=>`fill="${on(i)?PINK:'#fff'}" stroke="${DEEP}" stroke-width="2" stroke-linejoin="round"`; let body='';
  if(kind==='circle'){const P=i=>{const a=i/n*2*Math.PI; return `${f(50+32*Math.sin(a))} ${f(35-32*Math.cos(a))}`}; body=range(0,n-1).map(i=>`<path d="M50 35L${P(i)}A32 32 0 0 1 ${P(i+1)}z" ${paint(i)}/>`).join('')}
  else if(kind==='grid'){const [c,r]=GRID[n], w=c>r?24*(r===2&&c===2?1.300:1):r===3?22:31, h=r===3?22:30, x=50-c*w/2, y=35-r*h/2; body=range(0,n-1).map(i=>`<rect x="${f(x+i%c*w)}" y="${f(y+Math.floor(i/c)*h)}" width="${f(w)}" height="${h}" ${paint(i)}/>`).join('')}
  else{let x=3; const W=kind==='skew'?PCT[n]:range(1,n).map(()=>1/n); body=W.map((w,i)=>{const r=`<rect x="${x.toFixed(2)}" y="16" width="${(w*94).toFixed(2)}" height="38" ${paint(i)}/>`; x+=w*94; return r}).join('')}
  return svg(100,70,'Hình chia phần',body,cls);
}
const few=(n,cols,name,off=()=>false)=>`<div class="m-heap m-b-few" style="--n:${cols}">${range(0,n-1).map(i=>pic(name,off(i)?'m-off':'')).join('')}</div>`;

const ray=(x1,x2,y,t,c)=>`<path d="M${x1} ${y-5}v10M${x1} ${y}H${x2}M${x2} ${y-5}v10" fill="none" stroke="${c}" stroke-width="2"/>${tx((x1+x2)/2,y+(y<50?-7:20),t,17,c==='#6d59c4'?'#6d59c4':DEEP)}`;
const halves=q=>{const small=q.whole?q.given+' cm':'?', big=q.whole?'?':q.given+' cm'; return svg(320,112,'Đoạn thẳng AB, trung điểm M',`${ray(24,160,26,small,q.whole?DEEP:'#6d59c4')}${seg([24,56],[296,56],PINK,5)}${[24,160,296].map((x,i)=>dot([x,56],DEEP,5)+tx(x+(i-1)*15,i===1?76:61,'AMB'[i],17,INK)).join('')}${ray(24,296,88,big,q.whole?'#6d59c4':DEEP)}`)};
const dots=q=>{const s=280/q.len, x=k=>20+k*s; return svg(320,74,'Đoạn thẳng AB',`${seg([20,38],[300,38],PINK,5)}${range(0,q.len).map(k=>`<path d="M${f(x(k))} 31v14" stroke="${DEEP}" stroke-width="2"/>`).join('')}${dot([20,38],INK,6)+tx(20,66,'A',18,INK)+dot([300,38],INK,6)+tx(300,66,'B',18,INK)}${q.at.map((k,i)=>dot([x(k),38],'#6d59c4',6)+tx(x(k),23,'MNPQ'[i],18,'#6d59c4')).join('')}`)};
const ring=(inner,w=160)=>svg(w,144,'Hình tròn',`<circle cx="${w/2}" cy="72" r="52" fill="#ffe3ec" stroke="${PINK}" stroke-width="4"/>${inner}`), polar=(a,r,w=160)=>[w/2+r*Math.sin(a*Math.PI/180),72-r*Math.cos(a*Math.PI/180)];
const measureRing=q=>{const c=k=>k===q.toD?DEEP:'#6d59c4', big=q.toD?'?':q.given+' cm', small=q.toD?q.given+' cm':'?'; // bán kính nét trên, đường kính nằm ngang
  return ring(`${seg([28,72],[132,72],c(false),4)}${seg([80,72],polar(35,52),c(true),4)}${dot([80,72],INK,5)}${tx(72,66,'O',16,INK)}${tx(80,93,big,17,c(false))}${tx(116,30,small,17,c(true),'start')}`)};
const namedRing=q=>{
  const A=q.turn, at={}, L=q.names, P=(l,a)=>{at[l]=a};
  P(L[0][0],A); P(L[0][1],A+180); P(L[1][1],A+75); P(L[2][0],A+205); P(L[2][1],A+275); P(L[3][0],A+295); P(L[3][1],A+345);
  const s=(n,c)=>seg(polar(at[n[0]],52),polar(at[n[1]],52),c);
  return ring(`${s(L[0],'#d42a70')}${seg([80,72],polar(at[L[1][1]],52),'#6d59c4')}${s(L[2],'#3d98a0')}${s(L[3],'#c98a1b')}${dot([80,72],INK,4)}${tx(polar(A+215,15)[0],polar(A+215,15)[1]+5,q.o,15,INK)}${Object.entries(at).map(([l,a])=>dot(polar(a,52),INK,3)+tx(polar(a,64)[0],polar(a,64)[1]+5,l,15,INK)).join('')}`);
};
const centreRing=q=>ring([[0,0],[q.turn,28],[q.turn+130,52],[q.turn+230,66]].map(([a,r],i)=>{const [x,y]=polar(a,r,200); return dot([x,y],INK,5)+tx(x+(i===3&&x>100?-12:12),y-6,q.letters[i],17,INK)}).join(''),200);

const anglePic=s=>{
  const [size,r]=s.split('@').map(x=>x*Math.PI/180), A=[Math.cos(r),Math.sin(r)], B=[Math.cos(r+size),Math.sin(r+size)], xs=[0,A[0],B[0]], ys=[0,A[1],B[1]], lo=[Math.min(...xs),Math.min(...ys)], hi=[Math.max(...xs),Math.max(...ys)], k=Math.min(58/(hi[1]-lo[1]),84/(hi[0]-lo[0]),46), M=([x,y])=>[50+(x-(lo[0]+hi[0])/2)*k,35+(y-(lo[1]+hi[1])/2)*k];
  return svg(100,70,'Một góc',seg(M([0,0]),M(A),PINK,5)+seg(M([0,0]),M(B),PINK,5)+dot(M([0,0]),INK,4.500),'m-b-o');
};
const place=(s,w,h,pad)=>{
  const [id,deg]=s.split('@'), a=deg*Math.PI/180, P=POLY[id].map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]), xs=P.map(p=>p[0]), ys=P.map(p=>p[1]), lo=[Math.min(...xs),Math.min(...ys)], size=[Math.max(...xs)-lo[0],Math.max(...ys)-lo[1]], k=Math.min((w-2*pad)/size[0],(h-2*pad)/size[1]);
  return P.map(([x,y])=>[(x-lo[0]-size[0]/2)*k+w/2,(y-lo[1]-size[1]/2)*k+h/2]);
};
const HUES={tri:'#ffd86b',rtri:'#ffd86b',square:'#c9bcf5',rect:'#b9e3bf',pent:'#ffc9a3',hex:'#bfe0ff',circle:'#ffb3cd'};
const poly=(P,fill)=>`<path d="M${P.map(p=>p.map(f).join(' ')).join('L')}z" fill="${fill}" stroke="${DEEP}" stroke-width="3" stroke-linejoin="round"/>`;
const figPic=s=>{const id=s.split('@')[0]; return svg(100,70,'Một hình',id==='circle'?`<circle cx="50" cy="35" r="30" fill="${HUES.circle}" stroke="${DEEP}" stroke-width="3"/>`:poly(place(s,100,70,5),HUES[id]??'#ffc4d8'),'m-b-o')};
const figBig=(s,letters)=>{
  const P=place(s,220,144,letters?24:10), c=[total(P.map(p=>p[0]))/P.length,total(P.map(p=>p[1]))/P.length];
  return svg(220,144,'Một hình',poly(P,HUES[s.split('@')[0]]??'#ffc4d8')+P.map((p,i)=>{const d=Math.hypot(p[0]-c[0],p[1]-c[1]); return letters?dot(p,INK,4)+tx(p[0]+(p[0]-c[0])/d*14,p[1]+(p[1]-c[1])/d*14+6,letters[i],17,INK):''}).join(''));
};
const setSquare=text=>`<div class="m-b-row">${svg(84,60,'Ê ke','<path d="M8 54V6l68 48z" fill="#ffd86b" stroke="#e0ab45" stroke-width="3" stroke-linejoin="round"/><path d="M19 44V27l24 17z" fill="var(--bg,#ffd9e6)" stroke="#e0ab45" stroke-width="2" stroke-linejoin="round"/>','m-b-tool')}${word(text,'m-b-word')}</div>`;
const sided=q=>{
  const k=Math.min(150/q.a,88/q.b), w=q.a*k, h=q.b*k, x=(240-w)/2, y=26, P=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]], v=(n,on)=>on?tx(...n,'?',19,'#6d59c4'):'';
  return svg(240,h+54,q.sq?'Hình vuông ABCD':'Hình chữ nhật ABCD',poly(P,q.sq?HUES.square:HUES.rect)+P.map((p,i)=>tx(p[0]+(i%3?11:-11),p[1]+(i<2?0:12),'ABCD'[i],17,INK)).join('')
    +(q.long?tx(120,17,q.a+' cm'):'')+v([120,y+h+22],q.long)+(!q.long||!q.sq?tx(x-7,y+h/2+6,q.b+' cm',16,DEEP,'end'):'')+(!q.long?tx(120,17,q.a+' cm'):'')+v([x+w+13,y+h/2+6],!q.long));
};

const box3=(x,y,w,h,d,c,dash)=>{const e=d*.6, F=[[x,y+e],[x+w,y+e],[x+w,y+e+h],[x,y+e+h]], up=([a,b])=>[a+d,b-e], paint=(P,c)=>poly(P,c);
  return dash?paint([F[0],F[1],up(F[1]),up(F[0])],c[0]+'99')+paint([F[1],F[2],up(F[2]),up(F[1])],c[2]+'99')+paint(F,c[1]+'66')+[[F[3],up(F[3])],[up(F[3]),up(F[0])],[up(F[3]),up(F[2])]].map(([a,b])=>seg(a,b,DEEP,2,'stroke-dasharray="4 5"')).join('')+[...F,...F.map(up)].map(p=>dot(p,DEEP,4)).join(''):paint(F,c[1])+paint([F[0],F[1],up(F[1]),up(F[0])],c[0])+paint([F[1],F[2],up(F[2]),up(F[1])],c[2])};
const TONE=[['#ffd3e2','#ff9dbd','#f07aa4'],['#e4dcff','#b9a8f2','#9a86e0'],['#d9f2d3','#a4dba0','#7cc48a']];
const solid=(id,look,dash)=>{
  const c=TONE[look]; let body;
  if(id==='cube') body=box3(55,8,78,78,42,c,dash);
  else if(id==='cuboid') body=look===1?box3(80,6,48,100,32,c,dash):box3(26,20,130,60,40,c,dash);
  else if(id==='cylinder') body=`<path d="M62 28v84a48 18 0 0 0 96 0V28z" fill="${c[1]}" stroke="${DEEP}" stroke-width="3"/><ellipse cx="110" cy="28" rx="48" ry="18" fill="${c[0]}" stroke="${DEEP}" stroke-width="3"/>`;
  else body=`<circle cx="110" cy="70" r="60" fill="${c[1]}" stroke="${DEEP}" stroke-width="3"/><ellipse cx="88" cy="44" rx="16" ry="10" fill="#fff" opacity=".7" transform="rotate(-35 88 44)"/><path d="M50 74a60 18 0 0 0 120 0" fill="none" stroke="${c[2]}" stroke-width="3"/>`;
  return svg(220,140,'Một khối',body);
};
const cubes=rows=>{
  const W=rows[0].length, D=rows.length, H=rows[0][0], s=Math.min(34,136/((W+D)/2+H)), X=.866*s, at=(x,y,z)=>[(x-y)*X+D*X+2,(x+y)*s/2-z*s+H*s+2], face=(P,c)=>`<path d="M${P.map(p=>p.map(f).join(' ')).join('L')}z" fill="${c}" stroke="${DEEP}" stroke-width="1.500" stroke-linejoin="round"/>`; let out='';
  for(let y=0;y<D;y++) for(let x=0;x<W;x++) for(let z=0;z<rows[y][x];z++) out+=`<g>${face([at(x,y,z+1),at(x+1,y,z+1),at(x+1,y+1,z+1),at(x,y+1,z+1)],'#ffe3ec')}${face([at(x,y+1,z+1),at(x+1,y+1,z+1),at(x+1,y+1,z),at(x,y+1,z)],'#ff9dbd')}${face([at(x+1,y,z+1),at(x+1,y+1,z+1),at(x+1,y+1,z),at(x+1,y,z)],'#b9a8f2')}</g>`;
  return svg((W+D)*X+4,(W+D)*s/2+H*s+4,'Các khối lập phương nhỏ',out);
};

const rulerPic=q=>{
  const x=mm=>14+mm*4.800, a=x(q.from), b=x(q.from+q.len), w=b-a;
  const thing={pencil:`<path d="M${a} 14h${w-18}l18 10-18 10H${a}z" fill="#ffd86b"/><path d="M${a} 14h9v20h-9z" fill="#ff8fb5"/><path d="M${b-6} 20.500l6 3.500-6 3.500z" fill="${INK}"/>`,ribbon:`<path d="M${a} 14h${w}v20H${a}z" fill="#ff8fb5"/><path d="M${a} 20h${w}M${a} 28h${w}" stroke="#ffd3e2" stroke-width="2"/>`,
    worm:`${range(0,Math.max(2,Math.round(w/20))-1).map((i,_,l)=>`<ellipse cx="${f(a+w/l.length*(i+.5))}" cy="24" rx="${f(w/l.length/2)}" ry="${10-i%2}" fill="${i%2?'#a4dba0':'#7cc48a'}"/>`).join('')}<circle cx="${b-6}" cy="20" r="2" fill="${INK}"/>`}[q.thing];
  return svg(316,96,'Thước kẻ',`${thing}<rect x="3" y="42" width="310" height="48" rx="6" fill="#fff3c9" stroke="#e0ab45" stroke-width="2"/>${range(0,60).map(k=>`<path d="M${f(x(k))} 43v${k%10?k%5?8:12:17}" stroke="${k%10?'#b98a3a':INK}" stroke-width="${k%10?1:2}"/>`+(k%10?'':tx(x(k),77,k/10,15,INK))).join('')}${tx(289,87,'cm',12,'#8a6423')}
    ${[a,b].map(v=>`<path class="m-b-end" d="M${f(v)} 8V60" stroke="#d42a70" stroke-width="1.500" stroke-dasharray="4 3"/>`).join('')}`);
};
const EXTRA={ // vài vật chưa có hình trong img/
  ant:'<g fill="#8a4a35"><circle cx="26" cy="54" r="15"/><circle cx="50" cy="52" r="10"/><circle cx="73" cy="46" r="13"/></g><path d="M44 60l-8 18M52 62v17M58 60l9 17M78 35l5-13M70 34l-3-13" stroke="#8a4a35" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="78" cy="44" r="3" fill="#fff"/>',
  bucket:'<path d="M20 34q30-52 60 0" fill="none" stroke="#a9b6c9" stroke-width="5"/><path d="M14 34h72l-10 56H24z" fill="#ff9dbd"/><ellipse cx="50" cy="34" rx="36" ry="10" fill="#8fd0ff" stroke="#f07aa4" stroke-width="4"/>',
  spoon:'<path d="M44 58L88 14" stroke="#b6c2d3" stroke-width="9" stroke-linecap="round"/><ellipse cx="32" cy="70" rx="25" ry="17" fill="#d5deea" transform="rotate(-45 32 70)"/><ellipse cx="32" cy="70" rx="17" ry="10" fill="#ff8fb5" transform="rotate(-45 32 70)"/>',
  coin:'<ellipse cx="50" cy="58" rx="42" ry="26" fill="#d39b36"/><ellipse cx="50" cy="48" rx="42" ry="26" fill="#ffd86b"/><ellipse cx="50" cy="48" rx="30" ry="17" fill="none" stroke="#e0ab45" stroke-width="4"/>',
  boil:'<path d="M80 48q18-2 14 20-3 12-18 12" fill="none" stroke="#8d78e0" stroke-width="7"/><path d="M18 44h64l-6 42q-26 10-52 0z" fill="#b9a8f2"/><path d="M20 54L4 40" stroke="#b9a8f2" stroke-width="9" stroke-linecap="round"/><ellipse cx="50" cy="44" rx="32" ry="8" fill="#e4dcff"/><path d="M36 28q-6-8 0-14t0-12M52 28q-6-8 0-14t0-12M68 28q-6-8 0-14t0-12" fill="none" stroke="#9fd0f5" stroke-width="5" stroke-linecap="round"/>',
  ice:'<path d="M22 30l34-12 26 14v36L48 84 22 68z" fill="#d7f0ff" stroke="#8fc8ee" stroke-width="4" stroke-linejoin="round"/><path d="M22 30l26 14 34-12M48 44v40" fill="none" stroke="#8fc8ee" stroke-width="4" stroke-linejoin="round"/><ellipse cx="52" cy="90" rx="40" ry="7" fill="#bfe3fb"/>',
  sun:'<g stroke="#ffb02e" stroke-width="7" stroke-linecap="round">'+range(0,7).map(i=>`<path d="M50 4v12" transform="rotate(${i*45} 50 50)"/>`).join('')+'</g><circle cx="50" cy="50" r="27" fill="#ffc93d"/><path d="M38 52q12 14 24 0" fill="none" stroke="#a9705a" stroke-width="4" stroke-linecap="round"/><circle cx="41" cy="44" r="3.500" fill="#a9705a"/><circle cx="59" cy="44" r="3.500" fill="#a9705a"/>',
  snow:'<g stroke="#7cb9ec" stroke-width="6" stroke-linecap="round" fill="none">'+range(0,5).map(i=>`<path d="M50 50V8M50 22l-10-9M50 22l10-9" transform="rotate(${i*60} 50 50)"/>`).join('')+'</g>',
  child:'<circle cx="50" cy="54" r="34" fill="#ffe0c9"/><path d="M14 54Q12 14 50 14t36 40q-10-6-14-20-22 14-44 4-4 12-14 16z" fill="#3b2a33"/><circle cx="38" cy="58" r="4" fill="#3b2a33"/><circle cx="62" cy="58" r="4" fill="#3b2a33"/><path d="M40 70q10 9 20 0" fill="none" stroke="#d42a70" stroke-width="4" stroke-linecap="round"/><circle cx="29" cy="67" r="5" fill="#ffb3c4"/><circle cx="71" cy="67" r="5" fill="#ffb3c4"/>'
};
const thing=name=>EXTRA[name]?svg(100,100,'',EXTRA[name],'m-b-thing'):pic(name,'m-b-thing');

const thermoPic=n=>{const x=v=>48+v*5.200; return svg(330,84,'Nhiệt kế',`<rect x="26" y="12" width="298" height="24" rx="12" fill="#fff" stroke="#c9bcf5" stroke-width="3"/><circle cx="26" cy="24" r="18" fill="#e8405f" stroke="#c9bcf5" stroke-width="3"/><path class="m-b-red" d="M26 24H${f(x(n))}" stroke="#e8405f" stroke-width="10"/>
  ${range(0,50).map(k=>`<path d="M${f(x(k))} 40v${k%10?k%5?7:11:15}" stroke="${k%10?'#b48aa0':INK}" stroke-width="${k%10?1.300:2.200}"/>`+(k%10?'':tx(x(k),73,k,16,INK))).join('')}${tx(18,66,'°C',15)}`)};
const cityPic=q=>svg(328,142,'Bốn nhiệt kế',q.c.map(([name,n],i)=>{const x=41+i*82, h=n*1.700; return `<rect x="${x-8}" y="6" width="16" height="84" rx="8" fill="#fff" stroke="#c9bcf5" stroke-width="3"/><path d="M${x} 90V${f(82-h)}" stroke="#e8405f" stroke-width="8"/><circle cx="${x}" cy="92" r="12" fill="#e8405f" stroke="#c9bcf5" stroke-width="3"/>${range(1,4).map(k=>`<path d="M${x+11} ${82-k*17}h6" stroke="${INK}" stroke-width="2"/>`).join('')}${tx(x,121,n+'°C',15)}${tx(x,139,name,15,INK)}`}).join(''));

const cellRect=(x,y,s,fill)=>`<rect x="${f(x)}" y="${f(y)}" width="${s}" height="${s}" fill="${fill}" stroke="${DEEP}" stroke-width="1.500"/>`;
const areaPic=q=>{const s=26; return svg(322,132,'Lưới ô vuông',`<path d="${range(0,9).map(i=>`M${1+i*s} 1v130`).join('')}${range(0,5).map(i=>`M1 ${1+i*s}h234`).join('')}" stroke="#f3c3d5" stroke-width="1.500"/><g class="m-b-in">${q.rows.map(([x,w],y)=>range(0,w-1).map(i=>cellRect(1+(x+i+1)*s,1+y*s+(q.rows.length<4?s:0),s,'#ff9dbd')).join('')).join('')}</g>${cellRect(266,42,s,'#ffe9a8')}${tx(279,88,'1 cm²',16)}`)};
const cellPic=s=>{const R=s.split('/').map(r=>r.split('-').map(Number)), lo=Math.min(...R.map(r=>r[0])), hi=Math.max(...R.map(r=>r[0]+r[1])), x0=50-(hi-lo)*10; return svg(100,64,'Hình ghép từ ô vuông',R.map(([x,w],y)=>range(0,w-1).map(i=>cellRect(x0+(x-lo+i)*20,2+y*20,20,'#ff9dbd')).join('')).join(''),'m-b-o')};
const rectPic=q=>{const k=Math.min(170/q.a,100/q.b), w=q.a*k, h=q.b*k, x=(270-w)/2-14; return svg(270,h+28,q.a===q.b?'Hình vuông':'Hình chữ nhật',`<rect x="${f(x)}" y="25" width="${f(w)}" height="${f(h)}" fill="#ffd3e2" stroke="${PINK}" stroke-width="4" stroke-linejoin="round"/>${tx(x+w/2,17,q.a+' cm',17)}${tx(x+w+9,25+h/2+6,q.b+' cm',17,DEEP,'start')}`)};

// Mẹo nắm tay: đốt gồ lên là tháng 31 ngày
const fists=()=>svg(320,98,'Hai nắm tay ghi 12 tháng',[[24,[1,3,5,7],[2,4,6]],[196,[8,10,12],[9,11]]].map(([x,hi,lo])=>`<path d="M${x-20} 44v34q0 18 18 18h${hi.length*42-26}q18 0 18-18V44z" fill="#ffe0c9"/>${hi.map((m,i)=>`<circle cx="${x+i*42}" cy="28" r="20" fill="#ffe0c9" stroke="#efb898" stroke-width="2"/>`).join('')}<path d="M${x-19} 40h${hi.length*42-4}v14h-${hi.length*42-4}z" fill="#ffe0c9"/>${hi.map((m,i)=>tx(x+i*42,32,m,17)).join('')}${lo.map((m,i)=>tx(x+21+i*42,70,m,17,'#6d59c4')).join('')}`).join(''));
const calPage=q=>`<table class="m-b-cal"><caption>Tháng ${q.m} năm ${q.y}</caption><tr>${['T2','T3','T4','T5','T6','T7','CN'].map(d=>`<th>${d}</th>`).join('')}</tr>${range(0,Math.ceil((q.w+q.d)/7)-1).map(r=>`<tr>${range(1,7).map(c=>{const n=r*7+c-q.w; return `<td>${n>0&&n<=q.d?n:''}</td>`}).join('')}</tr>`).join('')}</table>`;

const note=(n,cls='m-b-note',size=20)=>`<svg class="${cls}" viewBox="0 0 100 46" role="img" aria-label="${dong(n)}"><rect x="1.500" y="1.500" width="97" height="43" rx="6" fill="${NOTE[n][0]}" stroke="${NOTE[n][1]}" stroke-width="3"/><circle cx="50" cy="23" r="17" fill="#fff" opacity=".55"/><path d="M8 10h10M8 36h10M82 10h10M82 36h10" stroke="${NOTE[n][1]}" stroke-width="3" stroke-linecap="round" opacity=".6"/>${tx(50,size>20?32:30,show(n),size,INK)}</svg>`;
const tag=(name,n)=>`<div class="m-b-tag">${pic(name)}<b>${dong(n)}</b></div>`;

const tablePic=q=>`<table class="m-b-table"><tr><th>Bạn</th>${q.who.map(w=>`<th>${w}</th>`).join('')}</tr><tr><th>Số ${q.noun}</th>${q.v.map(n=>`<td>${n}</td>`).join('')}</tr></table>`;
const pictPic=q=>`<div class="m-b-chart">${q.who.map((w,i)=>`<div><b>${w}</b><span>${range(1,q.v[i]/q.unit).map(()=>pic(q.img)).join('')}</span></div>`).join('')}<small>Mỗi ${pic(q.img)} là ${q.unit} ${q.name}</small></div>`;

const ball=c=>`<svg class="m-b-ball" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="${HUE[c][1]}"/><ellipse cx="14" cy="12" rx="5" ry="3.500" fill="#fff" opacity=".8"/></svg>`;
const bagPic=(s,cls='m-b-o')=>{const P=[[50,56],[32,54],[68,54],[41,39],[59,39]]; return svg(100,72,'Túi bóng',`<path d="M30 14q20 8 40 0l-3 9q24 12 21 34-1 13-15 13H27Q13 70 12 57q-3-22 21-34z" fill="#fff7e6" stroke="#d9a566" stroke-width="3" stroke-linejoin="round"/><path d="M32 23q18 6 36 0" fill="none" stroke="${PINK}" stroke-width="4" stroke-linecap="round"/>${[...s].map((c,i)=>`<circle class="m-b-b" cx="${P[i][0]}" cy="${P[i][1]}" r="8.500" fill="${HUE[c][1]}" stroke="#fff" stroke-width="1.500"/>`).join('')}`,cls)};
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const diePic=n=>svg(100,100,'Xúc xắc',`<rect x="8" y="8" width="84" height="84" rx="20" fill="#fff" stroke="${PINK}" stroke-width="5"/>${PIPS[n].map(i=>`<circle cx="${28+i%3*22}" cy="${28+Math.floor(i/3)*22}" r="8" fill="#d42a70"/>`).join('')}`,'m-b-thing');

export const VIEW={
  bline:q=>zigzag(q.a),bdial:q=>dialFace(q.n,q.img),bbal:pans,bjug:jugs,
  bfrac:q=>partPic(q.fig,'m-b-pic'),bfpick:q=>frac(q.n),bpart:q=>`<div class="m-b-row">${frac(q.n)}${few(q.all,q.cols,q.img)}</div>`,bsome:q=>few(q.n*q.k,q.cols,q.img,i=>q.cols===q.n?i%q.n>0:i>=q.k),
  bseg:halves,bmid:dots,bcirc:measureRing,bname:namedRing,bcentre:centreRing,
  bangle:q=>setSquare(q.right?'right angle':'not a right angle'),bhas:()=>setSquare('right angle'),bcount:q=>figBig(q.fig),bcorner:q=>figBig(q.fig,range(0,3).map(i=>'ABCD'[(q.start+i)%4])),
  bsides:q=>figBig(q.fig,'ABCDEG'),bfind:q=>word(q.en),bfact:q=>figBig(q.fig),bside:sided,
  bsolid:q=>solid(q.id,q.look),bframe:q=>solid(q.id,q.id==='cube'?0:2,true),bstack:q=>cubes(q.rows),
  bruler:rulerPic,bconv:q=>`<div class="m-sum m-b-conv"><span>${q.text.replace(' - ',' − ')}</span><span>=</span><i class="m-box">?</i><span>${q.to}</span></div>`,bunit:q=>story(`<div class="m-b-row">${thing(q.img)}<p>${q.text} ${show(q.n)} <i class="m-box">?</i></p></div>`),bguess:q=>thing(q.img),
  bheat:q=>thermoPic(q.n),bcity:cityPic,bfeel:q=>thing(q.pic),bshift:q=>story(`<p>${q.up?'Buổi sáng':'Buổi trưa'}: ${q.a}°C</p><p>${q.up?'Đến trưa tăng thêm':'Đến tối giảm đi'} ${q.b}°C</p>`),
  barea:areaPic,bsame:q=>`<div class="m-hear">${q.n} cm²</div>`,brect:rectPic,
  bdays:fists,bmonth:calPage,bnext:q=>story(`<p>Ngày ${q.a} tháng ${q.m} là ${low(THU[q.k])}.</p>`),
  btop:q=>word(q.big?'the biggest':'the smallest'),bcash:q=>`<div class="m-b-notes">${q.l.map(n=>note(n)).join('')}</div>`,bexact:q=>`<div class="m-hear">${dong(q.n)}</div>`,
  bbuy:q=>`<div class="m-b-row">${q.img.map((x,i)=>tag(x,q.price[i])).join('')}</div>`,bback:q=>`<div class="m-b-row">${tag(q.img,q.price)}<div class="m-b-give"><small>Gạo đưa</small>${note(q.pay)}</div></div>`,
  btable:tablePic,bpict:pictPic,
  bbag:q=>`<div class="m-b-row">${ball(q.c)}<div class="m-hear">${SURE[q.k][0]}</div></div>`,bsay:q=>bagPic(q.bag,'m-b-pic'),bevent:q=>`<div class="m-hear">${SURE[q.k][0]}</div>`,bdie:q=>diePic(q.n)
};
const unit=u=>(q,o)=>`<span class="m-num">${show(o)} <small>${typeof u==='function'?u(q):u}</small></span>`, text=(q,o)=>`<span class="m-b-text">${o}</span>`, fraction=(q,o)=>frac(o.slice(2)), drawn=draw=>(q,o)=>draw(o);
export const OPT={
  bline:unit('cm'),bdial:unit('kg'),bbal:unit(q=>q.unit),bjug:unit(q=>q.unit),bfrac:fraction,bsome:fraction,bfpick:drawn(s=>partPic(s)),bseg:unit('cm'),bcirc:unit('cm'),bside:unit('cm'),
  bangle:drawn(anglePic),bhas:drawn(figPic),bfind:drawn(figPic),bfact:text,bunit:(q,o)=>`<span class="m-b-unit"><b>${o==='l'?'lít':o}</b>${o==='l'?'':`<small>${NAME[o]}</small>`}</span>`,bsolid:(q,o)=>text(q,SOLID[o]),bruler:unit(q=>q.mm?'mm':'cm'),
  bheat:unit('°C'),bfeel:unit('°C'),bshift:unit('°C'),bcity:(q,o)=>`<span class="m-b-text m-b-big">${o}</span>`,barea:unit('cm²'),brect:unit('cm²'),bsame:drawn(cellPic),
  bdays:(q,o)=>typeof o==='number'?unit('ngày')(q,o):`<span class="m-b-text m-b-big">${o}</span>`,bmonth:(q,o)=>typeof o==='number'?`<span class="m-num">${o}</span>`:`<span class="m-b-text m-b-big">${o}</span>`,bnext:(q,o)=>`<span class="m-b-text m-b-big">${o}</span>`,
  btable:(q,o)=>typeof o==='number'?`<span class="m-num">${o}</span>`:`<span class="m-b-text m-b-big">${o}</span>`,btop:drawn(n=>note(n,'m-b-o')),bcash:(q,o)=>`<span class="m-num m-b-cash">${show(o)} <small>đồng</small></span>`,bexact:drawn(s=>`<span class="m-b-set">${s.split('+').map(n=>note(+n,'m-b-note',25)).join('')}</span>`),
  bbag:drawn(s=>bagPic(s)),bsay:text,bevent:text,bdie:text
};
OPT.bbuy=OPT.bback=OPT.bcash; OPT.bpict=OPT.btable;

export const CLIPS=['How long is the line?','How heavy is it?','How much water?','What fraction is pink?','What fraction has colour?','Find the picture.','of',...FR.slice(2),
  'How long is it?','Find the middle point.','the middle point','What is the diameter?','What is the radius?','Find the diameter.','Find the radius.','diameter','radius','Find the centre.','the centre',
  'Find the right angle.','Which one is not a right angle?','Which shape has a right angle?','How many right angles?','a right angle','not a right angle','How many sides?','How many corners?','quadrilateral','Which one is true?',
  'How many faces?','How many edges?','How many cubes?','cube','cuboid','cylinder','sphere','Choose the best unit.','Choose the best answer.',...Object.values(UNIT),
  'What is the temperature?','Which is the hottest?','Which is the coldest?','degrees','What is the area?','square centimetres.','How many days?','Which month has','days?','What day is it?',...MON,...DAY,
  'How much money?','How much money is left?','Find','dong.','Who has the most?','Who has the fewest?','How many more?','Take one ball.','Which one is','certain','possible','impossible'];
