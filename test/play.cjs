// Bot chơi thử mọi nhiệm vụ trên Chrome thật, từng nhóm bản đồ một. Các bản đồ đứng trước được đánh dấu đã xong.
// Dùng: node test/play.cjs <link game> <rộng>x<cao> <gao|bap> [thư mục ảnh hoặc -] [bản đồ,bản đồ...]
// Cần Playwright: đặt PLAYWRIGHT=<đường dẫn tới node_modules/playwright> nếu chưa cài.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const [,,url,size,kid,dir,only]=process.argv, shots=dir&&dir!=='-'?dir:null, want=only?.split(','), [width,height]=size.split('x').map(Number);
(async()=>{
  const browser=await chromium.launch({channel:'chrome'}), page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
  const errors=new Set(); page.on('pageerror',e=>errors.add('JS: '+(e.stack??e.message).split('\n').slice(0,3).join(' ').slice(0,300))); page.on('response',r=>{if(r.status()>=400) errors.add(r.status()+' '+decodeURIComponent(r.url().split('/').slice(-2).join('/')))});
  // Tăng tốc đồng hồ của trang để chơi hết các nhiệm vụ trong khoảng một phút
  await page.addInitScript(()=>{const st=setTimeout, t0=performance.now(), now=performance.now.bind(performance); window.setTimeout=(f,ms,...a)=>st(f,ms/25,...a); performance.now=()=>t0+(now()-t0)*25; HTMLMediaElement.prototype.play=async()=>{}; speechSynthesis.speak=()=>{}});
  if(want){
    await page.route('**/*',r=>r.fulfill({contentType:'text/html',body:''}),{times:1}); await page.goto(url);
    await page.unrouteAll(); await page.evaluate(async([kid,first,base])=>{
      const {MAPS,TOPICS}=await import(new URL('js/words.js',base)), done=[];
      for(const p of MAPS.slice(0,MAPS.findIndex(m=>m.id===first)).flatMap(m=>m.places)) TOPICS.find(t=>t.id===p.topic?.[kid])?.missions.forEach((_,i)=>done.push(TOPICS.find(t=>t.id===p.topic[kid]).id+'-'+i));
      localStorage.setItem('hoc-tap-v2',JSON.stringify({v:2,sfx:false,kids:{[kid]:{done,pate:5}}}));
    },[kid,want[0],url]);
  }
  await page.goto(url);
  const shot=n=>shots&&page.screenshot({path:`${shots}/${kid}-${size}-${n}.png`});
  await page.waitForSelector('.who'); await shot('0-chon'); await page.click('.who.'+kid); await page.waitForSelector('.spot');
  const out=await page.evaluate(async([kid,want])=>{
    const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)], wait=ms=>new Promise(r=>setTimeout(r,ms));
    const until=async(f,what)=>{for(let i=0;i<1500;i++){const v=f(); if(v) return v; await wait(60)} throw Error('đứng ở: '+what+' @'+q('#app').className)};
    const {peek}=await import(new URL('js/app.js',location.href)), issues=new Set(), report=[];
    const fit=n=>{for(const e of qa('#app button,#app .q,#app .talk,#app .card,#app .bubble,#app h2,.slots,.stage,.choose')){
      if(e.closest('.rail,.tabs,.maps')) continue; const r=e.getBoundingClientRect();
      if(r.width&&(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)) issues.add(`${n}: ${e.className||e.tagName} [${[r.left,r.top,r.right,r.bottom].map(Math.round)}]`)}
      for(const e of qa('.opts button')) if(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2) issues.add(`${n}: chữ tràn nút "${e.textContent.slice(0,24)}"`)};
    const maps=qa('.maps [data-m]').map(b=>b.dataset.m).filter(id=>!want||want.includes(id));
    for(const id of maps){
      if(q(`.maps [data-m="${id}"]`).getAttribute('aria-pressed')!=='true') q(`.maps [data-m="${id}"]`).click(); await wait(200); fit('bản đồ '+id);
      const spots=qa('.spot').length;
      for(let i=0;i<spots;i++){
        const name=qa('.spot b')[i].textContent.replace('\n',' ');
        let count=1;
        for(let m=0;m<count;m++){
          qa('.spot')[i].click(); await until(()=>q('.mission-btn'),name); count=qa('.mission-btn').length; fit('giao việc '+name);
          const b=qa('.mission-btn')[m], title=q('b',b).textContent; if(b.disabled){report.push(name+': chưa mở'); q('#back').click(); await until(()=>q('.spot'),'bản đồ'); break}
          b.click(); let asked=0, last=null;
          for(let n=0;n<2500&&!q('.party');n++){
            const now=peek();
            if(q('#next')){fit('thẻ '+title); q('#next').click()}
            else if(q('#go')) q('#go').click();
            else if(q('.opts')&&!q('.good')&&now!==last){await wait(450); fit('câu hỏi '+title); if(now.good<0) issues.add('không có đáp án: '+title); const bs=qa('.opts button'); asked++; last=now; (asked===2?bs[(now.good+1)%bs.length]:bs[now.good]).click()}
            else if(q('.opts')&&!q('.good')&&now.good>=0) qa('.opts button')[now.good].click(); // vừa cố ý sai, chọn lại cho đúng
            else if(q('.tiles')&&!q('.slots.full')&&now!==last){await wait(450); fit('ghép chữ '+title); last=now; asked++; for(const c of now.letters) qa('.tiles button').find(x=>!x.disabled&&x.textContent.toLowerCase()===c.toLowerCase()).click()}
            await wait(120);
          }
          await until(()=>q('.party'),title); fit('ăn mừng '+title); const pate=q('.won').textContent.trim(); q('.party .btn').click(); await wait(120);
          let gift='-'; if(q('.boxes')){q('.boxes button').click(); await until(()=>q('#use'),'quà'); gift=q('h2').textContent; q('#use').click(); await until(()=>q('.closet'),'phòng'); fit('phòng'); q('#out').click()}
          await until(()=>q('.spot'),'về bản đồ'); report.push(`${name} | ${title} | ${asked} câu | ${pate} | ${gift}`);
        }
      }
    }
    return {report,issues:[...issues]};
  },[kid,want]).catch(e=>({report:[],issues:['DỪNG '+e.message.split('\n')[0]]}));
  await shot('9-cuoi'); console.log(out.report.join('\n')); console.log('nhiệm vụ:',out.report.length,'| lỗi trang:',[...errors].slice(0,12),'| bố cục:',out.issues.length,out.issues.slice(0,14)); await browser.close();
})();
