// Holographic carbon black plant with scroll-driven camera.
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {buildReactor,buildDryer} from './models.js?v=20261221c';

const CYAN=new THREE.Color('#9fb6c8'),EMBER=new THREE.Color('#ff7a2f');

function fresnelMat(color,opacity=1){
  return new THREE.ShaderMaterial({
    uniforms:{uColor:{value:color.clone()},uOpacity:{value:opacity}},
    vertexShader:`varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform vec3 uColor;uniform float uOpacity;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.4);gl_FragColor=vec4(uColor*(0.03+f*0.55),(0.015+f*0.32)*uOpacity);}`,
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide
  });
}

function hologram(root,color){
  const face=fresnelMat(color),line=new THREE.LineBasicMaterial({color,transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false});
  const inst=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.06,blending:THREE.AdditiveBlending,depthWrite:false});
  const meshes=[];root.traverse(o=>{if(o.isMesh)meshes.push(o)});
  meshes.forEach(m=>{
    m.castShadow=m.receiveShadow=false;
    if(m.isInstancedMesh){m.material=inst;return}
    if(!m.visible){return}
    const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,28),line);
    e.position.copy(m.position);e.rotation.copy(m.rotation);e.scale.copy(m.scale);m.parent.add(e);
    m.material=face;
  });
}

function prim(){
  const g=new THREE.Group(),M=new THREE.MeshBasicMaterial();
  const add=(geo,x,y,z,rx=0,ry=0,rz=0,parent=g)=>{const m=new THREE.Mesh(geo,M);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);parent.add(m);return m};
  const H=Math.PI/2,C=(a,b,h,s=40)=>new THREE.CylinderGeometry(a,b,h,s),B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  // feedstock tank farm
  [[-54,0,4.2,6],[-46,1,3.4,5],[-50,-8,3,4.5]].forEach(([x,z,r,h])=>{add(C(r,r,h,48),x,h/2,z);add(new THREE.ConeGeometry(r*1.02,.9,48),x,h+.45,z);for(let k=1;k<4;k++)add(C(r+.05,r+.05,.06,48),x,k*h/4,z)});
  add(C(.25,.25,10),-48,1.2,4,0,0,H);
  // quench tower + air preheater
  add(C(1.1,1.1,9,40),-17,4.5,0);for(let k=0;k<6;k++)add(C(1.2,1.2,.12,40),-17,1+k*1.5,0);
  add(C(1.3,1.3,10,40),-13,5,-.5);for(let k=0;k<5;k++)add(C(1.42,1.42,.14,40),-13,1.5+k*2,-.5);
  add(C(.6,.6,4),-15,9.6,-.2,0,0,H);
  // main bag filter house
  for(let i=0;i<4;i++){const x=-9+i*2.6;add(B(2.5,4.6,4),x,7.4,0);const h=add(new THREE.ConeGeometry(1.75,2.2,4),x,4,0,Math.PI,Math.PI/4,0);add(B(.5,.5,.5),x,2.65,0);}
  for(const x of [-10.3,-2.8])for(const z of [-1.9,1.9])add(B(.25,5,.25),x,2.5,z);
  add(C(.35,.35,11),-5.1,2.2,2.6,0,0,H);add(B(10.6,.15,4.6),-5.1,9.8,0);
  // stack
  add(C(.9,1.2,26,40),-4,13,-8);for(let k=0;k<6;k++)add(C(1.05,1.05,.18,40),-4,3+k*4,-8);
  // pelletizer and micro-pulverizer
  add(C(.9,.9,5,40),6,2.2,0,0,0,H);add(B(1.2,1,1),9.2,2.2,0);for(const x of [4.2,7.8])add(B(.3,1.6,1.6),x,.8,0);
  add(C(1.1,.6,2.4,32),6,5.4,0);add(C(.3,.3,2),6,3.6,0);
  // silos and packing
  for(let i=0;i<4;i++){const x=40+i*3.6;add(C(1.5,1.5,9,48),x,7,-1);add(new THREE.ConeGeometry(1.5,2,48),x,1.5,-1,Math.PI,0,0);add(new THREE.ConeGeometry(1.55,.8,48),x,11.9,-1);for(const dx of [-1.1,1.1])for(const dz of [-1.1,1.1])add(B(.18,2.5,.18),x+dx,1.25,-1+dz);}
  add(B(14,.2,2),45.4,12.6,-1);
  for(let i=0;i<3;i++)add(B(1.4,1.4,1.4),40+i*2,.7,4);add(B(6,2.6,4),56,1.3,2);
  // pipe rack
  for(let i=0;i<14;i++){const x=-50+i*8;add(B(.22,8,.22),x,4,-5);add(B(.22,8,.22),x,4,-3);add(B(.3,.22,2.4),x,8,-4)}
  [[-4.6,.22],[-4,.3],[-3.4,.18]].forEach(([z,r])=>add(C(r,r,106,20),3,8.3+r,z,0,0,H));
  return g;
}

export function mountHolo(el,opts={}){
  const still=opts.still||matchMedia('(prefers-reduced-motion: reduce)').matches;
  let r;try{r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:!!opts.capture});}catch(e){el.classList.add('nogl');return null}
  const W=()=>el.clientWidth||window.innerWidth,Hh=()=>el.clientHeight||window.innerHeight;
  r.setPixelRatio(Math.min(devicePixelRatio,opts.capture?1:1.75));r.setSize(W(),Hh());r.toneMapping=THREE.NoToneMapping;r.outputColorSpace=THREE.SRGBColorSpace;
  el.appendChild(r.domElement);
  const scene=new THREE.Scene();const bg=new THREE.Color('#0e0f11');scene.background=bg;scene.fog=new THREE.Fog(bg,60,190);
  const cam=new THREE.PerspectiveCamera(opts.fov||38,W()/Hh(),.1,600);

  // plant
  const plant=new THREE.Group();scene.add(plant);
  const reactor=buildReactor(THREE);reactor.setCut(false);reactor.group.position.set(-30,0,0);plant.add(reactor.group);
  const dryer=buildDryer(THREE);dryer.setCut(false);dryer.group.position.set(22,0,0);plant.add(dryer.group);
  const rest=prim();plant.add(rest);
  hologram(plant,CYAN);
  // ember glow in the reactor and dryer firebox
  const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,170,90,1)');g.addColorStop(.35,'rgba(255,120,50,.45)');g.addColorStop(1,'rgba(255,90,30,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
  const embers=[];[[-35.4,3.1,0,3.6],[-32,3.1,0,1.8],[21.4,3,0,4.2]].forEach(([x,y,z,s])=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.45}));sp.position.set(x,y,z);sp.scale.set(s,s*.7,1);scene.add(sp);embers.push(sp)});

  // floor grid and perspective lines
  const gm=new THREE.LineBasicMaterial({color:CYAN,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false});
  const gp=[];const N=60,S=4;for(let i=-N;i<=N;i++){gp.push(i*S,0,-N*S,i*S,0,N*S,-N*S,0,i*S,N*S,0,i*S)}
  const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(gp,3));scene.add(new THREE.LineSegments(gg,gm));
  // plinth outlines under each area
  const pm=new THREE.LineBasicMaterial({color:CYAN,transparent:true,opacity:.22,blending:THREE.AdditiveBlending});
  [[-50,0,18,22],[-30,0,20,8],[-12,0,16,10],[6,0,10,8],[22,0,30,10],[48,0,20,14]].forEach(([x,z,w,d])=>{const b=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,.02,d)),pm);b.position.set(x,.02,z);scene.add(b)});

  // stars
  const sp=[];for(let i=0;i<1800;i++){const t=Math.random()*Math.PI*2,u=Math.random()*.9+.05,R=180+Math.random()*120;sp.push(Math.cos(t)*Math.sin(u*Math.PI/2)*R,Math.cos(u*Math.PI/2)*R*.9+10,Math.sin(t)*Math.sin(u*Math.PI/2)*R)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
  scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:'#c9d3dc',size:1.4,sizeAttenuation:false,transparent:true,opacity:.55,fog:false})));

  // product flow along the pipe rack
  const FN=220,fpos=new Float32Array(FN*3),fseed=[];for(let i=0;i<FN;i++){fseed.push({t:Math.random(),z:-4+(Math.random()-.5)*.6,y:8.6+(Math.random()-.5)*.4})}
  const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fpos,3));
  const flow=new THREE.Points(fg,new THREE.PointsMaterial({color:'#ffb27a',size:2.4,sizeAttenuation:false,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(flow);

  // camera path
  const K=opts.keys||[
    {p:[4,15,60],t:[2,5.5,0]},
    {p:[-52,9,20],t:[-49,3,0]},
    {p:[-24,8,17],t:[-30,3,0]},
    {p:[-10,11,20],t:[-14,5,0]},
    {p:[0,12,20],t:[-5,6,0]},
    {p:[10,6,14],t:[6,2.5,0]},
    {p:[28,9,22],t:[22,3,0]},
    {p:[54,13,24],t:[46,6,-1]},
    {p:[2,34,96],t:[2,4,0]}
  ];
  const pc=new THREE.CatmullRomCurve3(K.map(k=>new THREE.Vector3(...k.p)),false,'centripetal'),tc=new THREE.CatmullRomCurve3(K.map(k=>new THREE.Vector3(...k.t)),false,'centripetal');
  let target=opts.progress||0,prog=target,mx=0,my=0,sx=0,sy=0;
  const tmpP=new THREE.Vector3(),tmpT=new THREE.Vector3();
  function place(p){pc.getPoint(p,tmpP);tc.getPoint(p,tmpT);cam.position.copy(tmpP);cam.position.x+=sx*2.2;cam.position.y+=sy*1.2;cam.lookAt(tmpT)}

  // post
  const comp=new EffectComposer(r);comp.addPass(new RenderPass(scene,cam));
  const bloom=new UnrealBloomPass(new THREE.Vector2(W()/2,Hh()/2),opts.bloom??.55,.35,.18);comp.addPass(bloom);comp.addPass(new OutputPass());
  function size(){const w=W(),h=Hh();r.setSize(w,h);comp.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
  if(!opts.capture){const ro=new ResizeObserver(size);ro.observe(el);addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true})}
  size();
  let vis=true;if(!opts.capture){const io=new IntersectionObserver(es=>vis=es[0].isIntersecting);io.observe(el)}
  const clock=new THREE.Clock();
  function step(dt){
    prog+=(target-prog)*Math.min(1,dt*(still?20:3.2));
    if(!still){sx+=(mx-sx)*Math.min(1,dt*2);sy+=(my-sy)*Math.min(1,dt*2)}
    place(Math.max(0,Math.min(1,prog)));
    if(!still){fseed.forEach((s,i)=>{s.t=(s.t+dt*.03)%1;fpos[i*3]=-50+106*s.t;fpos[i*3+1]=s.y;fpos[i*3+2]=s.z});fg.attributes.position.needsUpdate=true;
      dryer.update(dt,true);const tt=clock.elapsedTime;embers.forEach((e,i)=>e.material.opacity=.42+.12*Math.sin(tt*3+i*2))}
    else{fseed.forEach((s,i)=>{fpos[i*3]=-50+106*s.t;fpos[i*3+1]=s.y;fpos[i*3+2]=s.z});fg.attributes.position.needsUpdate=true}
    comp.render();
  }
  if(opts.capture){step(1);step(1)}
  else{(function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05);if(vis)step(dt)})()}
  return{setProgress:p=>{target=p},snapshot:()=>r.domElement.toDataURL('image/jpeg',.9),stations:K.length};
}
