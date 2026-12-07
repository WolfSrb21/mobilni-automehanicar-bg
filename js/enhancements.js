(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const links = [...document.querySelectorAll('.work .cover, .work .postphotos a')].filter(a => a.querySelector('img'));
  if (links.length) {
    const dialog = document.createElement('dialog');
    dialog.className = 'photo-viewer'; dialog.setAttribute('aria-label','Pregled fotografija');
    dialog.innerHTML = `<div class="viewer-shell"><div class="viewer-top"><div><strong class="viewer-title"></strong><span class="viewer-count" aria-live="polite"></span></div><button class="viewer-close" aria-label="Zatvori galeriju"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="viewer-stage"><button class="viewer-prev" aria-label="Prethodna fotografija"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button><img class="viewer-image" alt=""><button class="viewer-next" aria-label="Sledeća fotografija"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button></div><div class="viewer-thumbs" aria-label="Fotografije rada"></div><div class="viewer-hint">← → za listanje · Esc za zatvaranje</div></div>`;
    document.body.append(dialog);
    const q = s => dialog.querySelector(s), img = q('.viewer-image'), thumbs = q('.viewer-thumbs');
    let photos = [], index = 0, opener, start = null, oldOverflow = '';
    function show(i) {
      index = (i + photos.length) % photos.length;
      const a = photos[index]; img.src = a.href; img.alt = a.querySelector('img').alt;
      q('.viewer-count').textContent = `${index+1} / ${photos.length}`;
      q('.viewer-prev').disabled = q('.viewer-next').disabled = photos.length < 2;
      [...thumbs.children].forEach((b,j)=>b.setAttribute('aria-current', String(j===index)));
      const active=thumbs.children[index]; if(active) thumbs.scrollLeft=active.offsetLeft-(thumbs.clientWidth-active.clientWidth)/2;
      if (!reduced.matches && img.animate) img.animate([{opacity:.35,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:200,easing:'ease-out'});
    }
    function open(a) {
      const work=a.closest('.work'); opener=a;
      photos=[...work.querySelectorAll('.postphotos a')].filter(x=>x.querySelector('img'));
      if(!photos.length) photos=[a];
      photos=photos.filter((x,i,all)=>all.findIndex(y=>y.href===x.href)===i);
      q('.viewer-title').textContent=work.querySelector('h3')?.textContent || 'Fotografije rada';
      thumbs.replaceChildren(...photos.map((x,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Fotografija ${i+1}`);const t=document.createElement('img');t.src=x.href;t.alt='';t.loading='lazy';b.append(t);b.onclick=()=>show(i);return b;}));
      oldOverflow=document.body.style.overflow; document.body.style.overflow='hidden'; dialog.showModal(); show(Math.max(0,photos.findIndex(x=>x.href===a.href))); q('.viewer-close').focus();
    }
    links.forEach(a=>{a.removeAttribute('target');a.removeAttribute('rel');a.setAttribute('aria-haspopup','dialog');a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();open(a)});if(a.classList.contains('cover')){const count=a.closest('.work').querySelectorAll('.postphotos a img').length;const badge=document.createElement('span');badge.className='photo-count';badge.textContent=`▧ ${count || 1} foto`;a.append(badge);}});
    q('.viewer-prev').onclick=()=>show(index-1);q('.viewer-next').onclick=()=>show(index+1);q('.viewer-close').onclick=()=>dialog.close();
    dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1));}});
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    dialog.addEventListener('close',()=>{document.body.style.overflow=oldOverflow;img.removeAttribute('src');opener?.focus({preventScroll:true})});
    const stage=q('.viewer-stage');stage.addEventListener('touchstart',e=>{start=[e.changedTouches[0].clientX,e.changedTouches[0].clientY]},{passive:true});stage.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)show(index+(dx<0?1:-1));start=null},{passive:true});stage.addEventListener('touchcancel',()=>start=null);
  }
  if(!reduced.matches && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px -12px 0px"});
    const items=document.querySelectorAll('.cards article,.work,.contact article,.prices > div,.aboutlead,.note,.cta,.section:not(.intro):not(.cta) > .eyebrow,.section:not(.intro):not(.cta) > h2,.section:not(.intro):not(.cta) > p,.section > .textlink,.strip .wrap > span,.filterbar,.foot > div,.copyright');
    items.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--delay',`${(i%3)*65}ms`);observer.observe(el)});
    document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.work:not([hidden])').forEach(el=>{el.classList.add('revealed');observer.unobserve(el);if(el.getBoundingClientRect().top<innerHeight&&el.animate)el.animate([{opacity:.5,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:250})})}));
  }
})();

// Inline photo navigation on featured work cards; full-screen gallery remains available.
(() => {
 document.querySelectorAll('.inline-work').forEach(work => {
  const cover=work.querySelector('.cover'), img=cover?.querySelector('img');
  const photos=[...work.querySelectorAll('.postphotos a')];
  if(!img || !photos.length) return;
  let i=0;
  const show=n=>{i=(n+photos.length)%photos.length;const a=photos[i], source=a.querySelector('img');cover.href=a.getAttribute('href');img.src=source.getAttribute('src');img.alt=source.alt;const counter=work.querySelector('.inline-counter');if(counter)counter.textContent=`${i+1} / ${photos.length}`;photos.forEach((p,j)=>p.setAttribute('aria-current',String(i===j)));};
  work.querySelector('.inline-prev')?.addEventListener('click',()=>show(i-1));
  work.querySelector('.inline-next')?.addEventListener('click',()=>show(i+1));
  show(0);
 });
})();
