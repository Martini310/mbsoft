const $=s=>document.querySelector(s),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const secs=[...document.querySelectorAll('.st')],views=secs.map(s=>s.firstElementChild),jak=$('#jak'),bul=$('.bul'),end=$('.end');
let S=null;try{const {start}=await import('/js/scena.js');S=await start($('#sc'),{still:!!window.__still});window.__S=S}catch(e){console.error(e);document.body.classList.add('flat');if(!/(^|\.)mbsoft\.pl$/.test(location.hostname)){const x=document.createElement('p');x.style.cssText='position:fixed;left:12px;bottom:12px;z-index:9;margin:0;padding:10px 14px;background:#fff;color:#000;font:14px/1.4 monospace;max-width:90vw';x.textContent='Usterka sceny: '+(e?.stack||e)+' | '+navigator.userAgent;document.body.append(x)}}
// wiersze nagłówków wysuwają się spod krawędzi, tak jak łamie je przeglądarka
const heads=[...document.querySelectorAll('.st h1,.st h2')].map(h=>({h,html:h.innerHTML,i:secs.indexOf(h.closest('.st'))}));
function lines(){for(const o of heads){const{h}=o;h.innerHTML=o.html;const tw=document.createTreeWalker(h,4),rows=[];let n;while(n=tw.nextNode()){for(const m of n.data.matchAll(/[^ \n]+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const y=r.getClientRects()[0]?.top??0,l=rows.at(-1);if(l&&Math.abs(l.y-y)<8)l.w.push(m[0]);else rows.push({y,w:[m[0]]})}}
 h.replaceChildren(...rows.map((r,k)=>{const a=document.createElement('span'),b=document.createElement('span');a.className='ln';b.textContent=r.w.join(' ')+' ';a.append(b);return a}));o.l=[...h.querySelectorAll('.ln>span')]}}
if(S&&!calm){await document.fonts.ready;lines();let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;lines()}})}
// tkanina łóżka
const TK=[['Szaroniebieska','#838a8f'],['Beżowa','#d1c5b9'],['Butelkowa zieleń','#2f5a4a'],['Grafitowa','#4a4d55']];const sw=$('.sw');
sw.innerHTML=TK.map((t,i)=>`<button type="button" aria-label="${t[0]}" aria-pressed="${!i}" style="--k:${t[1]}"></button>`).join('');[...sw.children].forEach((b,i)=>b.onclick=()=>{[...sw.children].forEach(x=>x.setAttribute('aria-pressed',x===b));S&&S.tkanina(TK[i][1])});if(!S)sw.hidden=true;
document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();const y=t.getBoundingClientRect().top+scrollY,to=t===end?document.body.scrollHeight:t.classList.contains('st')&&t!==secs[0]?y+innerHeight*.35:y;scrollTo({top:to,behavior:calm?'auto':'smooth'});history.replaceState(null,'',a.getAttribute('href'))});
// formularz: bez przeładowania strony; gdy skrypt nie działa, wysyła się zwykłym sposobem
const fo=$('#form'),st=$('#stan'),bt=fo.querySelector('button');fo.addEventListener('submit',async e=>{e.preventDefault();if(bt.disabled)return;bt.disabled=true;st.textContent='Wysyłam...';
 try{const r=await fetch(fo.action,{method:'POST',body:new FormData(fo),headers:{Accept:'application/json'}});if(!r.ok)throw 0;fo.reset();st.textContent='Dziękuję, wiadomość dotarła. Odpiszę na podany adres.'}
 catch{st.textContent='Nie udało się wysłać. Napisz proszę na kontakt@mbsoft.pl.'}bt.disabled=false});
let kropki=null;if(!calm)try{kropki=(await import('/js/kropki.js')).kropki($('#dr'),[...document.querySelectorAll('#jak li')]);document.body.classList.add('krok')}catch(e){console.error(e)}
let last=0,t0=0;function f(now){const dt=Math.min(60,now-last||16);last=now;const vh=innerHeight;let p=0;
 secs.forEach((s,i)=>{const r=s.getBoundingClientRect(),hold=r.height-vh;if(r.top<=0)p=i+cl((-r.top-hold)/vh);const inn=cl((vh-r.top)/vh*2.2-1.2),out=cl(1-(-r.top-hold)/vh*2.1);if(S)views[i].style.opacity=i?Math.min(inn,out):out});
 t0+=dt;for(const o of heads)if(o.l){const r=secs[o.i].getBoundingClientRect();o.l.forEach((e,k)=>{const v=o.i?cl((vh*.62-r.top)/(vh*.5)-k*.16):cl((t0-500-k*160)/1100),q=1-Math.pow(1-v,4);if(e.q!==q){e.q=q;e.style.setProperty('--v',q)}})}
 p=Math.min(p,secs.length-1);const br=jak.getBoundingClientRect(),er=end.getBoundingClientRect();
 if(br.top<vh&&br.bottom>-vh*.3){const q=cl((vh-br.top)/(vh*1.05)),x=calm?0:Math.sin(q*Math.PI*.5);jak.style.setProperty('--h',calm?'1px':Math.max(1,(1-q)*vh*.3+1)+'px');
  bul.firstElementChild.style.setProperty('--q',calm?'0px':cl((br.bottom-vh*.05)/(vh*.95))*vh*.2+'px')}
 if(br.top<=0&&br.bottom<vh*1.6)p=secs.length;
 if(kropki&&br.top<vh&&br.bottom>0)kropki(cl(-br.top/(br.height-vh)),dt);
 document.body.classList.toggle('jasno',br.top<30&&br.bottom>50);
 document.body.classList.toggle('k-on',er.top<vh*.12);
 S&&S.frame(dt,p,!(br.top<=-vh*.02&&br.bottom>=vh))}
window.__f=f;if(!window.__still)requestAnimationFrame(function l(t){f(t);requestAnimationFrame(l)});
// wejście z podstrony prosto do sekcji
if(location.hash){const a=document.querySelector(`header a[href="${location.hash}"]`);if(a){history.scrollRestoration='manual';scrollTo(0,0);const t=$(location.hash);scrollTo(0,t===end?document.body.scrollHeight:t.getBoundingClientRect().top+scrollY+innerHeight*.35)}}
