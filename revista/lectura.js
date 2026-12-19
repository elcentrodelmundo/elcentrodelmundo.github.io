/* Tiempo de lectura: se calcula solo, arriba de cada artículo */
(()=>{
const go=()=>{
  const art=document.querySelector('article.art')||document.querySelector('article');
  const meta=art&&art.querySelector('.meta');
  if(!art||!meta||art.querySelector('.lectura'))return;
  const c=document.body.cloneNode(true);
  c.querySelectorAll('header,nav,footer,.mast,.nav,.coment,#comentarios,.share,.mas,.otros,svg,canvas,script,style,noscript,button,figure,table,select,.refs,.src,.chips,.tt,.meta,.cat,[aria-hidden="true"],[hidden]').forEach(e=>e.remove());
  const txt=c.textContent;
  const pal=(txt.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/g)||[]).length;
  const min=Math.max(1,Math.ceil(pal/230));
  if(!document.getElementById('lectura-css')){
    const st=document.createElement('style');st.id='lectura-css';
    st.textContent='.lectura{display:inline-flex;align-items:center;gap:6px;margin:10px 0 0;padding:3px 10px 3px 8px;border:1px solid #e6e9d8;border-radius:999px;background:#f8faea;font:500 12.5px/1.4 "Inter",system-ui,sans-serif;color:#5b6672}.lectura svg{width:14px;height:14px;flex:none}.lectura b{color:#3f4c0a;font-weight:700}';
    document.head.appendChild(st);
  }
  const d=document.createElement('p');d.className='lectura';
  d.setAttribute('title',pal.toLocaleString('es-EC')+' palabras');
  d.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#3f4c0a" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span><b>'+min+' min</b> de lectura'+'</span>';
  meta.insertAdjacentElement('afterend',d);
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
