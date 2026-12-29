// Cảnh nhiệm vụ của Phố và Biển, khung 360 x 200, cùng hình địa điểm và đồ trang trí bản đồ.
import {C,svg,kid,nid} from './kids.js';
import {cat} from './art.js';

const item=(i,inner,x1,y1,x2=x1,y2=y1)=>`<g class="thing s0" data-i="${i}" style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px">${inner}</g>`;
const pic=(w,s=26)=>`<image href="img/${w.img}" x="${-s/2}" y="${-s/2}" width="${s}" height="${s}"/>`;
const child=(o,x,y,s=.32,extra='')=>`<g transform="translate(${x} ${y}) scale(${s})">${kid(o.kid,{wear:o.wear})}${extra}</g>`;
const sadCat=(o,x,y,s=.34,extra='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="pal"><g class="mood">${cat(o.who,{mood:'sad',bow:o.bow})}</g>${extra}</g></g>`;
const star=(x,y,s,c='#ffd86b')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 6.500 7 .8-5.200 4.700 1.500 7L0 5.500-6.300 9l1.500-7L-10-2.700l7-.8z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
const shine=`<g class="heal">${star(0,-17,.34)}</g>`;
const heart=(x,y,s,c='#ff6f9c')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14-1-10-12-4-12q4 0 4 5 0-5 4-5c6 0 10 11-4 21z" fill="${c}"/>`;
const flower=(x,y,s,c='#ff9dbd')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cy="-6" r="5"/><circle cx="5.700" cy="-1.900" r="5"/><circle cx="3.500" cy="4.900" r="5"/><circle cx="-3.500" cy="4.900" r="5"/><circle cx="-5.700" cy="-1.900" r="5"/><circle r="3.200" fill="#ffd86b"/></g>`;
const cloud=(x,y,s=1,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse rx="26" ry="9"/><ellipse cx="14" cy="-7" rx="15" ry="9"/><ellipse cx="-7" cy="-6" rx="11" ry="8"/></g>`;
const eye=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="5" ry="6.500" fill="${C.ink}"/><circle cx="1.700" cy="-2.500" r="2" fill="#fff"/></g>`;
const cheek=(x,y,r=5)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.65}" fill="#ff7da3" opacity=".5"/>`;
const smile=(x,y,w=10)=>`<path d="M${x-w/2} ${y}q${w/2} ${w*.6} ${w} 0" fill="none" stroke="${C.ink}" stroke-width="2.200" stroke-linecap="round"/>`;
const waves=(x,y,n,c='#fff',w=2.500)=>`<path d="M${x} ${y}${'q10-6 20 0'.repeat(n)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const bubbles=a=>`<g fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="1.500">${a.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

// Chia đều n món trong đoạn a..b; ít món thì đứng gần nhau ở giữa, nhiều món thì nhỏ lại
const line=(n,a,b,max=36)=>{
  const step=Math.min(max,(b-a)/Math.max(1,n-1)), from=(a+b)/2-step*(n-1)/2;
  return {step,s:Math.min(26,step-1),x:i=>+(from+i*step).toFixed(1)};
};
const fish=(x,y,s,c='#ffb06b',d='#ff8f5c',r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-14 0l-15-11q4 11 0 22zM-6-9q5-10 14-8l-1 9z" fill="${d}"/><ellipse rx="19" ry="12.500" fill="${c}"/><path d="M-5-8q5 8 0 16" fill="none" stroke="${d}" stroke-width="2" stroke-linecap="round"/>${eye(9,-3,.6)}${cheek(5,5,3.500)}<path d="M14 4q3 1 4-2" fill="none" stroke="${C.ink}" stroke-width="1.600" stroke-linecap="round"/></g>`;
const crab=(x,y,s,c='#ff8a7a',d='#ee6f62')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 5l-9 6M-12 9l-6 7M14 5l9 6M12 9l6 7M-14-2l-9-6M14-2l9-6" stroke="${d}" stroke-width="3" stroke-linecap="round"/><path d="M-22-8q-10-4-7-14l6 5 5-6q6 8-4 15zM22-8q10-4 7-14l-6 5-5-6q-6 8 4 15z" fill="${c}"/><ellipse cy="4" rx="17" ry="12" fill="${c}"/>${eye(-6,-2,.6)}${eye(6,-2,.6)}${cheek(-10,5,3)}${cheek(10,5,3)}${smile(0,5,7)}</g>`;
// Vỏ sò xòe quạt, gốc ở (0,12)
const shell=(x,y,s,c='#ffb7cf',d='#ff8fb5')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 8h14l3 6h-20z" fill="${d}"/><path d="M0 12C-22 10-25-9-15-14q2-8 9-6 6-7 12 0 7-2 9 6C25-9 22 10 0 12z" fill="${c}"/><path d="M0 10L-14-8M0 10L-6-15M0 10L6-15M0 10L14-8" stroke="${d}" stroke-width="1.800" stroke-linecap="round"/></g>`;
const coral=(x,y,s,c='#ff9dbd')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path d="M0 16V-8" stroke-width="8"/><path d="M0 6Q-14 4-14-10M0 0Q13-2 13-16M0-6Q-5-10-5-20" stroke-width="6.500"/><path d="M-14-4q-7-1-7-9M13-9q7-1 7-8" stroke-width="5"/></g>`;
const weed=(x,y,h,c='#7cc9a0')=>`<path d="M${x} ${y}q-9 ${-h*.25} 0 ${-h*.5}t0 ${-h*.5}M${x+8} ${y}q8 ${-h*.18} 0 ${-h*.36}t0 ${-h*.36}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
const palm=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 20q-1-18 4-30l6 2q-6 12-3 28z" fill="#c08a62"/><path d="M-3 12h6M-2 4h6M0-3h6" stroke="#a9705a" stroke-width="1.600"/><g fill="#5fb37a"><path d="M2-10q-14-12-24 2 12-4 24-2zM2-10q14-12 24 2-12-4-24-2z"/><path d="M2-10q-16-2-17 14 7-11 17-14zM2-10q16-2 17 14-7-11-17-14z" fill="#7cc48a"/><path d="M2-10q-6-16-18-14 10 4 18 14zM2-10q6-16 18-14-10 4-18 14z" fill="#8ed39a"/></g><circle cx="0" cy="-7" r="3" fill="#a9705a"/><circle cx="5" cy="-6" r="3" fill="#b97b4e"/></g>`;
const lily=(x,y,s,c='#7cc48a',d='#5fb37a')=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="3" rx="44" ry="12" fill="${d}"/><path d="M44 0A44 12 0 1 1 30-8.800L4 0z" fill="${c}"/><path d="M0 0L-30-5M0 0L-34 4M0 0L-10 10M0 0L18 9M0 0L-6-10" stroke="${d}" stroke-width="1.600" stroke-linecap="round"/></g>`;
const lotus=(x,y,s,c='#ff9dbd',d='#ffc4d9')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 8q-18 0-20-12 12 0 20 12zM0 8q18 0 20-12-12 0-20 12z" fill="${c}"/><path d="M0 8q-14-6-11-20 11 6 11 20zM0 8q14-6 11-20-11 6-11 20z" fill="${d}"/><path d="M0 8q-8-12 0-25 8 13 0 25z" fill="${c}"/></g>`;
const frog=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-13" cy="12" rx="9" ry="5" fill="#6fbf83"/><ellipse cx="13" cy="12" rx="9" ry="5" fill="#6fbf83"/><ellipse cy="4" rx="17" ry="13" fill="#8ed39a"/><circle cx="-9" cy="-9" r="7" fill="#8ed39a"/><circle cx="9" cy="-9" r="7" fill="#8ed39a"/>${eye(-9,-10,.7)}${eye(9,-10,.7)}${cheek(-12,2,3.500)}${cheek(12,2,3.500)}<path d="M-7 1h14q-1 9-7 9t-7-9z" fill="#c43d62"/></g>`;
// Mũ bong bóng để thở dưới nước
const helmet=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e6fbff" fill-opacity=".1" stroke="#fff" stroke-width="${r*.05}"/><path d="M${x-r*.8} ${y-r*.2}A${r*.82} ${r*.82} 0 0 1 ${x-r*.3} ${y-r*.76}" fill="none" stroke="#fff" stroke-width="${r*.09}" stroke-linecap="round"/>`;
const octoHead=`<path d="M-27 8q-4-40 27-40t27 40q-4 14-27 14T-27 8z" fill="#c9a9f2"/><g fill="#b18fe6"><circle cx="-12" cy="-20" r="3"/><circle cx="-3" cy="-25" r="2"/><circle cx="13" cy="-21" r="3.500"/></g>${eye(-10,-1,.9)}${eye(10,-1,.9)}${cheek(-18,8)}${cheek(18,8)}${smile(0,7,11)}`;
const fireHat=`<path d="M22 116Q18 26 110 22q92 4 88 94z" fill="#ff7b74"/><path d="M96 24q14-12 28 0l6 86H90z" fill="#ff9d94"/><path d="M4 112q106-34 212 0 8 14-6 18-100-30-200 0-14-4-6-18z" fill="#ee625c"/><path d="M84 52h52v26q-4 20-26 26-22-6-26-26z" fill="#ffd86b"/>${star(110,74,1.300,'#fff')}`;
const chestLid=`<path d="M-44 0q-6-34 12-38h64q18 4 12 38z" fill="#c98a5f"/><path d="M-36-2q-4-26 9-29h54q13 3 9 29z" fill="#a9705a"/><path d="M-26-38v36M26-38v36" stroke="#ffd86b" stroke-width="5"/>`;
const chestBox=`<g fill="#ffd86b" stroke="#e8b84f" stroke-width="1.200"><circle cx="-34" cy="-1" r="6"/><circle cx="-22" cy="-3" r="6"/><circle cx="-9" cy="-2" r="6"/><circle cx="5" cy="-3" r="6"/><circle cx="19" cy="-2" r="6"/><circle cx="33" cy="-1" r="6"/></g><path d="M-46 0h92l-4 38q-1 5-6 5h-72q-5 0-6-5z" fill="#d99a72"/><path d="M-45 13h90M-43 27h86" stroke="#c08057" stroke-width="2"/><path d="M-46 0h92l-1 7h-90z" fill="#ffd86b"/><path d="M-31 7h9v36h-9zM22 7h9v36h-9z" fill="#ffd86b"/><path d="M-9 4H9v15q-9 8-18 0z" fill="#e8b84f"/><circle cy="11" r="3" fill="#7a5236"/><path d="M-1.500 11h3l1 7h-5z" fill="#7a5236"/>`;

export const scenes={
  // Đồ trôi trên ao được vớt lên cầu gỗ, lá sen chở bạn thú cưng vào bờ
  pond(round,o){
    const n=round.length, a=line(n,20,134,29), b=line(n,162,250,22), s=Math.min(25,b.step*2-1);
    return svg(360,200,`
      <rect width="360" height="200" fill="#dcf2ff"/>${cloud(150,22,.8)}${cloud(262,16,.6)}<circle cx="24" cy="22" r="12" fill="#ffd86b"/>
      <path d="M0 70q90-18 180-6t180-8v50H0z" fill="#b5e2aa"/>
      <path d="M172 58h46v24h-46z" fill="#fff0d9"/><path d="M164 60l14-22h34l14 22z" fill="#e8b67c"/><path d="M172 54h46M176 47h38" stroke="#d9a066" stroke-width="2"/><path d="M190 66h11v16h-11z" fill="#d99a72"/>
      ${palm(150,56,1.500)}${palm(240,60,1.200)}
      <path d="M0 84q90-8 180-2t180-4v122H0z" fill="#a5dff0"/><path d="M0 84q90-8 180-2t180-4v6q-90 0-180 4T0 90z" fill="#8fcf90"/>
      ${waves(140,108,2)}${waves(214,134,1)}${waves(4,146,2)}${waves(120,192,1)}${waves(8,100,1)}
      ${lily(226,104,.34)}${lotus(242,98,.7)}${lily(190,126,.5)}${frog(190,113,.8)}${lotus(18,136,.6,'#ffc4d9','#fff')}
      <g class="ca">${fish(38,106,1,'#ffb06b','#ff8f5c',-14)}<path d="M14 118q18-7 42 1" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M58 88l5-5M62 95l7-2" stroke="#ff8f5c" stroke-width="2.200" stroke-linecap="round"/></g>
      <g class="be-sen">${lily(92,124,1)}${sadCat(o,55,18,.34)}</g>
      <path d="M160 178v22M246 178v22M340 178v22" stroke="#a9705a" stroke-width="8"/>
      <path d="M152 136h208v44H152z" fill="#e2ae80"/><path d="M152 150h208M152 165h208" stroke="#cf9465" stroke-width="2"/><path d="M152 180h208v8H152z" fill="#c08057"/><path d="M152 124v22M152 170v14" stroke="#a9705a" stroke-width="7" stroke-linecap="round"/><path d="M149 130h6M149 134h6" stroke="#fff2b8" stroke-width="2"/>
      ${child(o,256,34)}
      ${round.map((w,i)=>item(i,`<g class="ouch"><path d="M-13 13q6-4 13 0t13 0" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></g>${pic(w,s)}`,a.x(i),i%2?184:166,b.x(i),i%2?167:145)).join('')}`,'scene pond','Ao cá');
  },
  // Đồ trên sàn được xếp lên thang xe cứu hỏa, bạn thú cưng tụt xuống cột
  fire(round,o){
    const n=round.length, a=line(n,112,250), b=line(n,118,246), top=x=>104-(x-110)*.1;
    return svg(360,200,`
      <rect width="360" height="200" fill="#ffe9d6"/><path d="M0 40h360M0 80h360M0 120h360" stroke="#ffdcc0" stroke-width="3"/><path d="M0 156h360v44H0z" fill="#e6d3e0"/><path d="M0 156h360v5H0z" fill="#d4bcd0"/>
      <path d="M96 156V46q0-26 82-26t82 26v110z" fill="#cfeaf7"/>${cloud(142,52,.7)}${cloud(216,42,.6)}<path d="M96 156V46q0-26 82-26t82 26v110" fill="none" stroke="#ff8a8a" stroke-width="7"/><path d="M96 132q80-12 164 0v24H96z" fill="#b5e2aa"/>
      <path d="M0 0h360v9H0z" fill="#ff9d94"/><ellipse cx="318" cy="9" rx="32" ry="6" fill="#8a6a86"/><ellipse cx="318" cy="9" rx="32" ry="6" fill="none" stroke="#ffd86b" stroke-width="3"/>
      <g transform="translate(26 26)"><circle r="12" fill="#ff7b74"/><circle r="5" fill="#ffd86b"/><path d="M-17-8l-4-4M17-8l4-4M0 16v5" stroke="#ff7b74" stroke-width="3" stroke-linecap="round"/></g>
      <ellipse cx="318" cy="184" rx="36" ry="9" fill="#ff9dbd"/><ellipse cx="318" cy="182" rx="28" ry="6" fill="#ffd0df"/>
      <path d="M318 6v178" stroke="#e0ab45" stroke-width="8"/><path d="M316 6v178" stroke="#ffe7a6" stroke-width="2.500"/>
      <path d="M106 150v-32q0-8 8-8h32v40z" fill="#ff8a84"/><path d="M146 118h104q6 0 6 6v26H146z" fill="#ff7b74"/><path d="M112 130v-8q0-6 6-6h20v14z" fill="#d6f4ff"/><path d="M102 146h156v9H102z" fill="#fff"/><path d="M146 134h110" stroke="#ffd86b" stroke-width="5"/>
      <rect x="116" y="103" width="14" height="8" rx="4" fill="#8fc7f0" class="glow"/><circle cx="109" cy="142" r="4" fill="#fff2b8"/><g fill="#ffb0a8"><rect x="156" y="122" width="24" height="8" rx="3"/><rect x="188" y="122" width="24" height="8" rx="3"/><rect x="220" y="122" width="24" height="8" rx="3"/></g>
      ${[132,228].map(x=>`<circle cx="${x}" cy="157" r="13" fill="#6d5870"/><circle cx="${x}" cy="157" r="6" fill="#fff"/>`).join('')}
      <path d="M186 118l6-20h12l6 20z" fill="#c9b7cb"/><path d="M106 ${top(106)+6}L262 ${top(262)+6}M106 ${top(106)-1}L262 ${top(262)-1}" stroke="#e0ab45" stroke-width="3.500" stroke-linecap="round"/><path d="${Array.from({length:12},(_,i)=>`M${112+i*13} ${(top(112+i*13)-1).toFixed(1)}v7`).join('')}" stroke="#e0ab45" stroke-width="2.500"/>
      <g class="tut">${sadCat(o,278,3,.34,fireHat)}<path class="run" d="M276 44l-7-3M275 54h-8M352 44l6-3M353 54h7" stroke="#ff9d94" stroke-width="2.500" stroke-linecap="round"/></g>
      ${child(o,-6,42)}
      ${round.map((w,i)=>item(i,pic(w,a.s)+shine,a.x(i),182,b.x(i),+(top(b.x(i))-14).toFixed(1))).join('')}`,'scene fire','Trạm cứu hỏa');
  },
  // Đồ trên bến được chất lên thuyền, tấm lưới bung ra
  harbor(round,o){
    const n=round.length, a=line(n,110,252), b=line(n,122,236), u=nid();
    const mesh=Array.from({length:22},(_,i)=>`M${-160+i*24} 340l280-280M${-60+i*24} 340l-280-280`).join('');
    const net=`<g class="luoi"><clipPath id="luoi${u}"><path d="M34 214q76 30 152 0 26 50 20 108H14q-6-58 20-108zM24 112q4-66 86-70 82 4 86 70-86-34-172 0z"/></clipPath><path d="M34 214q76 30 152 0 26 50 20 108H14q-6-58 20-108z" fill="#8fd0c0" opacity=".35"/><path d="${mesh}" fill="none" stroke="#4fa394" stroke-width="4" clip-path="url(#luoi${u})"/><path d="M34 214q76 30 152 0M14 322h192M24 112q86-34 172 0" fill="none" stroke="#4fa394" stroke-width="7" stroke-linecap="round"/><g fill="#ffb06b" stroke="#e8944a" stroke-width="2.500"><circle cx="18" cy="320" r="11"/><circle cx="64" cy="324" r="11"/><circle cx="156" cy="324" r="11"/><circle cx="202" cy="320" r="11"/><circle cx="26" cy="112" r="10"/><circle cx="194" cy="112" r="10"/></g>${fish(74,276,1.500,'#8fc7f0','#6aa9da',24)}${crab(112,40,1.900)}</g>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#ffeedd"/><circle cx="290" cy="32" r="15" fill="#ffd08a"/>${cloud(50,24,.9)}${cloud(330,46,.6)}
      <path d="M0 78h360v80H0z" fill="#9fdcec"/><path d="M0 78h360v5H0z" fill="#c4ecf6"/>
      ${waves(20,98,3)}${waves(268,94,3)}${waves(250,120,2)}${waves(70,124,2)}
      <path d="M96 62q5-6 9 0 4-6 9 0M250 40q4-5 8 0 4-5 8 0" fill="none" stroke="#8a7a96" stroke-width="2.200" stroke-linecap="round"/>
      <g class="thuyen"><path d="M178 12v104" stroke="#b97b4e" stroke-width="5" stroke-linecap="round"/><path d="M173 18Q128 46 118 84h55z" fill="#fff"/><path d="M173 38q-26 8-42 24l-9 14q24-10 51-10z" fill="#ffb7cf"/><path d="M184 24q36 22 46 60h-46z" fill="#ffe08a"/><path d="M180 11l16 5-16 6z" fill="#ff6f9c"/>
      <path d="M104 108h148l-6 12H110z" fill="#a9705a"/>
      ${round.map((w,i)=>item(i,pic(w,b.s)+shine,a.x(i),174,b.x(i),101)).join('')}
      <path d="M94 110h170q-6 30-30 38H126q-26-8-32-38z" fill="#ff9d94"/><path d="M94 110h170l-3 10H97z" fill="#fff"/><path d="M104 132q74 8 152 0" fill="none" stroke="#ffd86b" stroke-width="4"/>${eye(120,128,.8)}${eye(140,128,.8)}${smile(130,136,9)}</g>
      <path d="M92 146${'q10-6 20 0'.repeat(9)}v14H92z" fill="#9fdcec"/>${waves(92,146,9)}
      <path d="M0 154h360v46H0z" fill="#dcb48c"/><path d="M0 154h360v6H0z" fill="#f0cda6"/><path d="M0 178h360M60 160v18M150 160v18M240 160v18M330 160v18M20 178v22M106 178v22M196 178v22M286 178v22" stroke="#c99a70" stroke-width="2"/>
      <path d="M94 164v-14q8-6 16 0v14z" fill="#8a7a96"/><ellipse cx="102" cy="150" rx="11" ry="4" fill="#a99ab5"/>
    ${child(o,-6,42)}${sadCat(o,274,70,.35,net)}`,'scene harbor','Bến cảng');
  },
  // Đồ trên cát được cất vào vỏ sò, bạn bạch tuộc thôi ôm chặt
  reef(round,o){
    const n=round.length, a=line(n,108,250), b=line(n,112,246), k=Math.min(1,b.step/33), tone=[['#ffb7cf','#ff8fb5'],['#d9cffb','#b7a3ef'],['#ffd9a8','#f7b56b']];
    const arm=(d,y)=>`<path d="${d}" fill="none" stroke="#c9a9f2" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ecdcff" stroke-width="7" stroke-dasharray=".1 17" stroke-linecap="round"/>`;
    const hug=`${helmet(110,144,104)}<g class="om">${arm('M58 22Q-34 110 14 214 44 262 128 244')}${arm('M162 22Q254 110 206 222 174 290 88 278')}<g transform="translate(110 16) scale(2.500)">${octoHead}</g>${heart(196,-40,2.200)}</g>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#a8e0f0"/><path d="M0 0h360v60H0z" fill="#bfeaf6"/><g fill="#fff" opacity=".28"><path d="M60 0h30L50 160H0zM150 0h34l10 160h-60zM250 0h30l70 160h-54z"/></g>
      <path d="M0 126q60-26 130-14t120-6 110 10v60H0z" fill="#8fd0dc"/>
      ${fish(140,28,.6,'#ffd86b','#f7b56b')}${fish(112,42,.45,'#ff9dbd','#ff7da3')}
      ${weed(100,168,74)}${weed(254,166,60,'#8fd6a8')}
      <path d="M94 122q10-14 34-10 50-8 100 0 26-4 34 10 4 14-10 16-74 10-148 0-14-4-10-16z" fill="#f3a9c0"/><path d="M104 134q74 12 150 0-4 26-24 28H128q-18-4-24-28z" fill="#e28fae"/><g fill="#ffd0df"><circle cx="118" cy="126" r="3"/><circle cx="162" cy="130" r="4"/><circle cx="204" cy="127" r="3"/><circle cx="238" cy="130" r="4"/></g>
      <path d="M0 162q90-12 180-6t180-4v48H0z" fill="#ffe9c4"/><path d="M0 162q90-12 180-6t180-4v5q-90-2-180 4T0 168z" fill="#fff4dc"/>
      ${coral(18,150,1.100,'#ffb06b')}${coral(346,146,1.100,'#ff9dbd')}
      ${round.map((_,i)=>shell(b.x(i),91,.95*k,...tone[i%3])).join('')}
      ${round.map((w,i)=>item(i,pic(w,Math.min(24,a.s)),a.x(i),178,b.x(i),97)).join('')}
      ${round.map((_,i)=>`<g transform="translate(${b.x(i)} 112) scale(${k.toFixed(2)})"><path d="M-17-5q17 9 34 0-2 14-17 15T-17-5z" fill="${tone[i%3][0]}"/><path d="M-8 0l3 8M0 1v9M8 0l-3 8" stroke="${tone[i%3][1]}" stroke-width="1.600" stroke-linecap="round"/></g>`).join('')}
      <g class="tha"><g fill="none" stroke="#c9a9f2" stroke-width="7" stroke-linecap="round"><path d="M200 40q-18 2-22-12M204 44q-14 14-24 8M212 46q-4 14-12 18M222 46q2 14 12 16M230 44q12 10 22 4M234 38q16 0 18-14"/></g><g transform="translate(217 30) scale(.85)">${octoHead}</g>${heart(258,18,.7)}</g>
      ${child(o,-6,42,.32,helmet(160,130,136))}${sadCat(o,274,70,.34,hug)}
      ${bubbles([[96,60,4],[102,46,2.500],[262,62,3.500],[256,76,2.500],[176,70,3]])}`,'scene reef','Rạn san hô');
  },
  // Đồ trên sàn tàu được đưa vào ô cửa tròn, chiếc vòng cửa bung khỏi cổ bạn thú cưng
  submarine(round,o){
    const n=round.length, a=line(n,110,250), b=line(n,116,244), r=+Math.min(15,b.step/2-3.5).toFixed(1);
    const bolts=(cx,cy,q,c,z)=>Array.from({length:8},(_,i)=>`<circle cx="${(cx+q*Math.cos(i*Math.PI/4+.4)).toFixed(1)}" cy="${(cy+q*Math.sin(i*Math.PI/4+.4)).toFixed(1)}" r="${z}" fill="${c}"/>`).join('');
    const ring=`<g class="vong"><circle cx="110" cy="152" r="86" fill="none" stroke="#e0ab45" stroke-width="25"/><circle cx="110" cy="152" r="86" fill="none" stroke="#ffd86b" stroke-width="18"/>${bolts(110,152,86,'#fff2b8',5)}<path d="M8 126l-20-8M8 146l-22 2M212 126l20-8M212 146l22 2" stroke="#ff8fb5" stroke-width="6" stroke-linecap="round"/></g>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#a9dcd8"/><path d="M0 0h360v14H0z" fill="#7dbfbe"/><path d="M92 14v146M268 14v146" stroke="#93cdca" stroke-width="5"/><g fill="#7dbfbe">${[24,52,80,108,136].map(y=>`<circle cx="92" cy="${y}" r="1.800"/><circle cx="268" cy="${y}" r="1.800"/>`).join('')}</g>
      <path d="M0 22h70q10 0 10-10V0M360 24h-14q-10 0-10-10V0" fill="none" stroke="#ffb7cf" stroke-width="7"/>
      <path d="M0 158h360v42H0z" fill="#c9b7e8"/><path d="M0 158h360v5H0z" fill="#b39ddb"/><path d="M40 163l-14 37M130 163l-8 37M230 163l8 37M320 163l14 37" stroke="#b9a5e0" stroke-width="2"/>
      ${round.map((_,i)=>`<circle cx="${b.x(i)}" cy="52" r="${r+3}" fill="#e0ab45"/><circle cx="${b.x(i)}" cy="52" r="${r+1.500}" fill="#ffd86b"/><circle cx="${b.x(i)}" cy="52" r="${r-1.500}" fill="#7cc6e6"/><path d="M${b.x(i)-r*.6} ${52-r*.2}q1-${(r*.45).toFixed(1)} ${(r*.5).toFixed(1)}-${(r*.45).toFixed(1)}" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>`).join('')}
      <path d="M180 0v22" stroke="#ffb06b" stroke-width="9"/><path d="M166 22h28v7h-28z" fill="#ff8f5c"/>
      <path d="M108 94h144q8 0 9 8l5 48q0 8-8 8H102q-8 0-8-8l5-48q1-8 9-8z" fill="#ff9d94"/><path d="M108 94h144q8 0 9 8l1 10H98l1-10q1-8 9-8z" fill="#ffc0b8"/>
      <circle cx="122" cy="129" r="13" fill="#fff"/><path d="M114 134a9 9 0 0 1 16 0" fill="none" stroke="#8fd0c0" stroke-width="3"/><path d="M122 133l5-8" stroke="${C.ink}" stroke-width="2.200" stroke-linecap="round"/>
      <rect x="146" y="115" width="68" height="33" rx="7" fill="#57808f"/><circle cx="180" cy="131" r="12" fill="none" stroke="#8fe6c8" stroke-width="1.800"/><circle cx="180" cy="131" r="5" fill="none" stroke="#8fe6c8" stroke-width="1.500"/><path d="M180 131l9-8" stroke="#8fe6c8" stroke-width="2.200" stroke-linecap="round"/>${fish(159,133,.32,'#ffd86b','#ffb06b')}
      <path d="M228 140v-12M240 140v-18" stroke="#8a7a96" stroke-width="3" stroke-linecap="round"/><circle cx="228" cy="126" r="4.500" fill="#ffd86b"/><circle cx="240" cy="120" r="4.500" fill="#8fd0c0"/><path d="M222 144h24" stroke="#c96f66" stroke-width="3" stroke-linecap="round"/><g><circle cx="120" cy="103" r="3" fill="#8fd0c0"/><circle cx="132" cy="103" r="3" fill="#ffd86b"/><circle cx="144" cy="103" r="3" fill="#fff"/></g>
      <circle cx="314" cy="42" r="27" fill="#6bb3d3"/><circle cx="314" cy="42" r="30" fill="none" stroke="#7dbfbe" stroke-width="4" stroke-dasharray="4 5"/>
      <g>${fish(317,43,.8,'#ffb06b','#ff8f5c',-6)}</g><g class="cua"><circle cx="314" cy="42" r="27" fill="#c9f0ff" fill-opacity=".15"/><circle cx="314" cy="42" r="27" fill="none" stroke="#e0ab45" stroke-width="9"/><circle cx="314" cy="42" r="27" fill="none" stroke="#ffd86b" stroke-width="6"/>${bolts(314,42,27,'#fff2b8',1.700)}</g>
      ${child(o,-6,42)}${sadCat(o,276,78,.34,ring)}
      ${round.map((w,i)=>item(i,pic(w,Math.min(a.s,24)),a.x(i),179,b.x(i),52)).join('')}`,'scene submarine','Tàu ngầm');
  },
  // Đồ rơi trên phố được bày lên quầy vỏ sò, bạn thú cưng cởi được đuôi cá
  mermaid(round,o){
    const n=round.length, a=line(n,110,248), b=line(n,114,246), k=b.step/34, tone=[['#ffb7cf','#ff8fb5'],['#d9cffb','#b7a3ef'],['#ffe3a6','#f3bd62'],['#bfeadd','#86cdb8']];
    const scale=Array.from({length:4},(_,j)=>Array.from({length:7},(_,i)=>`M${40+i*22+(j%2)*11} ${262+j*15}q11 13 22 0`).join('')).join(''), u=nid();
    const body='M46 232q64 28 128 0 16 54-18 80-56 24-112 6-34-10-50-34 26 10 50 2-10-24 2-54z';
    const tail=`<g class="duoica"><path d="M2 292q-44 10-54-34 24-2 38 14-2-32 22-46 18 28 4 56z" fill="#c5b0f5"/><path d="M-2 286q-20-4-34-18M0 284q2-18 6-36" fill="none" stroke="#a78fe6" stroke-width="4" stroke-linecap="round"/><clipPath id="vay${u}"><path d="${body}"/></clipPath><path d="${body}" fill="#7fd3c4"/><path d="${scale}" fill="none" stroke="#5bb8a8" stroke-width="4" stroke-linecap="round" clip-path="url(#vay${u})"/><path d="M42 230q68 32 136 0l2 14q-70 32-140 0z" fill="#ffb7cf"/>${shell(110,254,1.300,'#ffe3a6','#f3bd62')}</g>`;
    const house=(x,y,s,c,d,w)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0v-34h44V0z" fill="${w}"/>${shell(0,-42,1.500,c,d)}<path d="M-6 0v-12a6 6 0 0 1 12 0V0z" fill="${d}"/></g>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#b9d8f7"/><path d="M-10 170a190 168 0 0 1 380 0z" fill="#e6eeff"/><path d="M-10 170a190 168 0 0 1 380 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M40 62q30-34 76-46" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      ${fish(26,22,.6,'#ffd86b','#f7b56b')}${fish(338,24,.6,'#ff9dbd','#ff7da3',8)}
      <g opacity=".55">${house(140,112,1,'#ffd0df','#ff9dbd','#fff4f8')}${house(216,112,1.050,'#bfeadd','#86cdb8','#f1fcf8')}</g>${house(290,138,1.150,'#d9cffb','#b7a3ef','#f7f2ff')}${house(76,138,1.150,'#ffe3a6','#f3bd62','#fffaf0')}
      <path d="M0 140q180-10 360 0v60H0z" fill="#ffe6d2"/><path d="M96 158q84-10 168 0 20 22 6 42H92q-14-20 4-42z" fill="#fff4e8"/>
      <path d="${Array.from({length:n+1},(_,i)=>`M${(b.x(0)+(i-.5)*b.step).toFixed(1)} 72v46`).join('')}" stroke="#ff9dbd" stroke-width="3" stroke-linecap="round"/>
      <path d="M94 118h172v30q0 5-5 5H99q-5 0-5-5z" fill="#ffc4d9"/><path d="M90 113h180v8H90z" fill="#fff"/><path d="M94 124${'q8.600 11 17.200 0'.repeat(10)}" fill="none" stroke="#ff9dbd" stroke-width="3"/>${[112,146,180,214,248].map((x,i)=>star(x,142,.45,['#fff','#ffe3a6'][i%2])).join('')}
      ${round.map((w,i)=>item(i,pic(w,Math.min(25,a.s)),a.x(i),179,b.x(i),100)).join('')}
      ${round.map((_,i)=>shell(b.x(i),74,.82*k,...tone[i%4])).join('')}
      ${child(o,-6,42)}${sadCat(o,280,74,.34,tail)}`,'scene mermaid','Phố tiên cá');
  },
  // Đồ dọc đường kho báu được kéo lên cờ, bạn thú cưng bật khỏi rương
  pirate(round,o){
    const n=round.length, a=line(n,110,238), b=line(n,116,240), w2=Math.min(30,b.step-2), dip=x=>+(177+8*Math.sin((x-92)/21)).toFixed(1);
    const tone=['#ffd0df','#d9f0ff','#fff0b8','#e2dafd','#d5f2dc'];
    const patch=`<g class="bit-mat"><path d="M36 112Q110 100 186 172" fill="none" stroke="#5a4668" stroke-width="6"/><path d="M118 124q26-8 46 8 4 34-20 38-28-6-26-46z" fill="#5a4668"/>${heart(142,148,.9,'#ff9dbd')}</g>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#d8f1fb"/><circle cx="24" cy="24" r="13" fill="#ffd86b"/>${cloud(120,24,.8)}${cloud(262,20,.7)}
      <path d="M0 92h360v40H0z" fill="#8fd6e6"/><path d="M0 92h360v4H0z" fill="#c4ecf6"/>${waves(100,108,3)}${waves(240,104,2)}
      <path d="M0 128q90-20 180-12t180-6v90H0z" fill="#ffe3b0"/><path d="M0 128q90-20 180-12t180-6v7q-90-4-180 5T0 136z" fill="#fff0cf"/>
      ${palm(338,92,2)}${palm(12,96,1.700)}
      <path d="M${Array.from({length:32},(_,i)=>`${94+i*5} ${dip(94+i*5)}`).join('L')}" fill="none" stroke="#e08a5c" stroke-width="3.500" stroke-dasharray="7 7" stroke-linecap="round"/><path d="M255 183l12 11M267 183l-12 11" stroke="#ff6b6b" stroke-width="4.500" stroke-linecap="round"/>
      ${crab(262,136,.55)}
      ${round.map((_,i)=>`<path d="M${b.x(i)-w2/2} 66v92" stroke="#c98a5f" stroke-width="3.500" stroke-linecap="round"/><circle cx="${b.x(i)-w2/2}" cy="64" r="3" fill="#ffd86b"/><path d="M${b.x(i)-w2/2} 70q${w2/4}-5 ${w2/2} 0t${w2/2} 0v28q-${w2/4} 5-${w2/2} 0t-${w2/2} 0z" fill="${tone[i%5]}"/>`).join('')}
      <g transform="translate(314 146)">${chestLid}</g><g class="bat">${sadCat(o,277,62,.34,patch)}</g><g transform="translate(314 148)">${chestBox}</g>
      ${star(270,150,.4,'#fff')}${star(356,158,.35,'#fff')}
      ${child(o,-6,42)}
      ${round.map((w,i)=>item(i,pic(w,Math.min(a.s,25)),a.x(i),dip(a.x(i)),b.x(i),84)).join('')}`,'scene pirate','Đảo cướp biển');
  },
  // Đồ trên bãi cát leo dần thang xoắn quanh hải đăng, đèn thôi quay cho bạn thú cưng hết chóng mặt
  lighthouse(round,o){
    const n=round.length, a=line(n,112,326,42), b=line(n,146,306,40), up=x=>+(160-(x-130)*.27).toFixed(1);
    const spin=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q4-5 8 0t-5 10q-13 0-13-12t16-13q17 2 16 19" fill="none" stroke="${c}" stroke-width="4.500" stroke-linecap="round"/>`;
    const dizzy=`<g class="xoay"><ellipse cx="110" cy="66" rx="92" ry="20" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 12" stroke-linecap="round"/><g class="lac">${star(22,62,1.900)}${star(110,46,1.700,'#ff9dbd')}${star(198,64,1.900,'#a693ea')}</g>${spin(8,120,1.300,'#a693ea')}${spin(214,120,1.300,'#ff8fb5')}</g>`;
    return svg(360,200,`
      <rect width="360" height="200" fill="#cfc6f3"/><path d="M0 70h360v80H0z" fill="#ffdcd8"/><path d="M0 40h360v40H0z" fill="#e6cdee"/>
      ${star(128,22,.35,'#fff')}${star(330,20,.4,'#fff')}${star(150,60,.25,'#fff')}${star(300,64,.25,'#fff')}${star(24,18,.35,'#fff')}${cloud(126,88,.7,'#fff4f6')}${cloud(330,100,.6,'#fff4f6')}
      <g class="den" fill="#fff3b0"><path d="M226 44L-10 4v96zM226 44L370 14v76z"/></g>
      <path d="M0 128h360v40H0z" fill="#9fcdee"/><path d="M0 128h360v4H0z" fill="#d6ecfa"/>${waves(96,146,2)}${waves(300,142,2)}
      <path d="M0 172q80-20 180-16t180-2v46H0z" fill="#ffe6bd"/><path d="M0 172q80-20 180-16t180-2v5q-90-2-180 2T0 178z" fill="#fff3d9"/>
      <path d="M182 92h88l12 80q-56 12-112 0z" fill="#fff"/><path d="M178.500 116h95l3 20h-101z" fill="#ff9d94"/><path d="M172.500 156h107l2.500 16q-56 12-112 0z" fill="#ff9d94"/><path d="M250 92h20l12 80q-12 4-24 5z" fill="#8a5a8a" opacity=".1"/>
      <path d="M216 176v-18a10 10 0 0 1 20 0v18z" fill="#a9705a"/>
      <path d="M190 20h72v74h-72z" fill="#fff6cf"/><path d="M190 20v74M208 20v74M244 20v74M262 20v74" stroke="#e0ab45" stroke-width="3"/><path d="M182 22q44-34 88 0z" fill="#ff7b74"/><circle cx="226" cy="3" r="4" fill="#ffd86b"/>
      ${sadCat(o,193,3,.3,dizzy)}
      <path d="M176 94h100v7H176z" fill="#ff7b74"/><path d="M180 84v10M194 84v10M208 84v10M244 84v10M258 84v10M272 84v10M178 84h96" stroke="#ff9d94" stroke-width="3" stroke-linecap="round"/>
      <path d="M122 ${up(122)+4}L322 ${up(322)+4}v10L122 ${up(122)+14}z" fill="#d99a72"/><path d="M122 ${up(122)+3}L322 ${up(322)+3}" stroke="#f3c9a4" stroke-width="5" stroke-linecap="round"/><path d="M322 ${up(322)+4}q14-6 -44-18" fill="none" stroke="#c08057" stroke-width="6" stroke-linecap="round"/><path d="${Array.from({length:14},(_,i)=>`M${130+i*14.500} ${(up(130+i*14.500)+6).toFixed(1)}v8`).join('')}" stroke="#b97b4e" stroke-width="2"/>
      ${child(o,-6,42)}
      ${round.map((w,i)=>item(i,pic(w,Math.min(26,b.step-1))+shine,a.x(i),184,b.x(i),up(b.x(i))-11)).join('')}`,'scene lighthouse','Hải đăng');
  }
};

// Chuyển động lúc gỡ xong rắc rối
export const css=`
.pond .be-sen{transition:transform 1.200s ease-in-out}.pond.saved .be-sen{transform:translate(16px,32px)}
.pond .ca{transition:transform 1s,opacity 1s}.pond.saved .ca{transform:translate(-30px,20px);opacity:0}
.fire .tut{transition:transform 1.100s cubic-bezier(.5,0,.8,1)}.fire.saved .tut{transform:translate(0,72px)}
.fire .run{transition:opacity .4s}.fire.saved .run{opacity:0}
.harbor .luoi{transition:transform 1s,opacity 1s}.harbor.saved .luoi{transform:translate(30px,-70px) rotate(14deg);opacity:0}
.reef .om{transition:transform 1s,opacity .8s}.reef.saved .om{transform:translate(-50px,-60px);opacity:0}
.reef .tha{transition:transform 1s,opacity 1s;transform:translate(40px,16px);opacity:0}.reef.saved .tha{transform:none;opacity:1}
.submarine .vong{transition:transform .9s,opacity .9s}.submarine.saved .vong{transform:translate(0,-90px);opacity:0}
.submarine .cua{transition:transform .9s .2s,opacity .7s .2s;transform:translate(0,40px);opacity:0}.submarine.saved .cua{transform:none;opacity:1}
.mermaid .duoica{transition:transform 1s,opacity 1s}.mermaid.saved .duoica{transform:translate(-90px,20px) rotate(-16deg);opacity:0}
.pirate .bat{transition:transform .8s cubic-bezier(.3,1.700,.6,1)}.pirate.saved .bat{transform:translate(0,-20px)}
.pirate .bit-mat{transition:transform .8s,opacity .8s}.pirate.saved .bit-mat{transform:translate(40px,-40px);opacity:0}
.lighthouse .den{transform-origin:226px 44px;animation:denquay 1.800s infinite alternate ease-in-out;transition:opacity 1s}
.lighthouse.saved .den{animation:none;opacity:.35}
.lighthouse .xoay{transition:opacity 1s}.lighthouse.saved .xoay{opacity:0}
.lighthouse .lac{animation:saolac .7s infinite alternate ease-in-out}.lighthouse.saved .lac{animation:none}
@keyframes denquay{from{transform:rotate(-9deg);opacity:.85}to{transform:rotate(9deg);opacity:.5}}
@keyframes saolac{from{transform:translate(-9px,3px)}to{transform:translate(9px,-3px)}}
@media (prefers-reduced-motion:reduce){.lighthouse .den,.lighthouse .lac{animation:none}}
`;

// Địa điểm trên bản đồ, khung 100 x 84
export const place={
  pond:`<ellipse cx="50" cy="76" rx="46" ry="8" fill="#a9dca0"/><ellipse cx="50" cy="60" rx="44" ry="20" fill="#8fcf90"/><ellipse cx="50" cy="59" rx="38" ry="16" fill="#9fdcec"/>${lily(34,60,.4)}${lotus(34,50,.95)}<g transform="translate(62 44)">${fish(0,0,.95,'#ffb06b','#ff8f5c',-38)}</g><path d="M46 62q8-5 16 0t14 0" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><path d="M70 66h26v7H70z" fill="#d99a72"/><path d="M76 72v9M90 72v9" stroke="#a9705a" stroke-width="4"/>`,
  fire:`<ellipse cx="50" cy="78" rx="44" ry="6" fill="#a9dca0"/><path d="M12 34h54v44H12z" fill="#fff0e0"/><path d="M8 36l31-20 31 20z" fill="#ff8a84"/><path d="M66 14h20v64H66z" fill="#ffb0a8"/><path d="M62 16l14-14 14 14z" fill="#ff7b74"/><circle cx="76" cy="28" r="6" fill="#ffd86b"/><path d="M76 24v4l3 2" fill="none" stroke="${C.ink}" stroke-width="1.600" stroke-linecap="round"/><path d="M18 78V52q0-6 6-6h30q6 0 6 6v26z" fill="#8a6a86"/><path d="M22 76V62q0-6 6-6h22q6 0 6 6v14z" fill="#ff7b74"/><path d="M27 66v-3q0-3 3-3h18q3 0 3 3v3z" fill="#d6f4ff"/><circle cx="28" cy="72" r="2.500" fill="#fff2b8"/><circle cx="50" cy="72" r="2.500" fill="#fff2b8"/><rect x="34" y="51" width="10" height="5" rx="2.500" fill="#8fc7f0"/><path d="M70 44h12M70 52h12M70 60h12M70 68h12M70 40v36M82 40v36" stroke="#fff" stroke-width="2.200"/>`,
  harbor:`<ellipse cx="50" cy="76" rx="46" ry="8" fill="#8fd6e6"/><path d="M48 4v50" stroke="#b97b4e" stroke-width="4" stroke-linecap="round"/><path d="M45 8Q20 26 14 48h31z" fill="#fff"/><path d="M45 24q-16 5-25 14l-4 7q14-4 29-4z" fill="#ffb7cf"/><path d="M52 14q20 14 26 34H52z" fill="#ffe08a"/><path d="M50 3l12 4-12 4z" fill="#ff6f9c"/><path d="M8 52h84q-4 20-16 24H26Q12 72 8 52z" fill="#ff9d94"/><path d="M8 52h84l-2 7H10z" fill="#fff"/>${eye(40,66,.6)}${eye(56,66,.6)}${smile(48,70,7)}<path d="M4 76${'q6-5 11.500 0'.repeat(8)}" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`,
  reef:`<ellipse cx="50" cy="78" rx="44" ry="6" fill="#ffe3b0"/>${coral(24,58,1.150,'#ff9dbd')}${coral(80,62,.95,'#ffb06b')}<g fill="none" stroke="#c9a9f2" stroke-width="7" stroke-linecap="round"><path d="M40 58q-12 14-20 12M46 62q-2 12-10 15M56 62q2 12 10 15M62 58q12 14 20 12"/></g><g transform="translate(51 44) scale(.92)">${octoHead}</g>${bubbles([[14,24,4],[20,13,2.500],[86,26,3.500]])}`,
  submarine:`<ellipse cx="50" cy="78" rx="42" ry="5" fill="#8fd6e6"/><path d="M52 22V8h12" fill="none" stroke="#8a7a96" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="65" cy="8" r="4" fill="#d6f4ff"/><path d="M36 34V24q0-4 4-4h20q4 0 4 4v10z" fill="#ff9d94"/><path d="M22 51L3 33q-3 18 0 36z" fill="#ff9d94"/><rect x="11" y="30" width="83" height="42" rx="21" fill="#ffd86b"/><path d="M12 60q38 10 78 0-6 12-18 12H29Q17 72 12 60z" fill="#f3bd62"/>${[30,51,72].map(x=>`<circle cx="${x}" cy="49" r="9" fill="#fff"/><circle cx="${x}" cy="49" r="6.500" fill="#7cc6e6"/><path d="M${x-3} 48q0-3 3-3" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>`).join('')}${bubbles([[8,22,3.500],[16,13,2.500]])}`,
  mermaid:`<ellipse cx="50" cy="78" rx="44" ry="6" fill="#ffe3b0"/><path d="M12 78V50h24v28zM64 78V50h24v28z" fill="#f3eefc"/>${shell(24,42,.95,'#d9cffb','#b7a3ef')}${shell(76,42,.95,'#bfeadd','#86cdb8')}<path d="M30 78V42h40v36z" fill="#fff4f8"/>${shell(50,32,1.350)}<path d="M42 78V64a8 8 0 0 1 16 0v14z" fill="#ff8fb5"/><g fill="#ffe08a"><circle cx="37" cy="56" r="3.500"/><circle cx="63" cy="56" r="3.500"/><circle cx="21" cy="62" r="3.500"/><circle cx="79" cy="62" r="3.500"/></g>${star(50,10,.45)}`,
  pirate:`<ellipse cx="50" cy="76" rx="46" ry="8" fill="#8fd6e6"/><path d="M8 76q8-18 42-18t42 18q-42 8-84 0z" fill="#ffe3b0"/>${palm(74,44,1.250)}<g transform="translate(42 50) scale(.66)">${chestLid}</g><g transform="translate(42 50) scale(.66)">${chestBox}</g><path d="M16 66V18" stroke="#c98a5f" stroke-width="3.500" stroke-linecap="round"/><path d="M17 18q9-5 16 0t14 0v18q-7 5-14 0t-16 0z" fill="#ff9dbd"/>${heart(32,28,.8,'#fff')}`,
  lighthouse:`<ellipse cx="50" cy="78" rx="44" ry="6" fill="#8fd6e6"/><path d="M50 18L2 6v24zM50 18L98 6v24z" fill="#fff3b0" opacity=".9"/><path d="M18 77q10-14 32-14t32 14q-32 6-64 0z" fill="#d8c4a8"/><path d="M38 28h24l7 44q-19 6-38 0z" fill="#fff"/><path d="M36.300 40h27.400l1.900 12H34.400zM32.600 62h34.800l1.600 10q-19 6-38 0z" fill="#ff8a84"/><path d="M40 10h20v16H40z" fill="#ffe08a"/><path d="M36 11q14-16 28 0z" fill="#ff7b74"/><path d="M33 25h34v5H33z" fill="#ff7b74"/><path d="M45 74v-7a5 5 0 0 1 10 0v7z" fill="#a9705a"/>`
};
// Đồ trang trí rải trên bản đồ: đèn đường có hoa cho phố, san hô cho biển
export const decos={
  pho:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="19" rx="17" ry="4" fill="#8a7a96" opacity=".25"/><path d="M0 18v-38" stroke="#8a7ab5" stroke-width="4" stroke-linecap="round"/><path d="M-7 19q7-8 14 0z" fill="#8a7ab5"/><circle cy="-27" r="13" fill="#fff3b0" opacity=".6"/><path d="M-6-33H6l-2 14h-8z" fill="#ffe08a"/><path d="M-8-33q8-9 16 0z" fill="#8a7ab5"/><path d="M-13-8h26" stroke="#8a7ab5" stroke-width="2.500" stroke-linecap="round"/>${flower(-13,-2,.6)}${flower(13,-2,.6,'#ffb06b')}<g fill="#7cc48a"><circle cx="-10" cy="15" r="6"/><circle cx="10" cy="15" r="6"/></g>${flower(-10,13,.4,'#fff')}${flower(10,13,.4)}</g>`,
  sea:(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="17" rx="22" ry="5" fill="#ffe3b0"/>${coral(-4,2,.95)}${coral(12,8,.6,'#ffb06b')}${shell(-14,14,.4,'#d9cffb','#b7a3ef')}</g>`
};
