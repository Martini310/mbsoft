import * as T from 'three';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=Math.min(innerWidth,innerHeight)<620;
const W=small?136:232,N=W*W,FL=-1.5,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ez=t=>t*t*(3-2*t);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const V=(x,y,z)=>new T.Vector3(x,y,z);

/* ---------- z czego składają się kształty: bryły o powierzchni próbkowanej punktami ---------- */
const box=(w,h,d,x,y,z,b=.8,k=1,r=[0,0,0])=>{const g=new T.BoxGeometry(w,h,d);g.applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(...r)),V(1,1,1)));return{g,b,k}};
const slab=(pts,d,x,y,z,b=.8,k=1,ry=0)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.rotateY(ry);g.translate(x,y,z);return{g,b,k}};
// ściana z otworami: [x,y,szer,wys] od lewego dołu
function wall(w,h,holes,m,b=.7){const s=new T.Shape([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]].map(p=>new T.Vector2(...p)));for(const[x,y,a,c]of holes)s.holes.push(new T.Path([[x,y],[x,y+c],[x+a,y+c],[x+a,y]].map(p=>new T.Vector2(...p))));
 const g=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false});g.applyMatrix4(m);return{g,b,k:1}}
const M=(x,y,z,ry=0)=>new T.Matrix4().makeRotationY(ry).setPosition(x,y,z);
let SVGLoader,glowa=[];
const S={
 twarz(){return glowa.map(({b,p,i})=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(Float32Array.from(p,v=>v/8000),3));g.setIndex(new T.BufferAttribute(i,1));return{g,b,k:b<.5?.26:1}})},
 laptop(){const o=[],y=FL,a=-.3,m=new T.Matrix4().makeRotationX(a).setPosition(0,y+.09,-.62),A=(w,h,x,Y,e,k=1,z=.05,d=.03)=>{const q=box(w,h,d,x,Y,z,e,k);q.g.applyMatrix4(m);o.push(q)};
  A(2.5,1.62,0,.85,.42,.75,0,.06);A(2.3,.09,0,1.5,.8,1.2);for(let i=0;i<3;i++)A(.05,.05,-1.07+i*.09,1.5,2.6,2,.075,.02);A(.95,.13,-.6,1.24,2.3,1.8);A(.7,.13,-.72,1.05,2.3,1.8);A(.8,.05,-.67,.88,1.2,1.5);A(.36,.12,-.89,.7,2.9,1.8);A(.95,.68,.6,.99,1.05,1);for(let i=0;i<3;i++)A(.68,.36,-.78+i*.78,.3,.95,1.1);
  o.push(box(2.6,.08,1.55,0,y+.05,.2,.5,.8));for(let j=0;j<4;j++)for(let i=0;i<12;i++)o.push(box(.155,.03,.145,-1.0+i*.182,y+.115,-.3+j*.18,1.05,1.2));o.push(box(.75,.012,.42,0,y+.1,.68,.9,1.1));return o},
 telefon(){const o=[],A=(w,h,x,y,e,k=1,z=.1,d=.05)=>o.push(box(w,h,d,x,y,z,e,k));A(1.32,2.62,0,-.02,.4,.7,0,.14);A(1.16,2.42,0,-.02,.6,.35,.08,.01);A(.4,.05,0,1.1,1.1,2);A(.62,.1,-.2,.88,2.2,2);
  for(let i=0;i<6;i++)A(.12,.16+[.2,.42,.3,.62,.5,.8][i],-.44+i*.176,-.02+[.2,.42,.3,.62,.5,.8][i]/2,i==5?2.8:1.05,1.4,.14,.1);for(let i=0;i<3;i++){A(.2,.2,-.42,-.38-i*.3,1.2,1.4,.12,.06);A(.62,.055,.1,-.33-i*.3,1.5,2);A(.42,.05,0,-.43-i*.3,.9,2)}A(.9,.17,0,-1.22,2.5,1.4,.12,.06);
  const w=(x,y,z,W,H,ry)=>{const m=M(x,y,z,ry);for(const[a,b,c,d,e,k,zz]of[[W,H,0,0,.5,.8,0],[W*.55,.05,-W*.14,H*.24,1.5,2,.03],[W*.75,.045,-.02,0,.95,2,.03],[W*.4,.045,-W*.2,-H*.22,.95,2,.03]]){const q=box(a,b,.04,c,d,zz,e,k);q.g.applyMatrix4(m);o.push(q)}};w(-1.12,.62,.35,.8,.5,.35);w(1.12,-.3,.4,.84,.54,-.35);return o},
 kolo(){const o=[],n=8;for(let i=0;i<n;i++){const g=new T.TorusGeometry(.95,.31,18,16,Math.PI*2/n);g.rotateZ(i*Math.PI*2/n+Math.PI/8);o.push({g,b:i%2?1.35:.75,k:1})}
  for(let i=0;i<4;i++){const g=new T.TorusGeometry(1.33,.028,6,20,Math.PI/2*.8);g.rotateZ(i*Math.PI/2+Math.PI/2*.1+Math.PI/4);o.push({g,b:1.35,k:2})}return o},
 dom(){const y=FL,o=[],w=2.3,d=1.7,h=1.05;
  o.push(wall(w,h,[[-.95,.34,.42,.42],[-.2,.0,.4,.78],[.5,.34,.46,.42]],M(0,y,d/2-.06)),wall(w,h,[[-.7,.34,.5,.42],[.2,.34,.5,.42]],M(0,y,-d/2)),wall(d,h,[[-.5,.34,.36,.42],[.12,.34,.36,.42]],M(w/2-.06,y,0,Math.PI/2)),wall(d,h,[[-.2,.34,.42,.42]],M(-w/2,y,0,Math.PI/2)));
  for(const s of[-1,1])o.push({g:(()=>{const g=new T.ExtrudeGeometry(new T.Shape([[-d/2,0],[d/2,0],[0,.92]].map(p=>new T.Vector2(...p))),{depth:.05,bevelEnabled:false});g.rotateY(Math.PI/2);g.translate(s*w/2-(s>0?.06:0),y+h,0);return g})(),b:.7,k:1});
  const a=Math.atan2(.92,d/2),l=Math.hypot(.92,d/2)+.16;for(const s of[-1,1]){o.push(box(w+.26,.06,l,0,y+h+.46-.03,s*(d/4+.04),.42,1.1,[s*a,0,0]));}
  o.push(box(.24,.62,.24,.62,y+h+.72,-.3,.7));
  o.push(box(1.7,.03,1.1,-.1,y+.5,0,3.2,.35),box(.5,.05,.42,0,y+.03,d/2+.2,.6));return o},
 blok(){const y=FL,o=[],w=1.7,d=1.1,n=5,h=.5;
  for(let i=0;i<=n;i++)o.push(box(w+.1,.06,d+.1,0,y+i*h+.03,0,.85,.9));
  for(let i=0;i<n;i++){const Y=y+i*h+.06;for(let j=0;j<=4;j++)for(const s of[-1,1])o.push(box(.06,h-.06,.06,-w/2+j*w/4,Y+(h-.06)/2,s*d/2,.75,1.4));for(const s of[-1,1])o.push(box(.05,h-.06,d,s*w/2,Y+(h-.06)/2,0,.55,.6));
   const lit=[[0,2],[1],[3,0],[2],[1,3]][i];for(const j of lit)o.push(box(w/4-.08,h-.12,.02,-w/2+(j+.5)*w/4,Y+(h-.06)/2,d/2-.12,3,1.3));
   if(i){const j=i%2?0:2;o.push(box(w/2-.04,.05,.36,-w/2+(j+1)*w/4,Y-.02,d/2+.2,.9,1.2),box(w/2-.04,.025,.025,-w/2+(j+1)*w/4,Y+.24,d/2+.37,1.1,3));for(let q=0;q<9;q++)o.push(box(.015,.24,.015,-w/2+j*w/4+.03+q*(w/2-.06)/8,Y+.12,d/2+.37,.9,2.4))}}
  o.push(box(.5,.24,.4,-.35,y+n*h+.18,-.1,.7));return o},
 loft(){const y=FL,o=[],w=2.3,d=1.25,h=1.45,t=.07,B=(a,b,c,x,Y,z,l=.8,k=1)=>o.push(box(a,b,c,x,y+Y,z,l,k));
  for(const x of[-1,1])for(const z of[-1,1])B(t,h+.55,t,x*w/2,(h+.55)/2,z*d/2);
  for(const z of[-1,1]){B(w,t*1.3,t,0,h,z*d/2);B(w,t*.7,t*.7,0,h+.55,z*d/2);B(w,t*.4,t*.4,0,h+.3,z*d/2)}for(const x of[-1,1]){B(t,t*1.3,d,x*w/2,h,0);B(t*.7,t*.7,d,x*w/2,h+.55,0)}
  for(let i=1;i<9;i++)B(t*.4,.55,t*.4,-w/2+i*w/9,h+.28,-d/2,.7);
  B(w-.1,.03,d-.1,0,h+.05,0,.55,.5);B(w-.3,.17,d-.22,0,h+.17,0,1.25,.8);B(.42,.12,.8,-w/2+.34,h+.31,0,1.5,1);
  const L=Math.hypot(h+.5,.62),a=Math.atan2(.62,h+.5);for(const z of[.02,.42])o.push(box(.05,L,.05,w/2+.33,y+(h+.5)/2,z+.1,.95,1.3,[0,0,a]));
  for(let i=1;i<7;i++){const q=i/7;o.push(box(.15,.035,.42,w/2+.64-q*.62,y+q*(h+.5),.32,1.3,1.5))}
  B(1.15,.05,.5,-.4,.72,-.28,1.1,1.2);for(const x of[-.92,.12])for(const z of[-.48,-.08])B(.035,.7,.035,x,.35,z,.7);B(w-.2,.02,.03,0,h-.09,d/2-.05,4,5);return o},
 lozko(){const y=FL,o=[],w=1.75,l=2.15,R=(a,b,c,x,Y,z,e,r=.06,k=1)=>{const g=new T.BoxGeometry(a,b,c,8,6,8),p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const q=V(cl(v.x,-a/2+r,a/2-r),cl(v.y,-b/2+r,b/2-r),cl(v.z,-c/2+r,c/2-r));v.sub(q);if(v.lengthSq()>0)v.setLength(r);v.add(q);p.setXYZ(i,v.x,v.y,v.z)}g.translate(x,y+Y,z);o.push({g,b:e,k})};
  R(w,.3,l,0,.33,0,.6);R(w-.12,.26,l-.12,0,.56,.02,1.35,.08,1.1);for(const s of[-1,1]){R(w/2-.015,1.05,.14,s*w/4,.85,-l/2-.05,.7,.05,1.1);R(.66,.17,.42,s*.4,.76,-l/2+.36,1.6,.08,1.2)}
  R(w-.06,.12,1.15,0,.72,.45,1.3,.05,1);for(const x of[-1,1])for(const z of[-1,1])o.push(box(.05,.2,.05,x*(w/2-.1),y+.1,z*(l/2-.1),.5,1.5));return o},
 tekst(){const o=[],pg=(x,y,z,ry,s,full)=>{const w=1.55*s,h=2.15*s,m=new T.Matrix4().makeRotationY(ry).setPosition(x,y,z),A=(a,b,X,Y,e,k=1,zz=.03)=>{const q=box(a*s,b*s,.02,X*s,Y*s,zz,e,k);q.g.applyMatrix4(m);o.push(q)};
   {const q=box(w,h,.025,0,0,0,.34,.62);q.g.applyMatrix4(m);o.push(q)}
   if(full){A(1.2,.13,-.03,.86,2.2,2);A(.8,.13,-.23,.67,2.2,2);A(1.27,.62,0,.18,1.1,1);let i=0;for(const L of[1.27,1.18,1.24,.95,0,1.27,1.1,1.22,.6]){if(L)A(L,.045,-.635+L/2,-.26-i*.095,1.5,2.4);i++}}
   else for(let i=0;i<12;i++)A(1.27-(i*37%5)*.09,.05,-.02-(i*37%5)*.045,.8-i*.14,1,1.6)};
  pg(0,-.12,0,0,1,1);pg(-1.45,-.22,-.75,.42,.82,0);pg(1.45,-.22,-.75,-.42,.82,0);return o}};
// Równe pokrycie powierzchni: punkt odpada, gdy ma już sąsiada bliżej niż promień wynikający z pola
function sample(parts){const tr=[];let sum=0;for(const{g,b,k}of parts){const G=g.index?g.toNonIndexed():g,p=G.attributes.position;for(let i=0;i<p.count;i+=3){const a=V().fromBufferAttribute(p,i),q=V().fromBufferAttribute(p,i+1),c=V().fromBufferAttribute(p,i+2),n=q.clone().sub(a).cross(c.clone().sub(a)),A=n.length()/2*k;if(A<1e-9)continue;n.normalize();sum+=A;tr.push({a,q,c,n,b,r:1/Math.sqrt(k),s:sum})}}
 const C=N*3,R0=.8*Math.sqrt(sum/N),X=new Float32Array(C*3),T0=new Int32Array(C),H=1<<17,head=new Int32Array(H).fill(-1),next=new Int32Array(C),keep=[],rest=[],cs=R0*1.3;
 const key=(x,y,z)=>((x*73856093)^(y*19349663)^(z*83492791))&(H-1);
 for(let i=0;i<C;i++){const v0=rnd()*sum;let lo=0,hi=tr.length-1;while(lo<hi){const m=lo+hi>>1;tr[m].s<v0?lo=m+1:hi=m}const t=tr[lo];let u=rnd(),v=rnd();if(u+v>1){u=1-u;v=1-v}const w=1-u-v,x=t.a.x*w+t.q.x*u+t.c.x*v,y=t.a.y*w+t.q.y*u+t.c.y*v,z=t.a.z*w+t.q.z*u+t.c.z*v;
  X[i*3]=x;X[i*3+1]=y;X[i*3+2]=z;T0[i]=lo;const rr=Math.min(cs,R0*t.r)**2,gx=Math.floor(x/cs),gy=Math.floor(y/cs),gz=Math.floor(z/cs);let hit=false;
  for(let a=-1;a<2&&!hit;a++)for(let b=-1;b<2&&!hit;b++)for(let c=-1;c<2&&!hit;c++)for(let j=head[key(gx+a,gy+b,gz+c)];j>=0;j=next[j]){const dx=X[j*3]-x,dy=X[j*3+1]-y,dz=X[j*3+2]-z;if(dx*dx+dy*dy+dz*dz<rr){hit=true;break}}
  if(hit)rest.push(i);else{const h=key(gx,gy,gz);next[i]=head[h];head[h]=i;keep.push(i);if(keep.length===N)break}}
 for(let i=0;keep.length<N;i++)keep.push(rest[i]);
 return keep.map(i=>{const t=tr[T0[i]];return[X[i*3],X[i*3+1],X[i*3+2],t.b,t.n.x,t.n.y,t.n.z]})}
function cloud(R,sq){const out=[];for(let i=0;i<N;i++){let u=rnd()*2-1,a=rnd()*6.2832,s=Math.sqrt(1-u*u),x=s*Math.cos(a),y=u,z=s*Math.sin(a);const w=.62+.3*Math.sin(x*3.1+1.7*Math.sin(y*2.3))+.26*Math.sin(z*3.7+y*2.1+1)+.2*Math.sin(y*5.1+x*2.7),r=R*w*(.62+.38*Math.cbrt(rnd()))*(rnd()<.12?1.2+rnd()*.7:1);out.push([x*r,y*r*sq,z*r,.95,x,y,z])}return out}

// Strona główna: start(canvas,{svg}) i ujęcia sterowanych przewijaniem.
// Podstrony: start(canvas,{stacja}) pokazuje jedno ujęcie i nie pobiera modelu głowy ani logo.
export async function start(cv,opt){
 const solo=opt.stacja;if(solo==null){const[a,b]=await Promise.all([import('./lib/SVGLoader.js'),import('./glowa.js')]);SVGLoader=a.SVGLoader;glowa=b.glowa}
 const R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});R.autoClear=false;R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0x000000,1);
 const sc=new T.Scene,cam=new T.PerspectiveCamera(38,1,.05,60);
 // znak MB z pliku logo
 const mk=solo!=null?null:(()=>{const d=new SVGLoader().parse(opt.svg.replace(/url\([^)]*\)/g,'#fff')),o=[];for(const p of d.paths)for(const s of SVGLoader.createShapes(p)){const g=new T.ExtrudeGeometry(s,{depth:46,bevelEnabled:false,curveSegments:10});g.translate(-263,-202,-23);g.scale(.0068,-.0068,.0068);/* odbicie osi y odwraca kolejność wierzchołków */const G=g.index?g.toNonIndexed():g,a=G.attributes.position.array;for(let i=0;i<a.length;i+=9)for(let j=0;j<3;j++){const t=a[i+j];a[i+j]=a[i+3+j];a[i+3+j]=t}o.push({g:G,b:.9,k:1})}return o})();
 // stacje: jedna na sekcję strony; geometria liczy się dopiero wtedy, gdy jest potrzebna albo gdy przeglądarka ma chwilę
 const SRC=[()=>sample(S.twarz()),()=>cloud(1.35,.85),()=>sample(S.laptop()),()=>sample(S.telefon()),()=>sample(S.kolo()),()=>cloud(1.95,.72),()=>sample(S.dom()),()=>sample(S.blok()),()=>sample(S.loft()),()=>sample(S.lozko()),()=>sample(S.tekst()),()=>cloud(1.9,.75),()=>sample(mk)],K=12,MK=12,BED=9,TX=[];
 const tex=a=>{const t=new T.DataTexture(a,W,W,T.RGBAFormat,T.FloatType);t.needsUpdate=true;return t};
 // podobne położenie w kolejnych kształtach daje płynące strugi zamiast wybuchu
 const get=k=>{if(TX[k])return TX[k];const s=SRC[k](),P=new Float32Array(N*4),Q=new Float32Array(N*4);s.forEach(v=>v.o=Math.atan2(v[2]+.3,v[0])*.8+v[1]*.9+rnd()*.7);s.sort((a,b)=>a.o-b.o);s.forEach((v,i)=>{P.set([v[0],v[1],v[2],v[3]],i*4);Q.set([v[4],v[5],v[6],0],i*4)});return TX[k]=[tex(P),tex(Q)]};
 get(1);if(solo!=null)get(solo);else{get(MK);let k=0;const next=()=>{while(TX[k])k++;if(k<K){get(k);setTimeout(next,60)}};setTimeout(next,opt.still?0:250)}
 const U={PA:{value:null},PB:{value:null},QA:{value:null},QB:{value:null},gx:{value:0},kd:{value:V(-.35,.85,.55)},amb:{value:.045},t:{value:0},tp:{value:0},time:{value:0},ca:{value:0},cb:{value:0},rot:{value:0},off:{value:V(0,0,0)},mir:{value:0},m:{value:V(0,0,9)},mf:{value:0},sz:{value:.0135},grad:{value:1},tint:{value:new T.Color(1,1,1)},core:{value:0},fog:{value:.1},key:{value:1},lit:{value:1},eye:{value:V(0,0,0)}};
 const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);const id=new Float32Array(N),rn=new Float32Array(N*2);for(let i=0;i<N;i++){id[i]=i;rn[i*2]=rnd();rn[i*2+1]=rnd()}
 g.setAttribute('id',new T.InstancedBufferAttribute(id,1));g.setAttribute('rn',new T.InstancedBufferAttribute(rn,2));g.instanceCount=N;
 const vs=`precision highp float;precision highp sampler2D;uniform sampler2D PA,PB,QA,QB;uniform float gx,t,tp,time,ca,cb,rot,mir,mf,sz,grad,core;uniform vec3 off,m;attribute float id;attribute vec2 rn;varying vec2 q;varying vec3 n,wp,c0;varying float br,hot,fm;varying vec4 ax;
 ivec2 ad(){int i=int(id);return ivec2(i%${W},i/${W});}
 vec3 fl(vec3 p,float s){return vec3(sin(p.y*1.7+s)+cos(p.z*2.1-s*.7),sin(p.z*1.5+s*.9)+cos(p.x*1.9+s*.6),sin(p.x*1.6-s*.8)+cos(p.y*2.3+s));}
 vec3 at(float T0,float s,out float e){vec4 a=texelFetch(PA,ad(),0),b=texelFetch(PB,ad(),0);e=clamp(T0*1.75-rn.x*.5-.25*(a.x*.12+.5),0.,1.);e=e*e*(3.-2.*e);
  vec3 p=mix(a.xyz,b.xyz,e);float tr=sin(e*3.14159),am=mix(ca,cb,e);
  float w=tr*1.5+am*.0;float cs=cos(w),sn=sin(w);p.xz=mat2(cs,-sn,sn,cs)*p.xz;
  p+=fl(p*.75+rn.y*.5,s*.5)*(tr*.42+am*.3)+fl(p*2.1,s*.8+rn.x*6.)*(tr*.1+am*.07+.0035);p*=1.+tr*.16;
  float yaw=rot+am*s*.05;cs=cos(yaw);sn=sin(yaw);p.xz=mat2(cs,-sn,sn,cs)*p.xz;return p+off;}
 void main(){float e,e2;vec3 p=at(t,time,e),o=at(tp,time-.05,e2);vec3 d=p-m;float l=length(d);p+=normalize(d+1e-4)*mf*.5*exp(-l*l*3.2);
  float cs=cos(rot),sn=sin(rot);vec3 nn=mix(texelFetch(QA,ad(),0).xyz,texelFetch(QB,ad(),0).xyz,e);nn.xz=mat2(cs,-sn,sn,cs)*nn.xz;br=mix(texelFetch(PA,ad(),0).w,texelFetch(PB,ad(),0).w,e);
  float am=max(mix(ca,cb,e),sin(e*3.14159));fm=1.-am;hot=step(.988,rn.y)*am;if(mir>.5){p.y=${(2*FL).toFixed(1)}-p.y;o.y=${(2*FL).toFixed(1)}-o.y;nn.y=-nn.y;}
  wp=p;n=normalize((viewMatrix*vec4(nn,0.)).xyz+1e-5);vec4 v=viewMatrix*vec4(p,1.);vec2 vel=(v.xyz-(viewMatrix*vec4(o,1.)).xyz).xy;float L=length(vel);vec2 dx=L>1e-4?vel/L:vec2(1.,0.);
  float s=sz*(mix(.55+.8*rn.x*rn.x,.84+.2*rn.x,fm)+hot*1.7)*(1.+am*.25),st=1.+min(L*22.,3.2)*am;ax=vec4(dx,st,0.);q=position.xy;v.xy+=(dx*position.x*st+vec2(-dx.y,dx.x)*position.y/sqrt(st))*s;
  float x=clamp(mix(texelFetch(PA,ad(),0).x,texelFetch(PB,ad(),0).x,gx)*.31+.5,0.,1.);c0=mix(mix(vec3(.05,.2,1.),vec3(.3,.1,.95),smoothstep(0.,.55,x)),vec3(.85,.06,.9),smoothstep(.45,1.,x));gl_Position=projectionMatrix*v;}`;
 const fs=`precision highp float;uniform float grad,core,fog,key,mir,lit;uniform vec3 tint,off,eye,kd;uniform float amb;varying vec2 q;varying vec3 n,wp,c0;varying float br,hot,fm;varying vec4 ax;
 void main(){float r=dot(q,q);if(r>1.)discard;vec3 s=vec3(ax.xy*q.x+vec2(-ax.y,ax.x)*q.y,sqrt(1.-r));vec3 N0=normalize(mix(s,n*1.4+s*.6,fm));if(N0.z<0.)N0.z*=-.4;
  vec3 kl=normalize((viewMatrix*vec4(normalize(kd),0.)).xyz),b1=normalize(vec3(-.9,.05,-.25)),b2=normalize(vec3(.95,-.1,-.2));
  float d=max(dot(N0,kl),0.),r1=pow(max(dot(N0,b1)*.7+.45,0.),3.),r2=pow(max(dot(N0,b2)*.7+.45,0.),3.);
  vec3 a=mix(mix(tint,vec3(.86,.89,.95),smoothstep(1.,1.3,br)*.85),c0*2.1,grad);float lum=min(br,1.7);
  lum*=mix(.5,1.,max(fm,grad));vec3 c=a*lum*(amb+d*key*.95)+a*pow(max(dot(N0,normalize(kl+vec3(0,0,1))),0.),24.)*.5*key;
  c+=(vec3(.07,.16,.75)*r1+vec3(.42,.1,.62)*r2)*.34;
  float cr=length(wp-off);c+=vec3(.62,.75,1.)*core*exp(-cr*cr*1.25)*(.35+.65*s.z)*1.5;c+=mix(a,vec3(1.),.25)*max(br-1.7,0.)*1.7*lit;c+=vec3(.9,.95,1.)*hot*mix(1.05,1.5,grad);
  float z=length(wp-eye);c*=exp(-max(z-4.,0.)*fog*2.2);if(mir>.5)c*=.55*exp((wp.y-(${FL.toFixed(2)}))*1.1);
  gl_FragColor=vec4(c,1.);}`;
 const mat=new T.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs}),swarm=new T.Mesh(g,mat);swarm.frustumCulled=false;
 const U2={...U,mir:{value:1}},ref=new T.Mesh(g,new T.ShaderMaterial({uniforms:U2,vertexShader:vs,fragmentShader:fs}));ref.frustumCulled=false;ref.renderOrder=-2;sc.add(ref,swarm);
 // mokra podłoga
 const UF={off:U.off,time:U.time,lamp:{value:0},glow:{value:1},eye:U.eye,tint:U.tint,grad:U.grad,desk:{value:V(0,0,0)}};
 const floor=new T.Mesh(new T.PlaneGeometry(60,60).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:UF,transparent:true,vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`precision highp float;uniform vec3 off,eye,tint,desk;uniform float lamp,glow,grad;varying vec3 w;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
 void main(){vec2 p=w.xz;float d=length(p-off.xz),k=fb(p*.9),f=fb(p*5.),gr=ns(p*70.);float pool=exp(-d*d*.16),wet=smoothstep(.38,.62,k);
 vec3 lc=mix(vec3(.62,.72,.95)*(tint*.6+.4),vec3(.3,.24,.95),grad);float dl=length(p-desk.xz);
 vec3 c=lc*pool*glow*(.05+.1*f)*(.75+.5*gr)*(1.-wet*.45)+vec3(1.,.72,.42)*lamp*exp(-dl*dl*3.2)*(.24+.2*f)+lc*lamp*exp(-dl*dl*.22)*.05*(.5+f);
 float z=length(w-eye);c*=exp(-max(z-5.,0.)*.12);c+=vec3(.006,.008,.016)*exp(-max(z-6.,0.)*.16);
 gl_FragColor=vec4(c,mix(.93,.55,wet)+.06*f);}`}));floor.position.y=FL;floor.renderOrder=-1;sc.add(floor);
 // biurko i jedna osoba
 const desk=new T.Group;{const m=(c,e=0)=>new T.MeshStandardMaterial({color:c,roughness:.65,emissive:e}),wood=m(0x6b4a33),dk=m(0x15171d),sk=m(0xc99a7c),sh=m(0x2a49c8),B=(a,b,c,x,y,z,M,ry=0)=>{const o=new T.Mesh(new T.BoxGeometry(a,b,c),M);o.position.set(x,y,z);o.rotation.y=ry;desk.add(o);return o},C=(r,l,x,y,z,M,rx=0,rz=0)=>{const o=new T.Mesh(new T.CapsuleGeometry(r,l,4,10),M);o.position.set(x,y,z);o.rotation.set(rx,0,rz);desk.add(o)};
  B(1.5,.045,.7,0,.72,0,wood);for(const x of[-.7,.7])for(const z of[-.3,.3])B(.04,.72,.04,x,.36,z,dk);B(.78,.45,.03,0,1.08,-.16,dk);const scr=B(.73,.4,.004,0,1.08,-.142,new T.MeshBasicMaterial({color:new T.Color(1.6,2.1,3.2)}));B(.05,.14,.05,0,.8,-.18,dk);B(.42,.015,.14,0,.75,.1,m(0xb9bec9));B(.16,.05,.22,-.52,.77,.05,m(0xd9d3c6),.3);
  B(.02,.42,.02,.58,.95,-.12,dk);const sd=new T.Mesh(new T.ConeGeometry(.12,.13,20,1,true),new T.MeshStandardMaterial({color:0x222222,side:2,emissive:0x331a06}));sd.position.set(.5,1.17,-.08);desk.add(sd);const bl=new T.Mesh(new T.SphereGeometry(.04,10,8),new T.MeshBasicMaterial({color:new T.Color(5,3.2,1.4)}));bl.position.set(.5,1.12,-.08);desk.add(bl);
  B(.44,.05,.42,0,.46,.55,dk);B(.42,.5,.05,0,.78,.78,dk);B(.05,.4,.05,0,.24,.56,dk);B(.45,.03,.07,0,.04,.56,dk);B(.07,.03,.45,0,.04,.56,dk);
  C(.15,.3,0,.8,.56,sh,.1);C(.095,.05,0,1.24,.5,sk);C(.102,.04,0,1.275,.53,m(0x1b1310));C(.05,.26,-.2,.86,.4,sh,.95,.12);C(.05,.26,.2,.86,.4,sh,.95,-.12);C(.07,.3,-.1,.52,.36,dk,1.5);C(.07,.3,.1,.52,.36,dk,1.5);C(.055,.3,-.1,.24,.16,dk);C(.055,.3,.1,.24,.16,dk);
  const l=new T.PointLight(0xffb469,1.5,3.5,2);l.position.set(.5,1.04,.05);const s2=new T.PointLight(0x9fc0ff,.9,2.5,2);s2.position.set(0,1.1,.12);const top=new T.DirectionalLight(0xcfe0ff,1.3);top.position.set(.6,3,-1.8);desk.add(l,s2,top,top.target);desk.scale.setScalar(.62);desk.position.set(0,FL,.2);sc.add(desk)}
 // snop światła i kurz
 const UB={a:{value:0},c:{value:new T.Color(.55,.68,1)}},beam=new T.Mesh(new T.PlaneGeometry(4.6,9),new T.ShaderMaterial({uniforms:UB,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float a;uniform vec3 c;varying vec2 u;void main(){float w=mix(.34,.035,pow(u.y,.7)),x=(u.x-.5)/w;gl_FragColor=vec4(c*a*(exp(-x*x*2.2)*.17+exp(-x*x*14.)*.12)*smoothstep(0.,.12,u.y)*(.35+.65*u.y),1.);}`}));beam.position.set(0,FL+4.45,-.05);sc.add(beam);
 const dn=small?160:340,dg=new T.BufferGeometry,dp=new Float32Array(dn*3);for(let i=0;i<dn;i++)dp.set([(rnd()-.5)*11,FL+rnd()*6,(rnd()-.5)*10+1],i*3);dg.setAttribute('position',new T.BufferAttribute(dp,3));
 const UD={time:U.time,px:{value:1},a:{value:1}},dust=new T.Points(dg,new T.ShaderMaterial({uniforms:UD,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform float time,px;varying float a;void main(){vec3 p=position;p.x+=sin(time*.13+p.y*3.)*.3;p.y=${FL.toFixed(1)}+mod(p.y+time*.05+1.5,6.);p.z+=cos(time*.11+p.x*2.)*.3;vec4 v=viewMatrix*vec4(p,1.);float z=-v.z,bl=abs(z-4.5)*.013;gl_PointSize=min(px*(.011+bl)/z,px*.045);a=clamp(.011*.011/((.011+bl)*(.011+bl))*3.,.012,.7)*smoothstep(.2,1.2,z);gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform float a;varying float b;void main(){}`}));
 dust.material.fragmentShader=`varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.6,.72,1.)*a*smoothstep(1.,.55,r),1.);}`;dust.frustumCulled=false;sc.add(dust);
 // poświata, winieta, ziarno
 const rt=(w,h,s=0)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:s,depthBuffer:s>0});let r0,b1,b2,b3,b4;const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene,qc=new T.OrthographicCamera(-1,1,1,-1,0,1);quad.frustumCulled=false;qs.add(quad);
 const pv=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,pass=(f,u)=>new T.ShaderMaterial({uniforms:u,vertexShader:pv,fragmentShader:f,depthTest:false,depthWrite:false});
 const down=pass(`uniform sampler2D s;uniform vec2 d;uniform float k;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)c+=min(texture2D(s,u+d*vec2(i,j)).rgb,vec3(6.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*mix(1.,smoothstep(.35,1.3,l),k),1.);}`,{s:{value:null},d:{value:new T.Vector2},k:{value:1}});
 const blur=pass(`uniform sampler2D s;uniform vec2 d;varying vec2 u;void main(){vec3 c=texture2D(s,u).rgb*.1964;c+=(texture2D(s,u+d*1.411).rgb+texture2D(s,u-d*1.411).rgb)*.2969;c+=(texture2D(s,u+d*3.294).rgb+texture2D(s,u-d*3.294).rgb)*.0945;c+=(texture2D(s,u+d*5.176).rgb+texture2D(s,u-d*5.176).rgb)*.0104;gl_FragColor=vec4(c,1.);}`,{s:{value:null},d:{value:new T.Vector2}});
 const comp=pass(`uniform sampler2D s,a,b;uniform float t,f;varying vec2 u;float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
 void main(){vec2 v=u-.5;float r=dot(v,v);vec3 c=vec3(texture2D(s,u+v*r*.010).r,texture2D(s,u).g,texture2D(s,u-v*r*.010).b);c+=texture2D(a,u).rgb*.55+texture2D(b,u).rgb*.75;c*=1.-r*.85;c*=f;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(max(c,0.),vec3(1./2.2));c+=(h(u*vec2(913.,717.)+t)-.5)*.028;gl_FragColor=vec4(c,1.);}`,{s:{value:null},a:{value:null},b:{value:null},t:{value:0},f:{value:0}});
 const run=(m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(qs,qc)};
 let dpr=Math.min(devicePixelRatio,small?1.6:1.5),w=0,h=0;
 function size(){w=cv.clientWidth;h=cv.clientHeight;R.setPixelRatio(dpr);R.setSize(w,h,false);const a=Math.round(w*dpr),b=Math.round(h*dpr);[r0,b1,b2,b3,b4].forEach(x=>x&&x.dispose());r0=rt(a,b,4);b1=rt(a>>2,b>>2);b2=rt(a>>2,b>>2);b3=rt(a>>4,b>>4);b4=rt(a>>4,b>>4);UD.px.value=b/(2*Math.tan(cam.fov*Math.PI/360))*1;cam.aspect=w/h;cam.updateProjectionMatrix()}
 size();addEventListener('resize',()=>{if(cv.clientWidth!==w||Math.abs(cv.clientHeight-h)>1)size()});
 // ujęcia: oko, cel, przesunięcie roju, obrót, barwa, chmura, żar, snop, biurko, wielkość ziaren
 // x: przesunięcie kadru w poziomie na szerokim ekranie, w: kamera krąży wokół kształtu, L: kierunek światła, n: cień
 const J=[
 {e:[0,.1,5.9],l:[0,-.3,0],o:[0,.06,0],x:-1.2,r:-.3,c:[.95,.98,1.08],g:0,m:0,k:0,b:.35,d:0,z:.0098,L:[-.98,.3,.16],n:.01,p:.9},
 {e:[0,.35,8.2],l:[0,.0,0],o:[0,1.35,0],r:.3,c:[.82,.9,1.05],g:0,m:1,k:.6,b:1,d:1,z:.0115},
 {e:[0,.8,6.3],l:[0,-.78,0],o:[0,0,0],x:-1.45,r:-.42,c:[.78,.88,1.1],g:0,m:0,k:0,b:.12,d:0,z:.0128,w:1,p:1.08},
 {e:[0,.1,5.3],l:[0,-.1,0],o:[0,.06,0],x:-1.05,r:-.38,c:[.8,.72,1.15],g:0,m:0,k:0,b:.12,d:0,z:.0118,w:1,p:1.22},
 {e:[0,.1,5.1],l:[0,-.1,0],o:[0,.06,0],x:-1.05,r:-.5,c:[1.35,.42,.3],g:0,m:0,k:0,b:.12,d:0,z:.0118,w:1,p:1.22},
 {e:[0,.3,6.3],l:[0,.1,0],o:[0,.12,0],r:.9,c:[.6,.68,.9],g:0,m:1,k:.1,b:.1,d:0,z:.0115},
 {e:[-3.1,.0,5.3],l:[0,-1.02,0],o:[0,0,0],r:.0,c:[1.4,1.08,.82],g:0,m:0,k:0,b:.12,d:0,z:.0138,w:1},
 {e:[3.3,.9,5.9],l:[0,-.62,0],o:[0,0,0],r:.0,c:[1.0,.86,.58],g:0,m:0,k:0,b:.12,d:0,z:.0125,w:1},
 {e:[-3.0,.55,5.2],l:[.1,-.9,0],o:[-.1,0,0],r:.0,c:[.86,.93,1.04],g:0,m:0,k:0,b:.12,d:0,z:.0108,w:1},
 {e:[3.0,1.35,4.5],l:[0,-1.35,0],o:[0,0,0],r:.0,c:[.62,.76,.95],g:0,m:0,k:0,b:.12,d:0,z:.0125,w:1},
 {e:[-1.5,.1,5.3],l:[0,-.52,0],o:[0,0,0],r:.0,c:[.62,.98,.84],g:0,m:0,k:0,b:.12,d:0,z:.0125,w:1},
 {e:[0,.3,6.2],l:[0,-.5,0],o:[0,.55,0],r:.6,c:[.86,.9,1.05],g:0,m:1,k:.3,b:.5,d:0,z:.0115}];
 const v0=V(),v1=V(),ray=new T.Raycaster,pl=new T.Plane,mp=V(),ptr={x:9,y:9,cx:0,cy:0,f:0};addEventListener('pointermove',e=>{ptr.x=e.clientX/innerWidth*2-1;ptr.y=1-e.clientY/innerHeight*2;ptr.f=e.pointerType==='mouse'?1:.6},{passive:true});document.addEventListener('pointerleave',()=>ptr.f=0);
 let lk=-1,lit=0,yaw=0,bed=null;const bt=new T.Color(.62,.76,.95);let ps=0,time=3,intro=0,tpv=0,slow=0,cnt=0,ok=0;const L=(a,b,k,t)=>mix(a[k],b[k],t);
 return{tkanina(r,g,b){bed=new T.Color(r,g,b)},frame(dt,target,vis){
  intro=calm?1:Math.min(1,intro+dt/(solo!=null?2600:6400));if(!vis){ps=target;return}
  if(!opt.still&&++cnt>30){slow=mix(slow,dt,.05);if(slow>27&&cnt>90&&dpr>.75){dpr=Math.max(.75,dpr*.8);cnt=0;slow=0;size();if(dpr<1)ref.visible=false}}
  if(!calm)time+=dt/1000;ps=Math.abs(target-ps)>1.6?target:mix(ps,target,calm?1:1-Math.pow(.0016,dt/1000));
  let i=Math.min(K-2,Math.floor(ps)),t=cl(ps-i),a=J[i],b=J[i+1];const c=ez(t);
  // wejście: chmura składa się w logo, logo przelewa się w twarz
  let ka=i,kb=i+1,u=t,gr=0;U.gx.value=1;if(intro<1&&ps<.6){if(intro<.42){ka=1;kb=MK;u=ez(cl(intro/.42));gr=1}else{ka=MK;kb=0;u=ez(cl((intro-.58)/.42));gr=1-u;U.gx.value=0}U.ca.value=ka===1?1:0;U.cb.value=0}else{U.ca.value=a.m;U.cb.value=b.m}
  if(solo!=null){kb=solo;if(intro<1){ka=1;u=ez(intro)}else{ka=solo;u=0}U.ca.value=ka===1?1:J[solo].m;U.cb.value=J[solo].m}
  if(ka!==lk){lk=ka;tpv=u}const A=get(ka),B=get(kb);U.PA.value=A[0];U.QA.value=A[1];U.PB.value=B[0];U.QB.value=B[1];
  U.tp.value=mix(tpv,u,.35);tpv=u;U.t.value=u;if(calm)U.tp.value=u;U.time.value=time;
  const sway=calm?0:Math.sin(time*.22)*.16;U.rot.value=mix(a.r,b.r,c)*(1-gr*.8)+(sway+ptr.cx*(ps<.9?.75:.42))*(1-mix(a.m,b.m,c));
  U.off.value.set(mix(a.o[0],b.o[0],c),mix(a.o[1],b.o[1],c)+(calm?0:Math.sin(time*.6)*.03*mix(a.g+a.m,b.g+b.m,c)),mix(a.o[2],b.o[2],c));
  if(bed){bt.lerp(bed,.07);J[BED].c=[bt.r,bt.g,bt.b]}U.tint.value.setRGB(mix(a.c[0],b.c[0],c),mix(a.c[1],b.c[1],c),mix(a.c[2],b.c[2],c));U.grad.value=gr;const near=Math.abs(t-.5)*2;lit=mix(lit,near>.93?1:0,calm?1:1-Math.pow(near>.93?.22:.0005,dt/1000));U.lit.value=lit<.62&&!calm?lit*(.55+.45*Math.sin(time*31)*Math.sin(time*17.3)):lit;U.core.value=L(a,b,'k',c);const prt=cam.aspect<.8;const da=a.L||[-.35,.85,.55],db=b.L||[-.35,.85,.55];for(let q=0;q<3;q++)U.kd.value.setComponent(q,mix(mix(da[q],db[q],c),[-.35,.85,.55][q],gr));U.amb.value=mix(a.n||.045,b.n||.045,c);U.fog.value=prt?.025:.1;U.sz.value=L(a,b,'z',c)*(small?1.55:1);
  UB.a.value=L(a,b,'b',c)*1.25;const dk=L(a,b,'d',c);desk.visible=dk>.02;UF.lamp.value=dk;UF.desk.value.copy(desk.position);desk.position.y=FL-(1-ez(cl(dk*1.6)))*1.4;UF.glow.value=1;
  ptr.cx+=(cl(ptr.x,-1,1)*ptr.f-ptr.cx)*.05;ptr.cy+=(cl(ptr.y,-1,1)*ptr.f-ptr.cy)*.05;
  v0.set(mix(a.e[0],b.e[0],c),mix(a.e[1],b.e[1],c),mix(a.e[2],b.e[2],c));v1.set(mix(a.l[0],b.l[0],c),mix(a.l[1],b.l[1],c),mix(a.l[2],b.l[2],c));
  if(!prt){const sx=mix(a.x||0,b.x||0,c)*cl((cam.aspect-.8)*1.6);v0.x+=sx;v1.x+=sx}
  if(prt){v0.sub(v1).multiplyScalar(ps<1?mix(1.55+gr*.95,1.75,c):mix(1.75,1.58,cl(ps-1))*mix(a.p||1,b.p||1,c)).add(v1);v1.y-=.42;v0.y=Math.max(v0.y,FL+.35)}
  // kamera idzie po łuku, a nie na skróty przez kształt
  if(a.w&&b.w&&!a.x&&!b.x){const q=Math.hypot(v0.x-v1.x,v0.z-v1.z),wq=mix(Math.hypot(a.e[0],a.e[2]),Math.hypot(b.e[0],b.e[2]),c)*(prt?1.58:1);v0.x*=wq/q;v0.z*=wq/q}
  if(!calm){v0.x+=ptr.cx*.35;v0.y+=ptr.cy*.16}
  cam.position.copy(v0);cam.lookAt(v1);cam.updateMatrixWorld();U.eye.value.copy(v0);beam.rotation.y=Math.atan2(v0.x,v0.z);beam.position.x=U.off.value.x;
  ray.setFromCamera({x:ptr.x,y:ptr.y},cam);pl.setFromNormalAndCoplanarPoint(cam.getWorldDirection(mp).clone().negate(),U.off.value);const hit=ray.ray.intersectPlane(pl,mp);if(hit)U.m.value.lerp(mp,.12);U.mf.value=mix(U.mf.value,hit&&!calm?ptr.f:0,.06);
  if(window.__bezrysowania)return;
  const F=(m,s,d,to)=>{m.uniforms.s.value=s.texture;m.uniforms.d.value.set(...d);run(m,to)};
  R.setRenderTarget(r0);R.clear();R.render(sc,cam);down.uniforms.k.value=1;F(down,r0,[1/r0.width,1/r0.height],b1);F(blur,b1,[1/b1.width,0],b2);F(blur,b2,[0,1/b1.height],b1);
  down.uniforms.k.value=0;F(down,b1,[1/b1.width,1/b1.height],b3);for(let n=0;n<2;n++){F(blur,b3,[(1+n)/b3.width,0],b4);F(blur,b4,[0,(1+n)/b3.height],b3)}
  const o=comp.uniforms;o.s.value=r0.texture;o.a.value=b1.texture;o.b.value=b3.texture;o.t.value=calm?0:time%7;o.f.value=ez(cl(intro*2.5));run(comp,null)}}
}
