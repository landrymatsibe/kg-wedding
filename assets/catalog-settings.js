/* Applies locally saved showroom edits in this browser. */
(function(){
  try {
    const cfg=JSON.parse(localStorage.getItem('kgwedding_showroom_settings')||'null');
    if(!cfg) return;
    if(cfg.heroTitle){const el=document.querySelector('.hero h1');if(el)el.innerHTML=cfg.heroTitle;}
    if(cfg.heroText){const el=document.querySelector('.hero-text');if(el)el.textContent=cfg.heroText;}
    if(cfg.whatsapp){document.querySelectorAll('a[href*="wa.me/"]').forEach(a=>{const u=new URL(a.href);u.pathname='/237'+cfg.whatsapp.replace(/\D/g,'').replace(/^237/,'');a.href=u.toString();});}
    if(Array.isArray(cfg.models)) document.querySelectorAll('.live-model-card').forEach((card,i)=>{const m=cfg.models[i];if(!m)return;const title=card.querySelector('.model-meta h3'),desc=card.querySelector('.model-meta p'),frame=card.querySelector('iframe'),links=card.querySelectorAll('a');if(title&&m.name)title.textContent=m.name;if(desc&&m.description)desc.textContent=m.description;if(frame&&m.url)frame.src=m.url;links.forEach(a=>{if(m.url)a.href=m.url;});});
  } catch(e) { console.warn('K&G showroom settings unavailable',e); }
})();
