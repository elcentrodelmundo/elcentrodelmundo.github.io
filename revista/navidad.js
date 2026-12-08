/* Navidad en El Centro del Mundo: gorrito en el logo y, en la portada,
   animación al tocarlo (nieve, deshielo, el mapa crece, pasan los datos
   por la línea ecuatorial y vuelve a su sitio). */
(function(){
const ANIM=!!(document.currentScript&&document.currentScript.hasAttribute('data-anim'));
const NS='http://www.w3.org/2000/svg';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=`
.logo svg{overflow:visible}
.ecm-guir{overflow:hidden;background:#fff;border-bottom:1px solid #ecefdd;padding:7px 0}
.ecm-guir .fila{display:flex;gap:26px;width:max-content;animation:ecmGuir 60s linear infinite}
.ecm-guir svg{width:24px;height:24px;flex:none;fill:none;stroke:#3f4c0a;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;animation:ecmMece 3.2s ease-in-out infinite;transform-origin:50% 0}
.ecm-guir svg:nth-child(3n){stroke:#cf2f2b}.ecm-guir svg:nth-child(5n){stroke:#c7a200}
@keyframes ecmGuir{to{transform:translateX(-50%)}}
@keyframes ecmMece{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
@media(prefers-reduced-motion:reduce){.ecm-guir .fila,.ecm-guir svg{animation:none}}
.logo svg .gorro{transform-box:fill-box;transform-origin:20% 90%}
.logo svg .mapa{transition:fill 1.1s ease,stroke 1.1s ease}
.logo.helado svg .mapa{fill:#9fcbe3;stroke:#cfe6f3}
.logo svg .escarcha{opacity:0;transition:opacity .9s ease}
.logo.helado svg .escarcha{opacity:1}
.logo.tocable{cursor:pointer}
.logo.tocable svg{transition:transform .2s}.logo.tocable:active svg{transform:scale(.94)}
.logo .gorro.bote{animation:ecmBote .9s cubic-bezier(.3,1.6,.5,1)}
@keyframes ecmBote{0%{transform:none}30%{transform:translateY(-4px) rotate(-10deg)}60%{transform:rotate(7deg)}100%{transform:none}}
.ecm-toca{position:absolute;z-index:30;background:#1b2016;color:#ecf0ad;font:600 12px Inter,sans-serif;padding:6px 10px;border-radius:14px;white-space:nowrap;pointer-events:none;animation:ecmToca 1.6s ease-in-out infinite;display:flex;gap:6px;align-items:center}
.ecm-toca:before{content:"";position:absolute;left:14px;top:-5px;border:5px solid transparent;border-top:0;border-bottom-color:#1b2016}
.ecm-toca svg{width:13px;height:13px}
@keyframes ecmToca{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.ecm-nieve{position:fixed;inset:0;z-index:9998;pointer-events:none}
.ecmx{position:fixed;inset:0;z-index:9999;overflow:hidden}
.ecmx .fondo{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 40%,rgba(253,253,246,.96),rgba(236,240,173,.94) 70%,rgba(199,212,13,.9));opacity:0}
.ecmx .clon{position:absolute;left:0;top:0;transform-origin:0 0;overflow:visible;z-index:2;filter:drop-shadow(0 18px 30px rgba(27,32,22,.25))}
.ecmx{cursor:pointer}
.ecmx .cara{position:absolute;inset:0;clip-path:polygon(0 0,0 0,0 0);background:radial-gradient(120% 90% at 50% 30%,#2a3220,#141a10);z-index:1}
.ecmx .cuerda{position:absolute;inset:0;width:100%;height:100%;z-index:3;overflow:visible;pointer-events:none}
.ecmx .cuerda .cs{stroke:rgba(0,0,0,.16);stroke-width:3;stroke-linecap:round}.ecmx .cuerda .cl{stroke:#c7a200;stroke-width:2;stroke-linecap:round}
.ecmx .bola{position:absolute;left:0;top:0;opacity:0;width:40px;height:48px;z-index:4;transform-origin:20px 4px;filter:drop-shadow(5px 9px 6px rgba(0,0,0,.3))}
.ecmx .nums{position:absolute;inset:0;z-index:3;pointer-events:none}
.ecmx .nums span{position:absolute;left:0;top:0;font:700 15px Oswald,sans-serif;color:#c7d40d;letter-spacing:.3px;white-space:nowrap;text-shadow:0 0 6px rgba(20,26,16,.55),0 1px 0 #1b2016;padding:0 4px}
.ecmx .hielo{position:absolute;width:9px;height:9px;background:#bfe0f0;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);z-index:3}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
const COPO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/></svg>';

function vestir(svg){
  if(svg.querySelector('.gorro'))return;
  const mapa=svg.querySelector('g[fill]');if(mapa)mapa.classList.add('mapa');
  // escarcha: brillos de hielo sobre el mapa
  const es=el('g',{class:'escarcha',stroke:'#fff','stroke-width':'.9','stroke-linecap':'round'},svg);
  [[20,24],[34,20],[44,26],[31,40],[12,26],[40,33]].forEach(([x,y],i)=>{const s=i%2?1.6:2.4;el('path',{d:`M${x-s} ${y}h${2*s}M${x} ${y-s}v${2*s}`},es);});
  el('rect',{x:2,y:2,width:56,height:56,rx:11,fill:'rgba(200,230,245,.28)',stroke:'none'},es);
  // gorrito de Navidad
  const g0=el('g',{transform:'translate(30,-15) rotate(14)'},svg);const g=el('g',{class:'gorro'},g0);
  el('path',{d:'M3 18 C5 7 13 0 23 1 C30 2 34 7 35 13 C31 10 28 10 27 13 L27 18 Z',fill:'#cf2f2b',stroke:'#9e1f1c','stroke-width':'.8','stroke-linejoin':'round'},g);
  el('path',{d:'M8 17 C10 9 15 5 21 4',fill:'none',stroke:'#e8564f','stroke-width':'1.6','stroke-linecap':'round',opacity:'.8'},g);
  el('rect',{x:0,y:15.5,width:30,height:7,rx:3.5,fill:'#fff',stroke:'#d9d9d9','stroke-width':'.8'},g);
  el('circle',{cx:35,cy:13.5,r:3.6,fill:'#fff',stroke:'#d9d9d9','stroke-width':'.8'},g);
}

/* guirnalda de íconos navideños */
const IC={copo:'M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3.6 10.2l3.4.9-.9 3.4M20.4 13.8l-3.4-.9.9-3.4',
estrella:'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
campana:'M6 16v-5a6 6 0 0 1 12 0v5l2 3H4zM10 19a2 2 0 0 0 4 0M12 5V3M10.5 3h3',
esfera:'M12 8a6.5 6.5 0 1 1 0 13a6.5 6.5 0 1 1 0-13M10 8V5.5h4V8M12 5.5V3.5M5.8 13c4 1.6 8.4 1.6 12.4 0M12 15.2l.8 1.6 1.7.2-1.3 1.2.4 1.7-1.6-.9-1.6.9.4-1.7-1.3-1.2 1.7-.2z',
regalo:'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C10 3 6 4 7 7M12 7c2-4 6-3 5 0',
gorro:'M4 18h15v3H4zM5 18c1-6 4-11 9-12 3-.5 5 1.5 6 5M21.5 12.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0',
arbol:'M12 3l5 6h-3l4 5h-3l4 5H5l4-5H6l4-5H7zM11 19h2v3h-2zM10.5 12.5h.01M13.5 15.5h.01',
baston:'M9 21V8a4 4 0 0 1 8 0v1M9 13l3-2M9 17l3-2M9 9l2.5-2.5',
calcetin:'M9 3h7v9l-1.2 4.3a4 4 0 0 1-7.3 1.2L5.4 14a2.6 2.6 0 0 1 3.6-3.6V3zM9 6.5h7',
muneco:'M12 3a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7M12 10a5.5 5.5 0 1 1 0 11a5.5 5.5 0 1 1 0-11M12 13.5v.01M12 16.5v.01M10.8 6h.01M13.2 6h.01',
vela:'M9 21h6V10H9zM12 10V8M12 4.5c1.2 1.2 1.2 2.3 0 3c-1.2-.7-1.2-1.8 0-3M6 21h12',
taza:'M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 12h2a2 2 0 0 1 0 4h-2M9 4c-1 1 1 2 0 3M12 4c-1 1 1 2 0 3',
trineo:'M2 18h15a3 3 0 0 0 3-3M5 18v-3h10l2.5-5M7 15V9h6v6M10 9v6M7 12h6',
corona:'M12 4a8 8 0 1 1 0 16a8 8 0 1 1 0-16M12 8a4 4 0 1 1 0 8a4 4 0 1 1 0-8M10 19l-2 3M14 19l2 3'};
window.ECM_IC=IC;
const nav=document.querySelector('.nav');
if(nav&&!document.querySelector('.ecm-guir')){const gd=document.createElement('div');gd.className='ecm-guir';gd.setAttribute('aria-hidden','true');
 const ks=Object.keys(IC);let s='';for(let i=0;i<28;i++){const k=ks[i%ks.length];s+=`<svg viewBox="0 0 24 24" style="animation-delay:${(i%7)*.3}s"><path d="${IC[k]}"/></svg>`;}
 gd.innerHTML='<div class="fila">'+s+s+'</div>';nav.after(gd);}
const logos=[...document.querySelectorAll('.logo')];
logos.forEach(a=>{const s=a.querySelector('svg');if(s)vestir(s);});
if(!ANIM)return;

const logo=logos[0];if(!logo)return;const svg=logo.querySelector('svg');
logo.classList.add('helado','tocable');
let pista=null;
try{if(!localStorage.getItem('ecm_nav_toque')){setTimeout(()=>{if(corriendo||document.getElementById('intro'))return;const r=svg.getBoundingClientRect();pista=document.createElement('div');pista.className='ecm-toca';pista.innerHTML=COPO+'Tócame';pista.style.left=(r.left+scrollX)+'px';pista.style.top=(r.bottom+scrollY+8)+'px';document.body.appendChild(pista);setTimeout(()=>pista&&pista.remove(),7000);},1800);}}catch(e){}

/* sonido: cascabeles suaves */
let ac=null;
function cascabeles(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const t0=ac.currentTime,o=ac.createGain();o.gain.value=.16;o.connect(ac.destination);
 [0,.11,.22,.5,.61,.72,1.1].forEach((d,i)=>{[2093,2637,3136].forEach((f,j)=>{const s=ac.createOscillator(),g=ac.createGain();s.type='sine';s.frequency.value=f*(1+((i+j)%3)*.004);const t=t0+d+j*.012;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35/(j+1),t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.45);s.connect(g);g.connect(o);s.start(t);s.stop(t+.5);});});}catch(e){}}

/* nieve */
function nevar(ms){const c=document.createElement('canvas');c.className='ecm-nieve';document.body.appendChild(c);const x=c.getContext('2d');let W,H;const rs=()=>{W=c.width=innerWidth*devicePixelRatio;H=c.height=innerHeight*devicePixelRatio;};rs();
 const n=Math.round(Math.min(160,innerWidth/5)),F=[];for(let i=0;i<n;i++)F.push({x:Math.random()*W,y:-Math.random()*H,r:(1+Math.random()*3)*devicePixelRatio,v:(.6+Math.random()*1.6)*devicePixelRatio,a:Math.random()*6,w:.5+Math.random()});
 const t0=performance.now();(function f(t){const k=t-t0;x.clearRect(0,0,W,H);const al=k>ms-1200?Math.max(0,(ms-k)/1200):1;x.fillStyle=`rgba(255,255,255,${.95*al})`;x.strokeStyle=`rgba(160,200,225,${.6*al})`;
 for(const p of F){p.y+=p.v;p.a+=.02*p.w;p.x+=Math.sin(p.a)*.6*devicePixelRatio;if(p.y>H+10&&k<ms-1500){p.y=-10;p.x=Math.random()*W;}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();x.lineWidth=.6;x.stroke();}
 if(k<ms)requestAnimationFrame(f);else c.remove();})(t0);}

let corriendo=false;
function jugar(){
 if(corriendo)return;corriendo=true;if(pista){pista.remove();pista=null;}try{localStorage.setItem('ecm_nav_toque','1');}catch(e){}
 cascabeles();nevar(RM?3000:10000);
 if(RM){logo.classList.remove('helado');setTimeout(()=>corriendo=false,1200);return;}
 const r=svg.getBoundingClientRect(),W=innerWidth,H=innerHeight;
 const S=Math.min(W*.56,H*.38,340),k=S/r.width,cx=W/2,cy=H*.42,tx=cx-S/2,ty=cy-S/2;
 const ov=document.createElement('div');ov.className='ecmx';ov.setAttribute('aria-hidden','true');
 ov.innerHTML='<div class="fondo"></div><div class="cara"></div><svg class="cuerda"><line class="cs"/><line class="cl"/></svg><div class="nums"></div>';
 const clon=svg.cloneNode(true);clon.classList.add('clon');clon.style.width=r.width+'px';clon.style.height=r.height+'px';clon.style.transform=`translate(${r.left}px,${r.top}px)`;
 const wrap=document.createElement('div');wrap.className='helado logo';wrap.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:2';wrap.appendChild(clon);ov.appendChild(wrap);
 const bola=document.createElement('div');bola.className='bola';bola.innerHTML='<svg viewBox="0 0 40 48"><path d="M16 9h8v5h-8z" fill="#c7a200"/><circle cx="20" cy="6" r="3.2" fill="none" stroke="#c7a200" stroke-width="1.6"/><circle cx="20" cy="30" r="16" fill="#cf2f2b"/><path d="M5 27c10 4 20 4 30 0" stroke="#fff" stroke-width="2" fill="none" opacity=".85"/><path d="M6.5 34c9 3.5 18 3.5 27 0" stroke="#c7a200" stroke-width="1.6" fill="none"/><circle cx="13" cy="22" r="3.4" fill="#fff" opacity=".35"/></svg>';ov.appendChild(bola);
 document.body.appendChild(ov);svg.style.visibility='hidden';
 const fondo=ov.querySelector('.fondo'),cara=ov.querySelector('.cara'),cs=ov.querySelector('.cs'),cl=ov.querySelector('.cl'),nums=ov.querySelector('.nums');
 const A=[];const an=(e,kf,o)=>{const x=e.animate(kf,Object.assign({fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'},o));A.push(x);return x;};
 const at=(x,y)=>`translate(${x}px,${y}px)`;
 // 1) deshielo
 an(clon,[{transform:at(r.left,r.top)+' rotate(0)'},{transform:at(r.left,r.top)+' rotate(-4deg)'},{transform:at(r.left,r.top)+' rotate(4deg)'},{transform:at(r.left,r.top)+' rotate(-2deg)'},{transform:at(r.left,r.top)+' rotate(0)'}],{duration:650,easing:'ease-in-out'});
 setTimeout(()=>{wrap.classList.remove('helado');logo.classList.remove('helado');
  for(let i=0;i<10;i++){const h=document.createElement('i');h.className='hielo';ov.appendChild(h);const g=Math.random()*Math.PI*2,d=40+Math.random()*60,x0=r.left+r.width/2,y0=r.top+r.height/2;
   an(h,[{transform:at(x0,y0)+' scale(1)',opacity:1},{transform:at(x0+Math.cos(g)*d,y0+Math.sin(g)*d+50)+' scale(.3) rotate(160deg)',opacity:0}],{duration:900,easing:'cubic-bezier(.2,.6,.4,1)'});}},380);
 // 2) crece hasta el centro
 setTimeout(()=>{an(fondo,[{opacity:0},{opacity:1}],{duration:700});
  an(clon,[{transform:at(r.left,r.top)+' scale(1)'},{transform:at(tx,ty)+` scale(${k})`}],{duration:950,easing:'cubic-bezier(.5,0,.2,1)'});},900);
 // 3) péndulo: una cuerda cruza por el medio, invierte la página y por ella pasan números
 const base=Math.max(.72*H,Math.min(1.9*H,1.25*W)),px=W/2,py=Math.min(.7*H-base,-(W/2)/Math.tan(.72)),L=.86*H-py;
 const s={a:.62,w:0};let raf=0,t0=0,last=0,acc=0,fase='baja',sube=0,spawn=0;
 const der=(a)=>{const c=Math.cos(a),sn=Math.sin(a),f=q=>(q[0]-px)*c-(q[1]-py)*sn,B=[[0,0],[W,0],[W,H],[0,H]],o=[];for(let i=0;i<4;i++){const P=B[i],Q=B[(i+1)%4],fa=f(P),fb=f(Q);if(fa>=0)o.push(P);if((fa>=0)!==(fb>=0)){const t=fa/(fa-fb);o.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t]);}}return o;};
 const rnd=()=>{const t=Math.random();if(t<.25)return(Math.random()*100).toFixed(1).replace('.',',')+'%';if(t<.45)return Math.round(Math.random()*90000).toLocaleString('es-EC');if(t<.6)return(Math.random()*3).toFixed(2).replace('.',',');if(t<.75)return String(2000+Math.floor(Math.random()*27));if(t<.88)return(Math.random()<.5?'+':'−')+(Math.random()*20).toFixed(1).replace('.',',');return '$'+Math.round(Math.random()*999);};
 const N=[];
 const paso=(now)=>{raf=requestAnimationFrame(paso);if(!t0){t0=last=now;}const dt=Math.min(.05,(now-last)/1000);last=now;const T=(now-t0)/1000;
  acc+=dt;while(acc>=1/240){const amp=Math.acos(Math.max(-1,1-((s.w*s.w)/(2*4.6)+(1-Math.cos(s.a)))));const pump=fase==='baja'&&T>.8?Math.max(-.7,Math.min(.9,9*(.62-amp)))*s.w/(Math.abs(s.w)+.25):0;
   s.w+=(-4.6*Math.sin(s.a)-.2*s.w+pump)/240;s.a+=s.w/240;acc-=1/240;}
  const drop=fase==='sube'?Math.max(0,1-(T-sube)/.8):(()=>{const u=Math.max(0,T-.05);const kk=1-Math.exp(-5.2*u)*Math.cos(7.5*u);return .4+.6*Math.min(1.04,kk);})();
  const rl=L*drop,ex=px+rl*Math.sin(s.a),ey=py+rl*Math.cos(s.a);
  const P=der(s.a);cara.style.clipPath=drop>0.02&&P.length?'polygon('+P.map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join(',')+')':'polygon(0 0,0 0,0 0)';
  for(const [ln,dx,dy] of [[cs,6,9],[cl,0,0]]){ln.setAttribute('x1',px+dx);ln.setAttribute('y1',py+dy);ln.setAttribute('x2',ex+dx);ln.setAttribute('y2',ey+dy);}
  bola.style.transform=`translate(${ex-20}px,${ey-4}px) rotate(${(-s.a*57.3).toFixed(1)}deg)`;bola.style.opacity=drop>0.05?1:0;
  // números que bajan por la cuerda
  if(fase==='baja'&&now-spawn>110){spawn=now;const e=document.createElement('span');e.textContent=rnd();nums.appendChild(e);N.push({e,u:-py/rl*0.98+Math.random()*.04,v:.18+Math.random()*.12,side:Math.random()<.5?-1:1});}
  const c=Math.cos(s.a),sn=Math.sin(s.a);
  for(let i=N.length-1;i>=0;i--){const n=N[i];n.u+=n.v*dt;const d=n.u*rl;const x=px+d*sn+n.side*c*14,y=py+d*Math.cos(s.a)-n.side*sn*14;
   if(n.u>1||y>H+30||fase==='sube'&&drop<.3){n.e.remove();N.splice(i,1);continue;}
   n.e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(${n.side<0?'-100%':'0'},-50%)`;}
 };
 setTimeout(()=>{raf=requestAnimationFrame(paso);},1900);
 // 4) la cuerda sube y el mapa regresa a su puesto con el gorrito
 let fin=null;
 const volver=()=>{if(fin)return;clearTimeout(tv);fin=true;fase='sube';sube=t0?(performance.now()-t0)/1000:0;if(!t0){t0=performance.now();}
  an(cara,[{opacity:1},{opacity:0}],{duration:700,delay:300});
  const s2=svg.getBoundingClientRect();
  an(clon,[{transform:getComputedStyle(clon).transform},{transform:at(s2.left,s2.top)+' scale(1)'}],{duration:900,delay:500,easing:'cubic-bezier(.5,0,.2,1)'});
  an(fondo,[{opacity:1},{opacity:0}],{duration:700,delay:800});
  setTimeout(()=>{cancelAnimationFrame(raf);ov.remove();svg.style.visibility='';const g=svg.querySelector('.gorro');if(g){g.classList.remove('bote');void g.getBBox();g.classList.add('bote');}corriendo=false;},1550);};
 const tv=setTimeout(volver,8200);
 ov.addEventListener('click',()=>volver());
 addEventListener('keydown',function esc(e){if(e.key==='Escape'){volver();removeEventListener('keydown',esc);}});
}
logo.addEventListener('click',e=>{e.preventDefault();jugar();});
})();
