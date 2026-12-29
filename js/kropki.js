// Sekcja „Ty znasz firmę, ja znam kod”: te same kropki układają się w rozmowę, szkic strony i gotową stronę.
const INK='#10121c',W=100,H=84,K=innerWidth<861?1.2:.94,ez=t=>t*t*t*(t*(t*6-15)+10),cl=v=>Math.min(1,Math.max(0,v));
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const pas=(c,x,y,w,h=2.6)=>{rr(c,x,y,w,h,h/2);c.fill()};
const RYS=[
 // rozmowa: dwa dymki
 c=>{c.fillStyle=INK;rr(c,4,8,62,34,9);c.fill();c.beginPath();c.moveTo(13,38);c.lineTo(11,53);c.lineTo(30,40);c.fill();
  c.globalCompositeOperation='destination-out';pas(c,12,17,44,3.4);pas(c,12,24,36,3.4);pas(c,12,31,22,3.4);c.globalCompositeOperation='source-over';
  c.fillStyle='#2540e8';rr(c,42,50,54,24,9);c.fill();c.beginPath();c.moveTo(88,70);c.lineTo(91,83);c.lineTo(72,73);c.fill();
  c.globalCompositeOperation='destination-out';pas(c,50,57,38,3.4);pas(c,50,64,24,3.4);c.globalCompositeOperation='source-over'},
 // szkic: same obrysy
 c=>{c.strokeStyle=INK;c.lineWidth=1.3;const o=(x,y,w,h,r)=>{rr(c,x,y,w,h,r);c.stroke()};o(3,5,94,74,4);c.beginPath();c.moveTo(3,14);c.lineTo(97,14);c.stroke();
  for(const x of[8,12,16]){c.fillStyle=INK;c.beginPath();c.arc(x,9.6,1.2,0,7);c.fill()}
  o(9,21,36,5,1);o(9,29,28,5,1);o(9,39,17,6,3);o(52,20,39,28,2);c.beginPath();c.moveTo(52,20);c.lineTo(91,48);c.moveTo(91,20);c.lineTo(52,48);c.stroke();for(const x of[9,37.5,66])o(x,55,25,18,2)},
 // gotowa strona
 c=>{c.fillStyle=INK;rr(c,3,5,94,74,4);c.fill();c.globalCompositeOperation='destination-out';rr(c,5.4,14,89.2,62.6,2);c.fill();for(const x of[8,12,16]){c.beginPath();c.arc(x,9.6,1.3,0,7);c.fill()}c.globalCompositeOperation='source-over';
  pas(c,9,21,36,5);pas(c,9,29,28,5);c.fillStyle='#d23ad2';pas(c,9,39,17,6.4);
  // zdjęcie w kolorach logo, z jaśniejszym kołem jak słońce za mgłą
  const t=[[37,64,232],[122,61,240],[210,58,210]],kol=q=>{const n=q<.5?0:1,k=q<.5?q*2:q*2-1;return`rgb(${t[n].map((v,z)=>Math.round(v+(t[n+1][z]-v)*k))})`};c.save();rr(c,52,19,39,30,2);c.clip();
  for(let q=0;q<9;q++){c.fillStyle=kol(q/8);c.beginPath();const x=46+q*5.8;c.moveTo(x+9,18);c.lineTo(x+60,18);c.lineTo(x+60,50);c.lineTo(x-7,50);c.fill()}c.globalCompositeOperation='destination-out';c.beginPath();c.arc(71.5,34,7.2,0,7);c.fill();c.restore();
  for(const x of[9,37.5,66]){c.fillStyle='#a9adc0';rr(c,x,55,25,11,2);c.fill();c.fillStyle=INK;pas(c,x,69.4,x===66?14:20,2.8)}}];
function punkty(rys){const s=8,o=document.createElement('canvas');o.width=W*s;o.height=H*s;const c=o.getContext('2d',{willReadFrequently:true});c.scale(s,s);rys(c);const d=c.getImageData(0,0,o.width,o.height).data,p=[];
 for(let j=0,y=K/2;y<H;y+=K*.866,j++)for(let x=j%2?K:K/2;x<W;x+=K){const i=(Math.floor(y*s)*o.width+Math.floor(x*s))*4;if(d[i+3]>120){const h='#'+[0,1,2].map(q=>d[i+q].toString(16).padStart(2,'0')).join('');p.push([x,y,h])}}
 return p}
export function kropki(cv,kroki){
 const F=RYS.map(punkty),N=Math.max(...F.map(p=>p.length)),R=Array.from({length:N},(_,i)=>{const x=Math.sin(i*12.9898)*43758.5453;return x-Math.floor(x)});
 // sąsiedzi lecą razem: kolejność według kąta, a nadmiarowe kropki chowają się pod innymi
 for(const p of F){const n=p.length;for(let i=n;i<N;i++)p.push([...p[Math.floor(R[i]*n)].slice(0,3)]);p.sort((a,b)=>Math.atan2(a[1]-42,a[0]-50)+a[0]*.01-Math.atan2(b[1]-42,b[0]-50)-b[0]*.01)}
 const c=cv.getContext('2d');let w=0,h=0,s=1,ox=0,oy=0,po=-1,akt=-1,mx=-1e3,my=-1e3,ruch=0;
 const rozmiar=()=>{const d=Math.min(devicePixelRatio,2),a=cv.clientWidth,b=cv.clientHeight;if(a*d===w&&b*d===h)return;w=a*d;h=b*d;cv.width=w;cv.height=h;s=Math.min(w/W,h/H);ox=(w-W*s);oy=(h-H*s)/2;if(innerWidth<861)ox/=2;po=-1};
 cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),d=w/r.width;mx=((e.clientX-r.left)*d-ox)/s;my=((e.clientY-r.top)*d-oy)/s;ruch=1});cv.addEventListener('pointerleave',()=>{mx=-1e3;ruch=1});
 return(p,dt)=>{rozmiar();if(!w)return;const g=cl((p-.14)/.26)+cl((p-.52)/.26),k=Math.round(g);if(k!==akt){akt=k;kroki.forEach((e,i)=>e.classList.toggle('on',i===k))}
  po=po<0?g:po+(g-po)*(1-Math.pow(.002,dt/1000));if(Math.abs(g-po)<.0004)po=g;else ruch=1;if(cv._p===po&&!ruch&&cv._w===w)return;cv._p=po;cv._w=w;ruch=0;
  const i=Math.min(1,Math.floor(po)),t=po-i,A=F[i],B=F[i+1],gr={};c.clearRect(0,0,w,h);
  for(let j=0;j<N;j++){const a=A[j],b=B[j],e=ez(cl(t*1.7-j/N*.45-R[j]*.25)),l=Math.sin(e*Math.PI),f=R[j]*6.283;let x=a[0]+(b[0]-a[0])*e+Math.cos(f+a[1]*.09)*l*(5+R[j]*11),y=a[1]+(b[1]-a[1])*e+Math.sin(f+a[0]*.09)*l*(5+R[j]*11);
   const dx=x-mx,dy=y-my,q=dx*dx+dy*dy;if(q<140){const z=Math.sqrt(q)||1,v=(1-z/11.84)*3.4;x+=dx/z*v;y+=dy/z*v}
   const kol=e<.5?a[2]:b[2],r=K*.43*(1-l*.35);(gr[kol]||(gr[kol]=[])).push(x*s+ox,y*s+oy,r*s)}
  for(const kol in gr){const v=gr[kol];c.fillStyle=kol;c.beginPath();for(let j=0;j<v.length;j+=3){c.moveTo(v[j]+v[j+2],v[j+1]);c.arc(v[j],v[j+1],v[j+2],0,6.2832)}c.fill()}}}
