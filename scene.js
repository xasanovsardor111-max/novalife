import * as T from 'three'
// Scroll-driven film. p = chapter number: 0–3 the jar, 4… inside the jelly (cod, collagen and so on), END the jar again, END+1 the ointment opens, END+2 its ingredients, END+3 both.
const $=i=>document.getElementById(i),stage=$('stage'),cv=$('gl'),wrap=$('wrap'),ov=$('ov'),svg=ov.querySelector('svg')
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t
let R
try{R=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){cv.remove();const i=new Image();i.src='img/photo.webp';i.alt='Nova Life Collagen Jelly';stage.append(i);throw e}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=T.NeutralToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.05,80)
const PINK=new T.Color('#e3e9f2'),DEEP=new T.Color('#0b1a4a')
// slot[i] = place of ingredient scene i (4–9) in the current order, END = chapter where the jar returns
let slot={4:4,5:5,6:6,7:7,8:8,9:9},END=10;S.background=PINK.clone();S.fog=new T.Fog(PINK,9,24)
// soft-box studio for reflections
{const e=new T.Scene();e.background=new T.Color('#c3cde0').multiplyScalar(.75);const box=(x,y,z,w,h,i,c='#fff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}
box(-6,3,4,3,8,5);box(6,2,3,1.6,8,2.6);box(0,8,0,8,6,3.2);box(0,-6,0,14,14,.5,'#9aa9c9');box(1,2,-7,8,5,1.2)
S.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture;S.environmentIntensity=.62}
const sun=new T.DirectionalLight('#fffaf0',2);sun.position.set(-4,8,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=7;sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-4,right:4,top:6,bottom:-2,near:1,far:20});S.add(sun)
const phys=o=>new T.MeshPhysicalMaterial(o),mesh=(g,m,sh=true)=>{const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=sh;return x}
const V=(x,y,z=0)=>new T.Vector3(x,y,z),tube=(pts,r,m,n=80,k=10)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),n,r,k),m,false)

/* ---------- jar ---------- */
let shade
const world=new T.Group(),jar=new T.Group(),lid=new T.Group();S.add(world);world.add(jar)
const plastic=phys({color:'#fafbfd',roughness:.28,clearcoat:.7,clearcoatRoughness:.12,side:2})
const lathe=(p,m)=>mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),96),m)
jar.add(lathe([[0,.02],[.8,.02],[.93,.05],[.98,.12],[1,.22],[1,2.36],[.995,2.45],[.96,2.54],[.9,2.59],[.885,2.62],[.885,2.95],[.87,2.97],[.84,2.97],[.83,2.95],[.83,2.6]],plastic))
for(const y of[2.72,2.83]){const t=mesh(new T.TorusGeometry(.885,.018,8,80),plastic);t.rotation.x=Math.PI/2;t.position.y=y;jar.add(t)}
const loadLabel=u=>{const x=new T.TextureLoader().load(u,()=>{dirty=true;labM.map=x;labM.needsUpdate=true});x.colorSpace=T.SRGBColorSpace;x.anisotropy=8},labM=phys({roughness:.42,clearcoat:.35,clearcoatRoughness:.3});let labelUrl='',C_live=true
const a=156*Math.PI/180,lab=mesh(new T.CylinderGeometry(1.004,1.004,1.9,80,1,true,-a/2,a),labM),labB=mesh(new T.CylinderGeometry(1.004,1.004,1.9,80,1,true,a/2,2*Math.PI-a),phys({color:'#0c1e54',roughness:.42,clearcoat:.35,clearcoatRoughness:.3}));for(const l of[lab,labB]){l.position.y=1.3;l.castShadow=false;jar.add(l)}
lid.add(lathe([[.86,0],[.97,0],[.985,.02],[.985,.05],[.97,.06],[.97,.42],[.955,.47],[.92,.5],[.85,.51],[0,.51]],plastic));jar.add(lid)
const jelM=phys({color:'#c60c28',roughness:.09,clearcoat:1,clearcoatRoughness:.04,emissive:'#7d0014',emissiveIntensity:.55,side:2})
const top=lathe([[0,.0],[.5,-.005],[.76,.0],[.83,.03]],jelM);top.position.y=2.72;jar.add(top)
const blobG=new T.SphereGeometry(.74,96,64),blob=mesh(blobG,jelM);jar.add(blob);const b0=blobG.attributes.position.array.slice()
const neckG=new T.CylinderGeometry(1,1,1,48,32,true),neck=mesh(neckG,jelM);jar.add(neck);const n0=neckG.attributes.position.array.slice()
const drops=[...Array(9)].map((_,i)=>{const d=mesh(new T.SphereGeometry(.03+.028*((i*7)%5)/2,24,16),jelM);d.userData={a:i*2.4,r:.86+.22*((i*3)%4)/3,y:-.55+1.2*((i*5)%9)/8};jar.add(d);return d})
{const f=mesh(new T.CircleGeometry(14,48),new T.ShadowMaterial({color:'#14265c',opacity:.2}));f.rotation.x=-Math.PI/2;world.add(f)
const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,20,64,64,64);r.addColorStop(0,'rgba(12,26,74,.5)');r.addColorStop(1,'rgba(12,26,74,0)');g.fillStyle=r;g.fillRect(0,0,128,128)
const s=shade=new T.Mesh(new T.PlaneGeometry(3,3),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.y=.006;world.add(s)}

const mk=(c,e=.25)=>phys({color:c,roughness:.22,clearcoat:.8,emissive:c,emissiveIntensity:e})
/* ---------- apple ---------- */
const skin=phys({color:'#7fb01e',roughness:.25,clearcoat:.8,clearcoatRoughness:.12,emissive:'#3c5a05',emissiveIntensity:.35}),stemM=phys({color:'#6b4a20',roughness:.7}),leafM=phys({color:'#3f8a34',roughness:.45,side:2})
const fruit=[]
function apple(leaf){const g=new T.Group(),G=new T.SphereGeometry(1,72,56),q=G.attributes.position
for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),r=Math.hypot(x,z),w=Math.atan2(z,x),k=(1+.09*y)*(1+.025*Math.cos(5*w)*(y<0?-y:0));q.setXYZ(i,x*k,y*.9-(y>0?.42*Math.exp(-r*r*7):-.22*Math.exp(-r*r*9)),z*k)}
G.computeVertexNormals();g.add(mesh(G,skin),tube([V(0,.42),V(.02,.8),V(.12,1.2)],.045,stemM,20,8))
if(leaf){const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(.4,.42,1.1,0);s.quadraticCurveTo(.4,-.42,0,0);const L=new T.ShapeGeometry(s,24),p=L.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.22*Math.abs(p.getY(i))-.16*p.getX(i)**2);L.computeVertexNormals();const m=mesh(L,leafM);m.position.set(.06,1,0);m.rotation.set(-.7,.3,.35);g.add(m)}return g}
for(const[x,z,s,r,l]of[[-1.42,.75,.46,.5,1],[-.72,1.45,.4,-1.2,0]]){const c=apple(l);fruit.push(c);c.userData.x=x;c.scale.setScalar(s);c.position.set(x,s*.8,z);c.rotation.set(.1,r,-.1);world.add(c)}

/* ---------- ointment box: stands on its side, label (= lid) to the front ---------- */
const box=new T.Group(),boxIn=new T.Group(),blid=new T.Group(),BS=1.25;world.add(box);box.add(boxIn);box.position.set(1.62,0,.95)
const rr=(w,r,C=T.Shape)=>{const h=w/2,s=new C();s.moveTo(-h+r,-h);s.lineTo(h-r,-h);s.quadraticCurveTo(h,-h,h,-h+r);s.lineTo(h,h-r);s.quadraticCurveTo(h,h,h-r,h);s.lineTo(-h+r,h);s.quadraticCurveTo(-h,h,-h,h-r);s.lineTo(-h,-h+r);s.quadraticCurveTo(-h,-h,-h+r,-h);return s}
const ext=(s,d,b)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:5,curveSegments:14})
{const back=mesh(ext(rr(BS-.12,.26),.06,.06),plastic);back.position.z=-.68;boxIn.add(back)
const w=rr(BS-.06,.28);w.holes.push(rr(BS-.2,.22,T.Path));const wall=mesh(ext(w,.52,.02),plastic);wall.position.z=-.58;boxIn.add(wall)
const L=mesh(ext(rr(BS-.1,.3),.2,.05),plastic);L.position.z=.05;blid.add(L);boxIn.add(blid)}
const mazM=phys({roughness:.35,metalness:.05,clearcoat:.5,transparent:true}),mzl=mesh(new T.PlaneGeometry(BS*.86,BS*.86),mazM);mzl.position.z=.312;mzl.castShadow=false;blid.add(mzl)
const loadMaz=u=>{const x=new T.TextureLoader().load(u,()=>{dirty=true;mazM.map=x;mazM.needsUpdate=true});x.colorSpace=T.SRGBColorSpace;x.anisotropy=8};let mazUrl=''
const creamM=phys({color:'#fff6e0',roughness:.32,clearcoat:.6,clearcoatRoughness:.25,emissive:'#c9b98c',emissiveIntensity:.18,side:2})
{const N=48,Q=96,p=[],ix=[];for(let i=0;i<=N;i++)for(let j=0;j<=Q;j++){const r=i/N,w=j/Q*Math.PI*2,R=(BS-.22)/2*(Math.abs(Math.cos(w))**5+Math.abs(Math.sin(w))**5)**-.2;p.push(r*R*Math.cos(w),r*R*Math.sin(w),-.14+.035*Math.sin(r*19-w)*(1-r**4)+.07*Math.exp(-r*r*14))
if(i<N&&j<Q){const a=i*(Q+1)+j,b=a+Q+1;ix.push(a,b,a+1,b,b+1,a+1)}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(ix);G.computeVertexNormals();boxIn.add(mesh(G,creamM))}
// a dollop of cream that rises, like the jelly
const dol=(()=>{const N=60,Q=80,p=[],ix=[];for(let i=0;i<=N;i++)for(let j=0;j<=Q;j++){const u=i/N,w=j/Q*Math.PI*2,R=.36*Math.sin(Math.min(1,u*5.5)*Math.PI/2)*(1-u)**.72*(1+.11*Math.cos(6*w+u*9))+.0005;p.push(R*Math.cos(w),R*Math.sin(w),u*.62+.05*Math.sin(u*3))
if(i<N&&j<Q){const a=i*(Q+1)+j,b=a+Q+1;ix.push(a,a+1,b,b,a+1,b+1)}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(ix);G.computeVertexNormals();return mesh(G,creamM)})();boxIn.add(dol)
// the seven ingredients of the ointment, floating around the open box
const ings=(()=>{const G=new T.Group();world.add(G);G.position.copy(box.position);const w=mk('#ffffff',.08),gold=mk('#f0b43a',.2),navy=mk('#3a5cc4',.2),amb=phys({color:'#e08a14',roughness:.12,clearcoat:1,emissive:'#b35c00',emissiveIntensity:.45}),ice=phys({color:'#e9f6ff',roughness:.05,clearcoat:1,emissive:'#9cc4ec',emissiveIntensity:.35,flatShading:true}),mint=phys({color:'#59c7a4',roughness:.08,clearcoat:1,emissive:'#1f8f70',emissiveIntensity:.35,flatShading:true}),jel=phys({color:'#fbeebc',roughness:.08,clearcoat:1,emissive:'#d9b85a',emissiveIntensity:.3})
const B=(g,m,x,y,z)=>{const s=mesh(g,m);s.position.set(x,y,z);return s},hexRing=(c,m,R=.13,r=.05)=>[...Array(6)].map((_,i)=>B(new T.SphereGeometry(r,16,12),i%2?m:navy,c+Math.cos(i*1.0472)*R,Math.sin(i*1.0472)*R,.03*(i%2?1:-1)))
const at=[[-1.3,.75],[-1.3,1.6],[-.85,2.45],[0,2.75],[.85,2.45],[1.3,1.6],[1.3,.75]],mkT=[
g=>g.add(...hexRing(-.17,w),...hexRing(.17,gold),B(new T.SphereGeometry(.05,16,12),w,0,0,0)),
g=>g.add(...hexRing(0,gold,.17,.066),B(new T.SphereGeometry(.05,16,12),w,.29,.05,0)),
g=>{for(const[x,y,s]of[[-.1,-.03,.15],[.1,.06,.13],[.05,-.12,.1]]){const d=B(new T.SphereGeometry(s,24,18),amb,x,y,0);d.scale.y=1.3;g.add(d)}},
g=>{for(const[x,y,s]of[[0,0,.17],[.18,-.08,.1],[-.16,-.1,.09]])g.add(B(new T.OctahedronGeometry(s),ice,x,y,0))},
g=>{for(let i=0;i<5;i++){const c=B(new T.CylinderGeometry(.035,.055,.36,6),mint,(i-2)*.09,.02*(i%2),0);c.rotation.z=(2-i)*.28;g.add(c)}},
g=>{const b=B(new T.SphereGeometry(.2,32,24),jel,0,0,0);b.scale.set(1.15,.8,1);g.add(b)},
g=>{const H=R=>[...Array(6)].map((_,i)=>new T.Vector2(Math.cos(i*1.0472+.5236)*R,Math.sin(i*1.0472+.5236)*R)),s=new T.Shape(H(.13));s.holes.push(new T.Path(H(.09).reverse()));const e=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false});for(const[x,y]of[[-.113,.07],[.113,.07],[0,-.125]])g.add(B(e,amb,x,y,-.06))}]
at.forEach(([x,y],i)=>{const g=new T.Group();mkT[i](g);g.userData={x,y};G.add(g)});return G})()
// red bow on the box
const bow=new T.Group(),ribM=phys({color:'#c9152b',roughness:.35,sheen:1,sheenColor:new T.Color('#ff9aa0'),side:2});box.add(bow)
{const rib=(P,w)=>{const c=new T.CatmullRomCurve3(P),n=48,p=[],ix=[];for(let i=0;i<=n;i++){const q=c.getPoint(i/n);p.push(q.x,q.y,q.z-w/2,q.x,q.y,q.z+w/2);if(i<n){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(ix);G.computeVertexNormals();return mesh(G,ribM)}
for(const s of[-1,1])bow.add(rib([V(0,.05),V(s*.22,.3),V(s*.46,.32),V(s*.5,.16),V(s*.26,.05),V(0,.05)],.2),rib([V(0,.05),V(s*.3,.03,.14),V(s*.52,.04,.3)],.15))
const k=mesh(new T.SphereGeometry(.085,20,14),ribM);k.position.y=.07;k.scale.set(1,.85,1.25);bow.add(k);bow.position.set(0,BS-.03,-.1)}

/* ---------- inside the jelly ---------- */
const mW=mk('#f3f6ff'),mP=mk('#7f9ff0'),mC=mk('#f0b43a'),mG=mk('#a3d13f'),micro=[]
const add=(i,g)=>{micro[i]=g;S.add(g);return g}
// 20: Atlantic cod. Body, fins and tail are built in fish space (nose at -x) and bent together by swim()
const swimmers=[]
{const g=add(20,new T.Group()),h=new T.Group();g.add(h);g.userData.fish=h;h.scale.setScalar(1.02)
const cr=(a,u)=>{const U=[0,.05,.12,.25,.4,.6,.8,1];let i=0;while(i<6&&u>U[i+1])i++;const f=(u-U[i])/(U[i+1]-U[i]),p=a[Math.max(0,i-1)],q=a[i],r=a[i+1],s=a[Math.min(7,i+2)];return q+.5*f*(r-p+f*(2*p-5*q+4*r-s+f*(3*(q-r)+s-p)))}
const tp=u=>cr([.03,.17,.28,.42,.45,.33,.17,.1],u),bt=u=>cr([.03,.15,.27,.42,.42,.26,.13,.1],u),wd=u=>cr([.03,.16,.26,.34,.32,.21,.09,.04],u),X0=u=>-2+u*4
const c=document.createElement('canvas');c.width=1024;c.height=512;const k=c.getContext('2d'),gr=k.createLinearGradient(0,0,0,512);for(const[s,z]of[[0,'#5d5428'],[.12,'#7d7139'],[.24,'#a89a5c'],[.34,'#d9d0ac'],[.42,'#f4f0e3'],[.58,'#f4f0e3'],[.66,'#d9d0ac'],[.76,'#a89a5c'],[.88,'#7d7139'],[1,'#5d5428']])gr.addColorStop(s,z);k.fillStyle=gr;k.fillRect(0,0,1024,512)
let sd=9;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647
for(let i=0;i<900;i++){const x=40+rn()*984,y=rn()*150,s=2+rn()*7;k.fillStyle=`rgba(${rn()<.75?'62,52,20':'214,200,140'},${.12+rn()*.3})`;for(const Y of[y,512-y]){k.beginPath();k.ellipse(x,Y,s*1.3,s,0,0,7);k.fill()}}
for(const m of[1,-1]){const Y=y=>m>0?y:512-y;k.lineCap='round';k.strokeStyle='#fbf7e6';k.lineWidth=7;k.beginPath();k.moveTo(235,Y(82));k.bezierCurveTo(400,Y(70),520,Y(128),1024,Y(128));k.stroke()
k.strokeStyle='rgba(50,42,18,.55)';k.lineWidth=5;k.beginPath();k.moveTo(205,Y(48));k.quadraticCurveTo(262,Y(130),205,Y(214));k.stroke();k.lineWidth=5;k.strokeStyle='rgba(60,40,24,.8)';k.beginPath();k.moveTo(0,Y(150));k.quadraticCurveTo(50,Y(150),82,Y(172));k.stroke()}
const mp=new T.CanvasTexture(c);mp.colorSpace=T.SRGBColorSpace;mp.anisotropy=4
const fishM=phys({map:mp,roughness:.3,clearcoat:.9,clearcoatRoughness:.18,emissive:'#ffffff',emissiveMap:mp,emissiveIntensity:.16}),finM=phys({color:'#ffffff',vertexColors:true,roughness:.4,clearcoat:.5,side:2,transparent:true,opacity:.93,emissive:'#6b6030',emissiveIntensity:.25})
const grid=(n,m,f,mat,uv)=>{const p=[],t=[],q=[],ix=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const v=f(i/n,j/m);p.push(v[0],v[1],v[2]);t.push(i/n,1-j/m);const s=(i%2?.82:1)*(1-.25*j/m);q.push(.66*s,.58*s,.32*s);if(i<n&&j<m){const a=i*(m+1)+j,b=a+m+1;ix.push(a,b,a+1,b,b+1,a+1)}}
const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));if(uv)G.setAttribute('uv',new T.Float32BufferAttribute(t,2));else G.setAttribute('color',new T.Float32BufferAttribute(q,3));G.setIndex(ix);const M=mesh(G,mat,false);M.frustumCulled=false;h.add(M);swimmers.push({G,b:new Float32Array(p)});return M}
grid(90,48,(u,v)=>{const w=v*Math.PI*2,s=Math.cos(w);return[X0(u),s>0?s*tp(u):s*bt(u),-Math.sin(w)*wd(u)*(s<0?1-.12*s*s:1)]},fishM,true)
fishM.side=2
const fin=(a,b,H,dir,sw)=>grid(16,5,(i,j)=>{const u=a+(b-a)*i,e=Math.pow(Math.sin(Math.PI*Math.min(1,.16+i*.84)),.75)*(1-.45*i),y=dir>0?tp(u)-.04:-bt(u)+.04;return[X0(u)+sw*j*H,y+dir*j*H*e,0]},finM)
fin(.3,.43,.44,1,.55);fin(.45,.67,.34,1,.7);fin(.7,.88,.26,1,.7);fin(.5,.68,.3,-1,.7);fin(.71,.88,.24,-1,.7)
grid(8,20,(i,j)=>{const v=j*2-1;return[X0(1)-.06+i*(.62+.07*Math.abs(v)),v*(.1+.42*Math.pow(i,.8)),0]},finM)
const pec=[-1,1].map(s=>{const m=grid(12,5,(i,j)=>{const a=(i-.5)*.95;return[X0(.27)+j*.62*Math.cos(a)*(1-.25*Math.abs(i-.5)),-.1-j*.62*Math.sin(a+.25)*.62,s*(wd(.27)*.97+j*.3)]},finM);return m})
for(const s of[-1,1])grid(8,4,(i,j)=>[X0(.2)+i*.12+j*.3,-bt(.2)+.05-j*.2,s*(.1+j*.1)],finM)
const eye=(r,m,z)=>[-1,1].map(s=>{const e=mesh(new T.SphereGeometry(r,24,18),m,false);e.position.set(X0(.115),.12,s*z);e.userData.z=s*z;h.add(e);return e})
g.userData.eyes=[...eye(.085,phys({color:'#d9b24a',roughness:.15,clearcoat:1}),.215),...eye(.058,phys({color:'#07090f',roughness:.05,clearcoat:1}),.252)]
const bar=tube([V(X0(.075),-.19),V(X0(.07),-.3),V(X0(.1),-.38)],.013,phys({color:'#c9bd8a'}),12,6);h.add(bar)
// gold peptide beads that drift off the fish
g.userData.gold=[...Array(26)].map((_,i)=>{const b=mesh(new T.SphereGeometry(.035+.03*((i*5)%4)/4,14,10),mC,false);b.userData={s:i/26,y:((i*7)%13)/13-.5,z:((i*11)%9)/9-.5};h.add(b);return b})}
const swim=t=>{for(const{G,b}of swimmers){const P=G.attributes.position;for(let i=0;i<P.count;i++){const x=b[i*3],k=Math.max(0,(x+1.5)/3.5),a=.3*k*k+.012;P.setXYZ(i,x,b[i*3+1],b[i*3+2]+a*Math.sin(x*1.5-t*4.2))}P.needsUpdate=true;G.computeVertexNormals()}}
// 4: triple helix
{const g=add(4,new T.Group()),h=new T.Group();g.add(h);g.userData.spin=h;const N=66,L=5.4,M=[mW,mP,mC],gl=[],pr=[]
for(let k=0;k<3;k++){const f=(t)=>{const w=t*Math.PI*5+k*2.0944;return V(Math.cos(w)*.5,(t-.5)*L,Math.sin(w)*.5)};h.add(tube([...Array(70)].map((_,i)=>f(i/69)),.115,M[k],260,12))
for(let i=0;i<N;i++)(i%3?pr:gl).push(f((i+.5)/N))}
const inst=(P,r,m)=>{const I=new T.InstancedMesh(new T.SphereGeometry(r,16,12),m,P.length),x=new T.Matrix4();P.forEach((p,i)=>I.setMatrixAt(i,x.makeTranslation(p.x,p.y,p.z)));h.add(I)};inst(gl,.17,mG);M.forEach((m,k)=>inst(pr.filter((_,i)=>Math.floor(i/44)==k),.185,m));g.rotation.z=-.32}
// 5: four types
{const g=add(5,new T.Group()),at=(x,y)=>{const q=new T.Group();q.position.set(x,y,0);g.add(q);return q},rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77)
let q=at(-1.05,.95);for(let i=0;i<7;i++){const w=i?i*1.047:0,r=i?.24:0,o=[];for(let j=0;j<12;j++){const t=j/11,u=w+t*1.4;o.push(V((t-.5)*1.7,Math.cos(u)*r,Math.sin(u)*r))}q.add(tube(o,.115,i%2?mW:mP,60,10))}q.rotation.z=.3
q=at(1.05,.95);for(let i=0;i<20;i++){const y=(rnd()-.5)*1.2,w=rnd()*3.1,z=(rnd()-.5)*.5,l=.75;q.add(tube([V(-Math.cos(w)*l,y*.5-Math.sin(w)*l*.7,z),V((rnd()-.5)*.2,y*.5,z+.1),V(Math.cos(w)*l,y*.5+Math.sin(w)*l*.7,z)],.026,i%3?mG:mW,24,8))}
q=at(-1.05,-1.05);const br=(p,w,l,d)=>{const e=V(p.x+Math.cos(w)*l,p.y+Math.sin(w)*l,p.z+(rnd()-.5)*.3);q.add(tube([p,V((p.x+e.x)/2+(rnd()-.5)*.12,(p.y+e.y)/2+(rnd()-.5)*.12,(p.z+e.z)/2),e],.02+.016*d,d%2?mC:mP,16,8));if(d)for(const s of[-.45,.4])br(e,w+s+rnd()*.15,l*.78,d-1)};br(V(-.85,0),0,.52,3);br(V(-.8,-.2),-.15,.4,2)
q=at(1.05,-1.05);for(let i=0;i<9;i++)for(const s of[0,1]){const o=[];for(let j=0;j<9;j++){const t=(j/8-.5)*1.4,k=(i/8-.5)*1.1;o.push(s?V(k*1.2,t*.8,.05*Math.cos(j*3.14+i*3.14)):V(t*1.1,k,.05*Math.sin(j*3.14+i*3.14)))}q.add(tube(o,.017,s?mW:mP,40,6))}q.rotation.set(-.3,.35,.1)}
// 6: hydrolysis: one long strand on the left turns into short peptides
{const g=add(6,new T.Group());g.scale.setScalar(.72);g.userData.dx=.72;g.userData.bits=[];const M=[mW,mP,mC]
for(let k=0;k<3;k++){const o=[];for(let i=0;i<40;i++){const t=i/39,w=t*11+k*2.0944;o.push(V(-3.6+t*2.9,.42*Math.cos(w)+.6,.42*Math.sin(w)))}g.add(tube(o,.1,M[k],160,10))}
for(let i=0;i<22;i++){const c=new T.Group(),n=2+i%4;for(let j=0;j<n;j++){const s=mesh(new T.SphereGeometry(.12,18,14),[mG,mW,mP,mC][(i+j)%4],false);s.position.set((j-(n-1)/2)*.2,.06*Math.sin(j*2),0);c.add(s)}
c.userData={x:-.3+((i*37)%22)/22*2.6,y:1.7-((i*13)%22)/22*3.4,z:-.8+((i*7)%9)/9*1.6,r:i*1.3};g.add(c);g.userData.bits.push(c)}}
// 7: ascorbic acid, computed 3D geometry
{const A=[["O",-3.57,-0.04,0.42],["C",-2.44,0.45,-0.31],["C",-1.22,-0.42,0.01],["O",-1.0,-0.32,1.44],["C",0.01,0.03,-0.8],["O",0.33,1.41,-0.52],["C",1.6,1.49,-0.01],["O",2.18,2.5,0.34],["C",2.18,0.14,0.02],["O",3.44,-0.17,0.45],["C",1.26,-0.69,-0.44],["O",1.38,-2.04,-0.58],["H",-3.27,-0.09,1.34],["H",-2.68,0.41,-1.38],["H",-2.29,1.49,-0.01],["H",-1.46,-1.47,-0.19],["H",-0.39,-1.04,1.68],["H",-0.19,-0.06,-1.87],["H",3.84,0.69,0.72],["H",2.3,-2.27,-0.31]]
const B=[[0,1,1],[1,2,1],[2,3,1],[2,4,1],[4,5,1],[5,6,1],[6,7,2],[6,8,1],[8,9,1],[8,10,2],[10,11,1],[10,4,1],[0,12,1],[1,13,1],[1,14,1],[2,15,1],[3,16,1],[4,17,1],[9,18,1],[11,19,1]]
const g=add(7,new T.Group()),h=new T.Group();g.add(h);g.userData.sway=h;h.scale.setScalar(.44);const mm={O:mC,C:mk('#5f80dc',.2),H:mW},rr={O:.46,C:.5,H:.28},grey=mk('#c9d5f5',.1)
for(const[e,x,y,z]of A){const s=mesh(new T.SphereGeometry(rr[e],32,24),mm[e],false);s.position.set(x,y,z);h.add(s)}
for(const[i,j,o]of B){const p=V(...A[i].slice(1)),q=V(...A[j].slice(1)),d=q.clone().sub(p),n=V(-d.y,d.x).normalize().multiplyScalar(o>1?.14:0);for(let k=0;k<o;k++){const c=mesh(new T.CylinderGeometry(o>1?.075:.12,o>1?.075:.12,d.length(),12),grey,false);c.position.copy(p).add(q).multiplyScalar(.5).addScaledVector(n,k?-1:1);c.quaternion.setFromUnitVectors(V(0,1),d.clone().normalize());h.add(c)}}}
// 8: apple
{const g=add(8,new T.Group()),h=new T.Group();g.add(h);g.userData.sway=h;const c=apple(1);c.children[0].material=phys({color:'#8cc02a',roughness:.2,clearcoat:1,clearcoatRoughness:.08,emissive:'#4f7a08',emissiveIntensity:.5});c.rotation.x=.3;c.position.y=-.2;h.add(c);h.scale.setScalar(1.45)}
// 9: a knee-like joint: two bone ends, cartilage caps in gold
{const g=add(9,new T.Group()),h=new T.Group();g.add(h);g.userData.sway=h;const bone=mk('#f4ead2',.12),cart=phys({color:'#f0b43a',roughness:.12,clearcoat:1,emissive:'#c07a00',emissiveIntensity:.55})
const up=new T.Group(),lo=new T.Group();up.position.y=-.13;h.add(up,lo);g.userData.knee=up
up.add(lathe([[.34,2.9],[.33,1.9],[.36,1.35],[.5,.98],[.68,.72],[.62,.5],[0,.45]],bone))
for(const s of[-1,1]){const b=mesh(new T.SphereGeometry(.52,40,28),bone,false);b.scale.set(.92,.95,1.12);b.position.set(s*.42,.52,0);up.add(b);const c=mesh(new T.SphereGeometry(.55,40,20,0,Math.PI*2,Math.PI*.56,Math.PI*.44),cart,false);c.scale.set(.94,.97,1.12);c.position.copy(b.position);up.add(c)}
lo.add(lathe([[0,-.36],[.7,-.36],[.9,-.42],[.94,-.56],[.8,-.8],[.55,-1.1],[.38,-1.5],[.33,-2.1],[.34,-2.95]],bone))
for(const s of[-1,1]){const c=mesh(new T.TorusGeometry(.33,.115,18,48),cart,false);c.rotation.x=Math.PI/2;c.position.set(s*.44,-.25,0);c.scale.set(1.08,1.12,.9);lo.add(c)}
const pl=mesh(new T.CylinderGeometry(.9,.93,.09,64),cart,false);pl.position.y=-.35;lo.add(pl);h.scale.setScalar(.92)}
// bubbles in the jelly
const NB=150,bub=new T.InstancedMesh(new T.SphereGeometry(1,14,10),phys({color:'#b9e35c',roughness:.05,clearcoat:1,transparent:true,opacity:.34,depthWrite:false}),NB);bub.frustumCulled=false;S.add(bub)
const bs=[...Array(NB)].map((_,i)=>{const w=i*2.39996,r=2.6+4.2*((i*31)%NB)/NB;return[Math.cos(w)*r,Math.sin(w)*r*.75,((i*53)%NB)/NB*26,.03+.1*(((i*17)%NB)/NB)**2]})

/* ---------- labels ---------- */
const LB=[[2,()=>blob.position,[.45,.45,.3],'lb.jelly',60,-46],[1,()=>lid.position,[.6,.4,.4],'lb.lid',30,-50],
[4,'spin',[.05,1.55,0],'lb.pro',50,-46,1],[4,'spin',[0,-.9,0],'lb.gly',36,64,1],
[5,0,[-1.05,.95,0],'lb.t1',0,128],[5,0,[1.05,.95,0],'lb.t2',0,128],[5,0,[-1.05,-1.05,0],'lb.t3',0,128],[5,0,[1.05,-1.05,0],'lb.t5',0,128],
[6,0,[-2.2,.95,0],'lb.whole',0,-52],[6,0,[1.1,-1.3,0],'lb.pep',0,56],
[7,'sway',[-3.57,-.04,.42],'lb.o',-10,-60],[7,'sway',[.01,.03,-.8],'lb.c',-30,92],[7,'sway',[2.3,-2.27,-.31],'lb.h',10,44],
[20,'fish',[-.4,.42,.1],'lb.fish',-40,-84],[8,'sway',[.55,-.1,.7],'lb.apple',60,110],[9,'sway',[.75,-.2,.5],'lb.cart',90,-20],[9,'sway',[.2,1.9,.3],'lb.bone',90,-30],
['b0','box',[.3,1.35,-.1],'lb.gift',40,-46],['b1','dol',[.1,0,.4],'lb.maz',-110,-30],...[1,2,3,4,5,6,7].map(i=>['b2','i'+(i-1),[0,-.2,0],'lb.i'+i,0,20]),['b3','box',[.3,1.35,-.1],'lb.gift',40,-46]].map(([i,o,v,t,dx,dy])=>{const s=document.createElement('span');s.dataset.lb=t;ov.append(s);const l=document.createElementNS('http://www.w3.org/2000/svg','line');svg.append(l);return{i,o,v:V(...v),dx,dy,s,l}})

/* ---------- scroll ---------- */
let chs=[...document.querySelectorAll('.ch:not([hidden])')], W=1,H=1,wide=true,dirty=true,p=0,bgT=0,seen=true
const target=()=>{const y=innerHeight*(wide?.5:.74),c=chs.map(e=>{const r=e.getBoundingClientRect();return wide?r.top+r.height/2:r.top+Math.min(150,r.height*.3)});if(y<=c[0])return 0
for(let i=0;i<c.length-1;i++)if(y<c[i+1])return i+ss(.2,.8,(y-c[i])/(c[i+1]-c[i]));return c.length-1}
const size=()=>{W=stage.clientWidth;H=stage.clientHeight;wide=innerWidth>=900;R.setSize(W,H,false);cam.aspect=W/H;wide?cam.setViewOffset(W,H,-W*.2,0,W,H):cam.setViewOffset(W,H,0,-H*.05,W,H);cam.updateProjectionMatrix();dirty=true}
const ro=new ResizeObserver(size);ro.observe(stage);size()
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting});io.observe(stage)
const wob=(x,y,z,t)=>.035*Math.sin(2.1*x+1.4*y+t*1.7)+.03*Math.sin(2.6*y-1.2*z-t*1.3+1)+.03*Math.sin(2.3*z+1.1*x+t*1.1+2)
const lerpK=(K,q)=>{const i=Math.min(K.length-2,Math.floor(q)),f=q-i;return K[i].map((v,j)=>mix(v,K[i+1][j],f))}
//  chapter: look-at x, y, distance, camera height, jar turn
const KEY=[[.3,1.45,9.2,2.5,-.1],[.3,2.2,11.6,3.4,.18],[.2,2.75,11.4,3.5,.05],[0,4,5.3,4.35,0],[0,4.05,.2,4.1,0]]
const POST=[[.3,1.45,9.2,2.5,.1],[1.9,1.05,5.6,3.1,.1],[1.62,1.55,7.4,2.6,.1],[.3,1.4,9,2.5,-.05]]
const X=new T.Matrix4(),pt=V(0,0,0)
function frame(t){
 const inside=p>3.5&&p<END-.45,fit=wide?Math.max(1,1.2/(W*.6/H)):Math.max(1.1,1.22/(W/H))
 const day=PINK.clone().lerp(DEEP,bgT);S.background.copy(day);S.fog.color.copy(day);S.fog.near=inside?7:30;S.fog.far=inside?22:60
 wrap.style.background='#'+day.getHexString();wrap.classList.toggle('dark',bgT>.5)
 world.visible=!inside;bub.visible=inside
 if(!inside){const q=p>END-1?0:p,k=p>END-1?lerpK(POST,clamp(p-END,0,2.9999)):lerpK(KEY,q>3?Math.min(3.999,3+(q-3)*2):q),back=p>END-1?ss(END-.45,END,p):1
  const near=q>3?1:fit,zo=p>END-1?.95*clamp((k[0]-.3)/1.3):0;cam.position.set(k[0],k[3],k[2]*near+(1-back)*9+zo);cam.lookAt(k[0],k[1],zo);world.rotation.y=0;jar.rotation.y=(p>END-1?k[4]+mix(1.3,0,back):k[4])+(calm?0:.04*Math.sin(t*.6))
  // lid: unscrew, lift, tip aside
  const un=ss(.05,.5,q),up=ss(.3,1,q),as=ss(1.05,1.9,q);lid.rotation.set(0,-un*7,0);lid.rotation.z=-up*.28-as*.75;lid.position.set(up*.35+as*1.35,2.63+un*.12+up*1.25-as*.55,-as*.7)
  // ointment: tilt back, lift the lid, raise the cream
  const e=p>END-1?ss(END+.15,END+1,p)*(1-ss(END+2.1,END+2.8,p)):0,ig=p>END-1?ss(END+1.2,END+2,p)*(1-ss(END+2.05,END+2.5,p)):0,away=p>END-1?ss(END+.1,END+.7,p)*(1-ss(END+2.3,END+2.9,p)):0,tl=ss(0,.5,e),op=ss(.3,.85,e),cr=ss(.6,1,e)
  jar.position.set(away*9,0,-away*3);shade.position.x=away*9;fruit.forEach((f,i)=>{f.position.x=f.userData.x-away*(i?7:9)});shade.visible=away<.5
  ings.visible=C_live&&ig>.01;ings.children.forEach((g,i)=>{const u=g.userData,e=ss(i*.07,.55+i*.07,ig);g.position.set(u.x*e,mix(.6,u.y,e)+(calm?0:.035*Math.sin(t*1.2+i*1.3)),.25*e);g.scale.setScalar(Math.max(.001,e*1.12));g.rotation.y=calm?.3:t*.5+i;g.rotation.x=calm?0:.2*Math.sin(t*.7+i)})
  box.visible=C_live;box.rotation.y=-.3*(1-tl);box.position.y=0;boxIn.rotation.x=-tl*1.02;boxIn.position.set(0,mix(BS/2,.66,tl),tl*.1)
  blid.position.set(op*.95+ig*3.5,op*.12,op*.75);blid.rotation.set(0,op*.55,-op*.35);dol.visible=cr>.01;dol.position.z=mix(-.5,.16,cr)+(calm?0:.02*Math.sin(t*1.4)*cr);dol.scale.setScalar(Math.max(.01,cr*(1-ig*.25)));dol.rotation.z=cr*2+(calm?0:t*.25);bow.scale.setScalar(Math.max(.001,1-ss(0,.25,e)))
  // jelly
  const j=ss(1.1,2,q);blob.visible=j>.001;blob.position.y=mix(2.0,4.05,j);const sc=mix(.72,1,j);blob.scale.set(sc,sc*mix(1.15,1,j),sc)
  if(blob.visible){const P=blobG.attributes.position;for(let i=0;i<P.count;i++){const x=b0[i*3],y=b0[i*3+1],z=b0[i*3+2],d=1+wob(x*2,y*2,z*2,calm?0:t);P.setXYZ(i,x*d,y*d*.94,z*d)}P.needsUpdate=true;blobG.computeVertexNormals()}
  const nk=1-ss(.82,1,j),y0=2.7,y1=blob.position.y-.5;neck.visible=j>.25&&nk>.01&&y1>y0
  if(neck.visible){const P=neckG.attributes.position,w=mix(.06,.5,nk*(1-j*.55));for(let i=0;i<P.count;i++){const u=n0[i*3+1]+.5,e=Math.abs(2*u-1),r=w+(.62-w)*e**3.2;P.setXYZ(i,n0[i*3]*r,mix(y0,y1,u),n0[i*3+2]*r)}P.needsUpdate=true;neckG.computeVertexNormals()}
  for(const d of drops){const u=d.userData,e=ss(1.55,2,q)*(1-ss(3.02,3.2,q));d.visible=e>0;const w=u.a+(calm?0:t*.12);d.position.set(Math.cos(w)*u.r*e,4.05+u.y*e+(calm?0:.03*Math.sin(t+u.a)),Math.sin(w)*u.r*e);d.scale.setScalar(e||.001)}
 }else{cam.position.set(0,0,8.6*fit);cam.lookAt(0,0,0)
  bs.forEach(([x,y,z,s],i)=>{const zz=((z+p*7)%26)-17;X.makeScale(s,s,s).setPosition(x,y+(calm?0:.12*Math.sin(t*.7+i)),zz);bub.setMatrixAt(i,X)});bub.instanceMatrix.needsUpdate=true}
 micro.forEach((g,i)=>{const d=slot[i]?p-slot[i]:9;g.visible=inside&&d>-1&&d<.75;if(!g.visible)return;g.position.set((g.userData.dx||0)+(d>0?d*d*9:0),d>0?d*d*2.5:0,d<0?d*24:d*9)
  const u=g.userData;if(u.spin)u.spin.rotation.y=(calm?0:t*.25)+p*2;if(u.knee)u.knee.rotation.x=calm?0:.13*Math.sin(t*.9);if(u.sway)u.sway.rotation.y=(calm?0:.35*Math.sin(t*.5))+d*1.5
  if(u.fish){g.position.x+=d<0?-d*8:0;const f=u.fish;f.rotation.set(.1,.42+(calm?0:.16*Math.sin(t*.45)),.06+(calm?0:.03*Math.sin(t*.9)));f.position.y=calm?0:.08*Math.sin(t*.8);swim(calm?.6:t)
   u.gold.forEach(b=>{const w=b.userData,s=(w.s+(calm?0:t*.05))%1;b.position.set(-1.2+s*4.6,w.y*1.3+.35*Math.sin(s*9+w.s*20),w.z*1.6+.3);b.scale.setScalar(Math.max(.001,Math.sin(Math.PI*s)))})}
  if(u.bits){const e=ss(-.45,0,d);u.bits.forEach((c,k)=>{const b=c.userData;c.position.set(mix(-.9,b.x,e),mix(.6,b.y,e)+(calm?0:.07*Math.sin(t*.8+k)),b.z*e);c.rotation.set(0,0,b.r+(calm?0:t*.12*(k%2?1:-1)))})}})
 S.updateMatrixWorld();cam.updateMatrixWorld()
 for(const L of LB){const o=1-ss(.1,.28,Math.abs(p-(typeof L.i=='string'?(C_live?[0,END+1,END+2,END+3][L.i[1]]:99):L.i<4?L.i:slot[L.i]||99)));L.s.style.opacity=L.l.style.opacity=o;if(!o)continue
  if(L.o=='box'||L.o=='dol'||/^i\d/.test(L.o))(L.o=='box'?box:L.o=='dol'?dol:ings.children[L.o[1]]).localToWorld(pt.copy(L.v));else if(typeof L.o=='function')jar.localToWorld(pt.copy(L.o()).add(L.v));else(L.o?micro[L.i].userData[L.o]:micro[L.i]).localToWorld(pt.copy(L.v))
  if(L.o=='spin'){pt.copy(L.v);micro[L.i].localToWorld(pt)}
  pt.project(cam);const k=wide?1:.62,x=(pt.x+1)/2*W,y=(1-pt.y)/2*H,w=L.s.offsetWidth,X2=clamp(x+L.dx*k,w/2+6,W-w/2-6),Y2=clamp(y+L.dy*k,16,H-16)
  L.s.style.transform=`translate(${X2}px,${Y2}px) translate(-50%,-50%)`;L.l.setAttribute('x1',x);L.l.setAttribute('y1',y);L.l.setAttribute('x2',X2);L.l.setAttribute('y2',Y2)}
 R.render(S,cam)}
let last=0
const loop=now=>{if(window.__hold)return;requestAnimationFrame(loop);if(!seen&&!dirty)return;const dt=Math.min(.05,(now-last)/1000);last=now
 const q=target(),jump=Math.abs(q-p)>2.5;p=calm||jump?q:p+(q-p)*(1-Math.exp(-dt*7));if(Math.abs(q-p)<.0005)p=q
 const b=p>3.42&&p<END-.42?1:0;bgT=calm?b:clamp(bgT+Math.sign(b-bgT)*dt*4);if(!b&&bgT<.01)bgT=0;dirty=false;frame(now/1000)}
window.__show=(v,t=1)=>{p=v;bgT=v>3.42&&v<END-.42?1:0;frame(t)}
requestAnimationFrame(loop)
// page.js calls this event whenever texts, order, colours or pictures change
const sync=()=>{const C=window.SITE;if(!C)return;PINK.set(C.colors.pink);DEEP.set(C.colors.deep);jelM.color.set(C.colors.jelly);jelM.emissive.set(C.colors.jelly).multiplyScalar(.42)
 slot={};C.film.forEach((i,k)=>slot[i]=4+k);END=4+C.film.length;chs=[...document.querySelectorAll('.ch:not([hidden])')]
 for(const L of LB)L.s.textContent=window.t(L.s.dataset.lb);if(C.images.label!==labelUrl)loadLabel(labelUrl=C.images.label);if(C.images.mazlabel!==mazUrl)loadMaz(mazUrl=C.images.mazlabel);C_live=C.live;dirty=true;if(window.__hold)frame(1)}
addEventListener('content',sync);sync()
