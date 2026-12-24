/* Guía rápida: enseña dónde está la Biblioteca de PDF (Datos → Biblioteca). Se muestra una sola vez. */
(()=>{
const K='ecm-guia-bib',get=()=>{try{return localStorage.getItem(K)}catch(e){return'fin'}},put=v=>{try{localStorage.setItem(K,v)}catch(e){}};
const st=get();if(st==='fin')return;
const enDatos=/\/datos\/?$/.test(location.pathname);
if(enDatos&&st!=='2'&&location.hash==='#biblioteca'){put('fin');return;}
const css=`.eg-ov{position:fixed;inset:0;z-index:9998;pointer-events:auto}
.eg-ring{position:fixed;z-index:9999;border-radius:12px;box-shadow:0 0 0 9999px rgba(20,24,14,.62),0 0 0 3px #c7d40d;transition:all .35s cubic-bezier(.4,0,.2,1);pointer-events:none}
.eg-ring::after{content:"";position:absolute;inset:-8px;border-radius:16px;border:2px solid #c7d40d;animation:egp 1.4s ease-out infinite}
@keyframes egp{from{opacity:1;transform:scale(.96)}to{opacity:0;transform:scale(1.12)}}
.eg-b{position:fixed;z-index:10000;max-width:300px;background:#fffef6;color:#1b2016;border-radius:14px;padding:16px 16px 14px;box-shadow:0 18px 40px -12px rgba(0,0,0,.45);font:400 14px/1.45 Inter,system-ui,sans-serif;opacity:0;transform:translateY(6px);transition:opacity .3s,transform .3s}
.eg-b.v{opacity:1;transform:none}
.eg-b::before{content:"";position:absolute;top:-7px;left:var(--ax,30px);width:14px;height:14px;background:#fffef6;transform:rotate(45deg);border-radius:2px}
.eg-b .eg-k{display:inline-block;font:700 10px/1 Inter,sans-serif;letter-spacing:.14em;background:#c7d40d;padding:5px 8px;border-radius:99px;margin-bottom:8px}
.eg-b b{display:block;font:700 16px/1.25 Inter,sans-serif;margin-bottom:4px}
.eg-b .eg-a{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}
.eg-b button{font:600 13px Inter,sans-serif;border:0;border-radius:99px;padding:9px 14px;cursor:pointer}
.eg-b .eg-no{background:transparent;color:#55604a}.eg-b .eg-si{background:#1b2016;color:#fff}
.eg-b .eg-p{font-size:11px;color:#7a8270;margin-top:8px}`;
function show(el,txt,si,onSi){const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
const ov=document.createElement('div');ov.className='eg-ov';const ring=document.createElement('div');ring.className='eg-ring';
const b=document.createElement('div');b.className='eg-b';b.setAttribute('role','dialog');b.setAttribute('aria-label','Guía rápida');b.innerHTML=txt+`<div class="eg-a"><button class="eg-no" type="button">Ahora no</button><button class="eg-si" type="button">${si}</button></div>`;
document.body.append(ov,ring,b);
const place=()=>{const r=el.getBoundingClientRect(),p=6;Object.assign(ring.style,{left:r.left-p+'px',top:r.top-p+'px',width:r.width+2*p+'px',height:r.height+2*p+'px'});
const bw=Math.min(300,innerWidth-24),x=Math.max(12,Math.min(innerWidth-bw-12,r.left+r.width/2-bw/2));b.style.width=bw+'px';b.style.left=x+'px';b.style.top=r.bottom+p+14+'px';b.style.setProperty('--ax',Math.max(14,Math.min(bw-28,r.left+r.width/2-x-7))+'px');};
place();requestAnimationFrame(()=>b.classList.add('v'));
const end=v=>{put(v);removeEventListener('resize',place);removeEventListener('scroll',place,true);[ov,ring,b].forEach(e=>e.remove());removeEventListener('keydown',kd);};
const kd=e=>{if(e.key==='Escape')end('fin');};
addEventListener('resize',place);addEventListener('scroll',place,true);addEventListener('keydown',kd);
b.querySelector('.eg-no').onclick=()=>end('fin');ov.onclick=()=>end('fin');
b.querySelector('.eg-si').onclick=()=>{end(onSi.v);onSi.f();};b.querySelector('.eg-si').focus({preventScroll:true});}
function esperar(f){let n=0;const t=setInterval(()=>{n++;const sal=document.querySelector('.ecm-sal');if((!sal||!sal.isConnected)||n>40){clearInterval(t);setTimeout(f,900);}},300);}
function paso1(){const a=[...document.querySelectorAll('.nav a')].find(x=>/datos\/?$/.test(x.getAttribute('href')||''));if(!a)return;
const w=a.parentElement;if(w&&w.scrollWidth>w.clientWidth)w.scrollLeft=a.offsetLeft-w.clientWidth+a.offsetWidth+16;
if(a.getBoundingClientRect().top<0||a.getBoundingClientRect().bottom>innerHeight)a.scrollIntoView({block:'center'});
show(a,`<span class="eg-k">NUEVO</span><b>Biblioteca en PDF</b>Toca <strong>Datos</strong> y descarga aquí todas las publicaciones en PDF, para leerlas sin internet.<p class="eg-p">Paso 1 de 2</p>`,'Mostrarme',{v:'2',f:()=>{location.href=a.href;}});}
function paso2(){const f=document.querySelector('.fold[data-f="biblioteca"]');if(!f){put('fin');return;}
f.scrollIntoView({block:'center'});setTimeout(()=>show(f,`<span class="eg-k">BIBLIOTECA</span><b>Aquí están los cuadernos</b>Abre esta carpeta: cada artículo del blog está en PDF, con sus gráficos y fuentes, listo para descargar.<p class="eg-p">Paso 2 de 2</p>`,'Abrir biblioteca',{v:'fin',f:()=>{f.click();}}),400);}
const go=()=>esperar(enDatos?paso2:paso1);
document.readyState==='complete'?go():addEventListener('load',go);
})();
