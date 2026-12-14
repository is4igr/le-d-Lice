const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle && nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('.nav a').forEach(a=>{if(a.getAttribute('href')===location.pathname.split('/').pop() || (!location.pathname.split('/').pop() && a.getAttribute('href')==='index.html'))a.classList.add('active');a.addEventListener('click',()=>nav?.classList.remove('open'));});
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const topButton=document.querySelector('.top');
if(topButton){window.addEventListener('scroll',()=>topButton.classList.toggle('visible',window.scrollY>450));topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
const lightbox=document.querySelector('.lightbox');
if(lightbox){const lightboxImg=lightbox.querySelector('img');document.querySelectorAll('.photo').forEach(button=>button.addEventListener('click',()=>{const bg=getComputedStyle(button).backgroundImage;lightboxImg.src=bg.slice(5,-2);lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}));function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImg.src='';}lightbox.querySelector('button').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
