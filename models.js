// Detailed equipment models for the Field Guide (three.js r160).
// Shared by the live viewer and the offline renderer.

function mats(THREE){
  const M=(c,m,r,extra={})=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,...extra});
  return{
    shell:M('#c3c8cf',.55,.42),
    shellDark:M('#9aa1aa',.6,.38),
    flange:M('#7d848e',.75,.3),
    bolt:M('#5c636c',.8,.35),
    frame:M('#3b4149',.4,.55),
    rail:M('#e3a817',.2,.45),
    grating:M('#6d737b',.6,.5),
    concrete:M('#b9bcc0',0,.95),
    refractory:M('#b8673f',0,.85),
    refractoryHot:M('#d9894f',0,.7,{emissive:'#ff7a2a',emissiveIntensity:.55}),
    flame:new THREE.MeshBasicMaterial({color:'#ffb35c',transparent:true,opacity:.75}),
    insul:M('#d9dcdf',.05,.8),
    gear:M('#4a5058',.8,.32),
    motor:M('#2e4a7d',.35,.45),
    valve:M('#c8102e',.25,.45),
    glass:M('#9fb4c8',.1,.2,{transparent:true,opacity:.28,depthWrite:false}),
    paint:M('#dde0e4',.25,.55)
  };
}

function helpers(THREE,g){
  const add=(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,parent=g)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m};
  const H=Math.PI/2;
  const cylX=(r,len,mat,x,y=0,z=0,seg=56,parent=g,open=false,ts=0,tl=Math.PI*2)=>add(new THREE.CylinderGeometry(r,r,len,seg,1,open,ts,tl),mat,x,y,z,0,0,H,parent);
  const coneX=(r1,r2,len,mat,x,y=0,z=0,parent=g)=>add(new THREE.CylinderGeometry(r2,r1,len,56),mat,x,y,z,0,0,H,parent);
  const box=(w,h,d,mat,x,y,z,parent=g)=>add(new THREE.BoxGeometry(w,h,d),mat,x,y,z,0,0,0,parent);
  // bolted flange ring around X axis
  const flangeX=(r,x,M,y=0,z=0,parent=g,n=24)=>{
    cylX(r+.14,.12,M.flange,x,y,z,64,parent);
    const bg=new THREE.CylinderGeometry(.028,.028,.2,8);
    const inst=new THREE.InstancedMesh(bg,M.bolt,n);const o=new THREE.Object3D();
    for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.position.set(x,y+Math.sin(a)*(r+.08),z+Math.cos(a)*(r+.08));o.rotation.set(0,0,H);o.updateMatrix();inst.setMatrixAt(i,o.matrix)}
    inst.castShadow=true;parent.add(inst);
  };
  const flangeY=(r,y,M,x=0,z=0,parent=g,n=12)=>{
    add(new THREE.CylinderGeometry(r+.1,r+.1,.08,40),M.flange,x,y,z,0,0,0,parent);
  };
  const rail=(x1,z1,x2,z2,y,M,parent=g)=>{
    const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1),gg=new THREE.Group();gg.position.set((x1+x2)/2,y,(z1+z2)/2);gg.rotation.y=-a;parent.add(gg);
    add(new THREE.CylinderGeometry(.03,.03,len,10),M.rail,0,1.05,0,0,0,H,gg);
    add(new THREE.CylinderGeometry(.025,.025,len,10),M.rail,0,.55,0,0,0,H,gg);
    add(new THREE.BoxGeometry(len,.1,.012),M.rail,0,.05,0,0,0,0,gg);
    const n=Math.max(1,Math.round(len/1.4));for(let i=0;i<=n;i++)add(new THREE.CylinderGeometry(.03,.03,1.05,10),M.rail,-len/2+i*len/n,.53,0,0,0,0,gg);
  };
  return{add,cylX,coneX,box,flangeX,flangeY,rail,H};
}

export function buildReactor(THREE){
  const M=mats(THREE),g=new THREE.Group();const {add,cylX,coneX,box,flangeX,flangeY,rail,H}=helpers(THREE,g);
  const y=3.1;const full=[],cut=[];
  const shell=(r,len,x,mat=M.shell)=>{full.push(cylX(r,len,mat,x,y));const c=cylX(r,len,mat,x,y,0,56,g,true,Math.PI*.525,Math.PI*1.45);c.material=mat.clone();c.material.side=THREE.DoubleSide;cut.push(c);
    const ref=cylX(r*.74,len,M.refractory,x,y,0,56,g,true,Math.PI*.525,Math.PI*1.45);ref.material=M.refractory.clone();ref.material.side=THREE.DoubleSide;cut.push(ref);};
  // combustion chamber
  shell(1.25,3.2,-5.4);
  const head=add(new THREE.SphereGeometry(1.25,48,24,0,Math.PI*2,0,Math.PI/2),M.shell,-7,y,0,0,0,H);head.scale.y=.45;
  flangeX(1.25,-6.95,M,y);flangeX(1.25,-3.85,M,y);
  // burner at front head
  cylX(.22,.9,M.flange,-7.85,y);flangeX(.2,-8.2,M,y,0,g,8);cylX(.08,1.2,M.shellDark,-8.5,y+.35);
  // tangential/axial air inlet
  add(new THREE.CylinderGeometry(.58,.58,2.2,40),M.shellDark,-5.6,y+2.2,0);flangeY(.58,y+1.2,M,-5.6);flangeY(.58,y+3.3,M,-5.6);
  // view port / flame scanner
  add(new THREE.CylinderGeometry(.09,.09,.35,16),M.flange,-4.6,y+.9,.9,0,0,-.8);
  // converging cone, choke, diverging cone
  coneX(1.25,.48,1.3,M.shell,-3.1,y);
  cylX(.48,.9,M.shellDark,-2,y);flangeX(.48,-2.45,M,y,0,g,16);flangeX(.48,-1.55,M,y,0,g,16);
  // oil lances around the choke
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2,cy=Math.sin(a),cz=Math.cos(a);const L=add(new THREE.CylinderGeometry(.05,.05,1.1,12),M.flange,-2,y+cy*1.0,cz*1.0,a,0,0);
    add(new THREE.CylinderGeometry(.11,.11,.12,16),M.bolt,-2,y+cy*1.5,cz*1.5,a,0,0);add(new THREE.BoxGeometry(.16,.16,.16),M.valve,-2,y+cy*1.68,cz*1.68,a,0,0);}
  coneX(.48,.9,1,M.shell,-1.05,y);
  // reaction section in three spools
  shell(.9,2.4,.85);shell(.9,2.4,3.3);shell(.9,2.4,5.75);
  for(const x of [-.4,2.1,4.55,7]) flangeX(.9,x,M,y);
  // quench lances on top
  const qx=[1.2,3.3,5.4];
  qx.forEach((x,i)=>{add(new THREE.CylinderGeometry(.05,.05,1.3,12),M.flange,x,y+1.45,0);add(new THREE.CylinderGeometry(.12,.12,.1,16),M.bolt,x,y+1.05,0);
    add(new THREE.BoxGeometry(.22,.22,.22),M.valve,x,y+2.05,0);add(new THREE.TorusGeometry(.16,.025,8,24),M.valve,x,y+2.3,0,H,0,0);
    add(new THREE.CylinderGeometry(.035,.035,1.4,10),M.flange,x,y+2.05,-.75,H,0,0);});
  // water header for quench
  cylX(.06,6,M.flange,3.3,y+2.05,-1.45);
  // thermocouple nozzles
  for(const x of [-4.6,0,2.6,6.2]){add(new THREE.CylinderGeometry(.05,.05,.55,10),M.bolt,x,y-.55,(x<-3?1.2:.85)+.1,-1.1,0,0)}
  // outlet to air preheater
  cylX(.9,.8,M.shellDark,7.6,y);flangeX(.9,8,M,y);
  // flame and hot zone inside (cutaway only)
  const flame=add(new THREE.ConeGeometry(.55,3.4,32,1,true),M.flame,-4.9,y,0,0,0,H);flame.castShadow=false;cut.push(flame);
  const hot=cylX(.62,.9,M.refractoryHot,-2,y,0,40,g,true);hot.material=M.refractoryHot.clone();hot.material.side=THREE.DoubleSide;cut.push(hot);
  // saddles, frame, concrete
  for(const x of [-6.2,-4.2,0,3.3,6.6]){box(.35,1.6,2.4,M.frame,x,1.25,0);box(.5,.45,2.8,M.concrete,x,.22,0);
    const sad=add(new THREE.CylinderGeometry(x<-3?1.32:.98,x<-3?1.32:.98,.3,40,1,false,Math.PI*.5,Math.PI),M.frame,x,y,0,0,0,H);}
  box(14.2,.25,.25,M.frame,.2,2.05,-1.1);box(14.2,.25,.25,M.frame,.2,2.05,1.1);
  // operating platform along the combustion side
  box(5.2,.1,1.4,M.grating,-5.2,y+1.45,2.15);for(const x of [-7.6,-2.8])box(.14,y+1.45,.14,M.frame,x,(y+1.45)/2,2.8);
  rail(-7.8,2.85,-2.6,2.85,y+1.5,M);
  // ladder
  for(const z of [2.25,2.75])box(.06,y+1.5,.06,M.rail,-2.5,(y+1.5)/2,z);
  for(let i=1;i<10;i++)add(new THREE.CylinderGeometry(.02,.02,.5,8),M.rail,-2.5,i*(y+1.4)/10,2.5,H,0,0);
  const setCut=v=>{full.forEach(m=>m.visible=!v);cut.forEach(m=>m.visible=v)};setCut(false);
  const hotspots=[
    {t:"Combustion chamber",p:[-5.4,y+1.3,.6],d:"Natural gas or oil burns with preheated process air. The chamber is refractory-lined and makes the high-temperature gas stream the reaction needs."},
    {t:"Process air inlet",p:[-5.6,y+3.4,0],d:"Preheated air from the air preheater enters here. Hotter air means less fuel is burned, which helps yield and energy cost."},
    {t:"Burner",p:[-8.3,y+.3,0],d:"Supplies the fuel for the combustion zone. Flame stability matters for grade consistency."},
    {t:"Choke and oil lances",p:[-2,y+1.75,0],d:"The gas accelerates through the narrow choke. Feedstock is sprayed in through radial lances, where atomisation and penetration set particle size and its spread."},
    {t:"Reaction section",p:[3.3,y+1,.5],d:"The oil cracks into carbon. Primary particles form and fuse into aggregates in a fraction of a second. Bolted spools allow the length to change between grades."},
    {t:"Quench lances",p:[3.3,y+2.4,0],d:"Water sprays stop the reaction. Choosing which lance is active sets residence time, and so surface area, porosity and yield."},
    {t:"Thermocouples",p:[2.6,y-.9,1.1],d:"Skin and process temperatures warn of refractory damage, hot spots and coke build-up."},
    {t:"Outlet to air preheater",p:[8,y+1,0],d:"Quenched smoke leaves for the air preheater, where its heat is recovered into the process air."}
  ];
  return{group:g,hotspots,setCut,center:[0,y,0],radius:10};
}

export function buildDryer(THREE){
  const M=mats(THREE),g=new THREE.Group();const {add,cylX,coneX,box,flangeX,rail,H}=helpers(THREE,g);
  const y=3,len=13,tilt=-.025;
  const drum=new THREE.Group();drum.position.set(0,y,0);drum.rotation.z=tilt;g.add(drum);
  const rot=new THREE.Group();drum.add(rot);
  cylX(1.2,len,M.shell,0,0,0,64,rot);
  for(let i=-6;i<=6;i++)cylX(1.215,.05,M.shellDark,i,0,0,64,rot);
  // riding rings
  for(const x of [-5,4.9]){cylX(1.42,.4,M.flange,x,0,0,72,rot);cylX(1.27,.5,M.shellDark,x,0,0,64,rot);}
  // girth gear with teeth
  const gx=3.8;cylX(1.55,.26,M.gear,gx,0,0,96,rot);
  const N=90,tooth=new THREE.BoxGeometry(.26,.1,.07),inst=new THREE.InstancedMesh(tooth,M.gear,N),o=new THREE.Object3D();
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2;o.position.set(gx,Math.sin(a)*1.6,Math.cos(a)*1.6);o.rotation.set(a,0,0);o.updateMatrix();inst.setMatrixAt(i,o.matrix)}inst.castShadow=true;rot.add(inst);
  // firebox jacket around the middle
  const clad=new THREE.MeshStandardMaterial({color:'#aeb4bc',metalness:.55,roughness:.45});
  const jacketFull=new THREE.Group();g.add(jacketFull);box(6.2,3,3,clad,-.6,y,0,jacketFull);for(let i=0;i<=10;i++){box(.06,3.02,3.06,M.shellDark,-3.7+i*.62,y,0,jacketFull)}box(6.4,.2,3.2,M.frame,-.6,y+1.6,0,jacketFull);
  for(const x of [-3.5,2.3])for(const z of [-1.3,1.3])box(.2,y-1.5,.2,M.frame,x,(y-1.5)/2,z);
  const jacketGlass=box(6.2,3,3,M.glass,-.6,y,0);jacketGlass.castShadow=false;
  const glow=cylX(1.24,6,M.refractoryHot,-.6,0,0,48,drum);glow.material=M.refractoryHot.clone();glow.material.transparent=true;glow.material.opacity=.0;
  for(const x of [-2.8,-.6,1.6])add(new THREE.CylinderGeometry(.14,.14,.6,16),M.flange,x,y-.8,1.8,H,0,0);
  for(const x of [-2.8,-.6,1.6])add(new THREE.BoxGeometry(.3,.3,.3),M.valve,x,y-.8,2.15);
  add(new THREE.CylinderGeometry(.4,.45,3,32),M.shellDark,-2.4,y+3.1,0);
  // feed end hood with chute and purge duct
  box(1.3,3.2,3,M.paint,-7.3,y,0);add(new THREE.CylinderGeometry(.35,.35,2.2,24),M.shellDark,-7.3,y+2.6,.6);
  add(new THREE.CylinderGeometry(.5,.5,2.6,32),M.shellDark,-7.3,y+2.9,-.6);add(new THREE.CylinderGeometry(.5,.5,2.4,32),M.shellDark,-8.4,y+4.2,-.6,0,0,H);
  // discharge hood and conveyor
  box(1.3,3.6,3,M.paint,7.2,y-.2,0);add(new THREE.CylinderGeometry(.45,.45,1.4,24),M.shellDark,7.2,1.2,0);
  cylX(.35,6,M.shellDark,10,.7,0);box(.8,.8,.7,M.motor,13.3,.7,0);
  // trunnion assemblies
  for(const x of [-5,4.9]){for(const z of [-1.1,1.1]){const r=cylX(.42,.5,M.flange,x,y-1.62,z);
      box(.25,.5,.35,M.frame,x-.45,y-1.75,z);box(.25,.5,.35,M.frame,x+.45,y-1.75,z);cylX(.07,1.2,M.bolt,x,y-1.62,z);}
    box(2.2,.3,3.4,M.frame,x,y-2.1,0);box(2.4,y-2.25,3.6,M.concrete,x,(y-2.25)/2,0);}
  // thrust roller
  add(new THREE.CylinderGeometry(.32,.32,.3,24),M.flange,4.4,y-1.2,.95,0,0,0);box(.4,.6,.4,M.frame,4.4,y-1.65,.95);
  // drive: pinion, gearbox, coupling, motor
  const pz=2.05,py=y-.6;cylX(.36,.32,M.gear,gx,py,pz);const pin=new THREE.InstancedMesh(new THREE.BoxGeometry(.3,.08,.06),M.gear,18);
  for(let i=0;i<18;i++){const a=i/18*Math.PI*2;o.position.set(gx,py+Math.sin(a)*.4,pz+Math.cos(a)*.4);o.rotation.set(a,0,0);o.updateMatrix();pin.setMatrixAt(i,o.matrix)}g.add(pin);
  cylX(.09,1.4,M.bolt,gx+.6,py,pz);box(1.1,1,1,M.motor,gx+1.6,py,pz);cylX(.18,.3,M.flange,gx+2.3,py,pz);
  const mot=cylX(.42,1.2,M.motor,gx+3.1,py,pz);for(let i=0;i<8;i++)cylX(.45,.04,M.motor,gx+2.6+i*.14,py,pz);
  box(3.6,.3,1.3,M.frame,gx+1.8,py-.7,pz);box(3.8,py-.85,1.5,M.concrete,gx+1.8,(py-.85)/2,pz);
  // platform and handrail along the drive side
  box(6,.1,1.2,M.grating,0,y+1.95,-2.3);for(const x of [-2.8,2.8])box(.14,y+1.95,.14,M.frame,x,(y+1.95)/2,-2.8);rail(-3,-2.9,3,-2.9,y+2,M);
  let cutOn=false;const setCut=v=>{cutOn=v;jacketFull.visible=!v;jacketGlass.visible=v;glow.material.opacity=v?.9:0;};setCut(false);
  const update=(dt,on)=>{if(on)rot.rotation.x+=dt*.35;};
  const hotspots=[
    {t:"Rotating drum",p:[-5.9,y+1.3,0],d:"Wet pellets tumble through the slightly inclined drum as the water is driven off. Product temperature must stay controlled to avoid smouldering and property shifts."},
    {t:"Firebox (jacket)",p:[-.6,y+1.75,1.2],d:"Tail gas is burned around the drum to heat it indirectly. Firing rate sets drying capacity and product temperature."},
    {t:"Tail gas burners",p:[-.6,y-.8,2.3],d:"Low-calorific tail gas from the main filter is the usual fuel. Air-to-gas ratio decides whether the stack runs clean."},
    {t:"Purge gas duct",p:[-8,y+4.3,-.6],d:"Removes water vapour and fines from inside the drum to a vent filter. Loss of purge flow means the dryer cannot be fired."},
    {t:"Riding rings and trunnions",p:[-5,y-1.6,1.5],d:"Steel tyres carry the drum on trunnion rollers. Lubrication, alignment and roller skew drive power draw and wear."},
    {t:"Girth gear and drive",p:[gx,y+1.7,0],d:"A pinion, gearbox and motor turn the drum. Rising amps in one direction usually point to a mechanical cause here or at the rollers."},
    {t:"Thrust roller",p:[4.4,y-1.1,1.3],d:"Limits the drum's axial float on its incline. Heavy contact can raise amps and wear the ring edge."},
    {t:"Discharge to screening",p:[8.6,1.5,0],d:"Dried pellets drop to conveyors, screens and magnets on their way to storage."}
  ];
  return{group:g,hotspots,setCut,update,center:[0,y,0],radius:10};
}
