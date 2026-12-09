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
.ecmx .clon{position:absolute;left:0;top:0;transform-origin:0 0;overflow:visible;z-index:2;filter:drop-shadow(0 18px 30px rgba(27,32,22,.25))}
.ecmx{cursor:pointer}
.ecmx .fondo{position:absolute;inset:0;opacity:0;background:radial-gradient(110% 80% at 50% 38%,#1d4a2c,#0e2417 60%,#07150d)}
.ecmx .estrellas{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 28% 72%,#fff,transparent),radial-gradient(1.5px 1.5px at 45% 12%,#ffe9a8,transparent),radial-gradient(1px 1px at 63% 30%,#fff,transparent),radial-gradient(2px 2px at 82% 16%,#fff,transparent),radial-gradient(1px 1px at 90% 64%,#ffe9a8,transparent),radial-gradient(1.5px 1.5px at 8% 86%,#fff,transparent),radial-gradient(1px 1px at 72% 88%,#fff,transparent),radial-gradient(1.2px 1.2px at 36% 44%,#fff,transparent),radial-gradient(1.2px 1.2px at 58% 58%,#ffe9a8,transparent);animation:ecmTit 2.4s ease-in-out infinite alternate}
@keyframes ecmTit{from{opacity:.45}to{opacity:1}}
.ecmx .saludo{position:absolute;left:0;right:0;text-align:center;opacity:0;padding:0 16px}
.ecmx .saludo b{display:block;font:800 clamp(30px,8vw,54px)/1.05 Oswald,sans-serif;text-transform:uppercase;letter-spacing:.5px;background:linear-gradient(90deg,#fdfdf6,#ecf0ad,#c7d40d,#ffd23f,#fdfdf6);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ecmBrillo 3s linear infinite}
.ecmx .saludo span{display:block;margin-top:10px;font:500 14px Inter,sans-serif;color:#cfe0c4}
@keyframes ecmBrillo{to{background-position:-200% 0}}
/* decoración del mapa */
.logo svg .dec .lz{animation:ecmChase 1.6s steps(3) infinite}
.logo svg .dec .l1{animation-delay:-.53s}.logo svg .dec .l2{animation-delay:-1.06s}
@keyframes ecmChase{0%,100%{opacity:1}33%{opacity:.35}66%{opacity:.75}}
.logo svg .dec .fo{animation:ecmFo 1.4s ease-in-out infinite;animation-delay:calc(var(--i)*-.11s)}
@keyframes ecmFo{0%,100%{opacity:1}50%{opacity:.4}}
.logo svg .dec .oro{filter:drop-shadow(0 0 1.5px #ffd23f)}
.logo svg .dec .destellos path{transform-box:fill-box;transform-origin:center;animation:ecmDest 2.2s ease-in-out infinite;animation-delay:calc(var(--i)*-.45s)}
@keyframes ecmDest{0%,100%{transform:scale(.2);opacity:0}50%{transform:scale(1);opacity:1}}
/* entrada en secuencia (versión grande) */
.logo svg .dec.anim .nieveTop{animation:ecmCae .9s cubic-bezier(.3,1.4,.5,1) both}
@keyframes ecmCae{from{transform:translateY(-14px);opacity:0}to{transform:none;opacity:1}}
.logo svg .dec.anim .rev{stroke-dasharray:1;animation:ecmTraza 1.6s ease-in-out .35s both}
@keyframes ecmTraza{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.logo svg .dec.anim .guirn{animation:ecmAparece .5s ease 1.4s both}
.logo svg .dec.anim .fo{animation:ecmEnc .35s ease both,ecmFo 1.4s ease-in-out infinite;animation-delay:calc(1.5s + var(--i)*.08s),calc(2.6s + var(--i)*-.11s)}
@keyframes ecmEnc{from{opacity:0;transform:scale(0)}to{opacity:1}}
.logo svg .dec.anim .fo{transform-box:fill-box;transform-origin:center}
.logo svg .dec.anim .oro{animation:ecmAparece .8s ease 2.2s both}
.logo svg .dec.anim .destellos{animation:ecmAparece .6s ease 2.5s both}
@keyframes ecmAparece{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.logo svg .dec *{animation:none!important}}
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
/* nieve */
function nevar(ms){const c=document.createElement('canvas');c.className='ecm-nieve';document.body.appendChild(c);const x=c.getContext('2d');let W,H;const rs=()=>{W=c.width=innerWidth*devicePixelRatio;H=c.height=innerHeight*devicePixelRatio;};rs();
 const n=Math.round(Math.min(160,innerWidth/5)),F=[];for(let i=0;i<n;i++)F.push({x:Math.random()*W,y:-Math.random()*H,r:(1+Math.random()*3)*devicePixelRatio,v:(.6+Math.random()*1.6)*devicePixelRatio,a:Math.random()*6,w:.5+Math.random()});
 const t0=performance.now();(function f(t){const k=t-t0;x.clearRect(0,0,W,H);const al=k>ms-1200?Math.max(0,(ms-k)/1200):1;x.fillStyle=`rgba(255,255,255,${.95*al})`;x.strokeStyle=`rgba(160,200,225,${.6*al})`;
 for(const p of F){p.y+=p.v;p.a+=.02*p.w;p.x+=Math.sin(p.a)*.6*devicePixelRatio;if(p.y>H+10&&k<ms-1500){p.y=-10;p.x=Math.random()*W;}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();x.lineWidth=.6;x.stroke();}
 if(k<ms)requestAnimationFrame(f);else c.remove();})(t0);}


/* cada 5 minutos: nieve en toda la página y pasa Santa en su trineo, con cascabeles */
const RENO=(id,nariz)=>`<g class="reno ${id}">
<path class="cola" d="M-33 -6c-7-5-10 1-5 4z" fill="#f4efe6"/>
<g class="pata ph1" style="transform-origin:-20px 4px"><path d="M-20 4L-34 14L-46 15" stroke="url(#gPata)" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46 15l-5 1" stroke="#2b1c10" stroke-width="5" stroke-linecap="round"/></g>
<g class="pata ph2" style="transform-origin:-14px 6px"><path d="M-14 6L-24 17L-36 20" stroke="url(#gPata)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-36 20l-5 1" stroke="#2b1c10" stroke-width="4.5" stroke-linecap="round"/></g>
<ellipse cx="0" cy="0" rx="35" ry="14.5" fill="url(#gReno)"/>
<ellipse cx="-2" cy="7" rx="26" ry="6" fill="#e2c39b" opacity=".75"/>
<g class="pata pf1" style="transform-origin:22px 4px"><path d="M22 4L36 14L50 12" stroke="url(#gPata)" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 12l5-1" stroke="#2b1c10" stroke-width="5" stroke-linecap="round"/></g>
<g class="pata pf2" style="transform-origin:16px 6px"><path d="M16 6L26 18L40 19" stroke="url(#gPata)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 19l5 0" stroke="#2b1c10" stroke-width="4.5" stroke-linecap="round"/></g>
<path d="M20 -8C28 -16 33 -27 37 -33L49 -29C45 -19 40 -7 30 4Z" fill="url(#gReno)"/>
<path d="M28 -18C31 -23 34 -28 37 -31" stroke="#f4efe6" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<g class="cabeza" style="transform-origin:42px -30px">
<path d="M45 -38C42 -49 37 -55 30 -60M41 -49C35 -51 31 -49 29 -45M38 -54C40 -61 45 -63 50 -66M50 -38C52 -49 57 -55 64 -60M55 -49C61 -50 64 -47 66 -43M59 -55C58 -61 60 -65 64 -68" stroke="#7a5230" stroke-width="3.2" fill="none" stroke-linecap="round"/>
<ellipse cx="50" cy="-32" rx="12" ry="8" fill="url(#gReno)" transform="rotate(12 50 -32)"/>
<ellipse cx="60" cy="-28" rx="7" ry="5.5" fill="#c99a6a"/>
<path d="M43 -38l-10-6l5 9z" fill="#8a5a30"/><path d="M42 -38.5l-6-3.4l3 5z" fill="#e8c9a6"/>
<circle cx="52" cy="-35" r="1.7" fill="#1b1209"/><circle cx="52.5" cy="-35.6" r=".5" fill="#fff"/>
${nariz?'<circle class="brillo" cx="66" cy="-28" r="8" fill="url(#gNariz)"/><circle cx="66" cy="-28" r="3.4" fill="#ff2a1f"/>':'<circle cx="66" cy="-28" r="3" fill="#2b1c10"/>'}
</g>
<path d="M20 -12C27 -4 29 5 24 13" stroke="#b3201c" stroke-width="4.5" fill="none"/>
<g class="cascabeles"><circle cx="24.5" cy="-5" r="2.8" fill="url(#gOro)"/><circle cx="26.5" cy="1.5" r="2.8" fill="url(#gOro)"/><circle cx="25.5" cy="8" r="2.8" fill="url(#gOro)"/></g>
<path d="M-12 -14C0 -17 12 -16 20 -12" stroke="#b3201c" stroke-width="3.5" fill="none"/>
</g>`;
const SANTA_SVG=`<svg viewBox="0 0 470 190" aria-hidden="true">
<defs>
<linearGradient id="gTraje" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef4b43"/><stop offset=".6" stop-color="#c62026"/><stop offset="1" stop-color="#8e1218"/></linearGradient>
<linearGradient id="gPiel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbd9c0"/><stop offset="1" stop-color="#e9a78a"/></linearGradient>
<linearGradient id="gPiel2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e2ea"/></linearGradient>
<linearGradient id="gTrineo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d32f2f"/><stop offset=".55" stop-color="#9b1515"/><stop offset="1" stop-color="#5e0b0b"/></linearGradient>
<linearGradient id="gOro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#e5b53a"/><stop offset="1" stop-color="#a87412"/></linearGradient>
<linearGradient id="gReno" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98450"/><stop offset=".6" stop-color="#8a5a30"/><stop offset="1" stop-color="#5f3c1d"/></linearGradient>
<linearGradient id="gPata" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a30"/><stop offset="1" stop-color="#4e3117"/></linearGradient>
<linearGradient id="gSaco" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b98d5c"/><stop offset="1" stop-color="#6f4a24"/></linearGradient>
<radialGradient id="gNariz"><stop offset="0" stop-color="#ff5a4a" stop-opacity=".9"/><stop offset="1" stop-color="#ff2a1f" stop-opacity="0"/></radialGradient>
</defs>
<g class="estela"><circle cx="4" cy="132" r="2"/><circle cx="-14" cy="124" r="1.5"/><circle cx="-30" cy="136" r="1.2"/><circle cx="-46" cy="128" r="1"/></g>
<path d="M30 160H168C190 160 204 148 202 132C200 120 186 120 186 131" fill="none" stroke="url(#gOro)" stroke-width="5" stroke-linecap="round"/>
<path d="M58 140V160M146 140V160" stroke="url(#gOro)" stroke-width="4"/>
<path d="M44 56C36 44 46 30 60 34C72 26 88 34 86 50C92 60 84 76 70 76H52C38 76 34 64 44 56Z" fill="url(#gSaco)"/>
<rect x="48" y="30" width="20" height="18" rx="2" fill="#2e7d32"/><path d="M58 30v18M48 39h20" stroke="#ffd54f" stroke-width="3"/>
<rect x="66" y="38" width="16" height="15" rx="2" fill="#1e5aa8"/><path d="M74 38v15M66 45.5h16" stroke="#e53935" stroke-width="3"/>
<path d="M54 27c-4-6 2-8 4-3c2-5 8-3 4 3" stroke="#ffd54f" stroke-width="2" fill="none"/>
<g class="santa">
<g class="brazo2" style="transform-origin:106px 76px"><path d="M106 76C100 66 96 56 94 46" stroke="url(#gTraje)" stroke-width="11" stroke-linecap="round" fill="none"/><rect x="87" y="44" width="14" height="6" rx="3" fill="url(#gPiel2)" transform="rotate(-20 94 47)"/><circle cx="93" cy="39" r="6" fill="#1f1f1f"/></g>
<ellipse cx="118" cy="88" rx="29" ry="27" fill="url(#gTraje)"/>
<path d="M118 62V114" stroke="url(#gPiel2)" stroke-width="7"/>
<rect x="90" y="93" width="56" height="8" fill="#1d1d1d"/><rect x="113" y="91" width="11" height="12" rx="2" fill="none" stroke="url(#gOro)" stroke-width="2.6"/>
<circle cx="124" cy="48" r="15" fill="url(#gPiel)"/>
<path d="M110 50C107 70 116 82 128 82C141 82 146 68 142 52C136 58 120 60 110 50Z" fill="url(#gPiel2)"/>
<path d="M113 60c3 6 2 12-1 16M121 64c2 6 2 11 0 15M131 64c1 6 0 11-2 15M138 60c0 6-1 10-4 14" stroke="#c9d4dd" stroke-width="1.4" fill="none"/>
<path d="M120 57C124 52 132 52 136 56C141 52 146 54 146 58C140 61 128 61 120 57Z" fill="#fff"/>
<circle cx="138" cy="52" r="3.4" fill="#f08c7c"/>
<circle cx="131" cy="54" r="4" fill="#f4a08f" opacity=".55"/>
<path d="M128 42c2-2 6-2 8 0" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="132" cy="46" r="1.7" fill="#2b1c10"/>
<path class="gorro2" d="M108 40C104 24 92 18 78 26C76 30 80 34 84 32C92 28 100 32 104 42Z" fill="url(#gTraje)"/>
<path d="M107 42C110 26 130 22 140 36Z" fill="url(#gTraje)"/>
<rect x="104" y="35" width="40" height="9" rx="4.5" fill="url(#gPiel2)"/>
<circle class="pompon" cx="79" cy="29" r="6.5" fill="url(#gPiel2)"/>
<path d="M140 80C152 82 160 84 168 84" stroke="url(#gTraje)" stroke-width="10" stroke-linecap="round" fill="none"/>
<circle cx="170" cy="84" r="6.2" fill="#1f1f1f"/>
</g>
<path d="M22 104C20 78 42 68 56 80C62 86 58 98 50 100L156 104C176 104 186 90 188 76L198 78C198 112 178 140 140 140H52C32 140 24 126 22 104Z" fill="url(#gTrineo)"/>
<path d="M50 100L156 104C174 104 184 92 187 80" fill="none" stroke="url(#gOro)" stroke-width="3.5"/>
<path d="M40 82c-6 0-8 8-2 10c5 2 9-4 5-8" fill="none" stroke="url(#gOro)" stroke-width="3"/>
<path d="M70 120c10-8 20 8 30 0c10-8 20 8 30 0" fill="none" stroke="url(#gOro)" stroke-width="2.5"/>
<path class="riendas" d="M172 84C220 80 250 98 283 94M172 84C240 64 340 76 391 74" fill="none" stroke="#6b2a1a" stroke-width="1.8"/>
<g transform="translate(262,104)">${RENO('r1',false)}</g>
<g transform="translate(370,86)">${RENO('r2',true)}</g>
</svg>`;
const st2=document.createElement('style');st2.textContent=`
.ecm-santa{position:fixed;left:0;top:0;z-index:9997;width:clamp(240px,40vw,440px);pointer-events:none;will-change:transform}
.ecm-santa svg{width:100%;height:auto;display:block;overflow:visible;filter:drop-shadow(0 10px 12px rgba(20,26,16,.28))}
.ecm-santa .brazo2{transform-box:view-box;animation:ecmSaluda .55s ease-in-out infinite alternate}
@keyframes ecmSaluda{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
.ecm-santa .pata{transform-box:view-box}
.ecm-santa .pf1,.ecm-santa .ph2{animation:ecmPata .42s ease-in-out infinite alternate}
.ecm-santa .pf2,.ecm-santa .ph1{animation:ecmPata .42s ease-in-out infinite alternate-reverse}
@keyframes ecmPata{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
.ecm-santa .cabeza{transform-box:view-box;animation:ecmCab .84s ease-in-out infinite alternate}
@keyframes ecmCab{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.ecm-santa .r2 .pata,.ecm-santa .r2 .cabeza{animation-delay:-.21s}
.ecm-santa .cascabeles{animation:ecmCasc .12s linear infinite alternate}
@keyframes ecmCasc{from{transform:translateY(-.8px)}to{transform:translateY(.8px)}}
.ecm-santa .brillo{animation:ecmBri 1s ease-in-out infinite alternate}
@keyframes ecmBri{from{opacity:.4}to{opacity:1}}
.ecm-santa .santa{animation:ecmRebote .84s ease-in-out infinite alternate}
@keyframes ecmRebote{from{transform:translateY(0)}to{transform:translateY(1.5px)}}
.ecm-santa .estela circle{fill:#ffd23f;animation:ecmChispa .5s ease-in-out infinite alternate}
@keyframes ecmChispa{from{opacity:.2}to{opacity:1}}
.ecm-chispa{position:fixed;left:0;top:0;width:7px;height:7px;z-index:9996;pointer-events:none;background:#ffd23f;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)}
@media(prefers-reduced-motion:reduce){.ecm-santa{display:none}}`;document.head.appendChild(st2);

/* sonido: el navegador solo permite audio después de que la persona toque la página */
let actx=null;
const desbloquear=()=>{try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume();}catch(e){}};
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,desbloquear,{passive:true}));
function sonidoSanta(dur){
 if(!actx||actx.state!=='running')return;
 const t0=actx.currentTime,out=actx.createGain();out.gain.setValueAtTime(0,t0);out.gain.linearRampToValueAtTime(.5,t0+1.2);out.gain.setValueAtTime(.5,t0+dur-2);out.gain.linearRampToValueAtTime(0,t0+dur);out.connect(actx.destination);
 // cascabeles del trineo: golpes metálicos cortos y desordenados
 const nb=actx.createBuffer(1,actx.sampleRate*.08,actx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=(Math.random()*2-1)*Math.pow(1-i/nd.length,4);
 for(let t=0;t<dur;t+=.09+Math.random()*.06){const at=t0+t;
  const n=actx.createBufferSource();n.buffer=nb;const bp=actx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=5200+Math.random()*2500;bp.Q.value=4;const g=actx.createGain();g.gain.value=.22;n.connect(bp);bp.connect(g);g.connect(out);n.start(at);
  [3800,5600,7300].forEach((f,j)=>{const o=actx.createOscillator(),gg=actx.createGain();o.type='sine';o.frequency.value=f*(1+Math.random()*.03);gg.gain.setValueAtTime(0,at);gg.gain.linearRampToValueAtTime(.05/(j+1),at+.002);gg.gain.exponentialRampToValueAtTime(.0001,at+.16);o.connect(gg);gg.connect(out);o.start(at);o.stop(at+.18);});}
 // melodía de campanitas: estribillo de "Jingle Bells" (dominio público, 1857)
 const N={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99};
 const M=[['E',1],['E',1],['E',2],['E',1],['E',1],['E',2],['E',1],['G',1],['C',1.5],['D',.5],['E',4],['F',1],['F',1],['F',1.5],['F',.5],['F',1],['E',1],['E',1],['E',.5],['E',.5],['E',1],['D',1],['D',1],['E',1],['D',2],['G',2]];
 let tt=t0+1,b=.24;
 M.forEach(([k,d])=>{const f=N[k];[[1,.16],[2,.05],[3.01,.025]].forEach(([h,a])=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f*h;g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(a,tt+.008);g.gain.exponentialRampToValueAtTime(.0001,tt+Math.max(.5,d*b*2.2));o.connect(g);g.connect(out);o.start(tt);o.stop(tt+Math.max(.55,d*b*2.3));});tt+=d*b;});
}
let visitando=false;
function visitaSanta(){
 if(visitando||document.hidden||(typeof corriendo!=='undefined'&&corriendo)||document.getElementById('intro'))return;
 if(RM){nevar(5000);return;}
 visitando=true;nevar(12000);
 const s=document.createElement('div');s.className='ecm-santa';s.innerHTML=SANTA_SVG;document.body.appendChild(s);
 const W=innerWidth,H=innerHeight,w=s.offsetWidth,y0=H*(.1+Math.random()*.12),dur=10000,t0=performance.now();let last=0;
 sonidoSanta(dur/1000);
 (function f(t){const u=(t-t0)/dur;if(u>=1){s.remove();visitando=false;return;}
  const x=-w+(W+w*2)*u,y=y0+Math.sin(u*Math.PI*3)*16-u*34,rot=Math.cos(u*Math.PI*3)*-3.5;
  s.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg)`;
  if(t-last>60){last=t;const c=document.createElement('i');c.className='ecm-chispa';document.body.appendChild(c);const cx=x+w*.02,cy=y+w*.29;
   c.animate([{transform:`translate(${cx}px,${cy}px) scale(1)`,opacity:1},{transform:`translate(${cx-24}px,${cy+30+Math.random()*34}px) scale(.2)`,opacity:0}],{duration:1200,easing:'ease-out'}).onfinish=()=>c.remove();}
  requestAnimationFrame(f);})(t0);
}
/* horario: una visita de bienvenida por sesión y luego cada 10 a 15 minutos,
   contando el tiempo entre páginas (portada y artículos) para no interrumpir la lectura */
const prox=()=>Date.now()+(10+Math.random()*5)*60*1000;
const leer=()=>{try{return +sessionStorage.getItem('ecm_santa_prox')||0;}catch(e){return 0;}};
const fijar=v=>{try{sessionStorage.setItem('ecm_santa_prox',String(v));}catch(e){}};
if(!leer())fijar(Date.now()+8000);
setInterval(()=>{if(Date.now()>=leer()&&!visitando&&!document.hidden){fijar(prox());visitaSanta();}},4000);


if(!ANIM)return;

const logo=logos[0];if(!logo)return;const svg=logo.querySelector('svg');
logo.classList.add('helado','tocable');
let pista=null;
try{if(!localStorage.getItem('ecm_nav_toque')){setTimeout(()=>{if(corriendo||document.getElementById('intro'))return;const r=svg.getBoundingClientRect();pista=document.createElement('div');pista.className='ecm-toca';pista.innerHTML=COPO+'Tócame';pista.style.left=(r.left+scrollX)+'px';pista.style.top=(r.bottom+scrollY+8)+'px';document.body.appendChild(pista);setTimeout(()=>pista&&pista.remove(),7000);},1800);}}catch(e){}

/* sonido: cascabeles suaves */
let ac=null;
function cascabeles(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const t0=ac.currentTime,o=ac.createGain();o.gain.value=.16;o.connect(ac.destination);
 [0,.11,.22,.5,.61,.72,1.1].forEach((d,i)=>{[2093,2637,3136].forEach((f,j)=>{const s=ac.createOscillator(),g=ac.createGain();s.type='sine';s.frequency.value=f*(1+((i+j)%3)*.004);const t=t0+d+j*.012;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35/(j+1),t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.45);s.connect(g);g.connect(o);s.start(t);s.stop(t+.5);});});}catch(e){}}

var corriendo=false;
/* decoración navideña del mapa: nieve encima, luces en el contorno,
   guirnalda en la línea ecuatorial, Galápagos que brillan y destellos */
function decorar(sv,grande){
 if(sv.querySelector('.dec'))return;
 const m=sv.querySelector('g.mapa');if(!m)return;const ps=m.querySelectorAll('path');const tierra=ps[0],islas=ps[1];
 const d=el('g',{class:'dec'+(grande?' anim':'')});const gp=sv.querySelector('.gorro');if(gp)sv.insertBefore(d,gp.parentNode);else sv.appendChild(d);
 const df=el('defs',{},d);const mk=el('mask',{id:'mlu'+(grande?'g':'p')},df);
 el('path',{class:'rev',d:tierra.getAttribute('d'),fill:'none',stroke:'#fff','stroke-width':6,pathLength:1},mk);
 // luces en el contorno
 const lu=el('g',{class:'luces',mask:`url(#mlu${grande?'g':'p'})`},d);
 [['#ff4d3d',0],['#ffd23f',2.6],['#5cc8ff',5.2]].forEach(([c,o],i)=>el('path',{class:'lz l'+i,d:tierra.getAttribute('d'),fill:'none',stroke:c,'stroke-width':1.5,'stroke-linecap':'round','stroke-dasharray':'0 7.8','stroke-dashoffset':-o},lu));
 // nieve sobre el recuadro
 el('path',{class:'nieveTop',d:'M2 13C2 6 6 2 12 2H48C54 2 58 6 58 13C56 15.5 54 15.5 52.5 13.5C50.5 16 47.5 16.5 45.5 13.8C43 16.8 39.5 16.6 37.5 13.6C35 16 32 16 30.5 13.7C28 16.5 24.5 16.3 22.8 13.6C20.5 15.8 17.6 15.6 16 13.4C13.8 16.4 10 16 8.5 13.3C6.5 15.5 3.8 15.3 2 13Z',fill:'#fff',stroke:'#d6e9f4','stroke-width':.6},d);
 // guirnalda ecuatorial
 const gz=el('g',{class:'guirn'},d);el('path',{d:'M2 30Q16 33 30 30T58 30',fill:'none',stroke:'#2f5d1c','stroke-width':1},gz);
 for(let i=0;i<13;i++){const x=4+i*4.33,y=30+Math.sin(i/12*Math.PI*2)*-1.1+1.2;el('circle',{class:'fo',cx:x,cy:y,r:1.15,fill:['#ff4d3d','#ffd23f','#5cc8ff','#ff8fd0'][i%4],style:`--i:${i}`},gz);}
 // Galápagos doradas
 if(islas){el('path',{class:'oro',d:islas.getAttribute('d'),fill:'#ffd23f'},d);}
 // destellos
 const ds=el('g',{class:'destellos'},d);[[8,40],[52,44],[47,8],[14,50],[56,34]].forEach(([x,y],i)=>el('path',{d:`M${x} ${y-2.6}L${x+.7} ${y-.7}L${x+2.6} ${y}L${x+.7} ${y+.7}L${x} ${y+2.6}L${x-.7} ${y+.7}L${x-2.6} ${y}L${x-.7} ${y-.7}Z`,fill:'#fff',style:`--i:${i}`},ds));
}
function jugar(){
 if(corriendo)return;corriendo=true;if(pista){pista.remove();pista=null;}try{localStorage.setItem('ecm_nav_toque','1');}catch(e){}
 cascabeles();nevar(RM?3000:9000);
 if(RM){logo.classList.remove('helado');decorar(svg,false);setTimeout(()=>corriendo=false,1200);return;}
 const r=svg.getBoundingClientRect(),W=innerWidth,H=innerHeight;
 const S=Math.min(W*.66,H*.42,380),k=S/r.width,cx=W/2,cy=H*.40,tx=cx-S/2,ty=cy-S/2;
 const ov=document.createElement('div');ov.className='ecmx';ov.setAttribute('aria-hidden','true');
 ov.innerHTML=`<div class="fondo"><i class="estrellas"></i></div><div class="saludo" style="top:${cy+S/2+34}px"><b>¡Se aproximan las fiestas!</b><span>Feliz diciembre, curiosos</span></div>`;
 const old=svg.querySelector('.dec');if(old)old.remove();
 const clon=svg.cloneNode(true);clon.classList.add('clon');clon.style.width=r.width+'px';clon.style.height=r.height+'px';clon.style.transform=`translate(${r.left}px,${r.top}px)`;
 const wrap=document.createElement('div');wrap.className='helado logo';wrap.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:2';wrap.appendChild(clon);ov.appendChild(wrap);
 document.body.appendChild(ov);svg.style.visibility='hidden';
 const fondo=ov.querySelector('.fondo'),sal=ov.querySelector('.saludo');
 const an=(e,kf,o)=>e.animate(kf,Object.assign({fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'},o));
 const at=(x,y)=>`translate(${x}px,${y}px)`;
 // 1) deshielo
 an(clon,[{transform:at(r.left,r.top)+' rotate(0)'},{transform:at(r.left,r.top)+' rotate(-4deg)'},{transform:at(r.left,r.top)+' rotate(4deg)'},{transform:at(r.left,r.top)+' rotate(-2deg)'},{transform:at(r.left,r.top)+' rotate(0)'}],{duration:650,easing:'ease-in-out'});
 setTimeout(()=>{wrap.classList.remove('helado');logo.classList.remove('helado');
  for(let i=0;i<12;i++){const h=document.createElement('i');h.className='hielo';ov.appendChild(h);const g=Math.random()*Math.PI*2,dd=40+Math.random()*70,x0=r.left+r.width/2,y0=r.top+r.height/2;
   an(h,[{transform:at(x0,y0)+' scale(1)',opacity:1},{transform:at(x0+Math.cos(g)*dd,y0+Math.sin(g)*dd+50)+' scale(.3) rotate(160deg)',opacity:0}],{duration:900,easing:'cubic-bezier(.2,.6,.4,1)'});}},380);
 // 2) crece hasta el centro, sobre una noche de Navidad
 setTimeout(()=>{an(fondo,[{opacity:0},{opacity:1}],{duration:800});
  an(clon,[{transform:at(r.left,r.top)+' scale(1)'},{transform:at(tx,ty)+` scale(${k})`}],{duration:1000,easing:'cubic-bezier(.5,0,.2,1)'});},900);
 // 3) se vuelve navideño: nieve, luces, guirnalda, islas doradas, destellos
 setTimeout(()=>{decorar(clon,true);const g=clon.querySelector('.gorro');if(g){g.classList.add('bote');}},1950);
 setTimeout(()=>an(sal,[{opacity:0,transform:'translateY(16px) scale(.96)'},{opacity:1,transform:'none'}],{duration:700}),4200);
 // 4) regresa a su puesto, ya decorado y con el gorrito
 let fin=null;
 const volver=()=>{if(fin)return;clearTimeout(tv);fin=true;if(!clon.querySelector('.dec'))decorar(clon,true);
  const s2=svg.getBoundingClientRect();an(sal,[{opacity:1},{opacity:0}],{duration:300});
  an(clon,[{transform:getComputedStyle(clon).transform},{transform:at(s2.left,s2.top)+' scale(1)'}],{duration:950,delay:150,easing:'cubic-bezier(.5,0,.2,1)'});
  an(fondo,[{opacity:getComputedStyle(fondo).opacity},{opacity:0}],{duration:700,delay:450});
  setTimeout(()=>{ov.remove();decorar(svg,false);svg.style.visibility='';const g=svg.querySelector('.gorro');if(g){g.classList.remove('bote');void g.getBBox();g.classList.add('bote');}corriendo=false;},1150);};
 const tv=setTimeout(volver,7600);
 ov.addEventListener('click',()=>volver());
 addEventListener('keydown',function esc(e){if(e.key==='Escape'){volver();removeEventListener('keydown',esc);}});
}
logo.addEventListener('click',e=>{e.preventDefault();jugar();});
})();
