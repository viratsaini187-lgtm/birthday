const $=id=>document.getElementById(id);
const COLORS=['#ff5a8a','#ffb703','#7c3aed','#06b6d4','#22c55e','#f472b6','#3b82f6'];
function floatText(x,y,txt,cls){cls=cls||'burst';const s=document.createElement('span');s.className=cls;s.textContent=txt;s.style.left=Math.round(x)+'px';s.style.top=Math.round(y)+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),950);}
const bg=document.querySelector('.bg');
for(let i=0;i<18;i++){const b=document.createElement('div');b.className='bubble';const s=10+Math.random()*28;b.style.width=b.style.height=s+'px';b.style.left=Math.random()*100+'%';b.style.bottom='-40px';b.style.animationDuration=(9+Math.random()*10)+'s';b.style.animationDelay=(-Math.random()*10)+'s';bg.appendChild(b);}
$('date').textContent=new Date().toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'});
const title=$('title');title.innerHTML=[...title.textContent].map(c=>c===' '?'&nbsp;':'<span class=tletter style="display:inline-block;transition:.2s">'+c+'</span>').join('');
title.querySelectorAll('.tletter').forEach(l=>{l.onmouseenter=()=>{l.style.transform='translateY(-10px) scale(1.15) rotate(-4deg)';setTimeout(()=>l.style.transform='',350);};});
let lastSpark=0;document.addEventListener('pointerdown',e=>{const n=Date.now();if(n-lastSpark<120)return;lastSpark=n;floatText(e.clientX-8,e.clientY-10,['✨','⭐','💫','🎈'][Math.random()*4|0],'sparkle');});
const canvas=$('confetti'),ctx=canvas.getContext('2d');let parts=[],raf;
function resize(){canvas.width=innerWidth;canvas.height=innerHeight}addEventListener('resize',resize);resize();
function launchConfetti(n,ox,oy){n=n||160;for(let i=0;i<n;i++)parts.push({x:(ox==null?Math.random()*canvas.width:ox),y:(oy==null?-20-Math.random()*canvas.height*.3:oy),w:6+Math.random()*8,h:8+Math.random()*10,vy:2+Math.random()*3.5,vx:-1.5+Math.random()*3,r:Math.random()*Math.PI,vr:-.1+Math.random()*.2,c:COLORS[i%COLORS.length]});if(!raf)tick();}
function tick(){ctx.clearRect(0,0,canvas.width,canvas.height);parts=parts.filter(p=>p.y<canvas.height+30);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();});if(parts.length)raf=requestAnimationFrame(tick);else{raf=null;ctx.clearRect(0,0,canvas.width,canvas.height)}}
function fireworks(){let b=0;const iv=setInterval(()=>{launchConfetti(70,Math.random()*canvas.width,Math.random()*canvas.height*.45);b++;if(b>=6)clearInterval(iv);},380);}
let audioCtx=null,playing=false,timers=[];
const NOTES={G4:392,A4:440,B4:493.81,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99};
const MELODY=[['G4',.75],['G4',.25],['A4',1],['G4',1],['C5',1],['B4',2],['G4',.75],['G4',.25],['A4',1],['G4',1],['D5',1],['C5',2],['G4',.75],['G4',.25],['G5',1],['E5',1],['C5',1],['B4',1],['A4',2],['F5',.75],['F5',.25],['E5',1],['C5',1],['D5',1],['C5',2]];
function toggleMusic(){const btn=$('audioBtn');if(playing){playing=false;timers.forEach(clearTimeout);timers=[];btn.classList.remove('playing');return;}if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();audioCtx.resume();playing=true;btn.classList.add('playing');let t=audioCtx.currentTime+.1;MELODY.forEach(pair=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='triangle';o.frequency.value=NOTES[pair[0]];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+pair[1]*.45);o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+pair[1]*.5);t+=pair[1]*.5;});timers.push(setTimeout(()=>{playing=false;btn.classList.remove('playing');},(t-audioCtx.currentTime)*1000+400));}
$('audioBtn').onclick=toggleMusic;
function popSound(){try{if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='square';o.frequency.setValueAtTime(700,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(80,audioCtx.currentTime+.1);g.gain.setValueAtTime(.15,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.12);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.13);}catch(e){}}
let blown=0;const candles=[...document.querySelectorAll('.candle')];
function blowCandle(c){if(c.classList.contains('out'))return;c.classList.add('out');blown++;const r=c.getBoundingClientRect();floatText(r.left+10,r.top-20,'💨');if(blown===candles.length)celebrate();}
candles.forEach(c=>c.onclick=()=>blowCandle(c));
function celebrate(){$('wishSection').hidden=false;$('blowHint').textContent='🎉 Your wish is on its way, Yashu!';$('relightBtn').classList.remove('hidden');launchConfetti(240);fireworks();if(!playing)toggleMusic();}
$('wishBtn').onclick=()=>candles.forEach((c,i)=>setTimeout(()=>blowCandle(c),i*180));
$('relightBtn').onclick=()=>{candles.forEach(c=>c.classList.remove('out'));blown=0;$('wishSection').hidden=true;$('relightBtn').classList.add('hidden');$('blowHint').textContent='👉 Tap each candle — or blow into your mic!';};
if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){navigator.mediaDevices.getUserMedia({audio:true}).then(stream=>{const ac=new(window.AudioContext||window.webkitAudioContext)(),src=ac.createMediaStreamSource(stream),an=ac.createAnalyser();an.fftSize=512;src.connect(an);const data=new Uint8Array(an.frequencyBinCount);let cool=0;(function loop(){an.getByteFrequencyData(data);let sum=0;data.forEach(v=>sum+=v);const avg=sum/data.length;if(avg>55&&blown<candles.length&&Date.now()-cool>700){cool=Date.now();blowCandle(candles[blown]);}requestAnimationFrame(loop);})();}).catch(()=>{});}
const BCOL=['#f87171','#60a5fa','#fbbf24','#34d399','#a78bfa','#f472b6','#fb923c','#2dd4bf'];
const BFACES=['😀','😎','🥳','😜','🤩','😺','🦊','🐼'];
let popped=0;
function spawnBalloons(){const yard=$('balloonYard');yard.innerHTML='';popped=0;$('score').textContent='Balloons popped: 0 / 8';$('secretMsg').hidden=true;$('resetBalloons').classList.add('hidden');const spots=[[8,14],[30,8],[52,16],[74,10],[16,55],[44,58],[68,54],[86,60]];BCOL.forEach((col,i)=>{const b=document.createElement('div');b.className='balloon';b.style.background=col;b.style.left=spots[i][0]+'%';b.style.top=spots[i][1]+'%';b.style.animationDelay=(i*.25)+'s';b.textContent=BFACES[i];b.onclick=e=>{if(b.classList.contains('popped'))return;b.classList.add('popped');popSound();popped++;$('score').textContent='Balloons popped: '+popped+' / 8';floatText(e.clientX-14,e.clientY-10,'💥');launchConfetti(18,e.clientX,e.clientY);if(popped===8){$('secretMsg').hidden=false;$('secretMsg').textContent="🏆 You did it, Yashu! Secret: you are officially the world's best little brother. Title defended. 💙";$('resetBalloons').classList.remove('hidden');launchConfetti(200);}};yard.appendChild(b);});}
spawnBalloons();$('resetBalloons').onclick=spawnBalloons;
const REASONS=[['😄','Your laugh can fix almost any bad day.'],['🤝','You always show up for the people you love.'],['🎮','Every game with you is an adventure (I still beat you though 😉).'],['🌟','You dream big and chase it without fear.'],['💙','You are simply, genuinely one of the best humans I know.'],['🍕','You share your snacks. That deserves a medal.'],['😴','Even your sleepy, grumpy morning face is cute.'],['👑',"Because you're MY little brother — and that's the best reason of all."]];
let rIdx=-1;const dotsEl=$('reasonDots');REASONS.forEach(()=>{const d=document.createElement('span');dotsEl.appendChild(d);});
function showReason(dir){dir=dir||1;rIdx=(rIdx+dir+REASONS.length)%REASONS.length;const card=$('reasonCard');card.classList.remove('flip');void card.offsetWidth;card.classList.add('flip');$('reasonEmoji').textContent=REASONS[rIdx][0];$('reasonText').textContent=REASONS[rIdx][1];[...dotsEl.children].forEach((d,i)=>d.classList.toggle('on',i===rIdx));}
$('reasonCard').onclick=()=>showReason(1);
$('reasonCard').onkeydown=e=>{if(e.key==='Enter'||e.key===' ')showReason(1);};
$('nextReason').onclick=()=>showReason(1);$('prevReason').onclick=()=>showReason(-1);
showReason(1);let autoFlip=setInterval(()=>showReason(1),5000);
['reasonCard','nextReason','prevReason'].forEach(id=>$(id).addEventListener('pointerdown',()=>{clearInterval(autoFlip);autoFlip=setInterval(()=>showReason(1),5000);}));
const env=$('envelope');function openLetter(){if(env.classList.contains('open'))return;env.classList.add('open');const l=$('letter');l.classList.remove('hidden');launchConfetti(60);setTimeout(()=>l.scrollIntoView({behavior:'smooth',block:'center'}),250);}
env.onclick=openLetter;env.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')openLetter();};
let love=0,loveDone=false;
$('meterBtn').onclick=e=>{if(loveDone){love=0;loveDone=false;}love=Math.min(100,love+(love<50?4:love<90?2:1));$('meterFill').style.width=love+'%';let lab='Tap to fill it up!';if(love>=100)lab='MAXIMUM LITTLE-BROTHER LOVE! 💙🎉';else if(love>=99)lab='So close… keep tapping!';else if(love>=75)lab='Almost max love! 💖';else if(love>=50)lab='Halfway to the moon! 🌙';else if(love>=25)lab='Warming up… 💗';$('meterLabel').textContent='💖 '+love+'% — '+lab;floatText(e.clientX-10,e.clientY-14,'💖');if(love>=100&&!loveDone){loveDone=true;fireworks();launchConfetti(200);}};
const gift=$('gift');function openGift(){if(gift.classList.contains('open'))return;gift.classList.add('open');$('giftReveal').hidden=false;launchConfetti(130);}
gift.onclick=openGift;gift.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')openGift();};
$('closeGift').onclick=()=>{$('giftReveal').hidden=true;gift.classList.remove('open');};
$('playConfetti').onclick=()=>launchConfetti(200);
$('fireworksBtn').onclick=()=>fireworks();
setTimeout(()=>launchConfetti(90),600);

/* ---------- 🎉 Celebration upgrade ---------- */
const PARTY_EMOJIS=['🎉','🎂','🎈','🎁','🥳','⭐','💖','🍰','🎊','🧁'];
let partyOn=false,partyTimers=[];
function emojiRain(count){
  count=count||36;
  for(let i=0;i<count;i++){
    const s=document.createElement('span');s.className='emoji-drop';
    s.textContent=PARTY_EMOJIS[Math.random()*PARTY_EMOJIS.length|0];
    s.style.left=(Math.random()*96)+'vw';
    s.style.fontSize=(20+Math.random()*24)+'px';
    s.style.animationDuration=(2.6+Math.random()*2.2)+'s';
    s.style.animationDelay=(Math.random()*1.4)+'s';
    document.body.appendChild(s);setTimeout(()=>s.remove(),6500);
  }
}
function confettiCannons(){
  const flash=document.createElement('div');flash.className='cannon-flash';document.body.appendChild(flash);setTimeout(()=>flash.remove(),400);
  launchConfetti(120,20,canvas.height*.85);
  launchConfetti(120,canvas.width*.3,canvas.height*.85);
  launchConfetti(120,canvas.width*.7,canvas.height*.85);
  launchConfetti(120,canvas.width-20,canvas.height*.85);
  playPopBurst();
}
function playPopBurst(){
  try{
    if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();
    [0,.12,.24,.36].forEach(d=>{
      const t=audioCtx.currentTime+d,o=audioCtx.createOscillator(),g=audioCtx.createGain();
      o.type='square';o.frequency.setValueAtTime(900,t);o.frequency.exponentialRampToValueAtTime(120,t+.12);
      g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);
      o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+.15);
    });
  }catch(e){}
}
function megaFireworks(){
  let bursts=0;
  const iv=setInterval(()=>{
    launchConfetti(90,Math.random()*canvas.width,Math.random()*canvas.height*.45);
    playPopBurst();bursts++;
    if(bursts>=10)clearInterval(iv);
  },450);
}
function discoDots(){
  for(let i=0;i<26;i++){
    const d=document.createElement('div');d.className='disco-dot';
    d.style.background=COLORS[Math.random()*COLORS.length|0];
    d.style.left=(Math.random()*98)+'vw';d.style.top=(Math.random()*92)+'vh';
    d.style.animationDelay=(Math.random()*1.5)+'s';
    document.body.appendChild(d);setTimeout(()=>d.remove(),5000);
  }
}
function setPartyStatus(txt){const el=$('partyStatus');if(el)el.textContent=txt;}
function toggleParty(){
  const btn=$('partyBtn');
  partyOn=!partyOn;
  document.body.classList.toggle('party-on',partyOn);
  btn.classList.toggle('on',partyOn);
  btn.textContent=partyOn?'🪩 STOP THE PARTY':'🪩 PARTY MODE';
  if(partyOn){
    setPartyStatus('🎉 PARTY MODE ON — go Yashu, go! 🎉');
    confettiCannons();emojiRain(30);megaFireworks();discoDots();
    if(!playing)toggleMusic();
    partyTimers.push(setInterval(()=>confettiCannons(),4200));
    partyTimers.push(setInterval(()=>emojiRain(24),5200));
    partyTimers.push(setInterval(()=>{launchConfetti(80,Math.random()*canvas.width,Math.random()*canvas.height*.4);},2600));
    partyTimers.push(setInterval(()=>discoDots(),3800));
  }else{
    partyTimers.forEach(clearInterval);partyTimers=[];
    setPartyStatus('Party paused 😴 — tap PARTY MODE to restart it!');
  }
}
const pb=$('partyBtn');if(pb)pb.onclick=toggleParty;
const cb=$('cannonBtn');if(cb)cb.onclick=()=>{confettiCannons();setPartyStatus('💥 Cannons fired! 💥');};
const er=$('emojiRainBtn');if(er)er.onclick=()=>{emojiRain(40);setPartyStatus('🌧️ It\u2019s raining emojis! 🌧️');};
const mf=$('megaFireworksBtn');if(mf)mf.onclick=()=>{megaFireworks();setPartyStatus('🎆 Happy Birthday Yashu! 🎆');};
// longer welcome celebration
setTimeout(()=>{launchConfetti(120);},700);
setTimeout(()=>{emojiRain(18);},1400);
