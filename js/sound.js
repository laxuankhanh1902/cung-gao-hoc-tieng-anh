// Âm thanh hiệu ứng tạo bằng Web Audio, phát âm bằng các file thu sẵn.
let ctx=null, sfxOn=true;
const el=new Audio(); // dùng chung một thẻ, vì iPhone chỉ mở khóa thẻ đã phát sau cú chạm đầu tiên

const tone=(f,at,len,{type='sine',vol=.16,to=f}={})=>{
  const t=ctx.currentTime+at, o=ctx.createOscillator(), g=ctx.createGain();
  o.type=type; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.015); g.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+len+.02);
};
const tune=(notes,gap,len,opt)=>notes.forEach((f,i)=>tone(f,i*gap,len,opt));

const effects={
  right:()=>tune([1047,1568],.09,.35,{type:'triangle'}),
  combo:()=>tune([784,988,1175,1568,1976],.08,.35,{type:'triangle'}),
  wrong:()=>tone(260,0,.22,{vol:.09,to:190}),
  pop:(n=0)=>tone(520*2**(Math.min(n,12)/12),0,.12,{vol:.14,to:900*2**(Math.min(n,12)/12)}),
  step:()=>tone(330,0,.07,{vol:.05,to:240}),
  flip:()=>tone(600,0,.12,{vol:.08,to:1000}),
  win:()=>{tune([523,659,784,1047,784,1047,1319],.13,.4,{type:'triangle'}); tune([262,330,392],.39,.7,{vol:.08})},
  nope:()=>{tone(700,0,.14,{type:'triangle',vol:.1,to:560}); tone(560,.2,.14,{type:'triangle',vol:.1,to:700}); tone(700,.4,.3,{type:'triangle',vol:.1,to:380})},
  scratch:()=>[0,.09,.18].forEach(t=>tone(2400,t,.09,{type:'triangle',vol:.1,to:900})),
  slap:()=>{tone(240,0,.12,{type:'triangle',vol:.3,to:70}); tone(1500,0,.05,{vol:.12,to:400})},
  butt:()=>{tone(150,0,.16,{vol:.3,to:420}); tone(420,.15,.3,{type:'triangle',vol:.14,to:160})},
  tail:()=>{tone(500,0,.14,{type:'triangle',vol:.12,to:1900}); tone(300,.13,.12,{type:'triangle',vol:.26,to:80})},
  toot:()=>{tone(130,0,.16,{type:'sawtooth',vol:.12,to:95}); tone(105,.15,.2,{type:'sawtooth',vol:.14,to:150}); tone(140,.34,.3,{type:'sawtooth',vol:.12,to:60})},
  bite:()=>{[0,.2,.4].forEach(t=>{tone(900,t,.05,{type:'triangle',vol:.2,to:160}); tone(300,t+.05,.05,{type:'triangle',vol:.16,to:90})}); tone(150,.72,.26,{type:'sawtooth',vol:.08,to:85})},
  whee:()=>tone(420,0,.45,{type:'triangle',vol:.1,to:1500}),
  drop:()=>tone(900,0,.4,{type:'triangle',vol:.1,to:180}),
  woof:()=>[0,.2].forEach(t=>{tone(430,t,.05,{type:'triangle',vol:.14,to:560}); tone(560,t+.04,.12,{type:'triangle',vol:.2,to:210})}),
  meow:()=>{tone(620,0,.16,{type:'triangle',vol:.1,to:980}); tone(980,.13,.38,{type:'triangle',vol:.12,to:460})},
  sparkle:()=>tune([1568,2093,1760,2349,2637,3136],.07,.4,{vol:.08})
};

// Gọi từ một cú chạm đầu tiên, vì điện thoại chỉ cho phát tiếng sau khi người chơi chạm.
export function unlockSfx(){
  try{ctx??=new (window.AudioContext||window.webkitAudioContext)(); ctx.resume()}catch{ctx=null}
}
export function unlock(){
  unlockSfx(); try{speechSynthesis.speak(new SpeechSynthesisUtterance(''))}catch{} // iPhone cần một lần gọi từ cú chạm
  say("Hello! Let's play!");
}
export const setSfx=on=>{sfxOn=on};
export function play(name,arg){
  if(!ctx||!sfxOn) return;
  try{if(ctx.state!=='running') ctx.resume(); effects[name](arg)}catch{}
}

el.defaultPlaybackRate=el.playbackRate=.92; // đọc chậm hơn bản thu một chút cho bé dễ nghe, muốn nhanh hơn thì tăng số này
// Giọng đọc thu sẵn trong audio/, tên file lấy từ câu: "Touch your nose!" -> touch-your-nose.mp3
const file=text=>'audio/'+text.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')+'.mp3';
let queue=[], turn=0;
const next=()=>{
  const t=queue.shift(); if(!t) return;
  if(t.vi) return speakVi(t.vi,1.05,t.rate??.85,next);
  if(t.sum) return playSum(t.sum);
  el.src=file(t); el.play().catch(e=>{if(e.name!=='AbortError') robot(t)});
};
el.addEventListener('ended',next);

// Câu toán gồm nhiều cụm thu sẵn trong audio/toan/ (xem phrases trong mathkit.js). Nối thành một đoạn rồi mới phát, để không khựng khi đổi file.
const HZ=24000, PAUSE={mid:.03,end:.22}, clips=new Map();
const sumFile=p=>file(p.text).replace('audio/','audio/toan/'+(p.mid?'m-':''));
const load=url=>{
  if(!clips.has(url)) clips.set(url,fetch(url).then(r=>{if(!r.ok) throw Error(url); return r.arrayBuffer()})
    .then(b=>new OfflineAudioContext(1,1,HZ).decodeAudioData(b)).then(b=>{ // bỏ khoảng lặng mà mp3 tự thêm ở hai đầu
      const x=b.getChannelData(0); let i=0, j=x.length; while(i<j&&Math.abs(x[i])<.004) i++; while(j>i&&Math.abs(x[j-1])<.004) j--; return x.slice(i,j)}).catch(e=>{clips.delete(url); throw e}));
  return clips.get(url);
};
export const warm=parts=>parts.forEach(p=>load(sumFile(p)).catch(()=>{}));
function wav(list,parts){
  const gaps=parts.map((p,i)=>i<parts.length-1?Math.round(HZ*(p.mid?PAUSE.mid:PAUSE.end)):Math.round(HZ*.05));
  const n=list.reduce((s,x,i)=>s+x.length+gaps[i],0), v=new DataView(new ArrayBuffer(44+n*2)), str=(at,s)=>[...s].forEach((c,i)=>v.setUint8(at+i,c.charCodeAt(0)));
  str(0,'RIFF'); v.setUint32(4,36+n*2,true); str(8,'WAVEfmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,HZ,true); v.setUint32(28,HZ*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); str(36,'data'); v.setUint32(40,n*2,true);
  let at=44; list.forEach((x,i)=>{for(const s of x){v.setInt16(at,Math.max(-1,Math.min(1,s))*32767,true); at+=2} at+=gaps[i]*2});
  return new Blob([v],{type:'audio/wav'});
}
let last='';
async function playSum(parts){
  const mine=turn;
  try{
    const blob=wav(await Promise.all(parts.map(p=>load(sumFile(p)))),parts); if(mine!==turn) return;
    URL.revokeObjectURL(last); el.src=last=URL.createObjectURL(blob); el.playbackRate=1; await el.play();
  }catch(e){if(mine===turn&&e.name!=='AbortError') robot(parts.map(p=>p.text).join(' '))}
}

// Đọc lần lượt nhiều câu: chuỗi là tiếng Anh thu sẵn, {vi:'...'} là tiếng Việt, {sum:[cụm]} là câu toán.
export function say(...texts){hush(); queue=texts; next()}
export const hush=()=>{queue=[]; turn++; el.pause(); try{speechSynthesis.cancel()}catch{}};
export const preload=texts=>texts.forEach(t=>fetch(file(t)).catch(()=>{}));

// Thiếu file thu sẵn thì dùng tạm giọng của máy.
function robot(text){
  try{const u=new SpeechSynthesisUtterance(text); u.lang='en-US'; u.rate=.8; speechSynthesis.speak(u)}catch{}
}

// Tiếng Việt dùng giọng của máy. Máy không có giọng Việt thì bỏ qua, đọc tiếp câu sau.
function speakVi(text,pitch,rate,then=()=>{}){
  const mine=turn; let over=false; const go=()=>{if(!over&&mine===turn){over=true; then()}};
  try{
    const v=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang)); if(!v) return go();
    const u=new SpeechSynthesisUtterance(text); u.voice=v; u.lang=v.lang; u.pitch=pitch; u.rate=rate; u.onend=u.onerror=go;
    speechSynthesis.speak(u); setTimeout(go,1500+text.length*170); // phòng khi máy không báo đã đọc xong
  }catch{go()}
}
export const sayVi=text=>{hush(); speakVi(text,1.1,.88)}; // giọng thú: cao hơn một chút thôi, kẻo nghe the thé
