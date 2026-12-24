/* Los gráficos se dibujan mientras bajas, al ritmo de la lectura.
   Los títulos se escriben letra por letra. El texto queda fijo. */
(()=>{
/* ---- fotos: se revelan como en el cuarto oscuro (el estado inicial lo pone el <head>) ---- */
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.ilu img').forEach(im=>{
  if(quieto){im.classList.add('ya');return;}
  const go=()=>{const o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){o.disconnect();setTimeout(()=>im.classList.add('ya'),200);}}),{threshold:.25});o.observe(im);};
  if(im.complete)go();else{im.addEventListener('load',go,{once:true});im.addEventListener('error',()=>im.classList.add('ya'),{once:true});}
});
if(quieto)return;
const st=document.createElement('style');
st.textContent='.lt{opacity:0}.lt.v{opacity:1}.rv{opacity:1!important;transform:none!important}';
document.head.appendChild(st);
const ZONA='article,.blk,main';
const fuera=e=>e.closest('header,nav,footer,.coment,.share,.tt,.lectura,.chips,button,.ilu,.cat,.vivo');
const cl=v=>v<0?0:v>1?1:v;

/* ---- gráficos ---- */
const prep=g=>{ /* guarda cada pieza del gráfico con su posición horizontal */
  if(g._pz)return g._pz;
  const W=g.viewBox&&g.viewBox.baseVal&&g.viewBox.baseVal.width||g.getBoundingClientRect().width||1;
  const H=g.viewBox&&g.viewBox.baseVal&&g.viewBox.baseVal.height||g.getBoundingClientRect().height||1;
  const pz=[];
  g.querySelectorAll('path,polyline,line,rect,circle,text').forEach(e=>{
    let b;try{b=e.getBBox();}catch(_){return;}
    const tag=e.tagName,stroke=e.getAttribute('stroke'),fill=e.getAttribute('fill');
    if(stroke==='transparent'&&(fill==='transparent'||fill==='none'||!fill))return; /* zonas de toque */
    if(tag==='rect'&&(fill==='transparent'||b.width>W*.9))return;                    /* fondos */
    if(tag==='circle'&&+e.getAttribute('r')>14)return;                                  /* anillos con su propia animación */
    let modo='op';
    if((tag==='path'||tag==='polyline'||tag==='line')&&(!fill||fill==='none')&&stroke&&stroke!=='transparent'&&!e.getAttribute('stroke-dasharray'))modo='trazo';
    else if(tag==='rect')modo='barra';
    if(modo==='trazo')e.setAttribute('pathLength','1');
    if(modo==='barra'){e.style.transformBox='fill-box';e.style.transformOrigin=e.classList.contains('r')?'right center':(b.height>b.width*1.6?'center bottom':'left center');}
    pz.push({e,modo,x:cl(b.x/W),y:cl(b.y/H)});
  });
  return g._pz=pz;
};
const pinta=(g,p)=>{
  const pz=prep(g);
  pz.forEach(o=>{
    const t=o.modo==='trazo'?cl((p-o.x*.25-o.y*.1)/.65):cl((p-o.x*.45-o.y*.15)/.4);
    if(o.modo==='trazo'){o.e.style.strokeDasharray='1';o.e.style.strokeDashoffset=String(1-t);}
    else if(o.modo==='barra'){o.e.style.transform=(o.e.style.transformOrigin.startsWith('center')?'scaleY(':'scaleX(')+t+')';}
    else o.e.style.opacity=t;
  });
};
const limpia=g=>{(g._pz||[]).forEach(o=>{o.e.style.strokeDasharray='';o.e.style.strokeDashoffset='';o.e.style.transform='';o.e.style.opacity='';});g._pz=null;};
const lienzo=(c,p)=>{c.style.clipPath=p>=1?'':`inset(0 ${(100-p*100).toFixed(1)}% 0 0)`;};

const tick=()=>{
  const H=innerHeight;
  document.querySelectorAll(`:is(${ZONA}) svg, :is(${ZONA}) canvas`).forEach(g=>{
    if(g._hecho||fuera(g))return;
    const r=g.getBoundingClientRect();if(r.width<90||r.height<50)return; /* íconos */
    const p=cl((H*.97-r.top)/(H*.55+Math.min(r.height,H*.4)*.4));
    if(g._p==null&&p>=1){g._hecho=1;return;}           /* ya estaba a la vista */
    if(p<=(g._p||0)&&g._p!=null)return;               /* solo avanza */
    g._p=p;
    if(g.tagName==='canvas')lienzo(g,p);else pinta(g,p);
    if(p>=1){g._hecho=1;if(g.tagName!=='canvas')limpia(g);}
  });
};
let rq=0;const pide=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;tick();});};
addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide);
/* primera pasada cuando los gráficos ya existen */
const arranca=()=>{tick();setTimeout(tick,400);setTimeout(tick,1200);};
if(document.readyState==='complete')arranca();else addEventListener('load',arranca);
/* si un gráfico se vuelve a dibujar (botones, giro de pantalla) aparece completo */
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.tagName==='svg'&&n.closest&&n.closest('.panel.on,.colz'))n._hecho=1;}))).observe(document.body,{childList:true,subtree:true});

/* ---- títulos que se escriben ---- */
const tit=[...document.querySelectorAll(':is(article,.blk) :is(h2,h3)')].filter(h=>!fuera(h)&&h.getBoundingClientRect().top>innerHeight);
tit.forEach(h=>{
  const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
  ns.forEach(n=>{const f=document.createDocumentFragment();[...n.textContent].forEach(ch=>{const s=document.createElement('span');s.className='lt';s.textContent=ch;f.appendChild(s);});n.replaceWith(f);});
});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;io.unobserve(x.target);
  const ls=[...x.target.querySelectorAll('.lt')];let i=0;const pas=Math.max(12,Math.min(32,700/ls.length));
  const un=()=>{if(i<ls.length){ls[i++].classList.add('v');setTimeout(un,pas);}};un();}),{rootMargin:'0px 0px -12% 0px'});
tit.forEach(h=>io.observe(h));
})();
