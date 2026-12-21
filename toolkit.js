/* ProductionGPT shift toolkit: engineering estimates for carbon black plants.
   All maths runs in the browser. Inputs are remembered on this device only. */
(()=>{
const $=id=>document.getElementById(id);
const root=$('toolkit');if(!root)return;
const nf=(v,d=0)=>isFinite(v)?v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):'–';
const pos=(...a)=>a.every(x=>isFinite(x)&&x>0);
const AIR_RHO=1.293, NG_RHO=0.717, LAT=2257, CPW=4.19, CPS=2.1;

/* each tool: id, name, blurb, inputs [id,label,unit,default,step], run(v) -> {out:[[label,value,unit]], note} */
const TOOLS=[
{id:'yield',name:'Yield and oil usage',blurb:'Yield, oil per tonne and carbon efficiency',
 inputs:[['oil','Feedstock fed','kg/h',4200,10],['cb','Carbon black made (dry)','kg/h',2350,10],['oc','Carbon in feedstock','wt %',90,.1],['bc','Carbon in carbon black','wt %',97.5,.1]],
 run:v=>{const ok=pos(v.oil,v.cb);return{out:[
  ['Yield on feedstock',ok?nf(v.cb/v.oil*100,1):'–','%'],
  ['Feedstock per tonne of black',ok?nf(v.oil/v.cb,2):'–','t/t'],
  ['Carbon efficiency',ok&&pos(v.oc,v.bc)?nf(v.cb*v.bc/(v.oil*v.oc)*100,1):'–','%'],
  ['Production',ok?nf(v.cb*24/1000,1):'–','t/day']],
  note:'Use the same period and a dry basis for both flows. Carbon efficiency shows how much of the carbon fed ends up in the product.'}}},
{id:'value',name:'Value of a yield gain',blurb:'Feedstock and money saved per yield point',
 inputs:[['y','Current yield','%',56,.1],['g','Yield gain','points',1,.1],['p','Feedstock price','per tonne',45000,100],['t','Annual output','t/year',100000,1000]],
 run:v=>{const y=v.y/100,g=v.g/100,ok=y>0&&g>=0&&y+g>0;const per=ok?1/y-1/(y+g):NaN;return{out:[
  ['Saving per year',ok?nf(per*v.p*v.t):'–','currency/year'],
  ['Saving per tonne of black',ok?nf(per*v.p):'–','currency/t'],
  ['Feedstock saved',ok?nf(per*v.t):'–','t/year']],
  note:'Same output made at a higher yield needs less feedstock: saving = output × (1/yield − 1/new yield) × price.'}}},
{id:'combustion',name:'Air-to-oil and % combustion',blurb:'Air ratios, excess air and overall combustion',
 inputs:[['air','Process air','Nm³/h',12000,50],['ng','Fuel gas (natural gas)','Nm³/h',600,5],['oil','Feedstock','kg/h',4200,10],['c','Feedstock carbon','wt %',90,.1],['h','Feedstock hydrogen','wt %',7.5,.1],['s','Feedstock sulphur','wt %',1.5,.1],['afs','Stoichiometric air for fuel','Nm³/Nm³',9.52,.01]],
 run:v=>{const so=(v.c*10/12.011+v.h*10/4.032+v.s*10/32.06)*0.022414/0.21;const sf=v.ng*v.afs,stoich=sf+v.oil*so;return{out:[
  ['Overall combustion',pos(v.air,stoich)?nf(v.air/stoich*100,1):'–','% of stoichiometric'],
  ['Air-to-oil ratio',pos(v.air,v.oil)?nf(v.air/v.oil,2):'–','Nm³ air/kg oil'],
  ['Excess air in combustion zone',pos(v.air,sf)?nf((v.air/sf-1)*100,0):'–','% over fuel stoichiometric'],
  ['Stoichiometric air for feedstock',pos(so)?nf(so,2):'–','Nm³/kg']],
  note:'Stoichiometric air is worked out from the feedstock analysis (C, H and S). Raising overall combustion usually raises surface area and lowers yield. Check against your licensor\u2019s definitions before comparing plants.'}}},
{id:'quench',name:'Quench water estimate',blurb:'Water needed to cool the smoke to a target',
 inputs:[['air','Process air','Nm³/h',12000,50],['ng','Fuel gas','Nm³/h',600,5],['oil','Feedstock','kg/h',4200,10],['t1','Gas temperature before quench','°C',1500,10],['t2','Target temperature after quench','°C',800,10],['tw','Quench water temperature','°C',30,1],['cp','Mean gas heat capacity','kJ/kg·K',1.35,.01]],
 run:v=>{const mg=v.air*AIR_RHO+v.ng*NG_RHO+v.oil;const q=mg*v.cp*(v.t1-v.t2);const per=CPW*(100-v.tw)+LAT+CPS*(v.t2-100);const w=q/per;const ok=pos(mg,v.cp,per)&&v.t1>v.t2&&v.t2>100;return{out:[
  ['Quench water',ok?nf(w,0):'–','kg/h'],
  ['Quench water',ok?nf(w/1000,2):'–','m³/h'],
  ['Water per kg feedstock',ok&&v.oil>0?nf(w/v.oil,2):'–','kg/kg'],
  ['Heat removed',ok?nf(q/3600/1000,2):'–','MW']],
  note:'Energy balance: the smoke\u2019s sensible heat heats, evaporates and superheats the water. A first estimate only; real quench also depends on atomisation, residence time and heat losses.'}}},
{id:'energy',name:'Energy per tonne',blurb:'Feedstock, fuel and power intensity',
 inputs:[['cb','Carbon black made (dry)','kg/h',2350,10],['oil','Feedstock','kg/h',4200,10],['lo','Feedstock heating value (LHV)','MJ/kg',39.5,.1],['ng','Fuel gas','Nm³/h',600,5],['lg','Fuel gas heating value (LHV)','MJ/Nm³',35.8,.1],['kw','Average electrical load','kW',1800,10]],
 run:v=>{const t=v.cb/1000;const eo=v.oil*v.lo/1000,ef=v.ng*v.lg/1000,ee=v.kw*3.6/1000;const ok=t>0;return{out:[
  ['Total energy input',ok?nf((eo+ef+ee)/t,1):'–','GJ/t'],
  ['Feedstock energy',ok?nf(eo/t,1):'–','GJ/t'],
  ['Fuel gas',ok?nf(v.ng/t,0):'–','Nm³/t'],
  ['Electricity',ok?nf(v.kw/t,0):'–','kWh/t']],
  note:'Inputs only, before any credit for tail gas or steam exported. Useful for tracking month on month and for CO\u2082 discussions.'}}},
{id:'dryer',name:'Pelletizer and dryer load',blurb:'Pellet water, evaporation and dryer heat',
 inputs:[['cb','Carbon black (dry)','kg/h',2350,10],['w1','Wet pellet moisture','% wet basis',45,.5],['w2','Product moisture','% wet basis',0.5,.1],['ti','Wet pellet temperature','°C',60,1],['to','Product outlet temperature','°C',200,1],['eff','Dryer thermal efficiency','%',55,1]],
 run:v=>{const a=v.w1/100,b=v.w2/100;const ok=v.cb>0&&a>0&&a<1&&b>=0&&b<a&&v.eff>0;const win=v.cb*a/(1-a),ev=v.cb*(a/(1-a)-b/(1-b));const duty=(ev*(CPW*(100-v.ti)+LAT)+v.cb*0.8*(v.to-v.ti))/3600;return{out:[
  ['Water to evaporate',ok?nf(ev,0):'–','kg/h'],
  ['Pelletizer water',ok?nf(win,0):'–','kg/h'],
  ['Dryer heat duty',ok?nf(duty,0):'–','kW'],
  ['Heat to supply',ok?nf(duty/(v.eff/100)*3.6/1000,2):'–','GJ/h']],
  note:'Evaporation from a moisture balance; duty adds heating of the dry black (cp ≈ 0.8 kJ/kg·K). Wetter pellets mean more water to drive off and a hotter, harder-working dryer.'}}},
{id:'blend',name:'Feedstock blend',blurb:'SG, BMCI and sulphur of a two-tank blend',
 inputs:[['va','Tank A share','% by volume',60,1],['sa','Tank A specific gravity','SG',1.08,.001],['ba','Tank A BMCI','',125,1],['xa','Tank A sulphur','wt %',1.2,.05],['sb','Tank B specific gravity','SG',1.04,.001],['bb','Tank B BMCI','',110,1],['xb','Tank B sulphur','wt %',2.5,.05]],
 run:v=>{const a=v.va/100,b=1-a;const ok=a>=0&&a<=1&&pos(v.sa,v.sb);const ma=a*v.sa,mb=b*v.sb;return{out:[
  ['Blend BMCI',ok?nf(a*v.ba+b*v.bb,0):'–','approx.'],
  ['Blend specific gravity',ok?nf(ma+mb,3):'–','SG'],
  ['Blend sulphur',ok?nf((ma*v.xa+mb*v.xb)/(ma+mb),2):'–','wt %'],
  ['Tank A share by mass',ok?nf(ma/(ma+mb)*100,1):'–','%']],
  note:'SG blends by volume and sulphur by mass. BMCI is shown as a volume average, a common approximation; confirm with a lab test on the blend.'}}},
{id:'bmci',name:'Feedstock BMCI',blurb:'Aromaticity from boiling point and SG',
 inputs:[['bp','Mean average boiling point','°C',420,1],['sg','Specific gravity at 60/60 °F','SG',1.08,.001]],
 run:v=>{const K=v.bp+273.15;return{out:[['BMCI',pos(K,v.sg)?nf(48640/K+473.7*v.sg-456.8,0):'–','']],
  note:'BMCI = 48,640 / K + 473.7 × SG − 456.8, with K the boiling point in kelvin. Higher BMCI means a more aromatic feedstock and usually better yield.'}}},
{id:'convert',name:'Unit converter',blurb:'Temperature, pressure, flow and energy',custom:true}
];

/* unit converter data */
const CONV={
 'Temperature':{units:['°C','°F','K'],temp:true},
 'Pressure':{units:{'bar':1e5,'kPa':1e3,'mbar':100,'psi':6894.757,'kg/cm²':98066.5,'atm':101325,'mmH₂O':9.80665,'mmHg':133.322}},
 'Mass flow':{units:{'kg/h':1,'t/h':1000,'t/day':1000/24,'t/month (30 d)':1000/720,'lb/h':0.45359237}},
 'Air flow':{units:{'Nm³/h':1,'kg/h (air)':1/AIR_RHO,'SCFM (60 °F)':60/37.326,'Nm³/min':60}},
 'Energy':{units:{'GJ':1,'MWh':3.6,'Gcal':4.1868,'MMBtu':1.055056,'kWh':0.0036}}
};
const toC=(x,u)=>u==='°C'?x:u==='°F'?(x-32)/1.8:x-273.15, fromC=(c,u)=>u==='°C'?c:u==='°F'?c*1.8+32:c+273.15;

const store={get(k){try{return JSON.parse(localStorage.getItem('pgpt.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('pgpt.'+k,JSON.stringify(v))}catch(e){}}};

/* layout */
root.innerHTML=`<nav class="tk-list" aria-label="Tools">${TOOLS.map((t,i)=>`<button type="button" class="tk-tab" data-id="${t.id}" aria-pressed="false"><b>${t.name}</b><span>${t.blurb}</span></button>`).join('')}</nav>
<div class="tk-panel panel" id="tkPanel" aria-live="polite"></div>`;
const panel=$('tkPanel');let cur=null;

function render(id){
  const t=TOOLS.find(x=>x.id===id)||TOOLS[0];cur=t.id;store.set('last',t.id);
  root.querySelectorAll('.tk-tab').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===t.id));
  if(t.custom){renderConv();return}
  const saved=store.get('tool.'+t.id)||{};
  panel.innerHTML=`<div class="tk-head"><div><h3>${t.name}</h3><p>${t.blurb}</p></div><div class="tk-act"><button type="button" class="chip" data-a="reset">Reset example</button><button type="button" class="chip" data-a="copy">Copy results</button></div></div>
  <div class="tk-body"><form class="tk-in" onsubmit="return false">${t.inputs.map(([k,l,u,d,s])=>`<label><span>${l}</span><span class="tk-field"><input type="number" inputmode="decimal" step="${s}" id="tk_${k}" value="${saved[k]??d}"><em>${u}</em></span></label>`).join('')}</form>
  <div class="tk-out" id="tkOut"></div></div><p class="tk-note" id="tkNote"></p>`;
  const calc=()=>{const v={},sv={};t.inputs.forEach(([k])=>{const el=$('tk_'+k);v[k]=parseFloat(el.value);sv[k]=el.value});store.set('tool.'+t.id,sv);
    const r=t.run(v);$('tkOut').innerHTML=r.out.map(([l,val,u],i)=>`<div class="tk-r${i?'':' main'}"><span>${l}</span><b>${val}</b><em>${u}</em></div>`).join('');$('tkNote').textContent=r.note;panel._res=r;};
  panel.querySelector('.tk-in').addEventListener('input',calc);calc();
  panel.querySelector('[data-a=reset]').addEventListener('click',()=>{t.inputs.forEach(([k,,,d])=>$('tk_'+k).value=d);calc()});
  panel.querySelector('[data-a=copy]').addEventListener('click',e=>{const r=panel._res;const txt=t.name+'\n'+t.inputs.map(([k,l,u])=>`${l}: ${$('tk_'+k).value} ${u}`).join('\n')+'\n---\n'+r.out.map(([l,v,u])=>`${l}: ${v} ${u}`).join('\n')+'\n(ProductionGPT estimate)';
    const done=ok=>{e.target.textContent=ok?'Copied':'Copy failed';setTimeout(()=>e.target.textContent='Copy results',1500)};
    if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>done(true),()=>done(false));else done(false)});
}
function renderConv(){
  const s=store.get('conv')||{cat:'Pressure',val:'1',from:'bar'};
  panel.innerHTML=`<div class="tk-head"><div><h3>Unit converter</h3><p>Plant units, converted both ways</p></div></div>
  <div class="tk-conv"><div class="tk-cats" role="group" aria-label="Quantity">${Object.keys(CONV).map(c=>`<button type="button" class="chip" data-c="${c}" aria-pressed="${c===s.cat}">${c}</button>`).join('')}</div>
  <div class="tk-in tk-cin"><label><span>Value</span><span class="tk-field"><input type="number" inputmode="decimal" id="cv_val" value="${s.val}"></span></label>
  <label><span>From</span><select id="cv_from"></select></label></div><div class="tk-out tk-cout" id="cvOut"></div></div>
  <p class="tk-note">Air flow uses normal conditions of 0 °C and 1 atm (air density 1.293 kg/Nm³); SCFM is at 60 °F and 14.696 psia.</p>`;
  let cat=CONV[s.cat]?s.cat:'Pressure';
  const fill=keep=>{const u=CONV[cat].temp?CONV[cat].units:Object.keys(CONV[cat].units);const sel=$('cv_from');sel.innerHTML=u.map(x=>`<option>${x}</option>`).join('');sel.value=keep&&u.includes(keep)?keep:u[0];};
  const go=()=>{const x=parseFloat($('cv_val').value),from=$('cv_from').value,C=CONV[cat];store.set('conv',{cat,val:$('cv_val').value,from});
    let rows;if(C.temp){const c=toC(x,from);rows=C.units.map(u=>[u,nf(fromC(c,u),u==='K'?2:1)])}else{const base=x*C.units[from];rows=Object.entries(C.units).map(([u,f])=>{const r=base/f;return[u,nf(r,Math.abs(r)>=1000?0:Math.abs(r)>=10?2:4)]})}
    $('cvOut').innerHTML=rows.map(([u,v])=>`<div class="tk-r${u===from?' main':''}"><span>${u}</span><b>${isFinite(x)?v:'–'}</b></div>`).join('')};
  fill(s.from);go();
  panel.querySelector('.tk-cats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;panel.querySelectorAll('.tk-cats .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));fill();go()});
  $('cv_val').addEventListener('input',go);$('cv_from').addEventListener('change',go);
}
root.querySelector('.tk-list').addEventListener('click',e=>{const b=e.target.closest('.tk-tab');if(!b)return;render(b.dataset.id);history.replaceState(null,'','#tool-'+b.dataset.id);if(matchMedia('(max-width:900px)').matches)panel.scrollIntoView({block:'start',behavior:'smooth'})});
window.openTool=id=>{render(id);document.getElementById('calc').scrollIntoView({behavior:'smooth'})};
const h=location.hash.match(/^#tool-(\w+)/);render(h?h[1]:(store.get('last')||'yield'));
if(h)setTimeout(()=>document.getElementById('calc').scrollIntoView(),300);
})();
