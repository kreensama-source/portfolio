// الحد بين كل قسمين منحنى سرعة مثل الگراف إديتر. يمشي ويا السكرول: p من 0 (الحد يدخل الشاشة) إلى 1.
{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2;
const css=(e,k)=>getComputedStyle(e).getPropertyValue(k).trim(),q=s=>document.querySelector(s);
const diamond=(g,x,y,s)=>{g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle='#000';g.fillRect(-s-2,-s-2,2*s+4,2*s+4);g.fillStyle='#fff';g.fillRect(-s,-s,2*s,2*s);g.restore()};
const hero=q('#hero'),contact=q('#contact'),pair=q('.pair');
const plan=[[q('#services'),contact]];                       // بس الحد الأخير گراف، والباقي خطوط عادية (طلب صلاح)
const all=plan.map(([a,b])=>{const d=document.createElement('div'),c=document.createElement('canvas');d.className=a.parentElement===pair?'seam in':'seam';d.setAttribute('aria-hidden','true');d.append(c);b.before(d);return{a,b,d,c,g:c.getContext('2d'),p:0,on:false}});
// ألوان الجهتين: قسم الأربعة بيه أكثر من لون
const cells=(el,low)=>{const r=el.getBoundingClientRect();if(el!==pair)return[[0,1,css(el,'--bg')]];return[...el.children].filter(c=>c.matches('.band')).map(c=>[c,c.getBoundingClientRect()]).filter(([,b])=>low?Math.abs(b.bottom-r.bottom)<2:Math.abs(b.top-r.top)<2).map(([c,b])=>[(b.left-r.left)/r.width,(b.right-r.left)/r.width,css(c,'--bg')]).sort((x,y)=>x[0]-y[0])};
const flat=(s,cs)=>{if(cs.length<2)return cs[0][2];const l=s.g.createLinearGradient(0,0,s.w,0);cs.forEach(([a,b,c])=>{l.addColorStop(clamp(a),c);l.addColorStop(clamp(b),c)});return l};
const alpha=(c,a)=>c.length===4?c.replace(/^#(.)(.)(.)$/,'#$1$1$2$2$3$3')+a:c+a;
function size(s){s.w=s.d.clientWidth;if(!s.w)return;const small=s.w<861,h=small?46:84,only=s.a===hero||s.b===contact,top=only?0:h,bot=only?(small?56:100):h,k=Math.min(devicePixelRatio||1,1.5);
 s.m=top;s.H=top+bot;s.k=k;s.c.width=s.w*k;s.c.height=s.H*k;s.c.style.cssText=`top:${-top}px;height:${s.H}px`;
 // مكان المنحنى داخل الرسم
 s.y0=only?bot*.86:top+h*.5;s.y1=only?bot*.12:top-h*.42;s.t=only?0:top-h*.6;s.e=only?bot*.92:top+h*.6;
 s.ca=cells(s.a,true);s.cb=cells(s.b,false);s.A=flat(s,s.ca);s.B=flat(s,s.cb)}
function paint(s,n){if(!s.w)return;n=still?0:n||0;const{g,w,H,m,y0,y1,t:top,e:end}=s,p=still?.6:s.p;g.setTransform(s.k,0,0,s.k,0,0);g.clearRect(0,0,w,H);
 // ضوء القسمين يذوب يم الحد حتى ما يبين خط حاد
 const fade=(cs,a0,a1)=>cs.forEach(([a,b,c])=>{const l=g.createLinearGradient(0,a0,0,a1);l.addColorStop(0,alpha(c,'ff'));l.addColorStop(.62,alpha(c,'ff'));l.addColorStop(1,alpha(c,'00'));g.fillStyle=l;g.fillRect(a*w,Math.min(a0,a1),(b-a)*w+1,Math.abs(a1-a0))});
 if(m){fade(s.ca,m,0);g.fillStyle=s.B;g.fillRect(0,y1,w,m-y1)}if(s.b!==contact)fade(s.cb,m,H);
 const a=.12+.55*ease(p)+.03*Math.sin(n/1100),P=[[0,y0],[w*a,y0],[w*(1-a),y1],[w,y1]],curve=()=>g.bezierCurveTo(...P[1],...P[2],...P[3]);
 g.fillStyle=s.a===hero?css(hero,'background-color'):s.A;g.beginPath();g.moveTo(0,top);g.lineTo(0,y0);curve();g.lineTo(w,top);g.fill();
 g.fillStyle='#ffffff1f';const c=w<600?8:16;for(let i=1;i<c;i++)g.fillRect(w*i/c,top,1,end-top);
 g.strokeStyle='#ffffff70';g.lineWidth=1.5;g.beginPath();g.moveTo(...P[0]);g.lineTo(...P[1]);g.moveTo(...P[3]);g.lineTo(...P[2]);g.stroke();
 g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(...P[0]);curve();g.stroke();
 g.fillStyle='#fff';for(const c of[P[1],P[2]]){g.beginPath();g.arc(...c,w<600?4:5,0,7);g.fill()}
 const t=still?.5:(n/2600)%1,b=i=>(1-t)**3*P[0][i]+3*(1-t)**2*t*P[1][i]+3*(1-t)*t*t*P[2][i]+t**3*P[3][i];g.fillStyle='#ffffff45';g.fillRect(b(0)-1,top,2,end-top);diamond(g,b(0),b(1),w<600?5.5:7)}
const goal=s=>clamp((innerHeight*.97-s.d.getBoundingClientRect().top)/(innerHeight*.8));
let raf=0;function tick(n){raf=0;let any=false;for(const s of all)if(s.on){any=true;s.p+=(goal(s)-s.p)*.14;paint(s,n)}if(any&&!q('dialog[open]'))raf=requestAnimationFrame(tick);else if(any)setTimeout(wake,400)}
const wake=()=>{if(!raf&&!still)raf=requestAnimationFrame(tick)};
const io=new IntersectionObserver(es=>{es.forEach(e=>{const s=all.find(x=>x.c===e.target);s.on=e.isIntersecting;if(s.on)s.p=goal(s)});wake()},{rootMargin:'60px'});
const fit=()=>all.forEach(s=>{size(s);paint(s,0)});fit();all.forEach(s=>io.observe(s.c));let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;fit()}});
window.seams={all,paint};
}
