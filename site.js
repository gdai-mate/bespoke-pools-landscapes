/* Bespoke — shared nav + footer injection + behaviours for interior pages */
(function(){
  const NAV = `
  <nav class="nav" id="nav">
    <a class="brand" href="index.html">
      <img class="brand-logo brand-white" src="assets/logo-white.png" alt="Bespoke Pools and Landscapes">
      <img class="brand-logo brand-green" src="assets/logo-green.png" alt="Bespoke Pools and Landscapes">
    </a>
    <div class="navlinks">
      <div class="has-dropdown">
        <a href="pools.html">Pools <svg class="caret" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></a>
        <div class="dropdown">
          <a href="custom.html">Custom concrete<small>Designed to your block</small></a>
          <a href="plunge.html">Plunge pools<small>Fast install, Plungie partner</small></a>
          <a href="renovations.html">Pool renovations<small>Bring an old pool back</small></a>
        </div>
      </div>
      <a href="landscaping.html">Landscaping</a>
      <a href="gallery.html">Gallery</a>
      <a href="careers.html">Careers</a>
      <a class="btn" href="contact.html">Enquire</a>
    </div>
    <button class="navtoggle" aria-label="Menu"><span></span><span></span><span></span></button>
  </nav>`;

  const FOOTER = `
  <footer class="footer">
    <div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">
          <img src="assets/logo-white.png" alt="Bespoke Pools and Landscapes">
          <p>Brisbane's whole-backyard pool builder. Custom concrete pools, fencing and landscaping, designed and delivered by one trusted team.</p>
        </div>
        <div class="fcol">
          <h5>Pools</h5>
          <a href="custom.html">Custom concrete</a>
          <a href="plunge.html">Plunge pools</a>
          <a href="renovations.html">Pool renovations</a>
        </div>
        <div class="fcol">
          <h5>Explore</h5>
          <a href="landscaping.html">Landscaping</a>
          <a href="fencing.html">Pool &amp; glass fencing</a>
          <a href="gallery.html">Gallery</a>
          <a href="careers.html">Careers</a>
          <a href="process.html">Our process</a>
          <a href="faq.html">FAQ</a>
        </div>
        <div class="fcol">
          <h5>Areas</h5>
          <a href="pool-builder-brisbane-northside.html">Brisbane northside</a>
          <a href="pool-builder-moreton-bay.html">Moreton Bay</a>
          <a href="pool-builder-brisbane-west.html">Brisbane west</a>
          <a href="pool-builder-brisbane-inner-east.html">Inner &amp; eastern Brisbane</a>
          <a href="pool-builder-redlands-bayside.html">Redlands &amp; bayside</a>
          <a href="project-paddington.html">Paddington project</a>
          <a href="project-ferny-hills.html">Ferny Hills project</a>
          <a href="project-ormiston.html">Ormiston project</a>
        </div>
        <div class="fcol">
          <h5>Get in touch</h5>
          <a href="tel:0425711975">Matt · 0425 711 975</a>
          <a href="tel:0451221820">Josh · 0451 221 820</a>
          <a href="mailto:info@bespokescapes.com.au">info@bespokescapes.com.au</a>
          <p>PO Box 31, Geebung QLD 4034</p>
          <a href="contact.html" class="textlink" style="color:var(--gold-soft);margin-top:10px">Start a project</a>
        </div>
      </div>
      <div class="footer__partner"><img src="assets/plungie/partner-logo-horizontal.png" alt="Official Plungie Partner"></div>
      <div class="footer__bar">
        <span>© 2026 Bespoke Pools &amp; Landscapes. QBCC 15073457, licensed &amp; insured.</span>
        <span>Custom concrete pools · Plunge pools · Fencing · Landscaping · Brisbane</span>
        <span>Website by <a href="https://gdaimate.com/" style="color:inherit;text-decoration:underline;text-underline-offset:2px">G'dai Mate</a></span>
      </div>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', NAV);
  document.body.insertAdjacentHTML('beforeend', FOOTER);

  const nav=document.getElementById('nav');

  // nav solid once past the page hero
  const phero=document.querySelector('.phero');
  const trigger=()=>{ const t = phero ? phero.offsetHeight*0.7 : 40; if(nav) nav.classList.toggle('scrolled', scrollY>t); };
  addEventListener('scroll',trigger,{passive:true}); trigger();

  // mobile menu
  const toggle=nav.querySelector('.navtoggle');
  const lockBody=on=>{document.body.style.overflow=on?'hidden':'';};
  if(toggle) toggle.addEventListener('click',()=>lockBody(nav.classList.toggle('menu-open')));
  nav.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('menu-open');lockBody(false);}));

  // page-hero parallax
  const pmedia=document.querySelector('.phero__media');
  if(pmedia) addEventListener('scroll',()=>{ pmedia.style.transform=`translateY(${scrollY*0.22}px)`; },{passive:true});

  // smooth load: blur-up placeholders + clean page reveal
  bespokeReveal();

  // reveals
  const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:0,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.io').forEach(el=>{
    // Elements taller than the viewport can never satisfy a fractional threshold,
    // so reveal them straight away; observe the rest.
    if(el.getBoundingClientRect().height > innerHeight*0.9){ el.classList.add('in'); }
    else { io.observe(el); }
  });

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item=>{
    const q=item.querySelector('.faq-q'); const a=item.querySelector('.faq-a');
    if(!q||!a)return;
    q.addEventListener('click',()=>{
      const open=item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o=>{o.classList.remove('open');o.querySelector('.faq-a').style.maxHeight=null;});
      if(!open){ item.classList.add('open'); a.style.maxHeight=a.scrollHeight+'px'; }
    });
  });

  // gallery filter (chips + ?filter= URL param from the plunge page)
  const chips=[...document.querySelectorAll('.chip')];
  const tiles=[...document.querySelectorAll('.gtile')];
  const filtersWrap=document.querySelector('.filters');
  const subFilters=['plunge','studio','original','arena','max'];
  const subChips=chips.filter(c=>c.classList.contains('plunge-sub'));
  const updateSub=(f)=>subChips.forEach(c=>{ c.style.display=subFilters.includes(f)?'':'none'; });
  updateSub('all');
  if(chips.length && tiles.length){
    const applyFilter=(f)=>{
      let vis=0;
      tiles.forEach(t=>{ const show=(f==='all'||(t.dataset.tags||'').includes(f)); t.style.display=show?'':'none'; if(show)vis++; });
      if(vis===0 && f!=='all'){ // no supplied photos for this finish yet -> fall back to all Plungie
        f='plunge';
        tiles.forEach(t=>{ t.style.display=(t.dataset.tags||'').includes('plunge')?'':'none'; });
      }
      return f;
    };
    const setActive=(f)=>chips.forEach(c=>c.classList.toggle('on',c.dataset.filter===f));
    chips.forEach(chip=>chip.addEventListener('click',()=>{ applyFilter(chip.dataset.filter); setActive(chip.dataset.filter); updateSub(chip.dataset.filter); }));

    const urlF=new URLSearchParams(location.search).get('filter');
    if(urlF){
      const eff=applyFilter(urlF);
      let chip=chips.find(c=>c.dataset.filter===urlF);
      if(!chip){ // finish colours have no chip — add one so the active filter is visible
        chip=document.createElement('button');
        chip.className='chip'; chip.dataset.filter=urlF;
        chip.textContent=urlF.replace(/-/g,' ').replace(/\b\w/g,s=>s.toUpperCase());
        chip.addEventListener('click',()=>{ applyFilter(urlF); setActive(urlF); });
        filtersWrap && filtersWrap.appendChild(chip); chips.push(chip);
      }
      setActive(urlF);
      updateSub(urlF);
      const g=document.querySelector('.gallery'); if(g) requestAnimationFrame(()=>g.scrollIntoView({block:'start'}));
    }
  }

  // ---- Gallery lightbox: expand a tile from its place, click out to fall back ----
  if(tiles.length){
    var lb=document.createElement('div');
    lb.className='lightbox';
    lb.innerHTML='<div class="lightbox__bg"></div>'+
      '<div class="lightbox__count"></div>'+
      '<button class="lightbox__btn lightbox__close" aria-label="Close">&times;</button>'+
      '<button class="lightbox__btn lightbox__prev" aria-label="Previous image">&#8249;</button>'+
      '<button class="lightbox__btn lightbox__next" aria-label="Next image">&#8250;</button>'+
      '<div class="lightbox__media"><figcaption class="lightbox__cap"></figcaption></div>';
    document.body.appendChild(lb);
    var lbMedia=lb.querySelector('.lightbox__media'), lbCap=lb.querySelector('.lightbox__cap'),
        lbCount=lb.querySelector('.lightbox__count'), lbBg=lb.querySelector('.lightbox__bg');
    var curEl=null, curIdx=-1, EASE='cubic-bezier(.16,1,.3,1)';
    var vis=function(){ return tiles.filter(function(t){ return t.style.display!=='none'; }); };
    var mediaFrom=function(tile){
      var s=tile.querySelector('img,video'), el;
      if(s && s.tagName==='VIDEO'){ el=document.createElement('video'); el.autoplay=true; el.muted=true; el.loop=true; el.setAttribute('playsinline',''); var so=s.querySelector('source'); el.src=(s.currentSrc||(so&&so.src)||''); }
      else { el=document.createElement('img'); el.src=(s&&(s.currentSrc||s.src))||''; el.alt=(s&&s.alt)||''; }
      return el;
    };
    var capOf=function(tile){ var c=tile.querySelector('.gtile__cap'); return c?c.innerHTML:''; };
    var setMedia=function(tile){ var el=mediaFrom(tile); if(curEl) curEl.remove(); lbMedia.insertBefore(el,lbCap); curEl=el; lbCap.innerHTML=capOf(tile); return el; };
    var flipFrom=function(el,r){ var l=el.getBoundingClientRect(); el.style.transformOrigin='top left'; el.style.transition='none'; el.style.transform='translate('+(r.left-l.left)+'px,'+(r.top-l.top)+'px) scale('+(r.width/l.width)+','+(r.height/l.height)+')'; el.getBoundingClientRect(); el.style.transition='transform .55s '+EASE; el.style.transform=''; };
    var open=function(i){
      var v=vis(); if(!v.length)return; i=(i+v.length)%v.length; curIdx=i; var tile=v[i];
      var el=setMedia(tile); lbCount.textContent=(i+1)+' / '+v.length;
      lb.classList.add('open');
      var r=tile.getBoundingClientRect();
      var run=function(){ requestAnimationFrame(function(){ lb.classList.add('show'); flipFrom(el,r); }); };
      if(el.tagName==='IMG' && !el.complete){ el.onload=run; el.onerror=run; } else { run(); }
      document.documentElement.style.overflow='hidden';
    };
    var close=function(){
      if(curIdx<0)return; var v=vis(); var tile=v[curIdx];
      lb.classList.remove('show');
      if(curEl && tile){ var l=curEl.getBoundingClientRect(), r=tile.getBoundingClientRect();
        curEl.style.transformOrigin='top left'; curEl.style.transition='transform .5s '+EASE+',opacity .5s ease';
        curEl.style.transform='translate('+(r.left-l.left)+'px,'+(r.top-l.top)+'px) scale('+(r.width/l.width)+','+(r.height/l.height)+')'; curEl.style.opacity='0';
      }
      var c=curEl; curIdx=-1;
      setTimeout(function(){ lb.classList.remove('open'); if(c)c.remove(); if(curEl===c)curEl=null; document.documentElement.style.overflow=''; },520);
    };
    var lbNav=function(d){ var v=vis(); if(!v.length)return; var n=(curIdx+d+v.length)%v.length; curIdx=n; var el=setMedia(v[n]); lbCount.textContent=(n+1)+' / '+v.length; el.style.opacity='0'; requestAnimationFrame(function(){ el.style.transition='opacity .35s ease'; el.style.opacity='1'; }); };
    tiles.forEach(function(t){ t.style.cursor='zoom-in'; t.addEventListener('click',function(){ var v=vis(); var i=v.indexOf(t); if(i>=0) open(i); }); });
    lbBg.addEventListener('click',close);
    lb.querySelector('.lightbox__close').addEventListener('click',close);
    lb.querySelector('.lightbox__prev').addEventListener('click',function(e){ e.stopPropagation(); lbNav(-1); });
    lb.querySelector('.lightbox__next').addEventListener('click',function(e){ e.stopPropagation(); lbNav(1); });
    document.addEventListener('keydown',function(e){ if(!lb.classList.contains('open'))return; if(e.key==='Escape')close(); else if(e.key==='ArrowLeft')lbNav(-1); else if(e.key==='ArrowRight')lbNav(1); });
  }

  // website forms (enquiry + careers) -> Resend endpoint. Generic: sends any named fields.
  const form=document.getElementById('enquiry');
  if(form&&form.getAttribute('data-endpoint')) form.addEventListener('submit',async e=>{
    e.preventDefault();
    const endpoint=form.getAttribute('data-endpoint');
    const kind=form.getAttribute('data-kind')||'Website enquiry';
    const btn=form.querySelector('[type=submit]');
    const orig=btn?btn.innerHTML:'';
    if(btn){btn.disabled=true; btn.textContent='Sending…';}
    const MAX=12*1024*1024; // ~12MB total
    const readFile=f=>new Promise(res=>{const r=new FileReader(); r.onload=()=>res({filename:f.name,content:String(r.result).split(',')[1]||''}); r.onerror=()=>res(null); r.readAsDataURL(f);});
    const fields={};
    form.querySelectorAll('input,select,textarea').forEach(el=>{ if(el.name&&el.type!=='file') fields[el.name]=(el.value||'').trim(); });
    let attachments=[],total=0;
    const fileInput=form.querySelector('input[type=file]');
    if(fileInput&&fileInput.files){ for(const f of fileInput.files){ total+=f.size; if(total>MAX)break; const a=await readFile(f); if(a&&a.content)attachments.push(a);} }
    try{
      const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,fields,attachments})});
      const d=await r.json().catch(()=>({}));
      if(r.ok&&d.ok){
        try{ if(window.gtag) gtag('event','generate_lead',{form_type:kind}); }catch(_){}
        const first=(fields.first||fields.name||'').trim().split(/\s+/)[0];
        const isEnq=/enqu/i.test(kind);
        const wrap=document.createElement('div');
        wrap.className='form-success';
        wrap.innerHTML='<svg class="form-success__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg><h3>Thanks'+(first?', '+first:'')+'.</h3><p>'+(isEnq?'Your enquiry’s in. Josh or Matt will be in touch shortly, usually within a day.':'Your message is in. We’ll be in touch shortly.')+'</p>';
        form.replaceWith(wrap);
        wrap.scrollIntoView({behavior:'smooth',block:'center'});
      }
      else{ throw new Error(d.error||'send failed'); }
    }catch(err){
      if(btn){btn.disabled=false; btn.innerHTML=orig;}
      alert('Sorry, that didn’t send. Please call Josh on 0451 221 820 or Matt on 0425 711 975, or email info@bespokescapes.com.au.');
    }
  });

  // failsafe: never leave the page hidden
  setTimeout(()=>document.body.classList.add('ready'),1500);
})();

// Blur-up loading + clean page reveal (shared with index.html).
function bespokeReveal(){
  var map=window.LQIP||{};
  document.querySelectorAll('img').forEach(function(img){
    var src=img.getAttribute('src')||'';
    if(/logo/i.test(src)) return;               // logos load instantly, leave them
    if(img.closest('.hero__media')) return;     // homepage cinematic hero has its own load logic
    var host=img.parentElement, lq=map[src];
    if(lq&&host){ host.classList.add('blurup'); if(!host.style.backgroundImage) host.style.backgroundImage="url('"+lq+"')"; }
    img.classList.add('bu');
    var show=function(){ img.classList.add('in'); };
    if(img.complete&&img.naturalWidth){ show(); }
    else { img.addEventListener('load',show,{once:true}); img.addEventListener('error',show,{once:true}); }
  });
  document.body.classList.add('ready');
}
