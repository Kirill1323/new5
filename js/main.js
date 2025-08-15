
// nav highlight
document.addEventListener('scroll', () => {
  const links = document.querySelectorAll('.links a[href^="#"]');
  const ids = Array.from(links).map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  const y = window.scrollY + 120;
  for (let i=0;i<ids.length;i++){
    const sec = ids[i], next = ids[i+1];
    if (y >= sec.offsetTop && (!next || y < next.offsetTop)) {
      links.forEach(a=>a.classList.remove('active'));
      const curr = document.querySelector('.links a[href="#'+sec.id+'"]');
      if (curr) curr.classList.add('active');
      break;
    }
  }
});
// carousel
(function(){
  const root = document.getElementById('top-carousel');
  if(!root) return;
  const track = root.querySelector('.track');
  const slides = Array.from(root.querySelectorAll('.slide'));
  const prev = root.querySelector('.prev');
  const next = root.querySelector('.next');
  const dotsWrap = root.querySelector('.dots');
  let idx = 0, timer;
  slides.forEach((_,i)=>{
    const b = document.createElement('button');
    if(i===0) b.classList.add('active');
    b.addEventListener('click', ()=>go(i));
    dotsWrap.appendChild(b);
  });
  const dots = Array.from(dotsWrap.children);
  function go(i){
    idx = (i+slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (idx*100) + '%)';
    dots.forEach(d=>d.classList.remove('active'));
    dots[idx].classList.add('active');
    reset();
  }
  function reset(){
    clearInterval(timer);
    timer = setInterval(()=>go(idx+1), 5000);
  }
  prev.addEventListener('click', ()=>go(idx-1));
  next.addEventListener('click', ()=>go(idx+1));
  reset();
})();
// gallery filter
(function(){
  const btns = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-cat]');
  btns.forEach(btn=>btn.addEventListener('click', ()=>{
    btns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.getAttribute('data-filter');
    items.forEach(it=>{
      it.style.display = (f==='all' || it.getAttribute('data-cat')===f) ? '' : 'none';
    });
  }));
})();

// burger menu
(function(){
  const b = document.getElementById('burger');
  const nav = document.getElementById('navlinks');
  if(!b || !nav) return;
  b.addEventListener('click', ()=>nav.classList.toggle('show'));
  document.addEventListener('click', (e)=>{
    if(!nav.contains(e.target) && !b.contains(e.target)) nav.classList.remove('show');
  });
})();

// lightbox for gallery
(function(){
  const lb = document.getElementById('lightbox');
  if(!lb) return;
  const img = lb.querySelector('img');
  document.querySelectorAll('.gallery figure img').forEach(el=>{
    el.addEventListener('click', ()=>{
      img.src = el.src;
      lb.classList.add('show');
      lb.setAttribute('aria-hidden','false');
      document.body.style.overflow='hidden';
    });
  });
  const close = ()=>{lb.classList.remove('show'); lb.setAttribute('aria-hidden','true'); document.body.style.overflow='';}
  lb.addEventListener('click', (e)=>{ if(e.target===lb) close(); });
  lb.querySelector('.lb-close').addEventListener('click', close);
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') close(); });
})();
// ensure burger works across widths
(function(){
  const b = document.getElementById('burger');
  const nav = document.getElementById('navlinks');
  if(!b||!nav) return;
  const close = ()=>nav.classList.remove('show');
  b.addEventListener('click', (e)=>{ e.stopPropagation(); nav.classList.toggle('show'); });
  document.addEventListener('click', (e)=>{ if(!nav.contains(e.target) && !b.contains(e.target)) close(); });
  window.addEventListener('resize', ()=>{ if(window.innerWidth>1024) close(); });
})();
