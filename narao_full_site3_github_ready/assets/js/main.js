
document.addEventListener('DOMContentLoaded', ()=>{
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  const c = document.getElementById('heroCarousel'); if(!c) return;
  const slides = c.querySelectorAll('.slide'); const prev=c.querySelector('.prev'); const next=c.querySelector('.next');
  let i=0; const show=(n)=>{slides.forEach(s=>s.classList.remove('active')); slides[n].classList.add('active'); i=n;};
  prev.addEventListener('click', ()=>show((i-1+slides.length)%slides.length)); next.addEventListener('click', ()=>show((i+1)%slides.length));
  show(0); setInterval(()=>next.click(), 6000);
  window.integrateChat = (provider, id)=>{ if(provider==='crisp'){ window.$crisp=[]; window.CRISP_WEBSITE_ID=id; const s=document.createElement('script'); s.src='https://client.crisp.chat/l.js'; s.async=1; document.head.appendChild(s);} };
  const params = new URLSearchParams(location.search);
  if(params.get('edit')==='1'){ document.querySelectorAll('main p, main li, main h2, main h3').forEach(el=>{ el.contentEditable='true'; el.style.outline='2px dashed #f04a23'; el.style.background='#fffefa'; }); }
});


// --- Enhanced Carousel Logic ---
document.addEventListener('DOMContentLoaded', ()=>{
  const wrap = document.getElementById('heroCarousel'); if(!wrap) return;
  const inner = wrap.querySelector('.carousel-inner') || wrap;
  const slides = inner.querySelectorAll('.slide');
  const prev = wrap.querySelector('.prev');
  const next = wrap.querySelector('.next');
  const dotsWrap = wrap.querySelector('.dots');

  // build dots
  if(dotsWrap && dotsWrap.children.length === 0){
    slides.forEach((_, idx)=>{
      const d = document.createElement('button');
      d.className = 'dot' + (idx===0?' active':'');
      d.setAttribute('aria-label', 'Go to slide ' + (idx+1));
      d.addEventListener('click', ()=>show(idx, true));
      dotsWrap.appendChild(d);
    });
  }
  const dots = dotsWrap ? dotsWrap.querySelectorAll('.dot') : [];

  let i = 0, timer;
  const show = (n, manual=false) => {
    slides.forEach(s=>s.classList.remove('active'));
    slides[n].classList.add('active');
    if(dots.length){ dots.forEach(d=>d.classList.remove('active')); dots[n].classList.add('active'); }
    i = n;
    resetTimer(manual);
  };
  const nextSlide = () => show((i+1)%slides.length);
  const prevSlide = () => show((i-1+slides.length)%slides.length);

  const resetTimer = (manual=false) => {
    if(timer) clearInterval(timer);
    // slower after manual interaction
    const delay = manual ? 8000 : 6000;
    timer = setInterval(nextSlide, delay);
  };

  if(prev) prev.addEventListener('click', ()=>prevSlide());
  if(next) next.addEventListener('click', ()=>nextSlide());

  // swipe support
  let sx=0, sy=0;
  inner.addEventListener('touchstart', e=>{ sx=e.touches[0].clientX; sy=e.touches[0].clientY; }, {passive:true});
  inner.addEventListener('touchend', e=>{
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if(Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 30){
      if(dx<0) nextSlide(); else prevSlide();
    }
  }, {passive:true});

  show(0);
});
