// Wątek w tle: z modelu (js/modele/*.js) losuje równo rozłożone drobiny i liczy im światło.
// Wynik dla każdej drobiny: położenie, normalna, kolor (8+8+8 bitów) oraz cień, zacienienie szczelin, odbite światło i świecenie (4 × 6 bitów).
const FL=-1.5,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));let sd=7;const rnd=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pak=(r,g,b)=>Math.round(cl(r,0,255))+256*Math.round(cl(g,0,255))+65536*Math.round(cl(b,0,255)),pak6=(a,b,c,d)=>{const q=v=>Math.round(cl(v)*63);return q(a)+64*q(b)+4096*q(c)+262144*q(d)};
async function model(u){const B=Uint8Array.from(atob((await import(u)).default),c=>c.charCodeAt(0)).buffer,L=new DataView(B).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,L)));if(h.pt)return{h,B,o:4+L};let o=4+L;
 for(const p of h.p){p.v=new Int16Array(B.slice(o,o+p.n*6));o+=p.n*6}for(const p of h.p){p.i=new Uint16Array(B.slice(o,o+p.f*6));o+=p.f*6}for(const p of h.p){if(p.vc){p.vc=new Uint8Array(B,o,p.n);o+=p.n}if(p.img){p.pal=new Uint8Array(B,o,384);o+=384;p.pix=new Uint8Array(B,o,p.img[0]*p.img[1]);o+=p.img[0]*p.img[1]}}return h}
// znak: granat, fiolet, róż
const znak=x=>{const t=cl(x*.31+.5),a=[38,92,255],b=[112,58,246],c=[226,52,226],m=(p,q,k)=>p.map((v,i)=>v+(q[i]-v)*k);return t<.5?m(a,b,t*2):m(b,c,t*2-1)};
const ciepl=(r,g,b)=>r>g&&g>b&&r-b>60;
// wygładzone normalne: sąsiednie ściany o podobnym kącie, żeby obłe kształty nie miały kantów
function gladko(Tr,nt){const m=new Map(),no=new Float32Array(nt*9),kk=(x,y,z)=>Math.round(x*4e3)*1e8+Math.round(y*4e3)*1e4+Math.round(z*4e3),ro=(t,c)=>{const o=t*16,a=c&&3*c;return kk(Tr[o]+(c?Tr[o+a]:0),Tr[o+1]+(c?Tr[o+a+1]:0),Tr[o+2]+(c?Tr[o+a+2]:0))};
 for(let t=0;t<nt;t++)for(let c=0;c<3;c++){const k=ro(t,c),l=m.get(k);l?l.push(t):m.set(k,[t])}
 for(let t=0;t<nt;t++){const o=t*16,x=Tr[o+9],y=Tr[o+10],z=Tr[o+11];for(let c=0;c<3;c++){let a=0,b=0,d=0;for(const q of m.get(ro(t,c)).slice(0,48)){const p=q*16,nx=Tr[p+9],ny=Tr[p+10],nz=Tr[p+11];if(nx*x+ny*y+nz*z>.72){a+=nx;b+=ny;d+=nz}}const l=Math.hypot(a,b,d)||1;no.set([a/l,b/l,d/l],t*9+c*3)}}return no}
function probkuj(h,N){const tr=[];let sum=0;h.p.forEach((p,q)=>{const v=p.v,s=h.s;for(let j=0;j<p.i.length;j+=3){const a=p.i[j]*3,b=p.i[j+1]*3,c=p.i[j+2]*3,ax=v[a]*s,ay=v[a+1]*s,az=v[a+2]*s,ux=v[b]*s-ax,uy=v[b+1]*s-ay,uz=v[b+2]*s-az,wx=v[c]*s-ax,wy=v[c+1]*s-ay,wz=v[c+2]*s-az;let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const l=Math.hypot(nx,ny,nz);if(l<1e-9)continue;sum+=l/2*p.k;tr.push([ax,ay,az,ux,uy,uz,wx,wy,wz,nx/l,ny/l,nz/l,sum,1/Math.sqrt(p.k),q,j])}});
 const nt=tr.length,Tr=new Float64Array(nt*16);tr.forEach((t,i)=>Tr.set(t,i*16));const NO=gladko(Tr,nt);
 const C=Math.round(N*3.4),R0=.8*Math.sqrt(sum/N),X=new Float32Array(C*3),TI=new Int32Array(C),BU=new Float32Array(C*2),H=1<<18,head=new Int32Array(H).fill(-1),next=new Int32Array(C),keep=new Int32Array(N),rest=[],cs=R0*1.35;let kn=0;
 const key=(x,y,z)=>((x*73856093)^(y*19349663)^(z*83492791))&(H-1);
 for(let i=0;i<C&&kn<N;i++){const v0=rnd()*sum;let lo=0,hi=nt-1;while(lo<hi){const m=lo+hi>>1;Tr[m*16+12]<v0?lo=m+1:hi=m}const t=lo*16;let u=rnd(),v=rnd();if(u+v>1){u=1-u;v=1-v}
  const x=Tr[t]+Tr[t+3]*u+Tr[t+6]*v,y=Tr[t+1]+Tr[t+4]*u+Tr[t+7]*v,z=Tr[t+2]+Tr[t+5]*u+Tr[t+8]*v,p=h.p[Tr[t+14]];if(p.fade&&rnd()<cl((p.fade[0]-y)/(p.fade[0]-p.fade[1]))**.8)continue;
  X[i*3]=x;X[i*3+1]=y;X[i*3+2]=z;TI[i]=lo;BU[i*2]=u;BU[i*2+1]=v;const rr=Math.min(cs,R0*Tr[t+13])**2,gx=Math.floor(x/cs),gy=Math.floor(y/cs),gz=Math.floor(z/cs);let hit=false;
  for(let a=-1;a<2&&!hit;a++)for(let b=-1;b<2&&!hit;b++)for(let c=-1;c<2&&!hit;c++)for(let j=head[key(gx+a,gy+b,gz+c)];j>=0;j=next[j]){const dx=X[j*3]-x,dy=X[j*3+1]-y,dz=X[j*3+2]-z;if(dx*dx+dy*dy+dz*dz<rr){hit=true;break}}
  if(hit)rest.push(i);else{const k=key(gx,gy,gz);next[i]=head[k];head[k]=i;keep[kn++]=i}}
 for(let i=0;kn<N;i++)keep[kn++]=rest[i%rest.length];
 const D=new Float32Array(N*12);for(let q=0;q<N;q++){const i=keep[q],t=TI[i]*16,p=h.p[Tr[t+14]],o=q*12;let x=X[i*3],y=X[i*3+1],z=X[i*3+2],c=p.c,e=p.e;
  if(p.fade&&y<p.fade[0]){const k=cl((p.fade[0]-y)/(p.fade[0]-p.fade[1]));if(rnd()<.35*k+.05){const s=rnd()**2*.55*k;x*=1+s*.5;z+=(rnd()-.5)*s;y-=s*(rnd()-.35)}}
  if(p.img){const[w,hh]=p.img,a=Tr[t+15]===0,u=BU[i*2],v=BU[i*2+1],s=a?u+v:u,r=a?v:u+v,px=Math.min(w-1,Math.floor(s*w)),py=Math.min(hh-1,Math.floor((1-r)*hh)),k=p.pix[py*w+px]*3;c=[p.pal[k],p.pal[k+1],p.pal[k+2]]}
  if(p.vc){const j=Tr[t+15],u=BU[i*2],v=BU[i*2+1],m=(p.vc[p.i[j]]*(1-u-v)+p.vc[p.i[j+1]]*u+p.vc[p.i[j+2]]*v)/255;c=[c[0]*m,c[1]*m,c[2]*m]}
  if(e<0){c=znak(x);e=0}
  D[o]=x;D[o+1]=y;D[o+2]=z;const nq=TI[i]*9,w1=BU[i*2],w2=BU[i*2+1],w0=1-w1-w2,m0=NO[nq]*w0+NO[nq+3]*w1+NO[nq+6]*w2,m1=NO[nq+1]*w0+NO[nq+4]*w1+NO[nq+7]*w2,m2=NO[nq+2]*w0+NO[nq+5]*w1+NO[nq+8]*w2,ml=Math.hypot(m0,m1,m2)||1;D[o+3]=m0/ml;D[o+4]=m1/ml;D[o+5]=m2/ml;D[o+6]=c[0];D[o+7]=c[1];D[o+8]=c[2];D[o+9]=e;D[o+10]=p.t}
 return{D,r:R0*.93}}
// siatka zajętości: szczeliny ciemnieją, bryła rzuca cień, a okna i ekrany oświetlają to, co obok
function swiatlo(D,N,L){let a=[9,9,9],b=[-9,-9,-9];for(let i=0;i<N;i++)for(let k=0;k<3;k++){const v=D[i*12+k];if(v<a[k])a[k]=v;if(v>b[k])b[k]=v}const s=Math.max(b[0]-a[0],b[1]-a[1],b[2]-a[2])/92,n=a.map((v,k)=>Math.ceil((b[k]-v)/s)+3),G=new Uint8Array(n[0]*n[1]*n[2]),E=new Float32Array(G.length);a=a.map(v=>v-s);
 const id=(x,y,z)=>x+n[0]*(y+n[1]*z);for(let i=0;i<N;i++){const o=i*12,g=id(Math.floor((D[o]-a[0])/s),Math.floor((D[o+1]-a[1])/s),Math.floor((D[o+2]-a[2])/s));G[g]=1;if(D[o+9]>.2)E[g]=Math.max(E[g],D[o+9])}
 const DR=[];for(let i=0;i<14;i++){const y=1-(i+.5)/14,r=Math.sqrt(1-y*y),f=i*2.39996;DR.push([r*Math.cos(f),y,r*Math.sin(f)])}const O=new Float32Array(N*3),l=Math.hypot(...L),lx=L[0]/l,ly=L[1]/l,lz=L[2]/l;
 for(let i=0;i<N;i++){const o=i*12,nx=D[o+3],ny=D[o+4],nz=D[o+5],px=(D[o]+nx*s*1.7-a[0])/s,py=(D[o+1]+ny*s*1.7-a[1])/s,pz=(D[o+2]+nz*s*1.7-a[2])/s;
  let tx=Math.abs(nx)<.8?1:0,ty=tx?0:1,tz=0,d=tx*nx+ty*ny;tx-=nx*d;ty-=ny*d;tz-=nz*d;const q=Math.hypot(tx,ty,tz);tx/=q;ty/=q;tz/=q;const bx=ny*tz-nz*ty,by=nz*tx-nx*tz,bz=nx*ty-ny*tx,f=rnd()*6.283,cs=Math.cos(f),sn=Math.sin(f);let oc=0,gi=0,W=0;
  for(const v of DR){const u=v[0]*cs-v[2]*sn,w=v[0]*sn+v[2]*cs,y=v[1],dx=tx*u+nx*y+bx*w,dy=ty*u+ny*y+by*w,dz=tz*u+nz*y+bz*w,wt=y+.15;W+=wt;for(let k=0,t=.6;k<8;k++,t*=1.55){const x=Math.floor(px+dx*t),yy=Math.floor(py+dy*t),z=Math.floor(pz+dz*t);if((yy-1)*s+a[1]<FL-.05){oc+=wt*.55*(1-k/9);break}if(x<0||yy<0||z<0||x>=n[0]||yy>=n[1]||z>=n[2])break;const g=id(x,yy,z);if(G[g]){if(E[g])gi+=wt*E[g]*(1-k/11);else oc+=wt*(1-k/10);break}}}
  let sh=0;for(let j=0;j<3;j++){const J=.1,dx=lx+(rnd()-.5)*J,dy=ly+(rnd()-.5)*J,dz=lz+(rnd()-.5)*J;let free=1;for(let t=1+rnd();t<120;t+=1.05){const x=Math.floor(px+dx*t),y=Math.floor(py+dy*t),z=Math.floor(pz+dz*t);if(x<0||y<0||z<0||x>=n[0]||y>=n[1]||z>=n[2])break;if(G[id(x,y,z)]){free=0;break}}sh+=free/3}
  O[i*3]=(1-oc/W)**1.25;O[i*3+1]=sh;O[i*3+2]=gi/W*1.6}return O}
const ak=[[38,92,255],[226,52,226],[228,73,31],[192,143,92],[255,201,135],[95,138,82],[135,147,163]];
function chmura(N,R,sq){const D=new Float32Array(N*12);for(let i=0;i<N;i++){const u=rnd()*2-1,a=rnd()*6.2832,s=Math.sqrt(1-u*u),x=s*Math.cos(a),y=u,z=s*Math.sin(a);const w=.62+.3*Math.sin(x*3.1+1.7*Math.sin(y*2.3))+.26*Math.sin(z*3.7+y*2.1+1)+.2*Math.sin(y*5.1+x*2.7),r=R*w*(.45+.55*Math.cbrt(rnd()))*(rnd()<.16?1.15+rnd()**2*1.5:1),c=rnd()<.07?ak[Math.floor(rnd()*7)]:[92+rnd()*62,102+rnd()*62,132+rnd()*66],o=i*12;D.set([x*r,y*r*sq,z*r,x,y,z,...c,0,0],o)}return D}
// pasemka włosów: drobiny gęsto wzdłuż krzywej, przy skórze ciemniej, na końcu jaśniej
function wlosy(h,D,O,N,n,W,wn,wt,wsh){const M=h.w,cum=new Float64Array(M),d=(a,b,i)=>Math.hypot(a[i]-b[i],a[i+1]-b[i+1],a[i+2]-b[i+2]);let S=0;for(let i=0;i<M;i++)cum[i]=S+=(d(W[0],W[1],i*3)+d(W[1],W[2],i*3))**.72; // krótkie włoski też dostają po kilka drobin

 let j=0;for(let i=n;i<N;i++){const s=(i-n+.5)/(N-n)*S;while(j<M-1&&cum[j]<s)j++;const a=j?cum[j-1]:0,t=cl((s-a)/(cum[j]-a||1)),q=i*12,o=j*3,u=1-t,p=[],g=[];for(let k=0;k<3;k++){const A=W[0][o+k],B=W[1][o+k],C=W[2][o+k];p[k]=(A*u*u+2*B*u*t+C*t*t)*h.s;g[k]=(B-A)*u+(C-B)*t}
  const gl=Math.hypot(...g)||1,L=h.L,gd=(g[0]*L[0]+g[1]*L[1]+g[2]*L[2])/gl,v=[0,1,2].map(k=>wn[o+k]/127*.75+(L[k]-g[k]/gl*gd)*.45),vl=Math.hypot(...v)||1,c=wt[j]*(.62+.5*t);
  D.set([p[0],p[1],p[2],v[0]/vl,v[1]/vl,v[2]/vl,c,c,c*.5],q);O[i*3]=.22+.95*t;O[i*3+1]=wsh[j]/255*(.35+.65*t)}}
// głowa: gotowe kropki i linie poziomic oraz gładka bryła pod nimi, wszystko z policzonym wcześniej światłem
function glowa({h,B,o},N){const w=(T,n)=>{const a=new T(B.slice(o,o+n*T.BYTES_PER_ELEMENT));o+=n*T.BYTES_PER_ELEMENT;return a},n=h.pt,m=h.mv,p=w(Int16Array,n*3),mn=w(Int16Array,m*3),mv=w(Int16Array,m*3),mi=w(Uint16Array,h.mf*3),W=[0,1,2].map(()=>w(Int16Array,h.w*3)),pn=w(Int8Array,n*3),t=w(Uint8Array,n),ao=w(Uint8Array,n),sh=w(Uint8Array,n),mt=w(Uint8Array,m),ma=w(Uint8Array,m),ms=w(Uint8Array,m),wn=w(Int8Array,h.w*3),wt=w(Uint8Array,h.w),wsh=w(Uint8Array,h.w);
 const D=new Float32Array(N*12),O=new Float32Array(N*3);for(let i=0;i<Math.min(n,N);i++){const j=i,q=i*12,a=j*3,l=j>=h.kr;D[q]=p[a]*h.s;D[q+1]=p[a+1]*h.s;D[q+2]=p[a+2]*h.s;D[q+3]=pn[a]/127;D[q+4]=pn[a+1]/127;D[q+5]=pn[a+2]/127;D[q+6]=l?0:t[j];D[q+7]=t[j];D[q+8]=l?255:t[j];O[i*3]=ao[j]/127.5;O[i*3+1]=sh[j]/255}
 wlosy(h,D,O,N,n,W,wn,wt,wsh);
 const v=new Float32Array(m*3),x=new Float32Array(m*3),c=new Float32Array(m*3);for(let i=0;i<m*3;i++){v[i]=mv[i]*h.s;x[i]=mn[i]/32000}for(let i=0;i<m;i++){c[i*3]=mt[i]/255;c[i*3+1]=ma[i]/127.5;c[i*3+2]=ms[i]/255}return{D,O,r:h.r,M:{v,n:x,c,i:mi,o:h.o}}}
export async function policz({k,url,N,L,R,sq}){try{let D,r=.0095,O=null,M;if(url){const m=await model(url);if(m.h)({D,O,r,M}=glowa(m,N));else{const s=probkuj(m,N);D=s.D;r=s.r;O=swiatlo(D,N,L)}}else D=chmura(N,R,sq);
 // podobne położenie w kolejnych kształtach daje płynące strugi zamiast wybuchu
 const w=new Float32Array(N),ix=new Uint32Array(N);for(let i=0;i<N;i++){const o=i*12;w[i]=Math.atan2(D[o+2]+.3,D[o])*.8+D[o+1]*.9+rnd()*.55;ix[i]=i}ix.sort((a,b)=>w[a]-w[b]);
 const P=new Float32Array(N*4),Q=new Float32Array(N*4);for(let i=0;i<N;i++){const j=ix[i],o=j*12;P.set([D[o],D[o+1],D[o+2],pak(D[o+6],D[o+7],D[o+8])],i*4);const e=D[o+10]?1:D[o+9]*.95;Q.set([D[o+3],D[o+4],D[o+5],O?pak6(O[j*3],O[j*3+1],O[j*3+2],e):pak6(.8,1,0,0)],i*4)}
 return{k,P,Q,r,M}}catch(e){return{k,err:String(e?.stack||e)}}}

if(typeof document==='undefined'&&typeof self!=='undefined')self.onmessage=async({data})=>{const d=await policz(data);self.postMessage(d,d.P?[d.P.buffer,d.Q.buffer]:[])};
