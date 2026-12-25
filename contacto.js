/* Contacto de RJ Studio siempre a mano: un solo archivo para el portafolio, las demos y los proyectos.
   Uso: <script src="contacto.js" data-hide="#contacto"></script>
   data-hide: secciones que ya tienen el contacto a la vista (ahí el botón se aparta).
   data-lift / data-lift-d: altura extra en celular / computadora cuando la página tiene su propia barra abajo. */
window.RJ_WA='';   // WhatsApp de RJ Studio: código de país y número, solo dígitos. Vacío = no se muestra.
(()=>{
  const me=document.currentScript,base=new URL('.',me.src),d=me.dataset;
  if(window.name==='rjdemo')return;   // dentro del celular de muestra no hace falta
  const home=new URL('.',location.href).pathname===base.pathname;
  const MAIL=['robertojtm2015','gmail.com'].join('@');
  const X={
    es:{b:'Contacto',bd:'Contacta a RJ Studio',t:'Habla con RJ Studio',s:'Cuéntanos qué necesitas. Sin compromiso.',w:'WhatsApp',ws:'Escribe ahora',c:'Solicitar una llamada',cs:'Elige el día y la franja que prefieres',p:'Pedir presupuesto',ps:'Marca los servicios que te interesan',m:'Escribir un correo',x:'Cerrar',q:'Hola, RJ Studio: vi su web y quiero información.',qd:'Hola, RJ Studio: vi uno de sus proyectos y quiero algo así para mi negocio.'},
    de:{b:'Kontakt',bd:'RJ Studio kontaktieren',t:'Sprich mit RJ Studio',s:'Erzähl uns, was du brauchst. Unverbindlich.',w:'WhatsApp',ws:'Jetzt schreiben',c:'Anruf anfragen',cs:'Wähle Tag und Zeitfenster',p:'Angebot anfordern',ps:'Markiere die Leistungen, die dich interessieren',m:'E-Mail schreiben',x:'Schließen',q:'Hallo RJ Studio, ich habe eure Website gesehen und möchte Informationen.',qd:'Hallo RJ Studio, ich habe eines eurer Projekte gesehen und möchte so etwas für mein Unternehmen.'},
    en:{b:'Contact',bd:'Contact RJ Studio',t:'Talk to RJ Studio',s:'Tell us what you need. No obligation.',w:'WhatsApp',ws:'Message us now',c:'Request a call',cs:'Choose the day and time window you prefer',p:'Request a quote',ps:'Tick the services you are interested in',m:'Send an email',x:'Close',q:'Hello RJ Studio, I saw your website and would like more information.',qd:'Hello RJ Studio, I saw one of your projects and would like something similar for my business.'}};
  const I={wa:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.2 9.3c.3 1.9 1.6 3.4 3.5 4.2l1.1-1 1.7.8-.4 1.5c-3.4-.4-6-3-6.400-6.300l1.400-.5.8 1.700z"/>',chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',cal:'<path d="M8 2v4M16 2v4M3 10h18"/><rect width="18" height="18" x="3" y="4" rx="2"/>',list:'<rect width="16" height="18" x="4" y="3" rx="2"/><path d="m8 9 1.5 1.5L12 8M8 15.5l1.5 1.5 2.500-2.500M15 9.500h1.500M15 16h1.500"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>'};
  const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
  const css=`
.rjc{--lift:${+d.lift||0}px;position:fixed;right:16px;bottom:calc(16px + var(--lift) + env(safe-area-inset-bottom));z-index:48;display:grid;justify-items:end;gap:10px;font:400 16px/1.4 'DM','DM Sans',system-ui,sans-serif;letter-spacing:0;text-align:left;color:#15191C;pointer-events:none;transition:opacity .25s,visibility .25s}
@media(min-width:900px){.rjc{--lift:${+(d.liftD||0)}px;right:22px}}
.rjc *{box-sizing:border-box;font-family:inherit}
.rjc.off{opacity:0;visibility:hidden}.rjc.off *{pointer-events:none!important}
.rjc svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.rjc-b{pointer-events:auto;display:inline-flex;align-items:center;justify-content:center;height:52px;min-width:52px;padding:0 15px;border:1.5px solid rgba(255,255,255,.85);border-radius:26px;background:#1B4D3E;color:#fff;font-size:16px;font-weight:600;line-height:1;cursor:pointer;box-shadow:0 8px 22px rgba(6,21,16,.3);transition:background .2s}
.rjc-b:hover{background:#143B2F}
.rjc-b span{overflow:hidden;white-space:nowrap;max-width:230px;padding-left:9px;transition:max-width .3s cubic-bezier(.16,1,.3,1),padding .3s}
.rjc.min .rjc-b span{max-width:0;padding-left:0}
.rjc-p{pointer-events:auto;width:min(330px,calc(100vw - 32px));max-height:calc(100dvh - 100px - var(--lift));overflow:auto;padding:18px;border-radius:20px;background:#fff;border:1px solid #E5E9EC;box-shadow:0 18px 50px rgba(6,21,16,.28)}
.rjc-p[hidden]{display:none!important}
.rjc-h{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.rjc-h b{display:block;font-size:19px;font-weight:600;line-height:1.25;color:#15191C}.rjc-h p{margin:3px 0 0;font-size:15px;line-height:1.4;color:#434B52}
.rjc-x{flex:none;width:44px;height:44px;margin:-10px -10px 0 0;display:grid;place-items:center;border:0;border-radius:50%;background:none;color:#434B52;cursor:pointer}
.rjc-p ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}.rjc-p li{margin:0;padding:0}
.rjc-p a{display:flex;align-items:center;gap:12px;min-height:58px;padding:9px 13px;border:1px solid #D3D9DF;border-radius:14px;background:#fff;color:#15191C;text-decoration:none;font-size:16px;font-weight:600;line-height:1.3}
.rjc-p a:hover{background:#F3F6F5;border-color:#1B4D3E}.rjc-p a svg{color:#1B4D3E}
.rjc-p small{display:block;font-size:14px;font-weight:400;line-height:1.35;color:#434B52;overflow-wrap:anywhere}
.rjc-b:focus-visible,.rjc-x:focus-visible,.rjc-p a:focus-visible{outline:3px solid #1B4D3E;outline-offset:3px;box-shadow:0 0 0 3px #fff}
@media(prefers-reduced-motion:reduce){.rjc,.rjc *{transition:none!important}}
@media print{.rjc{display:none}}`;
  const st=document.createElement('style');st.textContent=css;document.head.append(st);
  const box=document.createElement('aside');box.className='rjc';document.body.append(box);
  let L='',open=false;const seen=new Set();
  const lang=()=>{const l=(document.documentElement.lang||'es').slice(0,2);return X[l]?l:'es';};
  const to=h=>home?'#'+h:new URL('#'+h,base).href;
  const row=(k,h,a,b,ext)=>`<li><a href="${h}"${ext?' target="_blank" rel="noopener"':''}>${svg(k)}<span>${a}<small>${b}</small></span></a></li>`;
  function draw(){
    const l=lang();if(l===L)return;L=l;const x=X[l];box.lang=l;box.setAttribute('aria-label',x.bd);
    box.innerHTML=`<div class="rjc-p" id="rjcP" role="dialog" aria-label="${x.t}"${open?'':' hidden'}><div class="rjc-h"><div><b>${x.t}</b><p>${x.s}</p></div><button type="button" class="rjc-x" aria-label="${x.x}">${svg('x')}</button></div><ul>${window.RJ_WA?row('wa','https://wa.me/'+window.RJ_WA+'?text='+encodeURIComponent(home?x.q:x.qd),x.w,x.ws,1):''}${row('cal',to('contacto'),x.c,x.cs)}${row('list',to('precios'),x.p,x.ps)}${row('mail','mailto:'+MAIL+'?subject=RJ%20Studio',x.m,MAIL)}</ul></div><button type="button" class="rjc-b" aria-expanded="${open}" aria-controls="rjcP" aria-label="${x.bd}">${svg('chat')}<span>${home?x.b:x.bd}</span></button>`;
  }
  function set(v,focus){open=v;box.querySelector('.rjc-p').hidden=!v;const b=box.querySelector('.rjc-b');b.setAttribute('aria-expanded',v);if(v){box.classList.remove('min');box.querySelector('.rjc-p a').focus({preventScroll:true});}else if(focus)b.focus({preventScroll:true});}
  const busy=()=>{
    // en el portafolio, Precios y Agenda ya son el contacto
    const v=home&&/^#(contacto|precios)$/.test(location.hash);
    box.classList.toggle('off',!open&&(v||seen.size>0));
  };
  draw();
  // en las demos en celular empieza como círculo, para no tapar sus botones
  if(!home&&matchMedia('(max-width:899px)').matches)box.classList.add('min');
  box.addEventListener('click',e=>{if(e.target.closest('.rjc-b'))set(!open,true);else if(e.target.closest('.rjc-x'))set(false,true);else if(e.target.closest('.rjc-p a'))set(false);busy();});
  document.addEventListener('click',e=>{if(open&&!box.contains(e.target)&&e.target.isConnected){set(false);busy();}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open){set(false,true);busy();}});
  new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  // al bajar se encoge a un círculo; al subir vuelve a decir qué es
  let y=scrollY;addEventListener('scroll',()=>{const n=scrollY;if(open||Math.abs(n-y)<12)return;box.classList.toggle('min',n>160?n>y:!home&&innerWidth<900);y=n;},{passive:true});
  for(const ev of['hashchange','popstate'])addEventListener(ev,busy);
  if(home)document.addEventListener('click',()=>setTimeout(busy,0));
  if(d.hide&&'IntersectionObserver'in window){const io=new IntersectionObserver(a=>{a.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));busy();},{rootMargin:'0px 0px -90px'});document.querySelectorAll(d.hide).forEach(e=>io.observe(e));}
  busy();
})();
