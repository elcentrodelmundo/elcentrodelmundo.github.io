/* Navidad en El Centro del Mundo: gorrito en el logo y, en la portada,
   animación al tocarlo (nieve, deshielo, el mapa crece, pasan los datos
   por la línea ecuatorial y vuelve a su sitio). */
(function(){
const ANIM=!!(document.currentScript&&document.currentScript.hasAttribute('data-anim'));
const NS='http://www.w3.org/2000/svg';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=`
.logo svg{overflow:visible}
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
.ecmx .linea{position:absolute;left:0;right:0;height:3px;margin-top:-1.5px;background:linear-gradient(90deg,transparent,#c7d40d 8%,#3f4c0a 50%,#c7d40d 92%,transparent);transform:scaleX(0)}
.ecmx .pulso{position:absolute;z-index:3;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#d0612c;box-shadow:0 0 12px #d0612c}
.ecmx .cinta{position:absolute;left:0;z-index:4;width:max-content;white-space:nowrap;display:flex;gap:18px;font:600 14px Inter,sans-serif}
.ecmx .cinta span{flex:none;display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:20px;background:#1b2016;color:#ecf0ad;box-shadow:0 6px 16px rgba(27,32,22,.25)}
.ecmx .cinta b{font:700 19px Oswald,sans-serif;color:#c7d40d}
.ecmx .clon{position:absolute;left:0;top:0;transform-origin:0 0;overflow:visible;z-index:2;filter:drop-shadow(0 18px 30px rgba(27,32,22,.25))}
.ecmx .titular{position:absolute;left:0;right:0;text-align:center;padding:0 16px;opacity:0}
.ecmx .titular p{margin:0;font:700 12px Inter,sans-serif;letter-spacing:.14em;color:#d0612c}
.ecmx .titular h2{margin:4px 0 12px;font:800 clamp(26px,6vw,44px)/1 Oswald,sans-serif;text-transform:uppercase;color:#1b2016}
.ecmx .titular a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 20px;border-radius:22px;background:#1b2016;color:#ecf0ad;font:600 15px Inter,sans-serif;text-decoration:none}
.ecmx .titular small{display:block;margin-top:10px;font:400 12px Inter,sans-serif;color:#5b6672}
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
 cascabeles();nevar(RM?3000:9000);
 if(RM){logo.classList.remove('helado');setTimeout(()=>corriendo=false,1200);return;}
 const r=svg.getBoundingClientRect(),W=innerWidth,H=innerHeight;
 const S=Math.min(W*.6,H*.42,360),k=S/r.width,cx=W/2,cy=H*.40,tx=cx-S/2,ty=cy-S/2;
 const ov=document.createElement('div');ov.className='ecmx';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Nueva publicación: Diciembre gasta, ¿enero paga?');
 ov.innerHTML=`<div class="fondo"></div><div class="linea" style="top:${cy}px"></div><div class="titular" style="top:${cy+S/2+36}px"><p>NUEVA PUBLICACIÓN</p><h2>Diciembre gasta, ¿enero paga?</h2><a href="/navidad/">Leer ahora →</a><small>Toca fuera para cerrar</small></div>`;
 const clon=svg.cloneNode(true);clon.classList.add('clon');clon.style.width=r.width+'px';clon.style.height=r.height+'px';clon.style.transform=`translate(${r.left}px,${r.top}px)`;
 const wrap=document.createElement('div');wrap.className='helado logo';wrap.style.cssText='position:absolute;inset:0;pointer-events:none';wrap.appendChild(clon);ov.appendChild(wrap);
 document.body.appendChild(ov);svg.style.visibility='hidden';
 const fondo=ov.querySelector('.fondo'),linea=ov.querySelector('.linea'),tit=ov.querySelector('.titular');
 const A=[];const an=(e,k,o)=>{const x=e.animate(k,Object.assign({fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'},o));A.push(x);return x;};
 // 1) deshielo: tiembla, suelta trocitos de hielo y recupera el color
 an(clon,[{transform:`translate(${r.left}px,${r.top}px) rotate(0)`},{transform:`translate(${r.left}px,${r.top}px) rotate(-4deg)`},{transform:`translate(${r.left}px,${r.top}px) rotate(4deg)`},{transform:`translate(${r.left}px,${r.top}px) rotate(-2deg)`},{transform:`translate(${r.left}px,${r.top}px) rotate(0)`}],{duration:650,easing:'ease-in-out'});
 setTimeout(()=>{wrap.classList.remove('helado');logo.classList.remove('helado');
  for(let i=0;i<10;i++){const h=document.createElement('i');h.className='hielo';ov.appendChild(h);const ang=Math.random()*Math.PI*2,d=40+Math.random()*60;const x0=r.left+r.width/2,y0=r.top+r.height/2;
   an(h,[{transform:`translate(${x0}px,${y0}px) scale(1)`,opacity:1},{transform:`translate(${x0+Math.cos(ang)*d}px,${y0+Math.sin(ang)*d+50}px) scale(.3) rotate(160deg)`,opacity:0}],{duration:900,easing:'cubic-bezier(.2,.6,.4,1)'});}},380);
 // 2) crece hasta el centro
 setTimeout(()=>{an(fondo,[{opacity:0},{opacity:1}],{duration:700});
  an(clon,[{transform:`translate(${r.left}px,${r.top}px) scale(1)`},{transform:`translate(${tx}px,${ty}px) scale(${k})`}],{duration:950,easing:'cubic-bezier(.5,0,.2,1)'});},900);
 // 3) la línea ecuatorial y los datos que pasan por ella
 setTimeout(()=>{an(linea,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:600});
  const DD=[['+54%','ventas de diciembre vs. noviembre'],['×2','en El Oro'],['13%','del año en un solo mes'],['59%','enero frente a diciembre'],['0,61','Navidad y primer trimestre van juntos'],['2,6% → 3,4%','desempleo dic → ene']];
  const c=document.createElement('div');c.className='cinta';c.innerHTML=DD.map(([b,t])=>`<span><b>${b}</b>${t}</span>`).join('');ov.appendChild(c);
  const ch=c.offsetHeight,w=c.scrollWidth;c.style.top=(cy-ch/2)+'px';
  an(c,[{transform:`translateX(${W}px)`},{transform:`translateX(${-w}px)`}],{duration:Math.max(5200,w*4.2),delay:250,easing:'linear'});
  for(let i=0;i<5;i++){const p=document.createElement('i');p.className='pulso';p.style.top=cy+'px';ov.appendChild(p);an(p,[{transform:'translateX(-20px)',opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.9},{transform:`translateX(${W+20}px)`,opacity:0}],{duration:1600,delay:300+i*650,easing:'cubic-bezier(.4,0,.6,1)'});}
  an(tit,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:600,delay:500});},1950);
 // 4) regresa a su puesto, con el gorrito
 let fin=null;
 const volver=()=>{if(fin)return;clearTimeout(tv);fin=true;const s=svg.getBoundingClientRect();
  an(tit,[{opacity:1},{opacity:0}],{duration:300});ov.querySelectorAll('.cinta').forEach(c=>an(c,[{opacity:1},{opacity:0}],{duration:300}));
  an(linea,[{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:500});
  an(clon,[{transform:getComputedStyle(clon).transform},{transform:`translate(${s.left}px,${s.top}px) scale(1)`}],{duration:900,delay:200,easing:'cubic-bezier(.5,0,.2,1)'});
  an(fondo,[{opacity:1},{opacity:0}],{duration:700,delay:450});
  setTimeout(()=>{ov.remove();svg.style.visibility='';const g=svg.querySelector('.gorro');if(g){g.classList.remove('bote');void g.getBBox();g.classList.add('bote');}corriendo=false;},1150);};
 const tv=setTimeout(volver,8600);
 ov.addEventListener('click',e=>{if(!e.target.closest('a'))volver();});
 addEventListener('keydown',function esc(e){if(e.key==='Escape'){volver();removeEventListener('keydown',esc);}});
}
logo.addEventListener('click',e=>{e.preventDefault();jugar();});
})();
