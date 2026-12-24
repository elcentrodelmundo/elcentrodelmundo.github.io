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
  o.innerHTML='<p class="es-a"><b>El Centro del Mundo</b> te desea una</p><p class="es-t">'+[...txt].map((c,i)=>c===' '?'<span class="sp"> </span>':`<span style="animation-delay:${.6+i*.07}s">${c}</span>`).join('')+'</p><div class="es-r"></div><p class="es-s">Toca para continuar</p>';
  if(!RM)for(let k=0;k<38;k++){const n=document.createElement('i');const s=3+Math.random()*6;n.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;opacity:${.5+Math.random()*.5};animation-duration:${5+Math.random()*6}s;animation-delay:${-Math.random()*8}s;--dx:${(Math.random()-.5)*80}px`;o.appendChild(n);}
  document.body.appendChild(o);document.documentElement.style.overflow='hidden';
  let done=false;const close=()=>{if(done)return;done=true;o.classList.add('fuera');document.documentElement.style.overflow='';setTimeout(()=>o.remove(),900);};
  o.addEventListener('click',close);addEventListener('keydown',close,{once:true});setTimeout(close,RM?2500:4200);
};
if(document.body)go();else addEventListener('DOMContentLoaded',go);
})();
