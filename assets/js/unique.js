(function(){const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* flashlight dot grid + click burst */
addEventListener('mousemove',e=>{document.body.style.setProperty('--cx',e.clientX+'px');document.body.style.setProperty('--cy',e.clientY+'px')},{passive:true});
document.addEventListener('click',e=>{for(let i=0;i<12;i++){const d=document.createElement('i');d.className='bst';const a=i/12*6.283,r=30+Math.random()*40;d.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),800)}});
/* hero code window */
const ph=$('.hero .ph');if(ph){ph.insertAdjacentHTML('beforeend','<div class="term" aria-hidden="true"><div class="tb"><i></i><i></i><i></i><span>manish.php</span></div><pre id="tp"></pre></div>');
const L=['<b>$</b> php artisan make:site','<u>✔</u> Laravel + WordPress','<u>✔</u> SEO + schema ready','<u>✔</u> Mobile-first design','<b>→</b> Live in 2 weeks'],el=$('#tp');let li=0,ci=0,out='';
(function t(){const line=L[li],txt=line.replace(/<[^>]+>/g,'');if(ci<=txt.length){let n=0,h='';line.split(/(<[^>]+>)/).forEach(p=>{if(p[0]==='<'){h+=p}else{h+=p.slice(0,Math.max(0,ci-n));n+=p.length}});el.innerHTML=out+h;ci++;setTimeout(t,45)}else{out+=line+'\n';ci=0;li++;if(li>=L.length){setTimeout(()=>{out='';li=0;t()},2600)}else setTimeout(t,260)}})()}
/* browser bar on project cards */
const bar=c=>{const s=$('.sc',c);if(!s||$('.bw',s))return;const h=c.getAttribute('href')||'';s.insertAdjacentHTML('afterbegin',`<span class="bw"><i></i><i></i><i></i><em>${h.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')}</em></span>`)};
$$('.pc').forEach(bar);new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.classList.contains('pc'))bar(n);$$('.pc',n).forEach(bar)}}))).observe(document.body,{childList:true,subtree:true});
/* section dot navigation */
const S=$$('main>section').filter(s=>$('h1,h2',s));if(S.length>2){const n=document.createElement('nav');n.id='dn';S.forEach((s,i)=>{if(!s.id)s.id='s'+i;const a=document.createElement('a');a.href='#'+s.id;a.dataset.t=($('h1,h2',s).textContent||'').trim().slice(0,22);n.appendChild(a)});document.body.appendChild(n);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('a',n).forEach((a,i)=>a.classList.toggle('on',S[i]===e.target))}),{rootMargin:'-45% 0px -50% 0px'});S.forEach(s=>io.observe(s))}
/* label scramble */
const G='ABCDEFGHJKLMNPRSTUVWXYZ#%&';const sc=el=>{const f=el.textContent;let i=0;const t=setInterval(()=>{el.textContent=[...f].map((c,k)=>k<i||c===' '?c:G[Math.random()*G.length|0]).join('');if(++i>f.length){el.textContent=f;clearInterval(t)}},38)};
const eio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){sc(e.target);eio.unobserve(e.target)}}),{threshold:.6});$$('.eb').forEach(e=>{if(!e.children.length)eio.observe(e)});
/* marquee velocity skew */
let ly=scrollY;addEventListener('scroll',()=>{const v=Math.max(-12,Math.min(12,(scrollY-ly)*.35));ly=scrollY;document.documentElement.style.setProperty('--sk',-v+'deg');clearTimeout(window.__sk);window.__sk=setTimeout(()=>document.documentElement.style.setProperty('--sk','0deg'),120)},{passive:true});
/* footer letters */
const fw=$('.fw');if(fw)fw.innerHTML=[...fw.textContent].map(c=>c===' '?' ':`<b>${c}</b>`).join('')})();
