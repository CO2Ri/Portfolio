import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {buildReactor,buildDryer} from './models.js?v=20261221c';

const stage=document.getElementById('viewer');
if(stage){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const list=document.getElementById('parts'),desc=document.getElementById('partDesc'),cutBtn=document.getElementById('cutBtn'),resetBtn=document.getElementById('resetBtn'),tabs=document.querySelectorAll('[data-model]');
  let r;
  try{r=new THREE.WebGLRenderer({antialias:true});}catch(e){stage.insertAdjacentHTML('beforeend','<p class="vfail">The 3D viewer needs WebGL, which is turned off in this browser. The equipment images below show the same models.</p>');}
  if(r){
    const coarse=matchMedia('(pointer: coarse)').matches;
    r.setPixelRatio(Math.min(devicePixelRatio,coarse?1.5:1.75));r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.outputColorSpace=THREE.SRGBColorSpace;
    stage.prepend(r.domElement);
    const scene=new THREE.Scene();scene.background=new THREE.Color('#101215');scene.fog=new THREE.Fog('#101215',40,110);
    scene.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;
    scene.add(new THREE.HemisphereLight('#dfe9ff','#16191d',.55));
    const sun=new THREE.DirectionalLight('#ffffff',2.3);sun.position.set(10,18,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});sun.shadow.bias=-.0003;scene.add(sun);
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:'#16191d',roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
    const grid=new THREE.GridHelper(120,60,'#30363e','#23282e');grid.position.y=.01;scene.add(grid);
    const rim=new THREE.DirectionalLight('#a9bccb',.9);rim.position.set(-12,6,-10);scene.add(rim);
    const models={reactor:buildReactor(THREE),dryer:buildDryer(THREE)};
    Object.values(models).forEach(m=>{m.group.visible=false;scene.add(m.group)});
    const views={reactor:{pos:[-5,8.5,21],t:[0,3,0]},dryer:{pos:[-7,8,23],t:[1.5,2.4,0]}};
    const cam=new THREE.PerspectiveCamera(33,1,.1,300);
    const ctl=new OrbitControls(cam,r.domElement);
    Object.assign(ctl,{enableDamping:true,dampingFactor:.14,rotateSpeed:coarse?1.15:.95,zoomSpeed:coarse?2.2:3.2,panSpeed:1,screenSpacePanning:true,zoomToCursor:true,maxPolarAngle:Math.PI*.48,minDistance:5,maxDistance:45,enablePan:true});
    ctl.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};
    r.domElement.style.touchAction='none';
    let fly=null;const ease=t=>1-Math.pow(1-t,3);
    function flyTo(pos,tgt,ms=650){if(still){cam.position.copy(pos);ctl.target.copy(tgt);return}fly={p0:cam.position.clone(),t0:ctl.target.clone(),p1:pos.clone(),t1:tgt.clone(),s:performance.now(),ms}}
    ctl.addEventListener('start',()=>{fly=null;stage.classList.add('grab');hint.classList.add('gone')});
    ctl.addEventListener('end',()=>stage.classList.remove('grab'));
    const hint=document.createElement('div');hint.className='vtip';hint.innerHTML=coarse?'<b>Drag</b> to rotate <span></span> <b>Pinch</b> to zoom <span></span> <b>Two fingers</b> to move':'<b>Drag</b> to rotate <span></span> <b>Scroll</b> or <b>+ / −</b> to zoom <span></span> <b>Double-click</b> to focus';stage.appendChild(hint);
    const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
    r.domElement.addEventListener('dblclick',e=>{const b=r.domElement.getBoundingClientRect();ndc.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(ndc,cam);
      const hit=ray.intersectObject(models[cur].group,true).find(h=>h.object.visible);if(!hit)return;
      const d=cam.position.clone().sub(ctl.target);const len=Math.max(ctl.minDistance+1,d.length()*.7);flyTo(hit.point.clone().add(d.setLength(len)),hit.point)});
    let cur='reactor',cut=false,sel=-1,pins=[];
    const layer=document.createElement('div');layer.className='pins';stage.appendChild(layer);
    function pick(i,go){sel=i;const h=models[cur].hotspots[i];
      if(go){const t=new THREE.Vector3(...h.p),d=cam.position.clone().sub(ctl.target);flyTo(t.clone().add(d.setLength(Math.min(d.length(),12))),t)}
      list.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-current',k===i));
      pins.forEach((p,k)=>p.classList.toggle('on',k===i));
      desc.innerHTML=`<h4>${i+1}. ${h.t}</h4><p>${h.d}</p>`;}
    function load(name){cur=name;Object.entries(models).forEach(([k,m])=>m.group.visible=k===name);
      fly=null;const v=views[name];cam.position.set(...v.pos);ctl.target.set(...v.t);ctl.update();r.shadowMap.needsUpdate=true;
      cut=false;models[name].setCut(false);cutBtn.setAttribute('aria-pressed','false');cutBtn.textContent=name==='reactor'?'Show cutaway':'Show inside the firebox';
      tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.model===name));
      const hs=models[name].hotspots;
      list.innerHTML=hs.map((h,i)=>`<li><button type="button" data-i="${i}"><b>${i+1}</b>${h.t}</button></li>`).join('');
      layer.innerHTML=hs.map((h,i)=>`<button type="button" class="pin" data-i="${i}" aria-label="${h.t}">${i+1}</button>`).join('');
      pins=[...layer.children];pick(0);}
    list.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i,true)});
    layer.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i,true)});
    tabs.forEach(t=>t.addEventListener('click',()=>load(t.dataset.model)));
    cutBtn.addEventListener('click',()=>{cut=!cut;models[cur].setCut(cut);cutBtn.setAttribute('aria-pressed',cut);r.shadowMap.needsUpdate=true});
    resetBtn.addEventListener('click',()=>{const v=views[cur];flyTo(new THREE.Vector3(...v.pos),new THREE.Vector3(...v.t))});
    const zb=document.createElement('div');zb.className='vzoom';zb.innerHTML='<button type="button" data-z="0.55" aria-label="Zoom in">+</button><button type="button" data-z="1.8" aria-label="Zoom out">&minus;</button>';stage.appendChild(zb);
    zb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;hint.classList.add('gone');
      const d=cam.position.clone().sub(ctl.target);const L=Math.min(ctl.maxDistance,Math.max(ctl.minDistance,d.length()*+b.dataset.z));
      flyTo(ctl.target.clone().add(d.setLength(L)),ctl.target.clone(),280)});
    stage.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='='){zb.children[0].click();e.preventDefault()}if(e.key==='-'){zb.children[1].click();e.preventDefault()}});
    let W=1,H=1;const size=()=>{const w=W=stage.clientWidth,h=H=stage.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};
    const ro=new ResizeObserver(size);ro.observe(stage);size();
    let vis=true;const io=new IntersectionObserver(es=>vis=es[0].isIntersecting);io.observe(stage);
    const v3=new THREE.Vector3(),clock=new THREE.Clock();let sf=0;
    load('reactor');
    (function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.05);if(!vis)return;
      if(fly){const k=Math.min(1,(performance.now()-fly.s)/fly.ms),e=ease(k);cam.position.lerpVectors(fly.p0,fly.p1,e);ctl.target.lerpVectors(fly.t0,fly.t1,e);if(k>=1)fly=null}
      ctl.update();if(models.dryer.update){models.dryer.update(dt,cur==='dryer'&&!still);if(cur==='dryer'&&!still&&(++sf%20===0))r.shadowMap.needsUpdate=true}
      r.render(scene,cam);
      const w=W,h=H;
      models[cur].hotspots.forEach((hs,i)=>{v3.set(...hs.p).project(cam);const p=pins[i];if(!p)return;
        const off=v3.z>1;p.style.display=off?'none':'grid';p.style.transform=`translate(${(v3.x*.5+.5)*w-14}px,${(-v3.y*.5+.5)*h-14}px)`;});
    })();
  }
}
