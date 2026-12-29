import * as T from 'three';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=Math.min(innerWidth,innerHeight)<620;
const W=small?344:384,N=W*W,FL=-1.5,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ez=t=>t*t*(3-2*t);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const V=(x,y,z)=>new T.Vector3(x,y,z);

const MOD=['glowa',0,'laptop','telefon','kolo',0,'dom','blok','loft','lozko','tekst',0,'znak'],CH={1:[1.35,.85],5:[1.95,.72],11:[1.9,.75]};
// Strona główna: start(canvas) i ujęcia sterowane przewijaniem.
// Podstrony: start(canvas,{stacja}) pokazuje jedno ujęcie i pobiera tylko jego model.
export async function start(cv,opt={}){
 const solo=opt.stacja;
 const R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});R.autoClear=false;R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0x000000,1);
 const sc=new T.Scene,cam=new T.PerspectiveCamera(38,1,.05,60);
 const K=12,MK=12,TX=[],rq={},N=W*W,tex=a=>{const t=new T.DataTexture(a,W,W,T.RGBAFormat,T.FloatType);t.needsUpdate=true;return t};
 // kształty powstają w osobnym wątku, więc przewijanie się nie zacina
 // gdy przeglądarka nie uruchomi wątku, liczymy to samo na stronie
 const zapas=i=>({postMessage:async m=>{const{policz}=await import('./ksztalty.js');await new Promise(o=>setTimeout(o,30));odbior(i,await policz(m))}}),wk=[0,1].map(i=>{try{return new Worker(new URL('./ksztalty.js',import.meta.url),{type:'module',credentials:'same-origin'})}catch{return zapas(i)}}),busy=[0,0],zad=[],pr={},que=[];
 const pcha=()=>{for(const i of[0,1])if(!busy[i]&&que.length){const k=que.shift();busy[i]=1;const a=k===MK?0:J[k].r,c=Math.cos(a),q=Math.sin(a),l=k===MK?KEY:J[k].L||KEY;zad[i]={k,N,url:MOD[k]?new URL('./modele/'+MOD[k]+'.js',import.meta.url).href:null,R:CH[k]?.[0],sq:CH[k]?.[1],L:k===MK?KEY:[l[0]*c-l[2]*q,l[1],l[0]*q+l[2]*c]};wk[i].postMessage(zad[i])}};
 const chce=(k,pilne)=>rq[k]||(rq[k]=new Promise(ok=>{rq['r'+k]=ok;pilne?que.unshift(k):que.push(k);pcha()}));
 const przelacz=i=>{if(!(wk[i] instanceof Worker))return;wk[i].terminate();wk[i]=zapas(i);if(busy[i])wk[i].postMessage(zad[i])};
 function odbior(i,d){busy[i]=0;if(d.err){BL.push(MOD[d.k]+' '+d.err);console.error('scena',MOD[d.k],d.err);if(!pr[d.k]){pr[d.k]=1;przelacz(i);que.push(d.k);return pcha()}}else{if(d.M){bryla(d.M);oszczedz(d)}TX[d.k]=[tex(d.P),tex(d.Q),d.r*(CH[d.k]?Math.sqrt(135424/N):1)]}rq['r'+d.k]();pcha()}
 const pusty=[tex(new Float32Array(N*4)),tex(new Float32Array(N*4)),.01];
 wk.forEach((w,i)=>{if(!(w instanceof Worker))return;let zyje=0;w.onmessage=({data})=>{zyje=1;odbior(i,data)};w.onerror=e=>{BL.push('watek '+(e.message||'?'));e.preventDefault?.();przelacz(i)};setTimeout(()=>zyje||przelacz(i),7000)});
 const BL=[];const pokaz=()=>{if(/(^|\.)mbsoft\.pl$/.test(location.hostname))return;const e=document.createElement('p');e.style.cssText='position:fixed;left:12px;bottom:12px;z-index:9;margin:0;padding:10px 14px;background:#fff;color:#000;font:14px/1.4 monospace;max-width:90vw';e.textContent='Usterka sceny: '+(BL.join(' | ')||'brak odpowiedzi')+' | '+navigator.userAgent;document.body.append(e)};setTimeout(()=>TX[1]&&TX[solo??MK]||pokaz(),16000);cv.addEventListener('webglcontextlost',()=>{BL.push('utracony kontekst WebGL');pokaz()});
 R.debug.onShaderError=(gl,p,a,b)=>{BL.push('shader '+gl.getProgramInfoLog(p)+' '+gl.getShaderInfoLog(a)+' '+gl.getShaderInfoLog(b));console.error(BL.at(-1));pokaz()};
 const KEY=[-.62,.78,.62];
 const U={PA:{value:null},PB:{value:null},QA:{value:null},QB:{value:null},kd:{value:V(...KEY)},amb:{value:1},t:{value:0},tp:{value:0},time:{value:0},ca:{value:0},cb:{value:0},za:{value:.007},zb:{value:.007},rot:{value:0},off:{value:V(0,0,0)},mir:{value:0},m:{value:V(0,0,9)},mf:{value:0},sz:{value:1},grad:{value:1},tint:{value:new T.Color(1,1,1)},cloth:{value:new T.Color('#838a8f')},core:{value:0},fog:{value:.1},lit:{value:1},kr:{value:0},gz:{value:new T.Vector2(-.04,0)},mr:{value:0},ga:{value:0},gb:{value:0},eye:{value:V(0,0,0)}};
 const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);const id=new Float32Array(N),rn=new Float32Array(N*2);for(let i=0;i<N;i++){const j=Math.floor(rnd()*(i+1));id[i]=id[j];id[j]=i;rn[i*2]=rnd();rn[i*2+1]=rnd()}
 g.setAttribute('id',new T.InstancedBufferAttribute(id,1));g.setAttribute('rn',new T.InstancedBufferAttribute(rn,2));g.instanceCount=N;
const g2=g.clone();g2.instanceCount=N>>1; // w odbiciu wystarczy połowa drobin
 const vs=`precision highp float;precision highp sampler2D;uniform sampler2D PA,PB,QA,QB;uniform float t,tp,time,ca,cb,za,zb,rot,mir,mf,sz,kr;varying float ln,wl;uniform vec3 off,m,cloth;attribute float id;attribute vec2 rn;varying vec2 q;varying vec3 n,wp,col;varying vec4 li;varying float hot,fm;varying vec4 ax;
 vec3 u8(float f){return vec3(mod(f,256.),mod(floor(f/256.),256.),floor(f/65536.))/255.;}
 vec4 u6(float f){return vec4(mod(f,64.),mod(floor(f/64.),64.),mod(floor(f/4096.),64.),floor(f/262144.))/63.;}
 vec3 fl(vec3 p,float s){return vec3(sin(p.y*1.7+s)+cos(p.z*2.1-s*.7),sin(p.z*1.5+s*.9)+cos(p.x*1.9+s*.6),sin(p.x*1.6-s*.8)+cos(p.y*2.3+s));}
 vec4 a,b;float wv;
 float ea(float T0){float e=clamp((T0*1.62-wv*.46-rn.x*.16),0.,1.);return e*e*e*(e*(e*6.-15.)+10.);}
 vec3 at(float T0,float s){float e=ea(T0),tr=sin(e*3.14159),am=mix(ca,cb,e);tr*=tr*.55+.45;vec3 p=mix(a.xyz,b.xyz,e);
  float w=tr*(1.15+.5*rn.y),cs=cos(w),sn=sin(w);p.xz=mat2(cs,-sn,sn,cs)*p.xz;
  vec3 f=fl(p*.8+wv*2.,s*.45);p+=f*(tr*.34+am*.26);p+=fl(p*2.3+f*.6,s*.7+wv*5.)*(tr*.15+am*.075);p+=fl(p*6.1,s*1.1+rn.x*6.)*(tr*.03+am*.02+.0003);p*=1.+tr*.12;
  float y=rot+am*s*.05;cs=cos(y);sn=sin(y);p.xz=mat2(cs,-sn,sn,cs)*p.xz;return p+off;}
 // w głowie barwa koduje rodzaj drobiny: linia poziomicy, włos albo skóra; do rysowania zostaje sam odcień
 uniform float ga,gb;vec3 rodzaj(vec3 c){if(c.b-c.r>.5){ln=1.;return vec3(c.g*.8);}if(c.b<c.r*.5&&c.r>.002)wl=1.;return vec3(c.r);}
 void main(){int i=int(id);ivec2 ad=ivec2(i%${W},i/${W});a=texelFetch(PA,ad,0);b=texelFetch(PB,ad,0);wv=id/${N}.;
  float e=ea(t);vec3 p=at(t,time),o=at(tp,time-.05),d=p-m;float l=length(d);p+=normalize(d+1e-4)*mf*.42*exp(-l*l*3.6)*(.6+.8*rn.x);
  vec4 na=texelFetch(QA,ad,0),nb=texelFetch(QB,ad,0);float cs=cos(rot),sn=sin(rot);vec3 nn=mix(na.xyz,nb.xyz,e);nn.xz=mat2(cs,-sn,sn,cs)*nn.xz;
  vec4 la=u6(na.w),lb=u6(nb.w);vec3 c1=la.w>.97?cloth:pow(u8(a.w),vec3(2.2)),c2=lb.w>.97?cloth:pow(u8(b.w),vec3(2.2));if(la.w>.97)la.w=0.;if(lb.w>.97)lb.w=0.;ln=0.;wl=0.;if(ga>.5)c1=rodzaj(c1);if(gb>.5)c2=rodzaj(c2);li=mix(la,lb,e);col=mix(c1,c2,e);
  float am=max(mix(ca,cb,e),sin(e*3.14159));fm=1.-am;hot=step(.9965,rn.y)*am;if(mir>.5){p.y=${(2*FL).toFixed(1)}-p.y;o.y=${(2*FL).toFixed(1)}-o.y;nn.y=-nn.y;}
  wp=p;n=normalize((viewMatrix*vec4(nn,0.)).xyz+1e-5);vec4 v=viewMatrix*vec4(p,1.);vec2 vel=(v.xyz-(viewMatrix*vec4(o,1.)).xyz).xy;float L=length(vel);vec2 dx=L>1e-4?vel/L:vec2(1.,0.);
  float fly=sin(e*3.14159)*(1.-max(ca,cb)*.5),s=sz*mix(za,zb,e)*(mix(.45+1.15*rn.x*rn.x,.93+.14*rn.x,fm)*(1.-.28*fly)+hot*1.3)*(mir>.5?1.42:1.)*mix(1.,.8,ln*kr)*mix(1.,.62,wl*kr),st=1.+min(L*30.,4.5)*am;ax=vec4(dx,st,0.);q=position.xy;v.xy+=(dx*position.x*st+vec2(-dx.y,dx.x)*position.y/sqrt(st))*s;
  gl_Position=projectionMatrix*v;}`;
 // oświetlenie głowy: ostre światło z boku, chłodna krawędź z tyłu i ledwie widoczne wypełnienie
 const STYL=`vec3 styl(vec3 N,float tn,float ao,float sh){vec3 kl=vd(kd);tn=pow(max(tn,0.),1.8);float d=max(dot(N,kl),0.),fr=pow(clamp(1.-N.z,0.,1.),2.5),r2=max(dot(N,vd(vec3(.92,.3,-.55))),0.);
  return tn*vec3(.90,.97,1.)*pow(d,1.3)*max(sh,0.)*2.5+tn*vec3(.080,.112,.155)*ao*(.35+.65*max(dot(N,normalize(vec3(-.35,.25,1.))),0.))+vec3(.30,.44,.62)*r2*(.05+fr)*ao*.75;}`;
 const fs=`precision highp float;uniform float kr;varying float ln,wl;uniform float core,fog,mir,lit,amb;uniform vec3 off,eye,kd,tint;varying vec2 q;varying vec3 n,wp,col;varying vec4 li;varying float hot,fm;varying vec4 ax;
 vec3 vd(vec3 d){return normalize((viewMatrix*vec4(d,0.)).xyz);}
 ${STYL}
 void main(){float r=dot(q,q),w=fwidth(r)+1e-4,al=1.-smoothstep(1.-w,1.+w*.4,r);if(al<.02)discard;vec3 s=vec3(ax.xy*q.x+vec2(-ax.y,ax.x)*q.y,sqrt(max(0.,1.-r)));
  vec3 N0=normalize(mix(s,n*1.25+s*.62,fm));float nv=max(N0.z,0.);
  vec3 kl=vd(kd),up=vd(vec3(0.,1.,0.)),b1=vd(vec3(-.8,.25,-.7)),b2=vd(vec3(.85,.1,-.65));
  float ao=mix(.75,li.x,fm),sh=mix(1.,li.y,fm),d=max(dot(N0,kl),0.)*sh,h=pow(max(dot(N0,normalize(kl+vec3(0.,0.,1.))),0.),38.)*sh,sk=dot(N0,up)*.5+.5;
  float fr=pow(max(0.,1.-nv),3.),r1=max(dot(N0,b1),0.),r2=max(dot(N0,b2),0.);
  vec3 c=col*(vec3(1.,.955,.89)*d*2.05+mix(vec3(.05,.055,.10),vec3(.20,.27,.46),sk)*ao*amb*1.15+vec3(1.,.62,.30)*li.z*lit*1.25);
  c+=(vec3(.16,.30,1.)*r1*r1+vec3(.52,.16,.72)*r2*r2*.55)*(.10+1.1*fr+.16*col)*ao*mix(.8,smoothstep(-.45,.05,n.z),fm);
  c+=vec3(1.,.97,.92)*h*.16+vec3(.4,.5,.8)*fr*.05*ao;c*=mix(1.,.72,smoothstep(.55,1.,r));
  c+=col*li.w*lit*1.9;float cr=length(wp-off);c+=vec3(.5,.62,1.)*core*exp(-cr*cr*1.6)*(.3+.7*s.z)*.5;c+=mix(col,vec3(1.),.5)*hot*1.5;
  float z=length(wp-eye);c*=exp(-max(z-4.,0.)*fog*2.);if(kr>0.){vec3 k=ln>.5?vec3(.72,.86,1.)*col.g*4.5*exp(-max(length(wp.xz)-1.2,0.)*.42):styl(normalize(n),pow(col.r,.4545)*1.2,li.x,li.y)*mix(1.9,1.15,wl)*smoothstep(-.02,.25,normalize(n).z);c=mix(c,k*exp(-max(z-6.,0.)*fog),kr);if(mir>.5)c*=1.-kr;}if(mir>.5)c*=.5*exp((wp.y-(${FL.toFixed(2)}))*1.25);
  gl_FragColor=vec4(clamp(c,0.,40.),al);}`;
 const mat=new T.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs,alphaToCoverage:true}),swarm=new T.Mesh(g,mat);swarm.frustumCulled=false;swarm.renderOrder=1;
 const U2={...U,mir:{value:1}},ref=new T.Mesh(g2,new T.ShaderMaterial({uniforms:U2,vertexShader:vs,fragmentShader:fs,alphaToCoverage:true}));ref.frustumCulled=false;ref.renderOrder=-2;sc.add(ref,swarm);
 // Na słabszym sprzęcie rysujemy 60% drobin. Kropki twarzy i linie zamieniamy miejscami z włosami, żeby ubywało tylko włosów.
 function oszczedz({P,Q}){const n6=Math.round(N*.6),A=[],B=[],zost=new Uint8Array(N);for(let i=0;i<n6;i++)zost[id[i]]=1;
  for(let j=0;j<N;j++){const c=P[j*4+3],r=c%256,b=Math.floor(c/65536),wlos=r>0&&b<r*.75;if(zost[j]&&wlos)B.push(j);else if(!zost[j]&&!wlos)A.push(j)}
  const m=Math.min(A.length,B.length);for(let q=0;q<m;q++){const a=A[q]*4,b=B[Math.floor(q*B.length/m)]*4;for(const T0 of[P,Q])for(let k=0;k<4;k++){const x=T0[a+k];T0[a+k]=T0[b+k];T0[b+k]=x}}}
 // gładka, prawie czarna bryła pod kropkami; pojawia się dopiero, gdy kropki są na miejscu
 let gl0=null;function bryla(M){const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(M.v,3));g.setAttribute('normal',new T.BufferAttribute(M.n,3));g.setAttribute('c',new T.BufferAttribute(M.c,3));g.setIndex(new T.BufferAttribute(M.i,1));
  // oko liczone dla każdego piksela: promień trafia w gałkę za powiekami, na niej białko, tęczówka, źrenica i odblask
  const F=x=>x.toFixed(4),[o1,o2]=M.o,os=Math.hypot(o2[0]-o1[0],o2[2]-o1[2]),cel=[(o1[0]+o2[0])/2-(o2[2]-o1[2])/os*4,(o1[1]+o2[1])/2,(o1[2]+o2[2])/2+(o2[0]-o1[0])/os*4],wo=M.o.map(o=>`oko(c,sk,hp,rd,vec4(${o.slice(0,4).map(F)}),vec2(${o.slice(4,6).map(F)}),vec3(${o.slice(6,9).map(F)}),vec3(${o.slice(9,12).map(F)}),lk);`).join('');
  gl0=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,transparent:true,vertexShader:`uniform float rot;uniform vec3 off,eye;attribute vec3 c;varying vec3 n,k,w,hp,hd;void main(){float cs=cos(rot),sn=sin(rot);vec3 p=position,m=normal;p.xz=mat2(cs,-sn,sn,cs)*p.xz;m.xz=mat2(cs,-sn,sn,cs)*m.xz;w=p+off;hp=position;hd=w-eye;hd.xz=mat2(cs,sn,-sn,cs)*hd.xz;n=(viewMatrix*vec4(m,0.)).xyz;k=max(c,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader:`precision highp float;uniform vec3 kd;uniform vec2 gz;uniform float kr,rot,mr;varying vec3 n,k,w,hp,hd;vec3 vd(vec3 d){return normalize((viewMatrix*vec4(d,0.)).xyz);}${STYL}
  float hs(float x){return fract(sin(x*127.1)*43758.5);}float wl(float x){float i=floor(x),f=x-i;return mix(hs(i),hs(i+1.),f*f*(3.-2.*f));}
  // oba oczy celują w jeden punkt (cel) przed twarzą, więc nigdy się nie rozjeżdżają; gz przesuwa ten punkt
  const vec3 cel=vec3(${cel.map(F)});
  // jasność gałki w punkcie p: białko, tęczówka, źrenica i mały odblask
  float galka(vec3 p,vec3 rd,vec4 o,float yc,float lk,float cie){
   float R=.83*o.w;vec3 C=vec3(o.x,o.y+o.w*yc,o.z-R-.035*o.w),e=p-C;float B=dot(e,rd),D=B*B-dot(e,e)+R*R;vec3 s=normalize(e+rd*(-B-sqrt(max(D,0.))));
   vec3 G=normalize(cel+vec3(gz*4.,0.)-C),X=normalize(cross(vec3(0.,1.,0.),G)),Y=cross(G,X);vec2 t=vec2(dot(s,X),dot(s,Y));float r=length(t)/.57;
   float cs=cos(rot),sn=sin(rot);vec3 S=s;S.xz=mat2(cs,-sn,sn,cs)*S.xz;vec3 Nv=normalize((viewMatrix*vec4(S,0.)).xyz);float ds=max(dot(Nv,vd(kd)),0.),pl=.4+.6*max(dot(Nv,normalize(vec3(-.4,.3,1.))),0.);
   float bi=(pl*.034+ds*.09)*lk,te=(pl*.018+ds*.05)*lk*(.7+.6*smoothstep(-.3,.8,dot(t/.5,vec2(.55,-.75))));te*=1.-.75*smoothstep(.78,.98,r);te*=smoothstep(.30,.44,r);
   float w=mix(te,bi,smoothstep(.94,1.06,r))*cie;return w+.34*smoothstep(.985,.996,dot(Nv,normalize(normalize(vec3(-.55,.62,.75))+vec3(0.,0.,1.))));}
  void oko(inout vec3 c,vec3 sk,vec3 p,vec3 rd,vec4 o,vec2 m,vec3 a,vec3 b,float lk){
   vec2 q=(p.xy-o.xy)/o.w;if(p.z<.2||abs(q.x)>1.2||abs(q.y)>.9)return;
   #define KSZT(Q) x=clamp(Q.x,-1.,1.);z=1.-x*x;g=m.x+m.y*x;u0=g+z*(a.x+a.y*x+a.z*x*x)*.56;dn=g+z*(b.x+b.y*x+b.z*x*x)*.86;up=mix(u0,dn+.02,mr);
   float x,z,g,u0,dn,up;KSZT(q)float yc=m.x+.5*(a.x+b.x),px=fwidth(q.y)+.02;
   float ot=smoothstep(-px,px,up-q.y)*smoothstep(-px,px,q.y-dn)*smoothstep(1.03,.93,abs(q.x));
   c*=1.-.45*exp(-pow((q.y-u0-.17-.05*z)/.05,2.))*z;
   c=mix(c,vec3(.90,.97,1.)*galka(p,rd,o,yc,lk,mix(.35,1.,smoothstep(0.,.26,up-q.y)))*.42,ot);
   c*=1.-.8*exp(-pow((q.y-up-.02)/.05,2.))*smoothstep(1.1,.9,abs(q.x));
   // te same kropki co na skórze, tylko gęstsze: każda bierze jasność ze swojego środka
   const float d=.0140;vec2 h=vec2(d,d*.866),r0=p.xy/h;float ry=floor(r0.y+.5),ox=mod(ry,2.)*.5;vec2 ce=vec2((floor(r0.x-ox+.5)+ox)*h.x,ry*h.y);ce+=(vec2(hs(ce.x*91.+ry*3.7),hs(ce.y*77.+ce.x*13.))-.5)*d*.42;float dd=length(p.xy-ce)/d,af=fwidth(p.x)/d+fwidth(p.y)/d+.02,kr0=smoothstep(.31+af*.6,.31-af*.6,dd);
   vec2 Q=(ce-o.xy)/o.w;KSZT(Q)if(Q.y>u0+.10||Q.y<dn-.10||abs(Q.x)>1.05)return;
   float we=step(Q.y,up-.045)*step(dn+.02,Q.y)*step(abs(Q.x),.94),lin=smoothstep(.0,.09,abs(Q.y-up-.01));
   vec3 k1=mix(sk*1.9*lin,vec3(.90,.97,1.)*galka(vec3(ce,p.z),rd,o,yc,lk,mix(.35,1.,smoothstep(0.,.26,up-Q.y)))*1.9,we);c=mix(c,max(c,k1),kr0);}
  void main(){vec3 sk=styl(normalize(n+vec3(0.,0.,1e-4)),k.x*1.2,k.y,clamp(k.z,0.,1.)),c=sk*.24,rd=normalize(hd);float lk=1.05+.6*clamp(k.z,0.,1.);${wo}gl_FragColor=vec4(c,kr*smoothstep(-1.72,-1.2,w.y));}`}));gl0.frustumCulled=false;gl0.visible=false;sc.add(gl0)}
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
 const UD={time:U.time,kr:U.kr,px:{value:1},a:{value:1}},dust=new T.Points(dg,new T.ShaderMaterial({uniforms:UD,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform float time,px,kr;varying float a;void main(){vec3 p=position;p.x+=sin(time*.13+p.y*3.)*.3;p.y=${FL.toFixed(1)}+mod(p.y+time*.05+1.5,6.);p.z+=cos(time*.11+p.x*2.)*.3;vec4 v=viewMatrix*vec4(p,1.);float z=-v.z,bl=abs(z-4.5)*.013;gl_PointSize=min(px*(.011+bl)/z,px*.045);a=clamp(.011*.011/((.011+bl)*(.011+bl))*3.,.012,.7)*smoothstep(.2,1.2,z)*mix(1.,smoothstep(4.6,6.,z),kr);gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform float a;varying float b;void main(){}`}));
 dust.material.fragmentShader=`varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.6,.72,1.)*a*smoothstep(1.,.55,r),1.);}`;dust.frustumCulled=false;sc.add(dust);
 // poświata, winieta, ziarno
 const rt=(w,h,s=0)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:s,depthBuffer:s>0});let r0,b1,b2,b3,b4;const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene,qc=new T.OrthographicCamera(-1,1,1,-1,0,1);quad.frustumCulled=false;qs.add(quad);
 const pv=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,pass=(f,u)=>new T.ShaderMaterial({uniforms:u,vertexShader:pv,fragmentShader:f,depthTest:false,depthWrite:false});
 const down=pass(`uniform sampler2D s;uniform vec2 d;uniform float k;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)c+=min(texture2D(s,u+d*vec2(i,j)).rgb,vec3(6.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*mix(1.,smoothstep(.6,1.7,l),k),1.);}`,{s:{value:null},d:{value:new T.Vector2},k:{value:1}});
 const blur=pass(`uniform sampler2D s;uniform vec2 d;varying vec2 u;void main(){vec3 c=texture2D(s,u).rgb*.1964;c+=(texture2D(s,u+d*1.411).rgb+texture2D(s,u-d*1.411).rgb)*.2969;c+=(texture2D(s,u+d*3.294).rgb+texture2D(s,u-d*3.294).rgb)*.0945;c+=(texture2D(s,u+d*5.176).rgb+texture2D(s,u-d*5.176).rgb)*.0104;gl_FragColor=vec4(c,1.);}`,{s:{value:null},d:{value:new T.Vector2}});
 const comp=pass(`uniform sampler2D s,a,b;uniform float t,f,kr;varying vec2 u;float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
 void main(){vec2 v=u-.5;float r=dot(v,v),ab=.010-.009*kr;vec3 c=vec3(texture2D(s,u+v*r*ab).r,texture2D(s,u).g,texture2D(s,u-v*r*ab).b);c+=texture2D(a,u).rgb*.32+texture2D(b,u).rgb*.42;c*=1.-r*.85;c*=f;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(max(c,0.),vec3(1./2.2));c+=(h(u*vec2(913.,717.)+t)-.5)*.028;gl_FragColor=vec4(c,1.);}`,{s:{value:null},a:{value:null},b:{value:null},t:{value:0},f:{value:0},kr:U.kr});
 const run=(m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(qs,qc)};
 let dpr=Math.min(devicePixelRatio,small?2.4:1.5),w=0,h=0;
 function size(){w=cv.clientWidth;h=cv.clientHeight;R.setPixelRatio(dpr);R.setSize(w,h,false);const a=Math.round(w*dpr),b=Math.round(h*dpr);[r0,b1,b2,b3,b4].forEach(x=>x&&x.dispose());r0=rt(a,b,4);b1=rt(a>>2,b>>2);b2=rt(a>>2,b>>2);b3=rt(a>>4,b>>4);b4=rt(a>>4,b>>4);UD.px.value=b/(2*Math.tan(cam.fov*Math.PI/360))*1;cam.aspect=w/h;cam.updateProjectionMatrix()}
 size();addEventListener('resize',()=>{if(cv.clientWidth!==w||Math.abs(cv.clientHeight-h)>1)size()});
 // ujęcia: oko, cel, przesunięcie roju, obrót, barwa, chmura, żar, snop, biurko, wielkość ziaren
 // x: przesunięcie kadru w poziomie na szerokim ekranie, w: kamera krąży wokół kształtu, L: kierunek światła, n: cień
 const J=[
 {e:[0,.1,5.9],l:[0,-.3,0],o:[0,.06,0],x:-1.2,r:-.52,c:[.7,.85,1.05],g:0,m:0,k:0,b:.12,d:0,z:1,n:.5,L:[-1,.36,.12],p:.9},
 {e:[0,.35,8.2],l:[0,.0,0],o:[0,1.35,0],r:.3,c:[.82,.9,1.05],g:0,m:1,k:.6,b:1,d:1,z:1},
 {e:[0,.8,6.3],l:[0,-.78,0],o:[0,0,0],x:-1.45,r:-.42,c:[.78,.88,1.1],g:0,m:0,k:0,b:.12,d:0,z:1,w:1,p:1.08},
 {e:[0,.1,6.0],l:[0,-.06,0],o:[0,.06,0],x:-1.05,r:-.38,c:[.8,.72,1.15],g:0,m:0,k:0,b:.12,d:0,z:1,w:1,p:1.22},
 {e:[0,.1,5.9],l:[0,-.06,0],o:[0,.06,0],x:-1.05,r:-.5,c:[1.35,.42,.3],g:0,m:0,k:0,b:.12,d:0,z:1,w:1,p:1.22},
 {e:[0,.3,6.3],l:[0,.1,0],o:[0,.12,0],r:.9,c:[.6,.68,.9],g:0,m:1,k:.1,b:.1,d:0,z:1},
 {e:[-3.1,.0,5.3],l:[0,-1.02,0],o:[0,0,0],r:.0,c:[1.4,1.08,.82],g:0,m:0,k:0,b:.12,d:0,z:1,w:1,p:1.16},
 {e:[3.5,.8,6.4],l:[0,-.5,0],o:[0,0,0],r:.0,c:[1.0,.86,.58],g:0,m:0,k:0,b:.12,d:0,z:1,w:1},
 {e:[-3.1,.8,5.6],l:[-.05,-.95,0],o:[.1,0,0],r:.0,c:[.86,.93,1.04],g:0,m:0,k:0,b:.12,d:0,z:1,w:1},
 {e:[3.0,1.35,4.5],l:[0,-1.35,0],o:[0,0,0],r:.0,c:[.62,.76,.95],g:0,m:0,k:0,b:.12,d:0,z:1,w:1},
 {e:[-1.5,.1,5.3],l:[0,-.52,0],o:[0,0,0],r:.0,c:[.62,.98,.84],g:0,m:0,k:0,b:.12,d:0,z:1,w:1},
 {e:[0,.3,6.2],l:[0,-.5,0],o:[0,.55,0],r:.6,c:[.86,.9,1.05],g:0,m:1,k:.3,b:.5,d:0,z:1}];
 if(solo!=null){chce(1);chce(solo)}else{chce(1);chce(MK);chce(0);for(let k=2;k<K;k++)chce(k)}
 if(opt.still)await Promise.all(Object.keys(rq).filter(k=>+k>=0).map(k=>rq[k]));
 const v0=V(),v1=V(),ray=new T.Raycaster,pl=new T.Plane,mp=V(),ptr={x:9,y:9,cx:0,cy:0,f:0};addEventListener('pointermove',e=>{ptr.x=e.clientX/innerWidth*2-1;ptr.y=1-e.clientY/innerHeight*2;ptr.f=e.pointerType==='mouse'?1:.6},{passive:true});document.addEventListener('pointerleave',()=>ptr.f=0);
 let cofnij=null,przed=0,dosc=false,wolno=false;const ile=n=>{g.instanceCount=n;g2.instanceCount=n===N?N>>1:N>>2;zag=n===N?1:1.22};let zag=1,lk=-1,lit=0,yaw=0,bed=null;let ps=0,time=3,intro=0,tpv=0,slow=0,cnt=0,ok=0;const L=(a,b,k,t)=>mix(a[k],b[k],t);
 return{tkanina(k){bed=new T.Color(k)},frame(dt,target,vis){
  const jest=!!(TX[1]&&TX[solo??MK]);swarm.visible=jest;ref.visible=jest&&!wolno;const di=!jest||solo==null&&intro>.4&&!TX[0]?0:dt;
  intro=calm?1:Math.min(1,intro+di/(solo!=null?2600:6400));if(!vis){ps=target;return}
  if(!opt.still&&++cnt>30){slow=slow?mix(slow,dt,.05):dt;if(cnt>120){
   // Gdy po obniżce nie jest szybciej, to przeglądarka sama trzyma np. 30 klatek (tryb oszczędzania baterii): wracamy do pełnej jakości.
   if(cofnij&&slow>przed*.88){cofnij();cofnij=null;dosc=true}else if(cofnij=null,!dosc&&slow>24){const d0=dpr,n0=g.instanceCount;cofnij=()=>{ile(n0);if(dpr!==d0){dpr=d0;size()}wolno=dpr<1};przed=slow;
    if(small&&dpr>1.7)dpr=Math.min(dpr,1.7),size();else if(n0===N)ile(Math.round(N*.6));else if(dpr>.8){dpr=Math.max(.75,dpr*.8);size();wolno=dpr<1}else dosc=true}
   if(cnt>120){cnt=0;slow=0}}}
  if(!calm)time+=dt/1000;ps=Math.abs(target-ps)>1.6?target:mix(ps,target,calm?1:1-Math.pow(.0016,dt/1000));
  let i=Math.min(K-2,Math.floor(ps)),t=cl(ps-i),a=J[i],b=J[i+1];const c=ez(t);
  // wejście: chmura składa się w logo, logo przelewa się w twarz
  let ka=i,kb=i+1,u=t,gr=0;if(intro<1&&ps<.6){if(intro<.42){ka=1;kb=MK;u=ez(cl(intro/.42));gr=1}else{ka=MK;kb=0;u=ez(cl((intro-.58)/.42));gr=1-u;}U.ca.value=ka===1?1:0;U.cb.value=0}else{U.ca.value=a.m;U.cb.value=b.m}
  if(solo!=null){kb=solo;if(intro<1){ka=1;u=ez(intro)}else{ka=solo;u=0}U.ca.value=ka===1?1:J[solo].m;U.cb.value=J[solo].m}
  if(ka!==lk){lk=ka;tpv=u}if(!TX[ka])chce(ka,1);if(!TX[kb])chce(kb,1);const A=TX[ka]||TX[kb]||TX[1]||pusty,B=TX[kb]||A;U.ga.value=A===TX[0]?1:0;U.gb.value=B===TX[0]?1:0;U.za.value=A[2];U.zb.value=B[2];U.PA.value=A[0];U.QA.value=A[1];U.PB.value=B[0];U.QB.value=B[1];
  U.tp.value=mix(tpv,u,.35);tpv=u;U.t.value=u;if(calm)U.tp.value=u;U.time.value=time;
  const kr=kb===0?cl((u-.8)/.2):ka===0?1-cl(u/.22):0;U.kr.value=ez(kr);if(gl0){gl0.visible=kr>.01}
  // spojrzenie podąża za kursorem, co kilka sekund mrugnięcie
  if(kr>.01){const c0=calm?0:1,sk=Math.floor(time/1.7),dr=q=>(Math.sin(sk*q)*43758.5%1)*.025*c0;U.gz.value.x+=(-.04+ptr.cx*.10+dr(12.9)-U.gz.value.x)*.16;U.gz.value.y+=(.02+ptr.cy*.10+dr(78.2)-U.gz.value.y)*.16;const mt=(time%4.7)/.2;U.mr.value=c0&&!opt.still&&mt<1?Math.sin(mt*Math.PI)**.7:0}
  const sway=calm?0:Math.sin(time*.22)*.16;U.rot.value=mix(a.r,b.r,c)*(1-gr*.8)+(sway*(1-.6*kr)+ptr.cx*(ps<.9?mix(.75,ptr.cx<0?.17:.28,kr):.42))*(1-mix(a.m,b.m,c));
  U.off.value.set(mix(a.o[0],b.o[0],c),mix(a.o[1],b.o[1],c)+(calm?0:Math.sin(time*.6)*.03*mix(a.g+a.m,b.g+b.m,c)),mix(a.o[2],b.o[2],c));
  if(bed)U.cloth.value.lerp(bed,.08);U.amb.value=mix(a.n||.8,b.n||.8,c);U.tint.value.setRGB(mix(a.c[0],b.c[0],c),mix(a.c[1],b.c[1],c),mix(a.c[2],b.c[2],c));U.grad.value=gr;const near=Math.abs(t-.5)*2;lit=mix(lit,near>.93?1:0,calm?1:1-Math.pow(near>.93?.22:.0005,dt/1000));U.lit.value=lit<.62&&!calm?lit*(.55+.45*Math.sin(time*31)*Math.sin(time*17.3)):lit;U.core.value=L(a,b,'k',c);const prt=cam.aspect<.8;const da=a.L||KEY,db=b.L||KEY;for(let q=0;q<3;q++)U.kd.value.setComponent(q,mix(mix(da[q],db[q],c),KEY[q],gr));U.fog.value=prt?.025:.1;U.sz.value=L(a,b,'z',c)*mix(zag,1,U.kr.value);
  UB.a.value=L(a,b,'b',c)*1.25;const dk=L(a,b,'d',c);desk.visible=dk>.02;UF.lamp.value=dk;UF.desk.value.copy(desk.position);desk.position.y=FL-(1-ez(cl(dk*1.6)))*1.4;UF.glow.value=1-.7*U.kr.value;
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
  const o=comp.uniforms;o.s.value=r0.texture;o.a.value=b1.texture;o.b.value=b3.texture;o.t.value=calm?0:time%7;o.f.value=calm?1:ez(cl((time-3)/1.6));run(comp,null)}}
}
