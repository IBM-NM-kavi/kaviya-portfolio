const menuToggle=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');
menuToggle?.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>navLinks.classList.remove('open')));
const progress=document.getElementById('scrollProgress');
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%'});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const roles=['web experiences','Python applications','thoughtful solutions'];let roleIndex=0,letter=0,deleting=false;const roleEl=document.getElementById('typedRole');
function typeRole(){if(!roleEl)return;const word=roles[roleIndex];letter+=deleting?-1:1;roleEl.textContent=word.slice(0,letter);let delay=deleting?45:85;if(!deleting&&letter===word.length){deleting=true;delay=1400}else if(deleting&&letter===0){deleting=false;roleIndex=(roleIndex+1)%roles.length;delay=350}setTimeout(typeRole,delay)}
typeRole();document.getElementById('year').textContent=new Date().getFullYear();
const glow=document.getElementById('cursorGlow');if(window.matchMedia('(pointer:fine)').matches){window.addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});document.querySelectorAll('a,button,.skill-card,.project-card,.certificate-card').forEach(el=>{el.addEventListener('mouseenter',()=>glow.classList.add('hover'));el.addEventListener('mouseleave',()=>glow.classList.remove('hover'))})}
