// Đợt quà thứ hai: biển, cướp biển, kẹo, tiệm bánh, băng tuyết, vũ trụ, cứu hỏa, thị trấn.
// File này không import gì để kids.js, costumes.js, petwear.js, room.js, wardrobe.js gộp vào mà không vòng lặp.
const INK='#4a2338', SKIN='#ffe3d1', GOLD='#ffd45c', GOLDD='#efb534';

/* ---------- Hình nhỏ dùng chung, tâm ở (0,0) ---------- */
const at=(x,y,s,inner,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
const mirror=inner=>`${inner}<g transform="matrix(-1 0 0 1 320 0)">${inner}</g>`;
const line=(d,c,w=3,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const shape=(d,c,b,w=2.5)=>`<path d="${d}" fill="${c}"${b?` stroke="${b}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:''}/>`;
const ball=(x,y,r,c,b,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${b?` stroke="${b}" stroke-width="${w}"`:''}/>`;
const dots=(list,r,c)=>`<g fill="${c}">${list.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const star=(x,y,s,c='#ffd86b',r=0)=>at(x,y,s,`<path d="M0-12l3.600 7.600 8.400 1.100-6.100 5.800 1.500 8.300L0 6.800l-7.400 4 1.500-8.300-6.100-5.800 8.400-1.100z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`,r);
const twinkle=(x,y,s,c='#fff')=>at(x,y,s,`<path d="M0-10Q1.500-1.500 10 0 1.500 1.500 0 10-1.500 1.500-10 0-1.500-1.500 0-10z" fill="${c}"/>`);
const heart=(x,y,s,c='#ff5f8f')=>at(x,y,s,`<path d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="${c}"/>`);
const flower=(x,y,s,c='#ff9dbd',m='#ffd86b')=>at(x,y,s,`<g fill="${c}"><circle cy="-6" r="5"/><circle cx="5.700" cy="-1.900" r="5"/><circle cx="3.500" cy="4.900" r="5"/><circle cx="-3.500" cy="4.900" r="5"/><circle cx="-5.700" cy="-1.900" r="5"/></g><circle r="3.200" fill="${m}"/>`);
const flake=(x,y,s,c='#fff')=>at(x,y,s,line('M0-12V12M-10.400-6l20.800 12M-10.400 6l20.800-12M-3.500-10.500L0-7l3.500-3.500M-3.500 10.500L0 7l3.500 3.500',c,2.2));
const fish=(x,y,s,c='#ff9a4d',r=0)=>at(x,y,s,`<path d="M-9 0l-11-8q3 8 0 16z" fill="${c}"/><ellipse rx="13" ry="8.500" fill="${c}"/><path d="M-1-8q4 8 0 16" fill="none" stroke="#fff" stroke-width="3"/><circle cx="7" cy="-2" r="2" fill="${INK}"/>`,r);
const bow=(x,y,s,r=0,c='#ff6f9c')=>at(x,y,s,`<path d="M0 0C-10-16-28-16-28 0s18 16 28 0C10-16 28-16 28 0S10 16 0 0z" fill="${c}"/><circle r="6.500" fill="#ffd0df"/>`,r);
// Vỏ sò quạt, sao biển, nhánh san hô, sao Thổ, kẹo gói, kẹo mút xoáy
const shell=(x,y,s,c='#ffc2d4',d='#f08db0',r=0)=>at(x,y,s,`${shape('M-5 12h10l3 6H-8zM0 13C-10 12-22 2-20-8q3-6 8-4 1-8 7-7 2-5 5-5t5 5q6-1 7 7 5-2 8 4C22 2 10 12 0 13z',c,d,2.2)}${line('M0 10V-16M-3 10L-11-9M3 10L11-9',d,1.8)}`,r);
const seastar=(x,y,s,c='#ffb25e',d='#ea8f36',r=0)=>at(x,y,s,`<path d="M0-13l4 8 9 1-6.500 6.500L8 12 0 7.500-8 12l1.500-9.500L-13-4l9-1z" fill="${c}" stroke="${d}" stroke-width="4.500" stroke-linejoin="round"/><path d="M0-13l4 8 9 1-6.500 6.500L8 12 0 7.500-8 12l1.500-9.500L-13-4l9-1z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>${dots([[0,-7],[6,-1.5],[-6,-1.5],[4,7],[-4,7]],1.3,'#fff3d6')}`,r);
const coral=(x,y,s,c='#ff8296',r=0,w=8)=>at(x,y,s,line('M0 2V-44M0-8Q-16-12-16-32M0-18Q15-20 16-38M-16-24l-8-8M16-32l7-9',c,w),r);
const saturn=(x,y,s,c='#ffc46b',ring='#ff9dc8',r=-16)=>at(x,y,s,`<circle r="11" fill="${c}"/><path d="M-10 4q10 4 20 0" fill="none" stroke="#fff" stroke-width="2.500" opacity=".6"/><path d="M-10.500-3Q-21 1-18 5-11 9 0 7t18-7Q21-4 10.500-4" fill="none" stroke="${ring}" stroke-width="3.500" stroke-linecap="round"/>`,r);
const candy=(x,y,s,c='#ff8fb5',d='#e8638f',r=0)=>at(x,y,s,`<path d="M-9 0l-11-8 2 8-2 8zM9 0l11-8-2 8 2 8z" fill="${c}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/><circle r="10.500" fill="${c}" stroke="${d}" stroke-width="2"/><path d="M-5-8q6 8 0 16M4-9q6 9 0 18" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>`,r);
const swirl=(x,y,s,c='#ff8fb5',d='#fff')=>at(x,y,s,`<circle r="14" fill="${c}" stroke="#fff" stroke-width="2.500"/>${line('M0 0q3-5 6 0 1 7-6 8-10 0-10-9 1-10 11-10 9 1 11 9',d,2.8)}`);
const wing=(c='#fff')=>`<path d="M4 0q8-10 22-8-2 5-7 6 0 4-6 4-1 3-9 1zM-4 0q-8-10-22-8 2 5 7 6 0 4 6 4 1 3 9 1z" fill="${c}"/>`;
// Phần cử động: gốc xoay đặt sẵn, còn nhịp chuyển động nằm trong CSS
const moving=(cls,x,y,inner)=>`<g class="${cls}" style="transform-origin:${x}px ${y}px">${inner}</g>`;
const bead=(x,y,r=7)=>`${ball(x,y,r,INK)}${ball(x+r*.3,y-r*.35,r*.32,'#fff')}`;
const cuteEye=(x,y,r,dx=0,dy=0)=>`${ball(x,y,r,'#fff')}${ball(x+dx,y+dy,r*.58,INK)}${ball(x+dx+r*.2,y+dy-r*.22,r*.2,'#fff')}`;

/* ---------- Khung váy của Gạo (320 x 460). ic=true là vẽ biểu tượng, không có tay chân ---------- */
const skinArms=ic=>ic?'':`${line('M108 240L82 304M212 240l28 55',SKIN,16)}${ball(80,311,9.5,SKIN)}${ball(242,302,9.5,SKIN)}`;
const longArms=(c,cuff,ic,w=23,glove=SKIN)=>`${line('M134 228L109 241 83 301M186 228l25 13 28 53',c,w)}${ic?'':ball(79,312,10,glove)+ball(243,303,10,glove)}${line('M73 298l21 9M228 298l21-11',cuff,7)}`;
const legs=(ic,c=SKIN,y=340)=>ic?'':`<path d="M134 ${y}h17v${432-y}h-17zM169 ${y}h17v${432-y}h-17z" fill="${c}"/>`;
const flats=c=>`<path d="M130 428q-5 14 4 14h20v-14zM190 428q5 14-4 14h-20v-14z" fill="${c}"/>`;
const puffs=(a,b)=>mirror(shape('M128 216q-36-3-37 27 12 11 31 4z',a,b));
const bodice=c=>`<path d="M124 216h72l-2 74q-34 12-68 0z" fill="${c}"/>`;
const sash=(c,y=282,h=10)=>`<path d="M125 ${y}q35 12 70 0v${h}q-35 12-70 0z" fill="${c}"/>`;
const dress=(crown,body,tail=()=>'')=>({hood:false,crown,tail,hb:()=>'',body,front:()=>crown});
const HOOP='M88 114Q106 68 160 66t72 48';

/* 1. Tiên cá san hô */
const coralCrown=`${coral(160,64,1.05,'#ff8296')}${coral(127,72,.8,'#ffab8f',-16)}${coral(193,72,.8,'#ffab8f',16)}${coral(102,92,.6,'#ff9fc0',-32)}${coral(218,92,.6,'#ff9fc0',32)}${line(HOOP,'#fff',9)}${line(HOOP,'#ffd3c4',5)}
  ${[[92,107],[107,89],[131,75],[189,75],[213,89],[228,107]].map(([x,y])=>ball(x,y,5,'#fffdf8','#e3bccb')).join('')}${shell(160,64,1.05)}${ball(160,75,4.5,'#fffdf8','#e3bccb')}`;
const mermaidCoral=dress(coralCrown,ic=>`
  ${shape('M146 370Q96 382 62 424q-6 14 8 14 20-14 38-2 14 9 28-2 14-8 24 4 10-12 24-4 14 11 28 2 18-12 38 2 14 0 8-14-34-42-84-54z','#ffc7a6','#f79f86')}
  ${line('M148 384q-36 14-58 42M156 388q-16 18-22 42M172 384q36 14 58 42M164 388q16 18 22 42','#fff',3,'opacity=".7"')}
  <path d="M126 282h68q22 26 14 56-6 28-24 46-24 12-48 0-18-18-24-46-8-30 14-56z" fill="#ff8fa3"/>
  ${[[306,3],[322,4],[338,3],[354,3],[370,2]].map(([y,n],k)=>many(n*2-1,i=>`<path d="M${160+(i-n+1)*16-8} ${y}a8 8 0 0 0 16 0" fill="${(i+k)%2?'#ffa9b4':'#ff9bab'}" stroke="#ee6f8a" stroke-width="1.800"/>`)).join('')}
  ${mirror('<path d="M126 284Q88 300 84 352q10 8 18-2 8 6 14-6 8 2 10-12 10-22 18-46z" fill="#ffe3d3" stroke="#ffbda6" stroke-width="2.500" stroke-linejoin="round" opacity=".92"/>')}
  <path d="M126 222h68l-1 62q-33 14-66 0z" fill="#ffd9c9"/>${mirror(shell(142,246,1.15,'#ff9fc0','#e8638f',4))}
  <path d="M123 278q37 16 74 0l3 11q-40 18-80 0z" fill="${GOLD}"/>${seastar(160,291,1.05,'#ff9a6b','#ea7440')}
  ${skinArms(ic)}${puffs('#ffd9c9','#ffb09c')}${dots([[98,226],[107,238],[222,226],[213,238]],3,'#fff')}${twinkle(138,332,.7)}${twinkle(184,350,.6)}`,
  ()=>`${coral(66,410,2.1,'#ffb7c6',-10,7)}${coral(256,410,2.1,'#ffb7c6',10,7)}${coral(40,418,1.3,'#ffd0b0',-14)}${coral(282,418,1.3,'#ffd0b0',14)}${ball(34,322,7,'none','#a8dcec',3)}${ball(50,292,4.5,'none','#a8dcec',3)}${ball(288,316,6,'none','#a8dcec',3)}${ball(274,284,4,'none','#a8dcec',3)}`);

/* 2. Váy bánh macaron: ba tầng bánh xếp chồng */
const macaron=(y,w,h,c,d)=>`<path d="M${160-w} ${y+h}q-3-${h} ${w*.5}-${h}h${w}q${w*.5+3} 0 ${w*.5} ${h}z" fill="${c}" stroke="${d}" stroke-width="2.500" stroke-linejoin="round"/>
  <path d="M${160-w+4} ${y+h-1}h${2*w-8}v9H${160-w+4}z" fill="#fff6ea"/>${many(Math.round(w/7),i=>ball(+(160-w+9+i*(2*w-18)/(Math.round(w/7)-1)).toFixed(1),y+h+4,6,'#fff6ea'))}
  <path d="M${160-w} ${y+h+8}h${2*w}q2 ${h*.7}-${w*.4} ${h*.7}H${160-w*.6}q-${w*.4+2} 0-${w*.4}-${h*.7}z" fill="${c}" stroke="${d}" stroke-width="2.500" stroke-linejoin="round"/>${line(`M${160-w*.62} ${y+7}q-${w*.16} 1-${w*.2} ${h*.4}`,'#fff',4,'opacity=".75"')}`;
const macaronDress=ic=>`${legs(ic,SKIN,400)}${flats('#b48cf0')}${macaron(376,84,22,'#cdb5f7','#a98be6')}${macaron(332,68,20,'#aee6cf','#7ccbaa')}${macaron(290,52,18,'#ffb6cf','#f286ad')}
  ${bodice('#ffd3e2')}${line('M138 222v58M160 226v56M182 222v58','#ffb0ca',3)}${skinArms(ic)}${puffs('#aee6cf','#7ccbaa')}${sash('#f286ad',280,8)}
  ${at(160,246,1,`<path d="M-18-2q0-14 18-14T18-2zM-18 5h36q0 11-18 11T-18 5z" fill="#ff8fb5" stroke="#e8638f" stroke-width="2" stroke-linejoin="round"/><path d="M-17 1.500h34" stroke="#fff6ea" stroke-width="7" stroke-linecap="round"/><path d="M-9-10q3-2 7-2" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`)}
  ${heart(160,310,.75,'#fff')}${heart(132,354,.7,'#fff')}${heart(188,354,.7,'#fff')}${heart(110,400,.8,'#fff')}${heart(160,402,.8,'#fff')}${heart(210,400,.8,'#fff')}`;

/* 3. Váy trượt băng */
const skate=`<path d="M128 384h25v44h-36q-8-2-5-11 4-9 16-13z" fill="#fff" stroke="#c9d6ee" stroke-width="2.500" stroke-linejoin="round"/>${line('M130 392h14M129 401h14M126 410h14','#ff9dbd',2.5)}<path d="M126 380h29v9h-29z" fill="#ffe3ee" stroke="#ffc1d8" stroke-width="2"/>${line('M122 429v7M146 429v7','#9fb4d6',4)}${line('M108 437q2 5 8 5h38','#9fb4d6',5)}`;
const skaterDress=ic=>`${legs(ic,'#ffd9c4')}${mirror(skate)}
  ${shape('M127 286h66q26 26 44 66-12 12-24 2-11 12-26 3-13 10-27 0-14 10-27 0-15 9-26-3-12 10-24-2 18-40 44-66z','#d9ecff','#9ccbf0')}
  ${shape('M127 284h66q22 22 34 52-11 9-21 1-10 10-23 2-11 8-23 0-12 8-23 0-13 8-23-2-10 8-21-1 12-30 34-52z','#ffb3d0','#f28bb3')}${line('M134 296q-14 18-20 34M150 300l-5 32M170 300l5 32M186 296q14 18 20 34','#f28bb3',2.5)}
  ${bodice('#ff8fba')}<path d="M124 216h72l-1 18q-35 34-70 0z" fill="#ffe3ee"/>${longArms('#ffe3ee','#fff',ic,20)}${flake(160,264,1.15)}${flake(100,262,.6,'#8fc6ee')}${flake(226,266,.6,'#8fc6ee')}
  ${sash('#fff',280,7)}${mirror(dots([[134,322],[112,340]],2.600,'#fff'))}${twinkle(138,246,.6)}${twinkle(184,250,.6)}${twinkle(160,322,.7)}
  <g fill="#fff" stroke="#dfe8f5" stroke-width="1.500">${many(9,i=>`<circle cx="${120+i*10}" cy="${(219+9*Math.sin(Math.PI*i/8)).toFixed(1)}" r="8.500"/>`)}</g>${bow(160,238,.6,0,'#7cbcf0')}`;

/* 4. Công chúa ngân hà */
const galaxyCrown=`${shape('M94 106Q104 78 126 72l-4-30 22 22 16-46 16 46 22-22-4 30q22 6 32 34-30-24-66-24t-66 24z','#ffe08a',GOLDD,3)}${saturn(160,58,1.25,'#ff9dc8','#8f7be6')}${star(122,38,.75,'#fff3c4')}${star(198,38,.75,'#fff3c4')}${twinkle(160,14,1,'#ffe08a')}${dots([[112,86],[132,78],[188,78],[208,86]],3.500,'#a693ea')}`;
const galaxy=dress(galaxyCrown,ic=>`${flats('#ff9dc8')}
  <path d="M128 284h64q46 52 62 122-94 34-188 0 16-70 62-122z" fill="#6f63c9"/><path d="M76 372q84 34 168 0 6 16 10 34-94 34-188 0 4-18 10-34z" fill="#8f7be6"/><path d="M69 394q91 34 182 0l3 12q-94 34-188 0z" fill="#ffb0d8"/>
  ${mirror(shape('M127 284h28q-6 52-52 100-20-4-30-16 20-52 54-84z','#a693ea','#8f7be6'))}
  ${saturn(160,344,1.8,'#ffc46b','#ffb0d8')}${ball(112,346,8,'#8fd6f5')}${ball(208,352,10,'#ff9dc8')}${line('M202 350q6 5 12 1','#ffd0e6',2.5)}${star(136,384,.7,'#ffe28a')}${star(186,388,.6,'#ffe28a')}${star(160,308,.6,'#ffe28a')}${twinkle(94,372,.7)}${twinkle(224,376,.7)}${twinkle(182,316,.6)}${twinkle(138,322,.6)}${twinkle(118,396,.5)}${twinkle(206,400,.5)}
  ${bodice('#7f72d8')}<path d="M124 216q36 34 72 0l-1 16q-35 30-70 0z" fill="#ffb0d8"/>${skinArms(ic)}${ic?'':line('M95 271L83 300M226 267l13 27','#a693ea',21)+ball(80,310,10.5,'#a693ea')+ball(242,301,10.5,'#a693ea')+line('M85 266l20 9M216 271l19-10','#ffe28a',4)}
  ${puffs('#a693ea','#7f72d8')}${star(107,232,.55,'#ffe28a')}${star(213,232,.55,'#ffe28a')}${sash(GOLD,280,9)}${star(160,289,1.05,'#fff3c4')}${twinkle(146,258,.6)}${twinkle(176,264,.5)}`,
  ()=>moving('flap',160,224,`${shape('M116 218Q58 290 24 408q18 14 34 2 14 14 34 4h136q20 10 34-4 16 12 34-2-34-118-92-190z','#4f4799','#6f63c9')}${[[58,378,.8],[262,378,.8],[78,330,.6],[242,330,.6],[44,400,.5],[276,400,.5]].map(a=>star(...a,'#ffe28a')).join('')}${twinkle(66,356,.6)}${twinkle(254,356,.6)}${twinkle(90,300,.5)}${twinkle(230,300,.5)}`));

/* 5. Váy dâu tây */
const leaf=(x,y,s,r,c='#7ccb6a',d='#58a84a')=>at(x,y,s,`${shape('M0 0Q-13 10-9 26-4 34 0 42 4 34 9 26 13 10 0 0z',c,d)}${line('M0 8v20',d,2)}`,r);
const berryHat=`${shape('M86 104Q94 40 160 34t74 70q-34-22-74-22t-74 22z','#ff6b86','#e0476a')}${dots([[112,82],[132,70],[188,70],[208,82],[104,96],[216,96]],3,'#ffe9a8')}${[-74,-38,0,38,74].map(r=>leaf(160,36,1.05,r)).join('')}${line('M160 40Q158 22 168 14','#58a84a',7)}${flower(198,58,1.35,'#fff')}${flower(214,72,.9,'#ffe1ec')}`;
const berry=dress(berryHat,ic=>`${legs(ic,SKIN,380)}${flats('#58a84a')}
  ${shape('M128 288h64q50 14 54 62-2 44-50 62-36 12-72 0-48-18-50-62 4-48 54-62z','#ff7f97','#e8556f')}${line('M98 326q-10 14-8 32','#ffc2cd',7)}
  <g fill="#ffeaa8">${[[118,334],[144,326],[176,326],[202,334],[104,360],[130,358],[160,354],[190,358],[216,360],[116,386],[146,384],[174,384],[204,386],[136,404],[184,404]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="3.200" ry="4.800"/>`).join('')}</g>
  ${mirror(line('M92 392q8 12 18 16','#fff',5)+line('M116 412q14 6 28 6','#fff',5))}
  ${bodice('#ffdfe6')}${line('M136 224v56M152 228v56M168 228v56M184 224v56','#ffb9c8',4)}${[64,40,20,0,-20,-40,-64].map(r=>leaf(160,282,.98,r)).join('')}${sash('#58a84a',277,8)}
  ${skinArms(ic)}${puffs('#ff7f97','#e8556f')}${dots([[102,232],[112,226],[110,240],[218,232],[208,226],[210,240]],2.400,'#ffeaa8')}${mirror(shape('M160 222q-20-14-38-6 0 18 18 22 14 0 20-16z','#8ed67c','#58a84a'))}${at(160,236,.62,`${shape('M0 18Q-18 6-14-8q14-8 28 0 4 14-14 26z','#ff5f7f')}${shape('M-12-9L0-4l12-5-6 10H-6z','#58a84a')}`)}`);

/* 6. Váy chim công */
const plume=(r,len,k=1)=>`<g transform="translate(160 300) rotate(${r})">${shape(`M0 0Q-26 ${-len*.6}-17 ${-len}-10 ${-len-22} 0 ${-len-23} 10 ${-len-22} 17 ${-len} 26 ${-len*.6} 0 0z`,k?'#8fdcc6':'#b5ead9','#58b89e')}${line(`M0 0V${-len+14}`,'#58b89e',2.5)}<ellipse cy="${-len}" rx="12" ry="15" fill="#ffd98a"/><ellipse cy="${-len+1}" rx="8.500" ry="11" fill="#5f8fe0"/>${heart(0,-len+2,.62,'#ff8fc0')}</g>`;
const peacockCrown=`${[-26,0,26].map(r=>at(160,70,1,`${line('M0 0V-36','#58b89e',4)}<ellipse cy="-42" rx="10" ry="13" fill="#8fdcc6" stroke="#58b89e" stroke-width="2.500"/><ellipse cy="-41" rx="5.500" ry="7.500" fill="#5f8fe0"/>${heart(0,-41,.42,'#ffb0d4')}`,r)).join('')}${line(HOOP,GOLDD,8)}${line(HOOP,'#ffe28a',4)}${at(160,68,1,'<path d="M0-12q12 10 12 17A12 12 0 0 1-12 5q0-7 12-17z" fill="#ff6fae" stroke="#fff" stroke-width="2.500"/>')}${dots([[106,87],[128,75],[192,75],[214,87]],4.500,'#5f8fe0')}`;
const peacock=dress(peacockCrown,ic=>`${flats('#ff8fc0')}
  <path d="M128 284h64q26 60 48 124-80 30-160 0 22-64 48-124z" fill="#3fae9d"/>${[[402,5,1],[372,4,.92],[342,3,.84]].map(([y,n,s])=>many(n,i=>at(160+(i-(n-1)/2)*31*s,y-Math.abs(i-(n-1)/2)*3,s,`${shape('M-17-24h34q4 22-6 32-11 9-22 0-10-10-6-32z','#7fd6c0','#3fae9d')}<ellipse cy="-4" rx="8.500" ry="9.500" fill="#ffd98a"/><ellipse cy="-4" rx="5.500" ry="6.500" fill="#5f8fe0"/><circle cy="-3" r="2.600" fill="#ffb0d4"/>`))).join('')}
  ${shape('M128 288q32 12 64 0 12 22 18 36-22 14-50 2-28 12-50-2 6-14 18-36z','#ff9fcb','#ef7fb2')}
  ${bodice('#4a8fd0')}<path d="M124 216h72q-4 30-36 54-32-24-36-54z" fill="#7fd6c0"/>${heart(160,240,1.1,'#ff8fc0')}${skinArms(ic)}${mirror(shape('M130 214Q94 206 84 244q14 4 20-2 8 6 18-2z','#ff9fcb','#ef7fb2'))}${sash(GOLD,280,9)}${dots([[136,288],[148,291],[172,291],[184,288]],2.500,'#fff')}${ball(160,291,5.5,'#ff6fae','#fff')}`,
  ()=>`${[-96,96,-72,72,-48,48,-24,24].map(r=>plume(r,126,0)).join('')}${[-84,84,-60,60,-36,36].map(r=>plume(r,112)).join('')}`);

/* 7. Bác sĩ hồng: băng đầu có gương soi và trái tim */
const doctorBand=`${line(HOOP,'#fff',13)}${line(HOOP,'#ffb3cf',7)}${ball(160,62,21,'#e6f3ff','#9db8da',3.5)}${ball(160,62,13,'#fff','#c9dcf2',2)}${heart(160,63,.95,'#ff6f9c')}${line('M146 53q4-6 10-7','#fff',3.5)}`;
const doctorPink=dress(doctorBand,ic=>`${legs(ic,SKIN,380)}${mirror(`<path d="M132 408h20v14h-20z" fill="#ffd3e2"/><path d="M128 418h26v24h-32q-10 0-8-10 2-9 14-14z" fill="#ff8fb5"/><path d="M114 436h40v6h-32q-8 0-8-6z" fill="#fff"/>`)}
  <path d="M130 320h60l8 72q-38 12-76 0z" fill="#b48cf0"/>${bodice('#fff')}${line('M160 230v54','#e3d5ee',2.5)}${longArms('#ffb3cf','#fff',ic,26)}
  ${mirror(shape('M126 214q-16 4-18 26l-14 146q26 18 58 10V262z','#ffb3cf','#f28bb3'))}${mirror(shape('M128 214l-14 16 14 12-6 10 32 22 5-20-22-40z','#ffd9e7','#f28bb3'))}
  ${mirror(`<path d="M106 322h34v28q-17 10-36 2z" fill="#ffc9dc" stroke="#f28bb3" stroke-width="2.500" stroke-linejoin="round"/>`)}${heart(122,338,.85,'#ff5f8f')}${at(198,318,1,`<path d="M-3-14h6v18h-6z" fill="#8fd0f5"/><path d="M5-10h5v14H5z" fill="#ffd45c"/>`)}<path d="M181 322h33l1 9h-34z" fill="#ffc9dc" stroke="#f28bb3" stroke-width="2.500"/>
  ${dots([[148,292],[148,316],[148,340]],4.500,'#fff')}${at(192,284,1,`<rect x="-13" y="-10" width="26" height="20" rx="5" fill="#fff" stroke="#b48cf0" stroke-width="2.500"/><path d="M0-6V6M-6 0H6" stroke="#ff6f9c" stroke-width="4.500" stroke-linecap="round"/>`,-6)}${bow(160,222,.55,0,'#b48cf0')}`);

/* 8. Cô tiếp viên áo dài */
const cabinHat=`${shape('M96 98Q98 54 132 42q42-14 72 8 18 14 18 48-60-28-126 0z','#a98be6','#8a68cf')}${shape('M92 106q-2-14 10-18 60-22 118 0 10 4 8 18-68-26-136 0z','#ff9dc0','#ea7aa4')}${at(160,64,1.15,`${wing('#ffe08a')}<circle r="7.500" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2"/>`)}${line('M112 72q8-14 22-20','#cdb8f5',5)}`;
const stewardess=dress(cabinHat,ic=>`<path d="M118 292h40v140h-56zM202 292h-40v140h56z" fill="#fffafd" stroke="#dccff2" stroke-width="2.500" stroke-linejoin="round"/>${flats('#ff7fab')}
  ${shape('M126 216h68q8 34 3 66 7 58 10 124-47 16-94 0 3-66 10-124-5-32 3-66z','#b69af0','#9476dc')}${line('M118 396q42 14 84 0','#ffc4da',7)}${line('M132 386Q128 360 146 340 156 326 150 314M138 358q14 4 24-6','#8ccf70',3)}${flower(150,312,1.3,'#ffd9e8')}${flower(130,344,1,'#fff')}${flower(166,350,1.1,'#ffd9e8')}${flower(140,376,1.2,'#fff')}${flower(178,384,.8,'#fff')}
  ${longArms('#b69af0','#ffc4da',ic,24)}${line('M160 236q-8 10-24 14M160 236q4 26-4 46','#9476dc',2.5)}${dots([[146,250],[134,256],[130,270]],3,'#ffe08a')}
  ${at(188,256,.8,`${wing('#ffe08a')}<circle r="5.500" fill="#fff" stroke="${GOLDD}" stroke-width="2"/>`)}
  ${shape('M160 232l-22 22 6 24 16-14 14 18 8-26z','#ffb3cf','#ee7ba3')}${shape('M126 214q34 22 68 0l4 13q-36 24-76 0z','#ff8fb5','#ee7ba3')}${ball(160,234,8,'#ff8fb5','#ee7ba3',2.5)}${line('M146 252l7 9M170 252l4 12','#fff',3)}`,
  ()=>`${at(276,398,1,`<path d="M-9-44v-30h18v30" fill="none" stroke="#c9b8ee" stroke-width="5" stroke-linejoin="round"/><rect x="-26" y="-46" width="52" height="82" rx="10" fill="#ffa9c6" stroke="#ea7aa4" stroke-width="2.500"/>${line('M-12-36v62M0-36v62M12-36v62','#ffcadd',3)}${heart(0,-6,1.1,'#fff')}${ball(-16,41,5,'#8a68cf')}${ball(16,41,5,'#8a68cf')}`)}`);

/* 9. Nữ thuyền trưởng hồng */
const captainHat=`${line('M214 62Q262 40 270 78','#fff',15)}${line('M214 62Q262 40 270 78','#ffe3ee',9)}${line('M222 60q28-6 42 12','#ffb3cf',2.5)}
  ${shape('M66 98Q72 58 118 52q14-30 42-30t42 30q46 6 52 46-18 10-34-2-60-22-120 0-16 12-34 2z','#ff7fab','#e0568a')}${line('M70 99q14 6 28-5 62-24 124 0 14 11 28 5','#ffe08a',5)}${heart(160,58,1.8,'#fff')}${dots([[153,55],[167,55]],3.200,'#e0568a')}${line('M155 63q5 4 10 0','#e0568a',2.2)}`;
const captain=dress(captainHat,ic=>`${ic?'':mirror(`<path d="M130 350h20v40h-20z" fill="${SKIN}"/>`)}
  ${mirror(`<path d="M126 380h28v62h-38q-12 0-9-12 3-9 19-13z" fill="#7a5268"/><path d="M122 374h36v11h-36z" fill="#ff9dc0"/><path d="M106 436h48v6h-39q-9 0-9-6z" fill="#54364a"/>${ball(140,408,4,GOLD)}`)}
  ${shape('M126 286h68q30 28 42 66-14 12-26 2-12 12-25 3-12 10-25 0-13 10-25 0-13 9-25-3-12 10-26-2 12-38 42-66z','#fff','#f3c9da')}${line('M106 330q54 18 108 0M96 346q64 20 128 0','#ffb3cf',5)}
  ${bodice('#fff')}${line('M150 236l20 10M170 236l-20 10M150 254l20 10M170 254l-20 10','#e0568a',3)}${longArms('#ff7fab','#ffe08a',ic,26)}
  ${mirror(shape('M126 214q-16 4-18 28l-6 60q-14 36-30 58 22 14 46 0 22-36 24-80V222z','#ff7fab','#e0568a'))}${mirror(line('M140 226v54q-4 40-24 76','#ffe08a',4)+dots([[128,248],[126,270]],4,'#ffe08a'))}
  ${mirror(`<path d="M126 212q-30-2-38 22 18 10 36 2z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2"/>`)}<path d="M108 286q52 16 104 0v14q-52 16-104 0z" fill="#7a5268"/>${heart(160,298,1.5,GOLD)}${mirror(shape('M160 226q-20-12-30-2 4 18 14 20 12-4 16-18z','#fff','#f3c9da'))}${ball(160,226,6,'#e0568a','#fff')}`);

/* 10. Váy kẹo bông */
const puffy=(list,c,d)=>`<g fill="${c}" stroke="${d}" stroke-width="5">${list.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="${c}">${list.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
const curl=(x,y,s,c='#fff')=>at(x,y,s,line('M8 2Q8-8-1-8-10-7-9 2-7 9 1 7 6 4 3 0',c,3.2));
const cottonCrown=`${line(HOOP,'#fff',9)}${line(HOOP,'#a9dcf7',5)}${puffy([[128,58,17],[146,40,18],[174,38,19],[194,56,17],[160,60,20]],'#ffc4de','#f79cc4')}${curl(150,46,1)}${curl(178,50,1.05)}${curl(130,62,.7)}${star(160,16,.95,'#ffe28a')}${candy(98,94,.62,'#a9dcf7','#7bbce2',-40)}${candy(222,94,.62,'#a9dcf7','#7bbce2',40)}`;
const cotton=dress(cottonCrown,ic=>`${legs(ic,SKIN,390)}${flats('#a693ea')}
  ${puffy([[92,392,24],[126,402,24],[160,406,24],[194,402,24],[228,392,24]],'#c3e7fb','#8fc9ea')}${puffy([[100,360,24],[132,368,24],[164,370,24],[196,366,24],[222,358,22]],'#dccbfb','#b79cf0')}${puffy([[116,326,23],[146,332,23],[176,332,23],[204,326,23],[160,310,24],[134,306,18],[186,306,18]],'#ffc4de','#f79cc4')}
  ${[[94,392,1,'#fff'],[160,406,1,'#fff'],[226,392,1,'#fff'],[130,368,1,'#fff'],[196,366,1,'#fff'],[118,328,1,'#fff'],[162,326,1.1,'#fff'],[204,328,1,'#fff']].map(a=>curl(...a)).join('')}${star(126,404,.5,'#ffe28a')}${star(194,404,.5,'#ffe28a')}${star(164,374,.5,'#ffe28a')}
  ${bodice('#ffe3ef')}<path d="M124 216h14l10 70-22 2zM196 216h-14l-10 70 22 2z" fill="#ff9dc8"/>${skinArms(ic)}${mirror(puffy([[104,232,14],[118,224,13],[96,246,11],[114,244,13]],'#ffc4de','#f79cc4')+curl(106,234,.8))}${sash('#a693ea',279,9)}${bow(160,286,.8,0,'#a693ea')}${dots([[160,238],[160,252],[160,266]],3.500,'#ff7fab')}`);

/* ---------- Bộ áo liền quần của Bắp, cùng khung với costumes.js ---------- */
const HOOD='M160 32C97 32 57 82 57 142c0 56 42 93 103 93s103-37 103-93C263 82 223 32 160 32z';
const HOLE='M85 152a75 67 0 1 0 150 0a75 67 0 1 0-150 0z';
const BODY='M122 214h76q22 8 28 40 10 50 8 92 0 40-12 74h-48l-7-46q-7-8-14 0l-7 46H98q-12-34-12-74-2-42 8-92 6-32 28-40z';
const hoodBack=c=>`<path d="${HOOD}" fill="${c}"/>`;
const hood=(c,d,lining)=>`<path fill-rule="evenodd" d="${HOOD}${HOLE}" fill="${c}"/><path d="${HOOD}" fill="none" stroke="${d}" stroke-width="2.500"/><ellipse cx="160" cy="152" rx="76" ry="68" fill="none" stroke="${lining}" stroke-width="6"/>`;
const slim=(kid,s)=>kid==='bap'?`<g transform="translate(11.200 0) scale(.93 1)">${s}</g>`:s;
const belly=(c,d)=>shape('M160 224c-32 0-47 42-47 80 0 38 19 58 47 58s47-20 47-58c0-38-15-80-47-80z',c,d);
const arms=(c,d,cuff,ic,hand=SKIN,w=33)=>`${line('M107 246L84 297M213 246L238 291',d,w+5)}${line('M107 246L84 297M213 246L238 291',c,w)}${ic?'':ball(79,313,11.5,hand)+ball(243,304,11.5,hand)}${line('M69 298l24 10M231 303l22-13',cuff,8)}`;
const boot=(c,trim,sole)=>mirror(`<path d="M106 398h38v44h-40q-13 0-12-10 1-10 12-14z" fill="${c}"/><path d="M92 436h52v6h-41q-11 0-11-6z" fill="${sole}"/><path d="M101 391h42q5 0 5 6t-5 6h-42q-5 0-5-6t5-6z" fill="${trim}"/>`);
const suit=(kid,ic,o)=>slim(kid,`${shape(BODY,o.c,o.d)}${o.over||''}${o.shoes||''}`)+arms(o.c,o.d,o.cuff||o.d,ic,o.hand,o.w);

/* 1. Bạch tuộc: sáu cái vòi thừa ngoe nguẩy sau lưng */
const OC={c:'#c08be8',d:'#9a62c8',l:'#ffd3ea'};
const tentacle=(d,cups)=>`${line(d,OC.d,27)}${line(d,OC.c,22)}${cups.map(([x,y,r=4.5])=>ball(x,y,r,OC.l,'#eaa6d2',1.5)).join('')}`;
const octopus={hood:true,inner:'#6b3f92',
  tail:()=>`${moving('wag',216,340,tentacle('M206 330Q262 330 274 300 280 268 300 276',[[238,328],[258,320],[271,304],[277,285]])+tentacle('M206 356Q250 384 284 362 304 344 298 326',[[232,368],[254,374],[277,366],[294,350]])+tentacle('M200 384Q232 424 270 414 300 402 288 390',[[222,402],[244,413],[268,413]]))}${moving('wag',104,340,tentacle('M114 330Q58 330 46 300 40 268 20 276',[[82,328],[62,320],[49,304],[43,285]])+tentacle('M114 356Q70 384 36 362 16 344 22 326',[[88,368],[66,374],[43,366],[26,350]])+tentacle('M120 384Q88 424 50 414 20 402 32 390',[[98,402],[76,413],[52,413]]))}`,
  hb:()=>`<path d="M160 6C84 6 58 58 62 116h196C262 58 236 6 160 6z" fill="${OC.c}" stroke="${OC.d}" stroke-width="2.500"/>${hoodBack(OC.d)}`,
  body:(kid,ic)=>suit(kid,ic,{...OC,cuff:OC.l,over:`${belly(OC.l)}${[[142,258],[178,258],[134,284],[160,280],[186,284],[142,310],[178,310],[160,336]].map(([x,y])=>ball(x,y,8,'#fff','#eaa6d2',3)).join('')}`,shoes:mirror(`${shape('M100 412h44v22q0 8-9 8h-30q-16 0-24-10-6-10 2-14 6-2 8 5 4-3 9-11z',OC.c,OC.d)}${dots([[104,432],[118,433],[132,432]],3.500,OC.l)}`)}),
  front:()=>`${hood(OC.c,OC.d,OC.l)}<path d="M96 88Q100 12 160 12t64 76q-26-20-64-20T96 88z" fill="${OC.c}"/>${line('M112 48q8-18 26-24','#e3c4f8',8)}${dots([[206,38],[218,52]],5,OC.l)}${dots([[198,26]],3.500,OC.l)}
    ${mirror(`${cuteEye(126,62,15,3,2)}<ellipse cx="102" cy="84" rx="9" ry="6" fill="#ff9fc4" opacity=".85"/>`)}<ellipse cx="160" cy="74" rx="8" ry="7" fill="#9a4f8c"/><ellipse cx="160" cy="75" rx="4" ry="3.500" fill="#ff9fc4"/>
    ${at(214,30,1,`<path d="M-26 6q26-18 52 0l-4 8q-22-12-44 0z" fill="#5fb0e0"/><path d="M-18 2q2-24 18-24T18 2Q0-8-18 2z" fill="#ffe9a8" stroke="#e8c468" stroke-width="2"/><circle cy="-22" r="5" fill="#ff7a6c"/>`,24)}`};

/* 2. Người bánh gừng */
const GB={c:'#d99a5b',d:'#b0743a'}, icing=(d,w=6)=>line(d,'#fffaf0',w);
const ginger={hood:true,inner:'#8a5426',
  tail:()=>'', hb:()=>hoodBack(GB.d),
  body:(kid,ic)=>suit(kid,ic,{...GB,cuff:'#fffaf0',over:`${icing('M104 262q-10 40-8 84M216 262q10 40 8 84',5)}${icing('M100 402q7-9 13 0t13 0 14-1M180 401q7-9 13 0t13 0 14-1')}
    ${[[266,'#ff6f7f'],[300,'#7ccb6a'],[334,'#7cbcf0']].map(([y,c])=>`${ball(160,y,12,c,'#fff',3)}${line(`M154 ${y-3}q2-4 6-4`,'#fff',3)}`).join('')}${dots([[126,290],[196,276],[124,336],[198,346],[130,370],[192,372]],2.800,GB.d)}`,
    shoes:mirror(shape('M100 410h44v24q0 8-9 8h-30q-17 0-16-14 1-11 11-18z',GB.c,GB.d)+icing('M98 430q8 5 15 0t16 0 13-1',5))}),
  front:()=>`${hood(GB.c,GB.d,'#fffaf0')}${icing('M72 118q-9-10 4-18-4-14 12-18 0-14 16-16 4-13 19-11 7-12 21-7 8-9 16-4 8-5 16 4 14-5 21 7 15-2 19 11 16 2 16 16 16 4 12 18 13 8 4 18')}
    ${mirror(bead(134,70,6.5)+'<ellipse cx="114" cy="82" rx="8" ry="5" fill="#ff9f8a" opacity=".85"/>')}${icing('M150 74q10 9 20 0',4)}${dots([[74,176],[84,198],[246,176],[236,198]],3,GB.d)}
    ${at(160,40,1,`${shape('M-17 6q0-26 17-26T17 6q-17 8-34 0z','#7ccb6a','#58a84a')}${line('M-8-4q1-7 6-9','#e2f7d8',4)}${dots([[4,-10],[9,-1],[-2,2]],1.800,'#fff')}`)}${at(108,58,1,ball(0,0,9,'#ff6f7f','#fffaf0',3))}${at(212,58,1,ball(0,0,9,'#7cbcf0','#fffaf0',3))}
    ${at(160,238,1,`${shape('M0 0l-30-15q-6 0-6 6V9q0 6 6 6zM0 0l30-15q6 0 6 6V9q0 6-6 6z','#ff6f7f','#d94a62')}${line('M-26-8V8M26-8V8','#fff',4)}${ball(0,0,8,'#fffaf0','#d94a62',2.5)}`)}`};

/* 3. Người ngoài hành tinh ba mắt */
const AL={c:'#8a7be0',d:'#6a5bc2',g:'#9be3b8',gd:'#62bd8a'};
const stalk=(x,y,x2,y2,r,dx)=>`${line(`M${x} ${y}Q${(x+x2)/2} ${y2+10} ${x2} ${y2}`,AL.gd,13)}${line(`M${x} ${y}Q${(x+x2)/2} ${y2+10} ${x2} ${y2}`,AL.g,8)}${ball(x2,y2,r+4,AL.g,AL.gd,2.5)}${cuteEye(x2,y2,r,dx,1)}`;
const alien={hood:true,inner:'#3f8a66',
  tail:()=>`${moving('wag',216,356,`${line('M212 356q44 8 56-24 4-20 22-16',AL.gd,17)}${line('M212 356q44 8 56-24 4-20 22-16',AL.g,12)}${ball(292,314,10,'#ff9dc8','#ea7aa4',2.5)}`)}`,
  hb:()=>`${moving('wag',98,70,stalk(104,72,66,30,16,-4))}${moving('wag',222,70,stalk(216,72,254,30,16,4))}${mirror(shape('M62 140q-26-8-34 8 0 16 14 18 12 2 24-6z',AL.g,AL.gd))}${hoodBack(AL.gd)}`,
  body:(kid,ic)=>suit(kid,ic,{c:AL.c,d:AL.d,cuff:'#ffe28a',hand:AL.g,over:`<g transform="translate(0 13)"><path d="M124 240h72q8 0 8 8v34q0 8-8 8h-72q-8 0-8-8v-34q0-8 8-8z" fill="#cfd8f5" stroke="${AL.d}" stroke-width="2.500"/>${ball(134,258,7,'#ff7f97')}${ball(134,276,5,'#ffd45c')}${line('M150 270q6-18 12 0t12 0 12-4','#62bd8a',4)}</g><path d="M89 324q71 20 142 0v14q-71 20-142 0z" fill="#ffe28a"/>${at(160,340,1,`<ellipse cy="-2" rx="11" ry="9" fill="#cdf0ff"/><ellipse cy="3" rx="22" ry="8" fill="#ff9dc8" stroke="#ea7aa4" stroke-width="2"/>${dots([[-12,3],[0,5],[12,3]],2.400,'#fff')}`)}${star(112,366,.55,'#ffe28a')}${star(206,372,.55,'#ffe28a')}`,shoes:boot(AL.g,'#ffe28a',AL.gd)}),
  front:()=>`${hood(AL.g,AL.gd,'#d8f7e2')}${ball(160,54,22,'#d8f7e2',AL.gd,2.5)}${cuteEye(160,54,18,0,2)}${line('M140 36q20-14 40 0',AL.gd,5)}${dots([[82,92],[94,80],[74,112],[238,92],[226,80],[246,112]],4.500,AL.gd)}${mirror('<ellipse cx="116" cy="74" rx="9" ry="6" fill="#ff9fc4" opacity=".8"/>')}
    ${shape('M108 218q52 30 104 0 12 6 6 18-58 36-116 0-6-12 6-18z','#ffe28a',GOLDD)}`};

/* 4. Đầu bếp mũ xẹo */
const chefHat=`${at(168,64,1,`${puffy([[-44,-20,21],[-24,-33,21],[6,-36,22],[32,-29,21],[46,-12,18],[0,-16,28]],'#fff','#cbd6e6')}${shape('M-70 24Q-72-8-58-22h116q12 16 8 48-66-26-136-2z','#fff','#cbd6e6')}${line('M-32-14l-2 22M-8-18v22M18-18l2 24M40-14l3 24','#dbe3ef',3.5)}${line('M-68 18q66-22 134 2','#ff8a80',8)}${shape('M26-46q14-14 26-2 10 10-4 18-20 4-22-16z','#ffd45c')}${shape('M-4-40q-12-2-10 12-2 10 6 10 6-1 5-8 5 8 10 3 4-12-11-17z','#ff8a80')}`,9)}`;
const chef={hood:false,crown:chefHat,tail:()=>'',hb:()=>'',
  body:(kid,ic)=>slim(kid,`<path d="M106 300h108l6 118h-48l-8-62h-8l-8 62h-48z" fill="#8fa9cf"/><g stroke="#fff" stroke-width="4" opacity=".55">${line('M118 304l-6 112M136 304l-4 112M184 304l4 112M202 304l6 112','#fff',4)}${line('M104 344h112M103 370h44M173 370h44M102 396h44M174 396h44','#fff',4)}</g>${boot('#7a5a4e','#7a5a4e','#54392f')}
    ${shape('M122 214h76q20 6 24 34l4 92q-66 22-132 0l4-92q4-28 24-34z','#fff','#cbd6e6')}`)+`${arms('#fff','#cbd6e6','#ff8a80',ic,SKIN,28)}${line('M142 234q-6 50-2 112','#dbe3ef',3)}${[258,286,314].map(y=>ball(150,y,4.5,'#ff8a80')+ball(182,y,4.5,'#ff8a80')).join('')}
    ${at(196,322,1,`${line('M4 0L12-40','#c98a55',6)}<ellipse cx="14" cy="-46" rx="8" ry="11" fill="#dba56e" stroke="#b5764a" stroke-width="2" transform="rotate(11 14 -46)"/><path d="M-15-8h30v22q-15 8-30 0z" fill="#eef3fa" stroke="#cbd6e6" stroke-width="2.500"/>`)}
    ${at(118,306,1,`<path d="M-16-2q0-12 10-10 4-10 14-6 12 0 10 12 6 10-6 14-6 8-14 2-14 0-14-12z" fill="#fff6d8" stroke="#f0dfae" stroke-width="2"/><circle cx="1" r="7" fill="#ffc43d"/><circle cx="-1" cy="-2" r="2" fill="#fff"/>`)}
    ${shape('M160 236l-26 12 4 18 22-12 20 14 6-18z','#ff8a80','#dd5f58')}${shape('M118 214q42 26 84 0l6 12q-48 32-96 0z','#ff8a80','#dd5f58')}${ball(160,238,8,'#ff8a80','#dd5f58',2.5)}`,
  front:()=>chefHat};

/* 5. Thợ lặn mũ đồng */
const DV={c:'#4fb3c8',d:'#2f8ba3',m:'#ffcf6b',md:'#d99a34'};
const diver={hood:true,inner:'#2f6f86',
  tail:()=>`${mirror(`<rect x="62" y="236" width="42" height="112" rx="20" fill="#ffb46b" stroke="#de8a3c" stroke-width="2.500"/><path d="M62 276h42v10H62z" fill="#fff"/><rect x="74" y="222" width="18" height="16" rx="4" fill="#8fa3c4"/>`)}${line('M84 226Q30 220 42 160','#5b6b88',9)}${line('M84 226Q30 220 42 160','#8fa3c4',4)}`,
  hb:()=>`${mirror(`<circle cx="54" cy="150" r="21" fill="${DV.m}" stroke="${DV.md}" stroke-width="3"/><circle cx="50" cy="150" r="10" fill="${DV.md}"/>`)}${line('M132 40q0-26 28-26t28 26',DV.md,12)}${line('M132 40q0-26 28-26t28 26',DV.m,7)}${hoodBack(DV.md)}`,
  body:(kid,ic)=>suit(kid,ic,{c:DV.c,d:DV.d,cuff:'#ffb46b',hand:'#ffb46b',over:`<path d="M124 220h72l6 90q-42 16-84 0z" fill="#8fd6e2"/>${seastar(160,272,1.5,'#ffb25e','#ea8f36',-10)}<path d="M88 318q72 20 144 0v17q-72 20-144 0z" fill="#5b6b88"/>${[106,130,190,214].map(x=>`<rect x="${x-9}" y="${x<120||x>200?320:325}" width="18" height="18" rx="4" fill="#c3cfe4"/>`).join('')}<rect x="146" y="322" width="28" height="22" rx="5" fill="${DV.m}" stroke="${DV.md}" stroke-width="2.500"/>`,
    shoes:mirror(`${shape('M112 408h32v14q4 12 2 20H84q-12-2-6-12 12-12 34-22z','#ffb46b','#de8a3c')}${line('M110 424l-14 13M124 424l-6 14M136 424v14','#de8a3c',2.5)}`)}),
  front:()=>`${hood(DV.m,DV.md,'#b8792a')}<ellipse cx="160" cy="152" rx="81" ry="73" fill="none" stroke="#ffe5a8" stroke-width="5"/>${many(10,i=>{const a=(i*36+18)*Math.PI/180; return ball(+(160+90*Math.cos(a)).toFixed(1),+(147+81*Math.sin(a)).toFixed(1),5,'#fff0c4',DV.md)})}
    ${line('M92 70q18-24 44-29','#fff0c4',7)}${at(196,48,1,`${fish(0,0,1.15,'#ff9a6b',-12)}`)}${shape('M104 218q56 34 112 0 10 6 6 18-62 38-124 0-4-12 6-18z',DV.m,DV.md)}${dots([[120,236],[146,246],[174,246],[200,236]],4,'#fff0c4')}${ball(262,60,8,'none','#8fd6f5',3)}${ball(278,38,5,'none','#8fd6f5',3)}`};

/* 6. Bộ ngủ xương khủng long: dạ quang, có mũ ngủ */
const TX={c:'#6f7fcf',d:'#5262b0',b:'#fffbe8'};
const bone=(x,y,s,r)=>at(x,y,s,`<path d="M-14-4a5.500 5.500 0 1 0-6 4 5.500 5.500 0 1 0 6 4h28a5.500 5.500 0 1 0 6-4 5.500 5.500 0 1 0-6-4z" fill="${TX.b}"/>`,r);
const sleepCap=`${moving('wag',206,40,`${shape('M168 12q78-12 100 46 8 24 2 44-14 6-22-2 0-26-22-34-18-8-34 0z',TX.c,TX.d)}${ball(260,108,16,TX.b,'#e3dcb4',2.5)}`)}${shape('M78 96Q74 12 160 10q58 0 76 86-76-26-158 0z',TX.c,TX.d)}<path d="M172 14q28 0 42 24l-28 22z" fill="${TX.c}"/>
  ${at(152,50,1,`<path d="M-36 2q0-24 26-24h26q26 2 26 20 0 12-14 12h-12v4h-32q-20 0-20-12z" fill="${TX.b}"/><circle cx="-12" cy="-6" r="6.500" fill="${TX.d}"/><circle cx="30" cy="-6" r="2.500" fill="${TX.d}"/><path d="M-8 6v7M0 6v7M8 6v7M16 6v7M24 5v7M-10 5h44" stroke="${TX.d}" stroke-width="2.500" stroke-linecap="round"/>`)}
  <path d="M72 102q-2-14 10-18 78-26 156 0 12 4 10 18-6 8-16 4-72-22-144 0-12 4-16-4z" fill="${TX.b}" stroke="#e3dcb4" stroke-width="2.500"/>${star(94,68,.55,'#ffe28a')}${star(214,64,.6,'#ffe28a')}`;
const trex={hood:false,crown:sleepCap,hb:()=>'',
  tail:()=>moving('wag',206,372,`${shape('M196 330q30 38 62 34 26-4 42-34 8-10 14 0 6 46-28 72-40 26-92-2z',TX.c,TX.d)}${line('M212 372q36 22 66-2 16-14 22-32',TX.b,5)}${[[228,381,82],[247,382,100],[266,376,125],[282,364,140],[294,348,155]].map(([x,y,r],i)=>bone(x,y,.62-i*.05,r)).join('')}`),
  body:(kid,ic)=>suit(kid,ic,{...TX,cuff:TX.b,over:`${line('M160 226v128',TX.b,8)}${[[250,30],[270,34],[290,33],[310,27]].map(([y,w])=>line(`M160 ${y-4}q-${w*.8}-6-${w} 14M160 ${y-4}q${w*.8}-6 ${w} 14`,TX.b,7)).join('')}${shape('M134 334q26-12 52 0 6 12-8 18-6-8-18-8t-18 8q-14-6-8-18z',TX.b)}${mirror(bone(122,384,.95,92))}${star(108,300,.5,'#ffe28a')}${star(214,300,.5,'#ffe28a')}`,
    shoes:mirror(`${shape('M100 412h44v24q0 6-8 6h-34q-14 0-13-11 2-11 11-19z','#8fd08a','#62a862')}<path d="M90 442q0-10 5-10t5 10zM103 442q0-10 5-10t5 10zM116 442q0-10 5-10t5 10z" fill="#fff"/>${bead(126,418,3.5)}`)})+bone(95,270,.8,-66)+bone(226,268,.8,60),
  front:()=>sleepCap};

/* 7. Quả chuối khổng lồ */
const BN={c:'#ffdc5e',d:'#e3b02e',l:'#fff6c9'};
const banana={hood:true,inner:'#b98a2a',
  tail:()=>'',
  hb:()=>`${shape('M98 60Q124 30 146 24L150 4q14-6 26 2l-4 22q34 10 50 36z',BN.c,BN.d)}<path d="M150 4q14-7 26 2l-2 10q-13-5-26 0z" fill="#8a6a3a"/>${hoodBack(BN.d)}`,
  body:(kid,ic)=>slim(kid,`${ic?'':mirror(`<path d="M116 392h28v36h-28z" fill="#8fd0f5"/>`)}${mirror(`<path d="M112 416h34v26h-44q-13 0-11-11 3-10 21-15z" fill="#ff7a6c"/><path d="M91 436h55v6h-45q-10 0-10-6z" fill="#fff"/>${line('M122 422h14','#fff',3)}`)}
    ${shape('M118 214h84q32 40 34 100-4 60-40 88-36 18-72 0-36-28-40-88 2-60 34-100z',BN.c,BN.d)}${line('M126 236q-26 76 4 164M194 236q26 76-4 164',BN.d,3)}${line('M106 268q-10 44 2 88','#fff3b0',7)}
    <path d="M142 402q18 8 36 0l-4 12q-14 6-28 0z" fill="#8a6a3a"/>${[[208,300,7],[216,322,4],[146,376,5],[182,360,4],[130,300,4]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.7}" fill="#c08f3a"/>`).join('')}
    ${at(162,316,1,`<ellipse rx="25" ry="21" fill="#5fb0e0" stroke="#fff" stroke-width="3"/>${bead(-8,-4,3)}${bead(8,-4,3)}${line('M-9 5q9 9 18 0','#fff',3.5)}`,-8)}`)+arms(BN.c,BN.d,BN.l,ic),
  front:()=>`${hood(BN.c,BN.d,BN.l)}${line('M160 34v46M112 50q-12 14-16 34M208 50q12 14 16 34',BN.d,3)}${line('M84 88q8-20 22-32','#fff3b0',6)}<ellipse cx="190" cy="58" rx="7" ry="5" fill="#c08f3a"/><ellipse cx="136" cy="66" rx="4" ry="3" fill="#c08f3a"/>
    ${[[88,250,42],[232,250,-42],[124,262,16],[196,262,-16]].map(([x,y,r])=>`<g transform="translate(160 214) rotate(${r})"><path d="M-18 6Q-24 40 0 ${Math.abs(r)>20?86:58}Q24 40 18 6z" fill="${BN.c}" stroke="${BN.d}" stroke-width="2.500" stroke-linejoin="round"/><path d="M-9 14Q-12 36 0 ${Math.abs(r)>20?68:44}Q12 36 9 14z" fill="${BN.l}"/></g>`).join('')}<path d="M108 214q52 32 104 0 4 12-6 18-46 24-92 0-10-6-6-18z" fill="${BN.c}" stroke="${BN.d}" stroke-width="2.500" stroke-linejoin="round"/>`};

export const DRESS2={macaron:{draw:macaronDress,bows:'#b48cf0'},skater:{draw:skaterDress,bows:'#7cbcf0'}};
export const OUTFITS2={coralmaid:mermaidCoral,galaxy,berry,peacock,doctorpink:doctorPink,stewardess,captain,cottoncandy:cotton,octopus,ginger,alien,chef,diver,trexbones:trex,banana};
// Màu bàn tay nắm đồ khi mặc các bộ có găng
export const SUIT_HAND2={galaxy:'#a693ea',alien:AL.g,diver:'#ffb46b'};

/* ---------- Đồ đội đầu, đeo cổ, cầm tay ---------- */
const shelltiara=`${line(HOOP,'#e9a3bd',9)}${line(HOOP,'#ffe3ec',5)}${shell(160,52,1.65,'#ffc2d4','#ee86ab')}${ball(160,68,7,'#fffdf8','#dcb8c8')}${shell(124,72,.95,'#d9c6fb','#a98be6',-18)}${shell(196,72,.95,'#d9c6fb','#a98be6',18)}${seastar(99,95,.72,'#ffc46b','#ea9a3c',-20)}${seastar(221,95,.72,'#ffc46b','#ea9a3c',20)}${ball(141,65,5,'#fffdf8','#dcb8c8')}${ball(179,65,5,'#fffdf8','#dcb8c8')}${ball(109,82,4,'#fffdf8','#dcb8c8')}${ball(211,82,4,'#fffdf8','#dcb8c8')}${twinkle(184,28,.8,'#ffe28a')}`;
const candyband=`${line('M124 78L112 34M196 78l12-44','#fff',7)}${line('M124 78L112 34M196 78l12-44','#ffb3cf',3)}${swirl(110,28,1.45,'#ff8fb5')}${swirl(210,28,1.45,'#a98be6')}${line(HOOP,'#ff7fab',10)}${line(HOOP,'#fff',10,'stroke-dasharray="1 17"')}${bow(160,64,1.05,0,'#6cc9b4')}${ball(128,77,6,'#ffd45c')}${ball(192,77,6,'#ffd45c')}`;
const earmuff=`${line('M78 142Q76 48 160 46t82 96','#ff8fb5',12)}${line('M84 116Q92 54 160 52t76 64','#ffd3e2',4)}${mirror(`${puffy([[62,140,13],[78,134,13],[86,150,12],[78,166,12],[62,162,13],[72,150,15]],'#fff','#f3bcd2')}${heart(72,151,1.1,'#ff9dbd')}`)}${flake(160,48,1.05,'#fff')}`;
const spring=(x,y,x2,y2)=>line(`M${x} ${y}q${x<160?-14:14}-6 ${(x2-x)/3} ${(y2-y)/3}t${(x2-x)/3} ${(y2-y)/3} ${(x2-x)/3} ${(y2-y)/3}`,'#b9a2ea',4);
const planetband=`${spring(128,76,104,36)}${spring(192,76,216,36)}${line(HOOP,'#7f72d8',9)}${line(HOOP,'#ffe28a',3,'stroke-dasharray="1 10"')}${saturn(102,28,1.75,'#ffb0d8','#8f7be6')}${star(218,28,1.75,GOLDD)}${star(218,28,1.4,'#ffe28a')}${bead(213,28,2.4)}${bead(224,28,2.4)}${ball(160,64,11,'#8fd6f5','#fff',2.5)}${line('M152 62q8 6 16 1','#fff',3)}${twinkle(136,46,.7,'#ffe28a')}${twinkle(186,50,.6,'#ff9dc8')}`;
const beret=`${line('M176 26q2-12 12-14','#e0568a',7)}${shape('M80 92Q58 72 82 50q40-34 104-28 58 8 66 40 4 26-22 34-72-24-150-4z','#ff9dc0','#ea7aa4')}${line('M94 66q26-24 64-28','#ffd3e2',7)}${shape('M88 108q-4-14 8-18 64-22 128 0 12 4 8 18-72-26-144 0z','#f27fab','#dd6493')}${flower(214,76,1.9,'#fff')}${flower(232,92,1.1,'#ffe1ec')}${ball(196,88,4,'#fffdf8','#dcb8c8')}`;
export const G_HEAD2={shelltiara,candyband,earmuff,planetband,beret};

const chain=(c=GOLDD)=>line('M118 216q8 32 42 36 34-4 42-36',c,3.5);
const shellneck=`${chain()}${[[126,235],[194,235]].map(([x,y])=>ball(x,y,4.5,'#fffdf8','#dcb8c8')).join('')}${seastar(139,248,.55,'#ffc46b','#ea9a3c')}${seastar(181,248,.55,'#ffc46b','#ea9a3c')}${shell(160,266,1.15,'#ffc2d4','#ee86ab')}${ball(160,275,4.5,'#fffdf8','#dcb8c8')}`;
const beads=['#ff8fb5','#ffd45c','#8fd6f5','#b9a2ea','#8ed6a8'];
const candyneck=`${many(11,i=>{const a=Math.PI*(.1+.8*i/10); return i===5?'':`${ball(+(160-46*Math.cos(a)).toFixed(1),+(212+32*Math.sin(a)).toFixed(1),6.2,beads[i%5],'#fff')}`})}${candy(160,250,1.25,'#ff8fb5','#e8638f')}`;
const snowscarf=`<path d="M184 234l22-6 16 70q-14 8-28 4z" fill="#ffb3d0" stroke="#f28bb3" stroke-width="2.500" stroke-linejoin="round"/>${line('M192 262l20-5M197 282l21-5','#fff',5)}${ball(200,306,8,'#fff','#f3bcd2')}${ball(217,301,8,'#fff','#f3bcd2')}${shape('M104 214q56 34 112 0 10 6 6 20-62 38-124 0-4-14 6-20z','#ffb3d0','#f28bb3')}${flake(124,237,.75)}${flake(156,248,.85)}${ball(192,240,12,'#ffc9de','#f28bb3',2.5)}`;
export const NECK2={shellneck,candyneck,snowscarf};

const lollipop=`${line('M0 26V-40','#fff',8)}${line('M0 26V-40','#f3c9da',3)}${ball(0,-64,34,'#fff')}${ball(0,-64,31,'#ff9dc0')}${many(6,i=>`<path transform="translate(0 -64) rotate(${i*60})" d="M0 0Q6-20-4-31A31 31 0 0 1 14-27.600Q18-14 0 0z" fill="${i%2?'#ffe28a':'#fff'}"/>`)}${line('M-20-76q4-10 13-14','#fff',5)}${bow(0,-26,.7,0,'#a98be6')}`;
const coralstaff=`${line('M0 40V-52',GOLDD,9)}${line('M0 40V-52','#ffe28a',4)}${coral(0,-46,1.05,'#ff8296',0,8)}${mirrorAt(shape('M0-44q-22 2-24-18 12 6 24 4z','#8fdcd6','#58b8b4'))}${shell(0,-52,1.05,'#ffd3e2','#ee86ab')}${ball(0,-94,8,'#fffdf8','#dcb8c8')}${line('M0-20q-12 8-8 26M0-20q12 10 6 30','#8fdcd6',4)}${twinkle(-26,-90,.7,'#ffd45c')}${twinkle(28,-96,.6,'#ff9dbd')}`;
function mirrorAt(s){return `${s}<g transform="scale(-1 1)">${s}</g>`;}
const pts=(r1,r2)=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r2:r1; return `${(q*Math.cos(a)).toFixed(1)} ${(q*Math.sin(a)).toFixed(1)}`}).join('L');
// Đèn ông sao rước đêm Trung thu
const starlantern=`${line('M0 30V-34','#c98a55',7)}${at(0,-68,1,`<circle r="37" fill="none" stroke="#ff9dbd" stroke-width="5"/><circle r="37" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="6 8.500"/><path d="M${pts(35,15)}z" fill="#ff7f8f" stroke="${GOLD}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${pts(20,8)}z" fill="#ffe28a"/><path d="M0 0L0-35M0 0L33.300-10.800M0 0L20.600 28.300M0 0L-20.600 28.300M0 0L-33.300-10.800" stroke="${GOLD}" stroke-width="2"/><circle r="5" fill="#fff6c9"/>`)}${line('M-20-36q-6 10-2 20M20-36q6 10 2 20','#8ed6a8',4)}`;
const heartballoon=`${line('M0 6Q-10-40 6-76','#c9a7b8',2.5)}${line('M0 4q-8 10-2 22','#c9a7b8',2.5)}${shape('M6-76l-7 9h14z','#e8487c')}${heart(6,-103,3,'#fff')}${heart(6,-103,2.75,'#ff7fab')}${line('M-14-118q2-11 11-13','#fff',5)}`;
// [hình, góc xoay khi mặc hoodie, góc xoay khi mặc váy]
export const G_HAND2={lollipop:[lollipop,18,26],coralstaff:[coralstaff,12,20],starlantern:[starlantern,16,26],heartballoon:[heartballoon,12,16]};

const propeller=`<path d="M82 112Q80 36 160 34t78 78q-78-32-156 0z" fill="#ffd45c"/><path d="M82 112Q80 50 134 38q-18 26-20 62-18 4-32 12zM238 112q2-62-52-74 18 26 20 62 18 4 32 12z" fill="#ff8a80"/><path d="M134 38q26-8 52 0 18 26 20 62-46-10-92 0 2-36 20-62z" fill="#8fd0f5"/><path d="M144 36q16-4 32 0 8 28 8 59-24-3-48 0 0-31 8-59z" fill="${GOLD}"/><path d="M78 112q82-40 164 0 8 12-6 15-76-30-152 0-14-3-6-15z" fill="#6cc9b4"/>
  ${line('M160 34V16','#8f9db5',6)}${shape('M160 14q-20-20-52-8-8 6 0 12 26 8 52-4z','#ff8fb5','#e8638f')}${shape('M160 14q20-20 52-8 8 6 0 12-26 8-52-4z','#8ed6a8','#5fb57c')}${ball(160,14,7,GOLD,GOLDD)}`;
const donuthat=`${shape('M76 88Q74 42 160 40t84 48q0 28-20 28-64-24-128 0-20 0-20-28z','#eab475','#c98a4a')}${shape('M78 80Q80 30 160 28t82 52q2 16-10 14-8-2-12-10-6-6-10 4-4 14-14 8-6-6-14-8-8 0-10 8-6 10-14 2-6-10-14-6-6 14-16 12-8-2-12-10-8-8-12 2-6 10-16 6-11-4-10-22z','#ff9dc0','#ee7ba3')}<ellipse cx="160" cy="50" rx="30" ry="10" fill="#c98a4a"/><ellipse cx="160" cy="54" rx="25" ry="7" fill="#eab475"/>
  ${[[108,58,30,'#ffd45c'],[124,78,-40,'#8fd6f5'],[98,74,70,'#fff'],[150,72,10,'#8ed6a8'],[178,76,-60,'#ffd45c'],[204,60,-20,'#8fd6f5'],[214,76,50,'#fff'],[190,40,30,'#fff'],[132,38,-20,'#b9a2ea'],[160,34,80,'#ffd45c'],[222,62,-70,'#8ed6a8']].map(([x,y,r,c])=>at(x,y,1,line('M-4 0h8',c,5),r)).join('')}`;
export const B_HEAD2={propeller,donuthat};

// Phao vịt đeo quanh cổ
const ducky=`${line('M106 230q54 40 108 0','#e3b02e',37)}${line('M106 230q54 40 108 0','#ffdc5e',32)}${line('M104 222q8 10 20 14M216 222q-8 10-20 14','#fff3b0',5)}${[[118,246,-24],[202,246,24]].map(([x,y,r])=>at(x,y,1,heart(0,0,.7,'#ff9a6b'),r)).join('')}
  ${line('M156 240q-2-12 6-16','#e3b02e',5)}${ball(160,262,25,'#ffdc5e','#e3b02e',2.5)}${bead(150,256,4)}${bead(170,256,4)}${shape('M146 266q14-9 28 0 0 8-14 10-14-2-14-10z','#ff9a4d','#e07722')}${line('M148 267q12 4 24 0','#e07722',2)}<ellipse cx="141" cy="265" rx="4" ry="3" fill="#ffab8f"/><ellipse cx="179" cy="265" rx="4" ry="3" fill="#ffab8f"/>`;
export const B_NECK2={ducky};

const fishingrod=`${line('M0 34L6-112','#c98a55',7)}${line('M0 34V8','#8a5636',11)}${ball(-6,2,8,'#8fa3c4','#6b7ea3',2.5)}${line('M6-112Q30-118 40-78','#8f9db5',2.5)}${line('M40-78v10','#8f9db5',3)}${at(40,-44,1,`<path d="M0 12l-12 18q12-5 24 0z" fill="#ff9a6b"/><ellipse rx="14" ry="20" fill="#ff9a6b"/><path d="M-13 2q13 8 26 0" fill="none" stroke="#fff" stroke-width="4"/>${ball(-5,-8,4.5,'#fff')}${ball(6,-8,4.5,'#fff')}${ball(-4,-7,2.400,INK)}${ball(7,-7,2.400,INK)}<ellipse cy="-17" rx="4" ry="3" fill="#c4555a"/>`,8)}${dots([[24,-30],[58,-22],[60,-58]],3,'#8fd6f5')}`;
const firehose=`${line('M0 22Q2 60-22 68T-44 100','#c94a50',12)}${line('M0 22Q2 60-22 68T-44 100','#f08080',7)}<path d="M-6-52Q-14-96-44-104 0-122 6-90q14-30 46-20-34 10-46 58z" fill="#bfe8fb"/>${line('M0-54Q-4-90-24-100M3-54Q8-88 32-102M1-54v-54','#7cc4ee',4)}${[[-40,-88],[-14,-116],[14,-120],[48,-94],[40,-78]].map(([x,y])=>ball(x,y,4,'#8fd6f5')).join('')}
  <path d="M-9 24V-10L-6-50H8l3 40v34z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2.500" stroke-linejoin="round"/><path d="M-9-52h20v9H-9zM-12-14h26v9h-26z" fill="#ff7a6c" stroke="#d9554c" stroke-width="2"/>`;
export const B_HAND2={fishingrod:[fishingrod,8],firehose:[firehose,24]};

/* ---------- Đồ của Mimi mèo, Hạt Tiêu và Mimi cún. Khung 220 x 330, giống petwear.js ---------- */
const edge=(c,w=2.5)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const petFlip=s=>`${s}<g transform="translate(220 0) scale(-1 1)">${s}</g>`;
const petSuit=(c,d)=>`<path d="M68 199C54 214 48 244 50 270c1 16 3 25 6 32q24-14 47 2v11h14v-11q23-16 47-2c4-10 6-22 6-34 0-26-6-54-18-69q-42 20-84 0z" fill="${c}" ${edge(d)}/>`;
const PAW={mimi:['#e39a4a','#3a2b2c'],vang:['#fffaf4','#eed9c6'],cun:['#fffdf9','#e6d2bd']};
const sleeve=(c,d,cuff)=>`<path d="M144 237c30 3 49-10 50-33l-38-7q-3 12-17 19z" fill="${c}" ${edge(d)}/><path d="M159 199l31 6" stroke="${cuff}" stroke-width="6.500" stroke-linecap="round"/>`;
const petArm=(who,...a)=>`<g class="tay"><path d="M150 232q34-2 40-30 2-18-14-20-14 0-18 18l-14 14" fill="${PAW[who][0]}" ${edge(PAW[who][1])}/>${sleeve(...a)}</g>`;
const PHOLE='M48 155a62 52.500 0 1 0 124 0a62 52.500 0 1 0-124 0z';
const catHood=(c,d)=>`<path fill-rule="evenodd" d="M110 60c36 0 50 16 58 32c20 14 27 40 24 66-4 34-36 62-82 62s-78-28-82-62c-3-26 4-52 24-66 8-16 22-32 58-32z${PHOLE}" fill="${c}" ${edge(d)}/>`;
const catTail='M156 302c44 12 66-22 60-56-3-24-16-38-32-42-8 8-10 20-5 30 9 22 1 42-23 40z';
const full=(who,art,s,y,k,own)=>[who,'body',art,112,y,k,(own||art)+sleeve(...s),petArm(who,...s)];

const scaleRow=(y,n,x0,w)=>many(n,i=>`<path d="M${x0+i*w} ${y}a${w/2} ${w/2} 0 0 0 ${w} 0" fill="${i%2?'#ffa9b8':'#ff97aa'}" stroke="#ec7390" stroke-width="1.800"/>`);
const petMermaid=`<g class="duoi"><path d="${catTail}" fill="#ff97aa" ${edge('#e0607f')}/><path transform="translate(1 5) rotate(16 184 208)" d="M184 212q-32-6-30-36 20 2 30 18 6-22 28-26 6 28-16 44z" fill="#ffc7a6" ${edge('#f0907a')}/></g>${petSuit('#ff97aa','#e0607f')}${scaleRow(252,6,59,17)}${scaleRow(268,6,59,17)}${scaleRow(284,2,61,17)}${scaleRow(284,2,125,17)}
  <path d="M68 199c-9 12-13 26-14 40q56 20 112 0c-1-14-5-28-14-40q-42 20-84 0z" fill="#ffe3d3" ${edge('#f7b49c')}/><path d="M54 238q56 20 112 0l1 10q-57 20-114 0z" fill="${GOLD}"/>${shell(91,228,.8,'#d9c6fb','#a98be6',6)}${shell(129,228,.8,'#d9c6fb','#a98be6',-6)}${seastar(110,250,.85,'#ffc46b','#ea9a3c')}`;
const petStar=(x,y)=>seastar(x,y,1.35,'#ffb25e','#ea8f36',-14)+ball(x+20,y+10,5,'#fffdf8','#dcb8c8');
const petAstro=`${petSuit('#f2f5fc','#a9b8d6')}<path d="M57 246q53 20 106 0l2 12q-55 21-110 0z" fill="#ff9a6b"/><rect x="82" y="262" width="56" height="26" rx="8" fill="#c3cfe8" ${edge('#94a6d6')}/>${ball(94,275,5,'#ff7f97')}${ball(108,275,5,'#ffd45c')}<path d="M118 270h13M118 279h9" ${edge('#6b7ea3',3)}/>${ball(73,230,9,'#7f8fe0','#fff',2.5)}${star(73,230,.45,'#ffe28a')}
  <path d="M110 62V38" ${edge('#94a6d6',4)}/>${ball(110,34,8,'#ff7f97','#e05a78',2.5)}${catHood('#f2f5fc','#a9b8d6')}<path d="${PHOLE}" fill="none" stroke="#7f8fe0" stroke-width="6"/><path d="M66 84q14-12 28-14" ${edge('#fff',5)} fill="none"/>${petFlip(ball(35,150,8,'#ff9a6b','#de7440',2.5))}<path d="M92 80h36" ${edge('#ff9a6b',7)}/>`;
const SAIL='#5f8fd8', SAILD='#4270b8';
const petSailor=`${petSuit('#fff','#c3d0e6')}<path d="M56 242q54 20 108 0M53 260q57 22 114 0M54 278q26-10 48 4M166 278q-26-10-48 4" fill="none" stroke="${SAIL}" stroke-width="8"/>
  <path d="M66 197q44 22 88 0 14 16 14 38-16 6-28-4-14 12-30 24-16-12-30-24-12 10-28 4 0-22 14-38z" fill="${SAIL}" ${edge(SAILD)}/><path d="M60 226q10 2 19-6 14 13 31 25 17-12 31-25 9 8 19 6" fill="none" ${edge('#fff',3)}/>${bow(110,250,.95,0,'#ff7a6c')}${at(110,280,1,`${ball(0,-11,3.5,'none',GOLDD,3)}<path d="M0-8V11M-7-3H7M-11 3q1 9 11 9T11 3" fill="none" stroke="${GOLDD}" stroke-width="3.500" stroke-linecap="round"/>`)}`;
const berryCap=`<path d="M70 98Q68 46 110 42t40 56q-40-16-80 0z" fill="#ff7f97" ${edge('#e8556f')}/><g fill="#ffeaa8">${[[84,82],[100,74],[120,74],[136,82],[92,64],[128,64]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.600" ry="3.800"/>`).join('')}</g>${[-72,-36,0,36,72].map(r=>leaf(110,42,.62,r)).join('')}<path d="M110 44q-2-12 6-18" fill="none" ${edge('#58a84a',6)}/><path d="M68 98q42-18 84 0" fill="none" ${edge('#fff',7)}/>${flower(134,56,1,'#fff')}`;
const petCandy=`${many(9,i=>{const t=i/8; return i===4?'':ball(+(72+76*t).toFixed(1),+(204+36*t*(1-t)).toFixed(1),6,beads[i%5],'#fff')})}${candy(110,220,1.2,'#ff8fb5','#e8638f')}`;
const petToque=`${at(110,60,1,`${puffy([[-26,-10,17],[-10,-24,17],[12,-24,17],[27,-9,16],[0,-6,20]],'#fff','#cbd6e6')}<path d="M-31 2q31-8 62 0l-3 32q-28-9-56 0z" fill="#fff" ${edge('#cbd6e6')}/>${line('M-14 6l1 14M0 4v14M14 6l-1 14','#dbe3ef',3)}${line('M-28 31q28-10 56 0','#ff8a80',7)}`,-7)}`;
const petFishbone=`<path d="M72 204q38 18 76 0" fill="none" ${edge('#5fa9c9',5)}/>${ball(88,211,5,'#ff9a6b')}${ball(132,211,5,'#ff9a6b')}${at(110,230,1,`${line('M-14 0H18','#fff',9)}${line('M-6-9V9M3-8V8M11-6V6','#fff',7)}<path d="M-14-10q-18 2-18 10t18 10q6-10 0-20zM17 0l11-10q-2 10 0 20z" fill="#fff" stroke="#8fb7cc" stroke-width="5" stroke-linejoin="round"/>${line('M-14 0H18','#8fb7cc',8)}${line('M-6-9V9M3-8V8M11-6V6','#8fb7cc',7)}<path d="M-14-10q-18 2-18 10t18 10q6-10 0-20zM17 0l11-10q-2 10 0 20z" fill="#fff"/>${line('M-14 0H18','#fff',4.5)}${line('M-6-9V9M3-8V8M11-6V6','#fff',3.5)}${ball(-20,-2,2.600,INK)}`)}`;
const petHelmet=`<path d="M58 98C58 60 78 40 110 40s52 20 52 58q-52-20-104 0z" fill="#f27a72" ${edge('#cf4f4c')}/><path d="M110 40v44M82 48q-10 16-10 42M138 48q10 16 10 42" fill="none" ${edge('#cf4f4c',3)}/><path d="M103 36h14v20h-14z" fill="${GOLD}" ${edge(GOLDD)}/><path d="M40 108q0-14 18-18 52-18 104 0 18 4 18 18-6 6-14 2-56-24-112 0-8 4-14-2z" fill="#f27a72" ${edge('#cf4f4c')}/>
  <path d="M110 54q20 0 20 14 0 14-20 24-20-10-20-24 0-14 20-14z" fill="${GOLD}" ${edge(GOLDD)}/><path d="M111 58q12 10 8 19-3 6-9 6t-9-6q-1-6 5-11 1 5 3 5 4-6 2-13z" fill="#ff8a4d"/><path d="M70 72q4-14 14-20" fill="none" ${edge('#ffb8b2',5)}/>`;
const CORAL_S=['#ffe3d3','#f7b49c','#ff97aa'], ASTRO_S=['#f2f5fc','#a9b8d6','#7f8fe0'], SAIL_S=['#fff','#c3d0e6',SAIL];
// [bạn, chỗ mặc, hình, tâm x, tâm y, tỉ lệ khi làm biểu tượng, hình riêng cho biểu tượng, tay vẽ sau cùng]
export const PETWEAR2={
  mimiberry:['mimi','head',berryCap,110,64,1],
  mimicandy:['mimi','neck',petCandy,110,214,1.05],
  mimimermaid:full('mimi',petMermaid+petStar(66,84),CORAL_S,236,.46,petMermaid),
  vangchef:['vang','head',petToque,110,58,.98],
  vangfish:['vang','neck',petFishbone,110,222,1.1],
  vangastro:full('vang',petAstro,ASTRO_S,172,.33),
  cunfire:['cun','head',petHelmet,110,74,.66],
  cunsailor:full('cun',petSailor,SAIL_S,252,.56)
};

/* ---------- Đồ bày trong phòng ---------- */
const flag=(x,y,i)=>[candy(x,y,.62,'#ff9dc0','#e8638f',i*24-20),swirl(x,y+1,.62,'#8fd0f5'),`<path d="M${x-9} ${y-8}h18l-9 20z" fill="#ffd45c"/>`,swirl(x,y+1,.62,'#b9a2ea'),`<path d="M${x-9} ${y-8}h18l-9 20z" fill="#8ed6a8"/>`][i%5];
export const ROOM2={
  // dây kẹo giăng ngang trần, gốc ở (180,0), nối dài ra hai bên cho màn hình rộng
  candygarland:`${many(13,i=>line(`M${-585+i*90} 2q45 34 90 0`,'#fff',3))}${many(39,i=>flag(-570+i*30,[14,23,14][i%3],i+1))}${many(14,i=>ball(-585+i*90,2,4.5,'#ff7fab','#fff'))}`,
  // thảm tròn, tâm ở (0,0)
  starrug:`<ellipse rx="112" ry="20" fill="#8fd6e2"/><ellipse rx="112" ry="20" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/><ellipse rx="96" ry="15" fill="#bfecf2"/><g transform="scale(1 .36)">${seastar(-34,4,2.4,'#ffb25e','#ea8f36',12)}${shell(44,-2,1.7,'#ffc2d4','#ee86ab')}${seastar(84,8,1.1,'#ff9dc0','#e8638f')}${ball(-78,0,8,'#fff')}${ball(4,18,6,'#fff')}</g>`,
  // các món đặt sàn, đáy ở (0,0)
  moonlamp:`<ellipse cy="-1" rx="17" ry="5" fill="#8a7be0"/>${line('M0-3V-92','#8a7be0',5)}<circle cy="-112" r="30" fill="#fff2b8" opacity=".5"/><path d="M8-134a23 23 0 1 0 12 34 19 19 0 0 1-12-34z" fill="#ffe28a" stroke="${GOLDD}" stroke-width="2.500" stroke-linejoin="round"/>${line('M-14-110q3-3 6 0','#8a6a3a',2.2)}${line('M-10-101q4 3 7 0','#8a6a3a',2.2)}<ellipse cx="-15" cy="-103" rx="3" ry="2" fill="#ff9fa6"/>${line('M16-132v14','#ffe28a',2)}${star(16,-112,.6,'#fff3c4')}`,
  firetruck:`<path d="M-28-25h34v18h-34z" fill="#f27a72"/><path d="M4-33h14q4 0 6 4l5 11v11H4z" fill="#f27a72"/><path d="M9-28h8l5 11H9z" fill="#dff1ff"/><path d="M-30-14h59v4h-59z" fill="#fff"/>${line('M-28-32L4-38M-28-27L4-33','#c3cfe4',2.500)}${line('M-22-33v5M-14-34.500v5M-6-36v5M1-37.500v5','#c3cfe4',2)}<path d="M9-39h8v6H9z" fill="#7cbcf0"/><circle cx="-20" cy="-19.500" r="3.500" fill="${GOLD}"/><path d="M-31-8h61v3h-61z" fill="#c94a50"/>${[-17,16].map(x=>`${ball(x,-6,6.5,'#5b4a66')}${ball(x,-6,2.600,'#fff')}`).join('')}`,
  chest:`<path d="M-24-24q-4-22 10-22h28q14 0 10 22z" fill="#c98a55" stroke="#8a5636" stroke-width="2.500"/><path d="M-21-22q21-14 42 0l-2 6h-38z" fill="${GOLD}"/>${[[-13,-25],[-3,-28],[8,-27],[16,-23]].map(([x,y])=>ball(x,y,4.5,'#ffe28a',GOLDD,1.5)).join('')}${at(2,-31,.5,'<path d="M-10-6h20l6 8L0 16-16 2z" fill="#8fd6f5" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/>')}${heart(-9,-30,.42,'#ff6f9c')}<path d="M-26-20h52v20h-52z" fill="#dba56e" stroke="#8a5636" stroke-width="2.500" stroke-linejoin="round"/><path d="M-19-20h6V0h-6zM13-20h6V0h-6z" fill="${GOLD}"/><rect x="-5" y="-21" width="10" height="11" rx="2.500" fill="${GOLD}" stroke="${GOLDD}" stroke-width="1.500"/>${ball(0,-16,1.800,'#8a5636')}`,
  penguindoll:`<path d="M-7-4q-9 0-9 4h13zM7-4q9 0 9 4H3z" fill="#ffb03d"/><path d="M0-47c14 0 18 11 18 24 0 14-7 21-18 21s-18-7-18-21c0-13 4-24 18-24z" fill="#6f84c4"/><path d="M-16-26q-9 6-8 15 6 0 10-6zM16-26q9 6 8 15-6 0-10-6z" fill="#5a6eb0"/><path d="M0-34q-4-6-9-2-5 5-3 12-1 19 12 19T12-24q2-7-3-12-5-4-9 2z" fill="#fff"/>${bead(-6,-30,2.300)}${bead(6,-30,2.300)}<path d="M-4-26q4-4 8 0-1 4-4 5-3-1-4-5z" fill="#ffb03d"/><path d="M-14-18Q0-10 14-18l1 5Q0-5-15-13z" fill="#ff8a80"/><path d="M6-13l7-2 2 12-6 1z" fill="#ff8a80"/>${ball(0,-49,4.5,'#fff','#ffc4da',1.5)}<path d="M-14-38q2-10 14-10t14 10q-14-6-28 0z" fill="#ff9dc0"/>`,
  // đồ treo tường, tâm ở (0,0)
  donutclock:`${ball(0,0,20,'#eab475','#c98a4a',2)}<path d="M0-18.500c10 0 18.500 8 18.500 18 0 4-3 3-4 5s0 7-4 8-4-2-7-1-4 5-8 4-3-5-6-7-6 0-7-4 1-5-1-8 4-15 18.500-15z" fill="#ff9dc0"/>${ball(0,0,11,'#fff','#ee7ba3',1.800)}${line('M0 0V-7M0 0l5 2.500',INK,2)}${ball(0,0,1.600,INK)}${dots([[-13,-8],[10,-12],[15,3]],1.700,'#ffe28a')}${dots([[-4,-15.500],[-14,5]],1.700,'#8fd6f5')}${dots([[15,-5],[6,14]],1.700,'#fff')}`,
  // đĩa bay treo trần, dây kéo lên cao
  ufotoy:`${line('M0-600V-16','#fff',2)}<path d="M-8 8L-15 24h30L8 8z" fill="#fff2b8" opacity=".75"/><path d="M-10 0q0-17 10-17T10 0z" fill="#cdf0ff" stroke="#8fc9ea" stroke-width="1.500"/>${ball(0,-6,5,'#9be3b8')}${ball(-2,-7,1.200,INK)}${ball(2,-7,1.200,INK)}<ellipse cy="3" rx="20" ry="7" fill="#b9a2ea" stroke="#8a7be0" stroke-width="1.800"/>${dots([[-12,3],[0,5.500],[12,3]],2,'#ffe28a')}`
};
// Chỗ đặt trong từng phòng: [x, y, tỉ lệ]. lop: tuong = trước đồ cũ trên tường, sau = trước lúc vẽ bé và thú, truoc = vẽ sau cùng
export const ROOM_PUT2=[
  {id:'candygarland',lop:'tuong',gao:[0,7],bap:[0,7]},
  {id:'donutclock',lop:'tuong',gao:[312,50],bap:[272,88]},
  {id:'ufotoy',lop:'tuong',gao:[50,78,1.5],bap:[99,124,.95]},
  {id:'starrug',lop:'sau',gao:[180,386],bap:[180,386]},
  {id:'moonlamp',lop:'sau',gao:[225,326],bap:[222,326]},
  {id:'firetruck',lop:'truoc',gao:[124,415],bap:[124,415]},
  {id:'penguindoll',lop:'truoc',gao:[178,417,.95],bap:[178,417,.95]},
  {id:'chest',lop:'truoc',gao:[322,417],bap:[322,417]}
];

/* ---------- Biểu tượng 100 x 100, gộp vào ICON của kids.js. [hình, tâm x, tâm y, tỉ lệ] ---------- */
const zoom=(inner,cx,cy,s)=>`<svg class="" preserveAspectRatio="xMidYMid meet" viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(${(50-cx*s).toFixed(2)} ${(50-cy*s).toFixed(2)}) scale(${s})">${inner}</g></svg>`;
const garlandIcon=`${line('M-46-10q46 40 92 0','#fff',4)}${line('M-46-10q46 40 92 0','#ffb3cf',2)}${candy(-28,6,1,'#ff9dc0','#e8638f',-14)}${swirl(0,15,1,'#8fd0f5')}<path d="M16-1h24L28 26z" fill="#ffd45c"/>${ball(-46,-10,5,'#ff7fab')}${ball(46,-10,5,'#ff7fab')}`;
const SPOT={
  shelltiara:[shelltiara,160,62,.62], candyband:[candyband,160,61,.62], earmuff:[earmuff,160,107,.42], planetband:[planetband,154,58,.56], beret:[beret,161,60,.53],
  shellneck:[shellneck,160,251,1.05], candyneck:[candyneck,160,240,.9], snowscarf:[snowscarf,161,264,.72],
  lollipop:[at(0,0,1,lollipop,24),14,-32,.74], coralstaff:[at(0,0,1,coralstaff,16),10,-28,.62], starlantern:[at(0,0,1,starlantern,24),16,-34,.66], heartballoon:[at(0,0,1,heartballoon,14),20,-54,.62],
  propeller:[propeller,160,66,.54], donuthat:[donuthat,160,72,.55], ducky:[ducky,160,254,.64],
  fishingrod:[at(0,0,1,fishingrod,8),30,-36,.62], firehose:[at(0,0,1,firehose,24),6,-28,.52],
  candygarland:[garlandIcon,0,4,.96], starrug:[`<g transform="scale(1 2.500)">${ROOM2.starrug}</g>`,0,0,.41], moonlamp:[ROOM2.moonlamp,0,-70,.62], firetruck:[ROOM2.firetruck,0,-19,1.45], chest:[ROOM2.chest,0,-21,1.65],
  penguindoll:[ROOM2.penguindoll,0,-26,1.6], donutclock:[ROOM2.donutclock,0,0,2.1], ufotoy:[ROOM2.ufotoy,0,2,1.95]
};
export const ICON2=Object.fromEntries(Object.entries(SPOT).map(([id,a])=>[id,()=>zoom(...a)]));

const g=(kid,slot)=>(id,name)=>({id,kid,slot,name}), G=s=>g('gao',s), B=s=>g('bap',s);
const pet=(who,part,id,name)=>({id,kid:'both',slot:'pet',pet:who,part,name});
export const WARDROBE2=[
  G('outfit')('coralmaid','Tiên cá san hô'),
  G('outfit')('macaron','Váy bánh macaron'),
  G('outfit')('skater','Váy trượt băng'),
  G('outfit')('galaxy','Công chúa ngân hà'),
  G('outfit')('berry','Váy dâu tây'),
  G('outfit')('peacock','Váy chim công'),
  G('outfit')('doctorpink','Áo bác sĩ hồng'),
  G('outfit')('stewardess','Áo dài tiếp viên'),
  G('outfit')('captain','Nữ thuyền trưởng'),
  G('outfit')('cottoncandy','Váy kẹo bông'),
  G('head')('shelltiara','Vương miện vỏ sò'),
  G('head')('candyband','Cài tóc kẹo mút'),
  G('head')('earmuff','Chụp tai bông'),
  G('head')('planetband','Cài tóc hành tinh'),
  G('head')('beret','Mũ nồi hồng'),
  G('neck')('shellneck','Dây chuyền vỏ sò'),
  G('neck')('candyneck','Vòng cổ kẹo ngọt'),
  G('neck')('snowscarf','Khăn len bông tuyết'),
  G('hand')('lollipop','Kẹo mút khổng lồ'),
  G('hand')('coralstaff','Quyền trượng san hô'),
  G('hand')('starlantern','Đèn ông sao'),
  G('hand')('heartballoon','Bóng bay trái tim'),

  B('outfit')('octopus','Bạch tuộc tám vòi'),
  B('outfit')('ginger','Người bánh gừng'),
  B('outfit')('alien','Người ngoài hành tinh'),
  B('outfit')('chef','Đầu bếp mũ xẹo'),
  B('outfit')('diver','Thợ lặn biển sâu'),
  B('outfit')('trexbones','Đồ ngủ xương khủng long'),
  B('outfit')('banana','Quả chuối khổng lồ'),
  B('head')('propeller','Mũ chong chóng'),
  B('head')('donuthat','Mũ bánh vòng'),
  B('neck')('ducky','Phao vịt vàng'),
  B('hand')('fishingrod','Cần câu cá'),
  B('hand')('firehose','Vòi rồng chữa cháy'),

  pet('mimi','head','mimiberry','Mũ dâu tây cho Mimi mèo'),
  pet('mimi','neck','mimicandy','Vòng kẹo ngọt cho Mimi mèo'),
  pet('mimi','body','mimimermaid','Bộ tiên cá cho Mimi mèo'),
  pet('vang','head','vangchef','Mũ đầu bếp cho Hạt Tiêu'),
  pet('vang','neck','vangfish','Vòng xương cá cho Hạt Tiêu'),
  pet('vang','body','vangastro','Bộ phi hành gia cho Hạt Tiêu'),
  pet('cun','head','cunfire','Mũ cứu hỏa cho Mimi cún'),
  pet('cun','body','cunsailor','Áo thủy thủ cho Mimi cún'),

  ...[['candygarland','Dây kẹo treo tường'],['donutclock','Đồng hồ bánh vòng'],['ufotoy','Đĩa bay treo trần'],['starrug','Thảm sao biển'],['moonlamp','Đèn mặt trăng'],['firetruck','Xe cứu hỏa đồ chơi'],['penguindoll','Chim cánh cụt bông'],['chest','Rương kho báu']].map(([id,name])=>g('both','room')(id,name))
];

export const LINES2={ // câu nói vui khi mặc đồ
  coralmaid:'Lặn xuống chơi với cá thôi!',macaron:'Ai đói bụng cũng không được gặm váy nha!',skater:'Xoay một vòng, hai vòng, chóng mặt quá!',galaxy:'Tối nay mình hái sao nha!',berry:'Mình là dâu tây ngọt nhất vườn!',
  peacock:'Xòe đuôi ra cho cả nhà ngắm nè!',doctorpink:'Há miệng ra, a một cái nào!',stewardess:'Mời cả nhà thắt dây an toàn!',captain:'Kéo buồm lên, đi tìm kho báu!',cottoncandy:'Đừng liếm nha, tan mất váy bây giờ!',
  octopus:'Tám cái vòi, cù lét ai trước đây?',ginger:'Chạy mau, kẻo bị ăn mất!',alien:'Bíp bô! Trái Đất có bán kem không?',chef:'Hôm nay có món trứng rơi lên áo!',diver:'Ục ục ục! Dưới này nhiều cá quá!',
  trexbones:'Khủng long buồn ngủ rồi, khò khò!',banana:'Đừng bóc vỏ mình nha!'
};
