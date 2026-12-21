const toggle=document.querySelector('.menu-toggle');const mobileNav=document.querySelector('.mobile-nav');if(toggle&&mobileNav){toggle.addEventListener('click',()=>{const open=mobileNav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}const reveals=document.querySelectorAll('.reveal');const revealOnScroll=()=>{reveals.forEach((element)=>{const top=element.getBoundingClientRect().top;if(top<window.innerHeight-80){element.classList.add('show');}});};window.addEventListener('scroll',revealOnScroll);window.addEventListener('load',revealOnScroll);const lightbox=document.getElementById('lightbox');const lightboxImage=document.getElementById('lightboxImage');const lightboxClose=document.getElementById('lightboxClose');const triggers=document.querySelectorAll('.lightbox-trigger');triggers.forEach((img)=>{img.addEventListener('click',()=>{lightboxImage.src=img.src;lightboxImage.alt=img.alt;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';});});const closeLightbox=()=>{if(!lightbox)return;lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');if(lightboxImage){lightboxImage.src='';lightboxImage.alt='';}document.body.style.overflow='';};if(lightboxClose){lightboxClose.addEventListener('click',closeLightbox);}if(lightbox){lightbox.addEventListener('click',(e)=>{if(e.target===lightbox)closeLightbox();});}document.addEventListener('keydown',(e)=>{if(e.key==='Escape')closeLightbox();});
(() => {
  const floating = document.querySelector('.floating-wa');
  const sections = document.querySelectorAll('.hero, #contact');
  if (!floating || !sections.length || !('IntersectionObserver' in window)) return;
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    floating.hidden = visible.size > 0;
  });
  sections.forEach(section => observer.observe(section));
})();
revealOnScroll();
if (toggle && mobileNav) {
  mobileNav.addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    mobileNav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
}