// jedno ujęcie ze sceny strony głównej; numer stacji w data-stacja
const cv=document.querySelector('#sc'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let S=null;
const TK=[['Szaroniebieska','#838a8f',.62,.76,.95],['Beżowa','#d1c5b9',1.12,.93,.76],['Butelkowa zieleń','#2f5a4a',.24,.66,.46],['Grafitowa','#4a4d55',.3,.33,.42]],sw=document.querySelector('.sw');
try{const{start}=await import('/js/scena.js');S=await start(cv,{stacja:+cv.dataset.stacja,still:!!window.__still})}catch(e){console.error(e);document.body.classList.add('flat')}
if(sw&&S){sw.innerHTML=TK.map((t,i)=>`<button type="button" aria-label="${t[0]}" aria-pressed="${!i}" style="--k:${t[1]}"></button>`).join('');[...sw.children].forEach((b,i)=>b.onclick=()=>{[...sw.children].forEach(x=>x.setAttribute('aria-pressed',x===b));S.tkanina(...TK[i].slice(2));if(calm)for(let k=0;k<60;k++)f(last+16)})}
let last=0;function f(now){const dt=Math.min(60,now-last||16);last=now;S&&S.frame(dt,+cv.dataset.stacja,cv.getBoundingClientRect().bottom>0)}
window.__f=f;if(S&&!window.__still)requestAnimationFrame(function l(t){f(t);requestAnimationFrame(l)});
