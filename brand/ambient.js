// خلفية وحدة ثابتة ورا كل الصفحة. كل قسم وكل فيديو يرمي ضوء بلونه، والأضواء تذوب ببعضها فما تبين حافة بين الأقسام.
{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=document.getElementById('amb'),g=cv.getContext('2d');let W=160,H=100;                    // نص دقة الشاشة، حتى ما يبين تنقيط
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const bands=[...document.querySelectorAll('.band')].map((e,i)=>{const s=getComputedStyle(e),v=k=>s.getPropertyValue(k).trim();const a=v('--g1');return a?{e,i,a:hex(a),b:hex(v('--g2')||a)}:null}).filter(Boolean);
// لون كل فيديو: معدل ألوان اللقطة الحالية، مثل ضوء الواجهة
const probe=document.createElement('canvas');probe.width=probe.height=6;const pg=probe.getContext('2d',{willReadFrequently:true});let ok=true;
const pics=[...document.querySelectorAll('.pic')].map((e,i)=>({e,i,img:e.querySelector('img'),v:e.querySelector('video'),c:null,to:null}));
function read(p){const s=p.v&&p.v.readyState>1&&!p.v.paused?p.v:p.img.complete&&p.img.naturalWidth?p.img:null;if(!s||!ok)return;
 try{pg.drawImage(s,0,0,6,6);const d=pg.getImageData(0,0,6,6).data;let r=0,q=0,b=0,w=0;for(let i=0;i<d.length;i+=4){const m=Math.max(d[i],d[i+1],d[i+2]),k=.15+(m-Math.min(d[i],d[i+1],d[i+2]))/255;r+=d[i]*k;q+=d[i+1]*k;b+=d[i+2]*k;w+=k}
  const m=Math.max(r,q,b)/w||1,z=Math.min(1,125/m)/w;p.to=[r*z,q*z,b*z]}catch{ok=false}}
// تلاشي ناعم بدون حلقة واضحة
const blob=(x,y,rx,ry,c,a)=>{if(y+ry<0||y-ry>H||x+rx<0||x-rx>W)return;g.save();g.translate(x,y);g.scale(rx,ry);const l=g.createRadialGradient(0,0,0,0,0,1),t=c.map(Math.round).join();for(let i=0;i<=10;i++){const u=i/10;l.addColorStop(u,`rgba(${t},${(a*(1-u*u*(3-2*u))).toFixed(4)})`)}g.fillStyle=l;g.fillRect(-1,-1,2,2);g.restore()};
let f=0;
function draw(n){n=still?0:n;const vw=innerWidth,vh=cv.clientHeight||innerHeight,ww=Math.min(960,Math.round(vw/2)),h=Math.round(ww*vh/vw);if(cv.width!==ww||cv.height!==h){W=ww;H=h;cv.width=W;cv.height=H}
 const k=W/vw;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalCompositeOperation='screen';
 for(const b of bands){const r=b.e.getBoundingClientRect();if(r.bottom<-vh*.7||r.top>vh*1.7)continue;
  const w=Math.max(r.width,vw*.5),x=r.left+r.width/2,y=r.top+r.height/2,hh=r.height,s=Math.sin(n/7000+b.i*1.7),c=Math.cos(n/9000+b.i);
  blob(x*k,y*k,w*.95*k,(hh*.5+vh*.42)*k,b.a,.24);
  blob((x+w*(.26+.14*s))*k,(y-hh*(.2+.08*c))*k,w*.62*k,(hh*.34+vh*.26)*k,b.a,.4);
  blob((x-w*(.28+.12*c))*k,(y+hh*(.2+.08*s))*k,w*.62*k,(hh*.34+vh*.26)*k,b.b,.44)}
 for(const p of pics){const r=p.e.getBoundingClientRect();if(!r.width||r.bottom<-200||r.top>vh+200||r.right<0||r.left>vw)continue;
  if(!p.to||(f+p.i*5)%24===0)read(p);if(!p.to)continue;p.c=p.c?p.c.map((v,i)=>v+(p.to[i]-v)*.05):[...p.to];
  blob((r.left+r.width/2)*k,(r.top+r.height/2)*k,(r.width*.6+vw*.13)*k,(r.height*.6+vh*.17)*k,p.c,.3)}
 f++}
let raf=0;const tick=n=>{raf=0;if(document.querySelector('dialog[open]')){setTimeout(go,300);return}if(f&1||still)draw(n);else f++;raf=still?0:requestAnimationFrame(tick)};
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
addEventListener('scroll',()=>{if(still)go()},{passive:true});addEventListener('resize',go);go();window.ambient={draw,ok:()=>ok};
}
