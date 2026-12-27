const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// العد التنازلي
const newYear=new Date(2027,0,1);
function tick(){
  const s=Math.floor((newYear-Date.now())/1000);
  $('count').textContent=s>0?`فاضل على 2027: ${Math.floor(s/3600)} ساعة و${Math.floor(s/60)%60} دقيقة و${s%60} ثانية`:'2027 بدأت، وأول حاجة فيها كانت إنتي';
}
tick();setInterval(tick,1000);

// المزيكا: music/song.mp3 ولو مش موجود بيعزف We Wish You a Merry Christmas
const N={D:293.7,E:329.6,Fs:370,G:392,A:440,B:493.9,C:523.3};
const notes="D:1 G:1 G:.5 A:.5 G:.5 Fs:.5 E:1 E:1 E:1 A:1 A:.5 B:.5 A:.5 G:.5 Fs:1 D:1 D:1 B:1 B:.5 C:.5 B:.5 A:.5 G:1 E:1 D:.5 D:.5 E:1 A:1 Fs:1 G:2".split(' ').map(x=>x.split(':'));
let ac,timer,on=false,token=0;
function musicBox(){
  let t=ac.currentTime+.1;
  notes.forEach(([n,d])=>{
    const o=ac.createOscillator(),g=ac.createGain();
    o.frequency.value=N[n]*2;g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.9);
    o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1);t+=d*.42;
  });
  timer=setTimeout(musicBox,(t-ac.currentTime+1.5)*1000);
}
function sound(v){
  on=v;const mine=++token;
  $('mute').textContent=v?'وقّفي music':'شغّلي music';
  $('song').pause();clearTimeout(timer);if(ac){ac.close();ac=null}
  if(v)$('song').play().catch(()=>{if(mine===token){ac=new AudioContext();musicBox()}});
}
$('mute').onclick=()=>sound(!on);

// لو صورة مش موجودة تختفي
function drop(img){img.parentElement.remove();if(!document.querySelector('figure'))$('photos').remove()}
document.querySelectorAll('figure img').forEach(i=>{i.onerror=()=>drop(i);if(i.complete&&!i.naturalWidth)drop(i)});

$('openBtn').onclick=()=>{
  document.body.classList.add('open');$('mute').hidden=false;scrollTo(0,0);sound(true);boom(5);
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
};

// السما: تلج ونجوم وفايرووركس
const sky=$('sky'),x=sky.getContext('2d'),tree=$('tree'),tx=tree.getContext('2d');
const flakes=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.4+.6,v:Math.random()*.0012+.0004}));
let sparks=[];
function boom(n){
  if(calm)return;
  for(let k=0;k<n;k++)setTimeout(()=>{
    const cx=innerWidth*(.15+Math.random()*.7),cy=innerHeight*(.12+Math.random()*.4),h=Math.random()*360;
    for(let i=0;i<70;i++){const a=Math.random()*6.28,s=Math.random()*4+1;sparks.push({x:cx,y:cy,dx:Math.cos(a)*s,dy:Math.sin(a)*s,life:1,h})}
  },k*450);
}
$('fireBtn').onclick=()=>boom(9);
function fit(c){if(c.width!==c.clientWidth||c.height!==c.clientHeight){c.width=c.clientWidth;c.height=c.clientHeight}}
function frame(t){
  fit(sky);x.clearRect(0,0,sky.width,sky.height);x.fillStyle='#f5f7ffcc';
  flakes.forEach(f=>{if(!calm)f.y=(f.y+f.v)%1;x.beginPath();x.arc(f.x*sky.width+Math.sin(f.y*14+f.r)*14,f.y*sky.height,f.r,0,7);x.fill()});
  sparks=sparks.filter(p=>p.life>0);
  sparks.forEach(p=>{p.x+=p.dx;p.y+=p.dy;p.dy+=.04;p.life-=.012;x.fillStyle=`hsla(${p.h},100%,70%,${p.life})`;x.fillRect(p.x,p.y,3,3)});
  // شجرة من 420 نقطة نور بتلف
  fit(tree);const w=tree.width,h=tree.height;tx.clearRect(0,0,w,h);
  if(w){
    for(let i=0;i<420;i++){
      const p=i/420,a=i*.42+(calm?0:t*.0006),r=p*w*.42*(.75+.25*Math.sin(p*25)),z=Math.sin(a);
      tx.fillStyle=i%9===0?'#ff5573':i%5===0?'#ffd27a':'#4fe3a1';
      tx.globalAlpha=.45+.55*(z+1)/2;
      tx.beginPath();tx.arc(w/2+Math.cos(a)*r,30+p*(h-50)+z*r*.18,1.6+(z+1),0,7);tx.fill();
    }
    tx.globalAlpha=1;tx.fillStyle='#ffd27a';tx.font='34px serif';tx.textAlign='center';tx.fillText('★',w/2,34);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
