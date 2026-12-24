// Casete 3D: se gira arrastrando y la cinta pasa de un carrete a otro según el avance.
import * as T from './lib/three.js';
import {RoomEnvironment} from './lib/RoomEnvironment.js';

const X=2.12,Y=.3; // centro de los carretes
const TINTA='#2b0a28';
function redondo(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s}
const circulo=(x,y,r)=>{const p=new T.Path();p.absarc(x,y,r,0,Math.PI*2,true);return p};

function etiqueta(cafe,lado,max){
 const W=1840,H=900,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const caja=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
 caja(0,0,W,H,44);g.fillStyle='#f3f1ee';g.fill();
 g.fillStyle=cafe.color;caja(44,44,W-88,268,24);g.fill();
 g.fillStyle=cafe.sobre;g.textBaseline='alphabetic';
 g.fontStretch='condensed';g.font='900 128px Archivo';
 const t=lado=='a'?cafe.n:'Prepáralo en casa';let k=128;while(g.measureText(t).width>W-560&&k>70)g.font=`900 ${--k}px Archivo`;
 g.fillText(t,92,186);
 g.fontStretch='normal';g.font='600 52px Archivo';g.fillText(lado=='a'?cafe.s:'Filtrado, prensa francesa o moka',92,264);
 g.textAlign='right';g.font='900 74px Archivo';g.fillText(lado=='a'?'Lado A':'Lado B',W-92,180);
 g.textAlign='left';g.fillStyle=TINTA;g.fontStretch='expanded';g.font='900 58px Archivo';g.fillText('ORIGEN',72,H-62);
 g.fontStretch='normal';g.textAlign='right';g.font='600 44px Archivo';g.fillText(lado=='a'?`${cafe.r}, ${cafe.alt}`:'250 g',W-72,H-62);
 // hueco para carretes y ventana
 g.globalCompositeOperation='destination-out';caja(W/2-600,356,1200,336,168);g.fill();
 const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=max;return x}

const M={
 cuerpo:new T.MeshPhysicalMaterial({color:'#a9a3a1',roughness:.4,clearcoat:.35,clearcoatRoughness:.35}),
 hundido:new T.MeshStandardMaterial({color:'#8b8583',roughness:.55}),
 oscuro:new T.MeshStandardMaterial({color:'#191516',roughness:.7}),
 blanco:new T.MeshPhysicalMaterial({color:'#faf8f5',roughness:.35,clearcoat:.4}),
 cinta:new T.MeshPhysicalMaterial({color:'#3a211a',roughness:.28,clearcoat:.5,clearcoatRoughness:.2}),
 metal:new T.MeshStandardMaterial({color:'#c9c4bd',metalness:1,roughness:.28}),
 vidrio:new T.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.13,roughness:.04,depthWrite:false})};
let G;
function geos(){if(G)return G;
 const s=redondo(10.4,6.6,.42);s.holes.push(circulo(-X,Y,.66),circulo(X,Y,.66));
 const v=new T.Path();v.moveTo(-1.2,Y-.44);v.lineTo(-1.2,Y+.44);v.lineTo(1.2,Y+.44);v.lineTo(1.2,Y-.44);v.closePath();s.holes.push(v);
 const cuerpo=new T.ExtrudeGeometry(s,{depth:.96,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:4,curveSegments:40});cuerpo.translate(0,0,-.48);
 const p=new T.Shape();p.moveTo(-3.55,-3.24);p.lineTo(3.55,-3.24);p.lineTo(3.2,-1.98);p.lineTo(-3.2,-1.98);p.closePath();[[-2.35,-2.8,.17],[2.35,-2.8,.17],[-1.25,-2.62,.12],[1.25,-2.62,.12]].forEach(a=>p.holes.push(circulo(...a)));
 const pie=new T.ExtrudeGeometry(p,{depth:.13,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:24});
 const aro=new T.Shape();aro.absarc(0,0,.56,0,Math.PI*2);aro.holes.push(circulo(0,0,.4));
 const eje=new T.ExtrudeGeometry(aro,{depth:.8,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,curveSegments:40});eje.translate(0,0,-.4);
 return G={cuerpo,pie,eje,diente:new T.BoxGeometry(.1,.17,.8),rollo:new T.CylinderGeometry(1,1,.5,72).rotateX(Math.PI/2),tornillo:new T.CylinderGeometry(.15,.15,.06,28).rotateX(Math.PI/2),ranura:new T.BoxGeometry(.2,.035,.03),plano:new T.PlaneGeometry(9.2,4.5),vid:new T.PlaneGeometry(2.4,.88),fondoPie:new T.PlaneGeometry(5.4,1)}}
function crea(cafe,max){const g=new T.Group(),q=geos(),som=m=>{m.castShadow=m.receiveShadow=true;return m};
 g.add(som(new T.Mesh(q.cuerpo,M.cuerpo)));const car=[],rollos=[],et={};
 for(const x of[-X,X]){const c=new T.Group();c.position.set(x,Y,0);c.add(new T.Mesh(q.eje,M.blanco));for(let i=0;i<6;i++){const d=new T.Mesh(q.diente,M.blanco),a=i*Math.PI/3;d.position.set(Math.cos(a)*.33,Math.sin(a)*.33,0);d.rotation.z=a+Math.PI/2;c.add(d)}g.add(c);car.push(c);const r=new T.Mesh(q.rollo,M.cinta);r.position.set(x,Y,0);g.add(r);rollos.push(r)}
 // el rollo es un aro: el eje queda delante, así que se tapa por detrás del hueco
 for(const l of['a','b']){const f=new T.Group();if(l=='b')f.rotation.y=Math.PI;
  const m=new T.MeshPhysicalMaterial({map:etiqueta(cafe,l,max),transparent:true,alphaTest:.5,roughness:.62,polygonOffset:true,polygonOffsetFactor:-2});const e=new T.Mesh(q.plano,m);e.position.set(0,.72,.556);e.receiveShadow=true;f.add(e);et[l]=m;
  const p=som(new T.Mesh(q.pie,M.cuerpo));p.position.z=.55;f.add(p);const fp=new T.Mesh(q.fondoPie,M.oscuro);fp.position.set(0,-2.7,.557);f.add(fp);
  const v=new T.Mesh(q.vid,M.vidrio);v.position.set(0,Y,.5);f.add(v);
  for(const[a,b]of[[-4.88,2.98],[4.88,2.98],[-4.88,-2.98],[4.88,-2.98]]){const t=new T.Mesh(q.tornillo,M.metal);t.position.set(a,b,.56);const r=new T.Mesh(q.ranura,M.oscuro);r.position.set(a,b,.592);r.rotation.z=a*b;const r2=r.clone();r2.rotation.z+=Math.PI/2;f.add(t,r,r2)}
  g.add(f)}
 const cas={g,car,avance(p){const a=.62**2,b=1.95**2,r1=Math.sqrt(b+(a-b)*p),r2=Math.sqrt(a+(b-a)*p);rollos[0].scale.set(r1,r1,1);rollos[1].scale.set(r2,r2,1)},viste(c){for(const l of['a','b']){et[l].map.dispose();et[l].map=etiqueta(c,l,max)}}};
 cas.avance(1);return cas}
function luces(e,R){const p=new T.PMREMGenerator(R);e.environment=p.fromScene(new RoomEnvironment(),.04).texture;e.environmentIntensity=.5;
 const k=new T.DirectionalLight('#fff6ea',1.75);k.position.set(-3.2,10,8.5);k.castShadow=true;k.shadow.mapSize.set(2048,2048);k.shadow.radius=7;k.shadow.bias=-.0006;k.shadow.normalBias=.03;Object.assign(k.shadow.camera,{left:-9,right:9,top:8,bottom:-8,far:34});e.add(k)}
function motor(canvas){const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=T.VSMShadowMap;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1;return R}

export async function monta(caja,cafe,avisa){
 await Promise.all(['900 100px Archivo','600 50px Archivo'].map(f=>document.fonts.load(f,'Áñé')));
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');const R=motor(canvas),max=R.capabilities.getMaxAnisotropy();
 const e=new T.Scene();luces(e,R);const cam=new T.PerspectiveCamera(26,1.4,.1,100);
 const suelo=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.26,color:TINTA}));suelo.rotation.x=-Math.PI/2;suelo.position.y=-3.42;suelo.receiveShadow=true;e.add(suelo);
 const c=crea(cafe,max);e.add(c.g);caja.replaceChildren(canvas);
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let meta=0,y=-.55,vy=0,av=1,avm=1,gira=0,ultimo=0,visto=false,pend=false,arr=null,puntero=0;
 const REPOSO=-.24;
 const pide=()=>{if(!pend&&visto){pend=true;requestAnimationFrame(cuadro)}};
 function cuadro(t){pend=false;const d=Math.min(.033,(t-ultimo)/1000||.016);ultimo=t;const ob=meta+REPOSO+puntero;
  if(!arr){if(quieto){y=ob;vy=0}else{vy+=((ob-y)*62-vy*12.5)*d;y+=vy*d}}
  av+=(avm-av)*Math.min(1,d*4);c.avance(av);if(gira&&!quieto){c.car[0].rotation.z+=d*2.4;c.car[1].rotation.z+=d*2.4}
  c.g.rotation.y=y;R.render(e,cam);if(arr||gira||Math.abs(vy)>.002||Math.abs(ob-y)>.002||Math.abs(avm-av)>.001)pide()}
 function mide(){const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h;const z=Math.max(18.4,26.5/cam.aspect);cam.position.set(.25,2.1,z);cam.lookAt(.25,-.25,0);cam.updateProjectionMatrix();pide()}
 new ResizeObserver(mide).observe(caja);new IntersectionObserver(a=>{visto=a[0].isIntersecting;if(visto){ultimo=performance.now();pide()}}).observe(caja);
 canvas.addEventListener('pointerdown',v=>{if(arr||!v.isPrimary)return;arr={id:v.pointerId,x:v.clientX,y0:y,t:performance.now(),ux:v.clientX};canvas.setPointerCapture(v.pointerId);pide()});
 canvas.addEventListener('pointermove',v=>{if(arr&&v.pointerId==arr.id){const n=performance.now(),k=8/caja.clientWidth;y=arr.y0+(v.clientX-arr.x)*k;vy=(v.clientX-arr.ux)*k/Math.max(.008,(n-arr.t)/1000);arr.t=n;arr.ux=v.clientX}else if(!arr&&v.pointerType=='mouse'&&!quieto){const b=caja.getBoundingClientRect();puntero=((v.clientX-b.left)/b.width-.5)*.3;pide()}});
 const suelta=v=>{if(!arr||v.pointerId!=arr.id)return;arr=null;const n=Math.round((y+Math.max(-9,Math.min(9,vy))*.14-REPOSO)/Math.PI);meta=n*Math.PI;avisa(n%2?'b':'a');pide()};
 canvas.addEventListener('pointerup',suelta);canvas.addEventListener('pointercancel',suelta);canvas.addEventListener('pointerleave',()=>{puntero=0;pide()});
 mide();
 return{lado(l){const n=Math.round(meta/Math.PI);if((n%2?'b':'a')!=l)meta+=Math.PI*(l=='b'?1:-1);pide()},viste(k){c.viste(k);if(!quieto)vy+=2.6;pide()},avance(p){avm=p;pide()},play(v){gira=v;pide()},_estado:()=>({y,meta,av})}}

// Una sola foto de los tres casetes para el mixtape.
export function fotoTrio(cafes){const R=motor(document.createElement('canvas'));R.setPixelRatio(1);R.setSize(1500,1200);const e=new T.Scene();luces(e,R);const cam=new T.PerspectiveCamera(24,1.25,.1,100);cam.position.set(1,27,21);cam.lookAt(0,1.2,.1);
 const s=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.34,color:TINTA}));s.rotation.x=-Math.PI/2;s.receiveShadow=true;e.add(s);
 [[-1.6,.62,-2.5,.2],[1.5,1.98,-.1,-.16],[-1,3.34,2.3,.09]].forEach((p,i)=>{const c=crea(cafes[i],8);c.avance([0,.45,.2][i]);c.g.rotation.set(-Math.PI/2,0,p[3]);c.g.position.set(p[0],p[1],p[2]);e.add(c.g)});
 R.render(e,cam);const u=R.domElement.toDataURL('image/webp',.9);R.dispose();R.forceContextLoss();return u}
