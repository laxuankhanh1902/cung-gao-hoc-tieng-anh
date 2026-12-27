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
  meow:()=>{tone(620,0,.16,{type:'triangle',vol:.1,to:980}); tone(980,.13,.38,{type:'triangle',vol:.12,to:460})},
  sparkle:()=>tune([1568,2093,1760,2349,2637,3136],.07,.4,{vol:.08})
};

// Gọi từ một cú chạm đầu tiên, vì điện thoại chỉ cho phát tiếng sau khi người chơi chạm.
export function unlockSfx(){
  try{ctx??=new (window.AudioContext||window.webkitAudioContext)(); ctx.resume()}catch{ctx=null}
}
export function unlock(){
  unlockSfx(); say("Hello! Let's play!");
}
export const setSfx=on=>{sfxOn=on};
export function play(name,arg){
  if(!ctx||!sfxOn) return;
  try{if(ctx.state!=='running') ctx.resume(); effects[name](arg)}catch{}
}

// Giọng đọc thu sẵn trong audio/, tên file lấy từ câu: "Touch your nose!" -> touch-your-nose.mp3
const file=text=>'audio/'+text.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')+'.mp3';
let queue=[];
const next=()=>{const t=queue.shift(); if(!t) return; el.src=file(t); el.play().catch(e=>{if(e.name!=='AbortError') robot(t)})};
el.addEventListener('ended',next);

// Đọc một câu, hoặc lần lượt nhiều câu.
export function say(...texts){hush(); queue=texts; next()}
export const hush=()=>{queue=[]; el.pause(); try{speechSynthesis.cancel()}catch{}};
export const preload=texts=>texts.forEach(t=>fetch(file(t)).catch(()=>{}));

// Thiếu file thu sẵn thì dùng tạm giọng của máy.
function robot(text){
  try{const u=new SpeechSynthesisUtterance(text); u.lang='en-US'; u.rate=.85; speechSynthesis.speak(u)}catch{}
}

// Mèo nói tiếng Việt bằng giọng của máy, nâng cao độ cho ra giọng mèo con. Máy không có giọng Việt thì chỉ kêu.
export function sayVi(text){
  try{
    const v=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang)); if(!v) return;
    hush(); const u=new SpeechSynthesisUtterance(text); u.voice=v; u.lang=v.lang; u.pitch=1.8; u.rate=1.05; speechSynthesis.speak(u);
  }catch{}
}
