(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* image fade-in, blur-up and safe fallback */
const ok=i=>{i.classList.remove('fx')},bad=i=>{const p=i.parentElement;if(p)p.classList.add('noimg');i.style.display='none'};
const watch=i=>{if(i.dataset.w8)return;i.dataset.w8=1;if(i.complete&&i.naturalWidth)return;i.classList.add('fx');i.addEventListener('load',()=>ok(i));i.addEventListener('error',()=>{if(i.dataset.a)return;bad(i)})};
$$('img').forEach(watch);
new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType!==1)return;(n.tagName==='IMG'?[n]:$$('img',n)).forEach(watch);$$('.pc .sc',n).forEach(addShine)}))).observe(document.body,{childList:true,subtree:true});
/* card shine layer */
const addShine=s=>{if(!$('i.sh2',s))s.insertAdjacentHTML('beforeend','<i class="sh2"></i>')};$$('.pc .sc').forEach(addShine);
/* back to top */
document.body.insertAdjacentHTML('beforeend','<button id="top" type="button" aria-label="Back to top">↑</button>');
const t=$('#top');t.onclick=()=>scrollTo({top:0,behavior:'smooth'});addEventListener('scroll',()=>t.classList.toggle('on',scrollY>700),{passive:true});
/* stagger reveal for grids */
$$('.wg,.pk,.vg,.sk4,.pg4,.ps,.st4').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',(i%6)*.08+'s')));
})();
/* v5.1: reveal clipped image frames (clip-path hides them from IntersectionObserver) */
(function(){const q=s=>[...document.querySelectorAll(s)];const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('.ir').forEach(x=>x.classList.add('in'));o.unobserve(e.target)}}),{threshold:.05});
q('.ir').forEach(x=>{o.observe(x.parentElement);setTimeout(()=>x.classList.add('in'),2500)});
/* about: expanding panels tap support, tilt-free flip cards */
q('.xp').forEach(p=>p.addEventListener('click',()=>{q('.xp').forEach(o=>o.classList.remove('on'));p.classList.add('on')}));
q('.fc').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('fl')))})();
