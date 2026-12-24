/* Saludo de Navidad al entrar: solo el 24 y 25 de diciembre (hora de Ecuador), una vez por sesión. */
(function(){
try{
  const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Guayaquil',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const m=+p.find(x=>x.type==='month').value,d=+p.find(x=>x.type==='day').value;
  if(!(m===12&&(d===24||d===25)))return;
  if(sessionStorage.getItem('ecm-saludo'))return;sessionStorage.setItem('ecm-saludo','1');
}catch(e){return;}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=`
.ecm-sal{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;cursor:pointer;
background:radial-gradient(circle at 50% 45%,#fdfdf6 0%,#f4f6e4 45%,#e4ebb8 100%);transition:opacity .8s ease,visibility .8s;overflow:hidden}
.ecm-sal.fuera{opacity:0;visibility:hidden}
.ecm-sal .es-st{position:relative;width:min(42vh,64vw);height:min(42vh,64vw);margin-bottom:6px}.ecm-sal canvas{position:absolute;inset:0;width:100%;height:100%}.ecm-sal .es-hit{position:absolute;left:18%;top:8%;width:64%;height:78%;border:0;background:transparent;cursor:pointer;border-radius:18%}.ecm-sal .es-hit:focus-visible{outline:2px solid #3f4c0a;outline-offset:4px}
.ecm-sal .es-a{font:500 clamp(15px,2.4vw,22px) "Inter",system-ui,sans-serif;color:#3f4c0a;letter-spacing:.04em;opacity:0;transform:translateY(10px);animation:esUp .9s .25s forwards}
.ecm-sal .es-a b{font-family:"Oswald",sans-serif;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#1b2016}
.ecm-sal .es-t{margin:.25em 0 0;font:italic 700 clamp(46px,10vw,110px)/1 "Source Serif 4",Georgia,serif;color:#1b2016}
.ecm-sal .es-t span{display:inline-block;opacity:0;transform:translateY(.35em) scale(.9);animation:esL .7s cubic-bezier(.2,.8,.2,1.2) forwards}
.ecm-sal .es-t .sp{width:.28em}
.ecm-sal .es-r{width:0;height:3px;margin:22px auto 0;background:linear-gradient(90deg,transparent,#c7d40d,#d0612c,#c7d40d,transparent);animation:esR 1.2s 1.6s forwards}
.ecm-sal .es-s{position:absolute;bottom:26px;font:500 12px "Inter",sans-serif;color:#5b6672;opacity:0;animation:esUp .6s 2.2s forwards}
.ecm-sal i{position:absolute;top:-12px;width:7px;height:7px;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(199,212,13,.8);animation:esN linear infinite}
@keyframes esUp{to{opacity:1;transform:none}}
@keyframes esL{to{opacity:1;transform:none}}
@keyframes esR{to{width:min(420px,70vw)}}
@keyframes esN{to{transform:translate3d(var(--dx),105vh,0)}}
@media(prefers-reduced-motion:reduce){.ecm-sal *{animation-duration:.01s!important;animation-delay:0s!important}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const go=()=>{
  const o=document.createElement('div');o.className='ecm-sal';o.setAttribute('role','dialog');o.setAttribute('aria-label','El Centro del Mundo te desea una feliz Navidad');
  const txt='Feliz Navidad';
  o.innerHTML='<div class="es-st"><canvas></canvas><button type="button" class="es-hit" aria-label="Lanzar el gorro"></button></div><p class="es-a"><b>El Centro del Mundo</b> te desea una</p><p class="es-t">'+[...txt].map((c,i)=>c===' '?'<span class="sp"> </span>':`<span style="animation-delay:${.6+i*.07}s">${c}</span>`).join('')+'</p><div class="es-r"></div><p class="es-s">Toca el logo para lanzar el gorro · toca afuera para continuar</p>';
  if(!RM)for(let k=0;k<38;k++){const n=document.createElement('i');const s=3+Math.random()*6;n.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;opacity:${.5+Math.random()*.5};animation-duration:${5+Math.random()*6}s;animation-delay:${-Math.random()*8}s;--dx:${(Math.random()-.5)*80}px`;o.appendChild(n);}
  document.body.appendChild(o);document.documentElement.style.overflow='hidden';
  let done=false;const close=()=>{if(done)return;done=true;o.classList.add('fuera');document.documentElement.style.overflow='';setTimeout(()=>o.remove(),900);};
  o.addEventListener('click',e=>{if(!e.target.closest('.es-hit'))close();});addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Enter')close();});let tm=setTimeout(close,RM?3000:6500);
  hatLogo(o.querySelector('canvas'),o.querySelector('.es-hit'),()=>{clearTimeout(tm);tm=setTimeout(close,6000);});
};

/* Logo del blog con gorro de Papá Noel que cae (lienzo) */
function hatLogo(cv,hit,touch){
  const src=document.querySelector('.logo svg');if(!src)return;
  const cl=src.cloneNode(true);cl.querySelectorAll('.gorro,.dec,.escarcha').forEach(e=>e.remove());cl.setAttribute('xmlns','http://www.w3.org/2000/svg');cl.setAttribute('width','600');cl.setAttribute('height','600');
  const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cl.outerHTML);
  const g=cv.getContext('2d');let W=1,H=1,dpr=1;const fit=()=>{const r=cv.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;};fit();addEventListener('resize',fit);
  const fl=[...Array(60)].map((_,i)=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*2.2,v:.04+Math.random()*.08,p:Math.random()*6}));
  let dust=[],t=0,last=performance.now(),land=-1,toss=-1,tip=-1,phi=0,phiV=0,alive=true;
  const DROP=.55,FALL=.6,TOSS=.8,REST=-.2;
  const L=()=>{const s=Math.min(W,H)*.62;return{s,x:(W-s)/2,y:H*.8-s};};
  const anchor=()=>{const l=L();return{x:l.x+l.s*.6,y:l.y+l.s*.24,w:l.s*.5};};
  const puff=(n,pw)=>{const a=anchor();for(let i=0;i<n;i++){const sd=i%2?1:-1;dust.push({x:a.x+sd*a.w*.4*Math.random(),y:a.y,vx:sd*(30+Math.random()*90)*pw,vy:-(20+Math.random()*80)*pw,r:1+Math.random()*2.5,age:0,life:.6+Math.random()*.7});}};
  const hatPath=(w,sw)=>{const h=w*1.05;
    g.fillStyle='#c62f2f';g.beginPath();g.moveTo(-w*.48,0);g.bezierCurveTo(-w*.42,-h*.55,-w*.05,-h*.92,w*.3+sw*w*.5,-h*.78+Math.abs(sw)*w*.1);g.bezierCurveTo(w*.38+sw*w*.5,-h*.6,w*.4,-h*.3,w*.48,0);g.closePath();g.fill();
    g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.moveTo(w*.1,0);g.bezierCurveTo(w*.18,-h*.35,w*.28+sw*w*.3,-h*.6,w*.3+sw*w*.5,-h*.78);g.bezierCurveTo(w*.38+sw*w*.5,-h*.6,w*.4,-h*.3,w*.48,0);g.closePath();g.fill();
    g.fillStyle='#fdfdf6';const bw=w*1.12,bh=w*.24;g.beginPath();g.roundRect(-bw/2,-bh*.55,bw,bh,bh/2);g.fill();g.strokeStyle='rgba(63,76,10,.25)';g.lineWidth=1;g.stroke();
    g.beginPath();g.arc(w*.3+sw*w*.5,-h*.78,w*.14,0,7);g.fill();g.stroke();};
  const pose=()=>{const a=anchor();if(RM)return{x:a.x,y:a.y,r:REST,sx:1,sy:1,show:1};
    const k=t-DROP;if(k<0)return{show:0};
    if(land<0){const p=Math.min(1,k/FALL),f=1-p**1.9;return{x:a.x-a.w*.15*f,y:a.y-(a.y+a.w*1.4)*f,r:REST-.35*f,sx:1,sy:1,show:1};}
    let s=t-land,sq=Math.exp(-10*s)*Math.cos(24*s),x=a.x,y=a.y-6*Math.exp(-7*s)*Math.abs(Math.sin(13*s)),r=REST+.09*Math.exp(-4.4*s)*Math.sin(12.5*s+.5);
    if(tip>=0){const q=t-tip;if(q>1.6)tip=-1;else{r+=-.25*Math.exp(-3*q)*Math.sin(6.6*q);y-=6*Math.exp(-3.2*q)*Math.sin(Math.min(Math.PI,6.6*q));}}
    if(toss>=0){const p=(t-toss)/TOSS;if(p>=1){toss=-1;land=t;phiV+=2;puff(26,.6);}else{const arc=4*p*(1-p);y=a.y-a.w*.9*arc;x=a.x+a.w*.2*arc;r=REST-Math.PI*2*(p*p*(3-2*p));sq=0;}}
    return{x,y,r,sx:1+.06*sq,sy:1-.1*sq,show:1};};
  hit.addEventListener('click',e=>{e.stopPropagation();touch&&touch();if(land>=0&&toss<0&&t-land>.35){toss=t;phiV-=1.5;}});
  hit.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&land>=0&&toss<0&&t-land>.5){tip=t;phiV-=2.4;}});
  const frame=now=>{if(!alive)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    if(!RM&&land<0&&t-DROP>=FALL){land=t;phiV+=3;puff(48,1);}
    phiV+=(-110*(phi-(land<0?-.25:0))-3.2*phiV+(land>=0?1.8*Math.sin(t*1.6):0))*dt;phi+=phiV*dt;phi=Math.max(-.5,Math.min(.3,phi));
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
    const l=L(),ap=Math.min(1,t/.5);
    /* montoncito de nieve */
    g.globalAlpha=ap;const gr=g.createRadialGradient(W/2,l.y+l.s*.98,2,W/2,l.y+l.s*.98,l.s*.62);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.6,'rgba(244,246,228,.7)');gr.addColorStop(1,'rgba(228,235,184,0)');
    g.fillStyle=gr;g.beginPath();g.ellipse(W/2,l.y+l.s*.98,l.s*.62,l.s*.12,0,0,7);g.fill();
    if(img.complete&&img.naturalWidth){g.save();g.translate(W/2,l.y+l.s);g.scale(.94+.06*ap,.94+.06*ap);g.translate(-W/2,-(l.y+l.s));g.drawImage(img,l.x,l.y,l.s,l.s);g.restore();}
    g.globalAlpha=1;
    const p=pose();if(p.show){const a=anchor();g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(p.sx,p.sy);g.shadowColor='rgba(27,32,22,.25)';g.shadowBlur=8;g.shadowOffsetY=3;hatPath(a.w,RM?0:phi);g.restore();}
    for(let i=dust.length-1;i>=0;i--){const d=dust[i];d.age+=dt;d.vy+=260*dt;d.vx*=1-1.8*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.age>d.life){dust.splice(i,1);continue;}g.globalAlpha=1-d.age/d.life;g.fillStyle='#fff';g.beginPath();g.arc(d.x,d.y,d.r,0,7);g.fill();}
    g.globalAlpha=.85;g.fillStyle='#fff';fl.forEach(f=>{f.y+=f.v*dt;f.p+=dt;if(f.y>1.05){f.y=-.05;f.x=Math.random();}g.beginPath();g.arc((f.x+Math.sin(f.p)*.01)*W,f.y*H,f.r,0,7);g.fill();});g.globalAlpha=1;
    if(document.body.contains(cv))requestAnimationFrame(frame);else alive=false;};
  requestAnimationFrame(frame);
}
if(document.body)go();else addEventListener('DOMContentLoaded',go);
})();
