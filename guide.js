{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ref=n=>`<sup class="ref"><a href="#ref${n}">${n}</a></sup>`;

/* ---------- references ---------- */
const REFS=[
 "ASTM D1765, Standard Classification System for Carbon Blacks Used in Rubber Products. ASTM International.",
 "ASTM D1510, Standard Test Method for Carbon Black: Iodine Adsorption Number.",
 "ASTM D2414, Standard Test Method for Carbon Black: Oil Absorption Number (OAN).",
 "ASTM D3493, Standard Test Method for Carbon Black: Oil Absorption Number of Compressed Sample (COAN).",
 "ASTM D6556, Standard Test Method for Carbon Black: Total and External Surface Area by Nitrogen Adsorption.",
 "ASTM D3265, Standard Test Method for Carbon Black: Tint Strength.",
 "ASTM D1513, Standard Test Method for Carbon Black, Pelleted: Pour Density.",
 "ASTM D5230, Standard Test Method for Carbon Black: Automated Individual Pellet Crush Strength.",
 "ASTM D1508, Standard Test Method for Carbon Black, Pelleted: Fines Content.",
 "ASTM D1514, Standard Test Method for Carbon Black: Sieve Residue.",
 "ASTM D1509, Standard Test Methods for Carbon Black: Heating Loss.",
 "ASTM D1618, Standard Test Method for Carbon Black Extractables: Transmittance of Toluene Extract.",
 "ASTM D1506, Standard Test Methods for Carbon Black: Ash Content.",
 "Donnet, J.-B., Bansal, R. C. and Wang, M.-J. (eds.), Carbon Black: Science and Technology, 2nd ed. Marcel Dekker, New York, 1993.",
 "International Carbon Black Association (ICBA), Carbon Black User's Guide: Safety, Health and Environmental Information.",
 "Ullmann's Encyclopedia of Industrial Chemistry, \u201cCarbon Black\u201d. Wiley-VCH.",
 "Kirk-Othmer Encyclopedia of Chemical Technology, \u201cCarbon Black\u201d. Wiley.",
 "Smith, H. M., Correlation Index to Aid in Interpreting Crude-Oil Analyses. U.S. Bureau of Mines Technical Paper 610, 1940."
];
const NEWS=[
 ["Oct 2026","Birla Carbon: circular material at industrial scale","Its 2026 sustainability report says tyre-derived Continua SCM is now produced at industrial scale in Europe and Asia.","Circularity","https://www.specialchem.com/coatings/news/birla-carbon-2026-sustainability-report-highlights-ratings-and-progress-on-circular-materials"],
 ["Sep 2026","Birla Carbon raises Asia specialty prices","Price increase of up to 15 % on specialty materials in Asia from 1 October.","Markets","https://www.pv-magazine-india.com/press-releases/birla-carbon-announces-asia-price-increase-for-specialty-materials-products/"],
 ["Aug 2026","Epsilon Carbon commissions 300,000 TPA specialty carbon plant","New Vijayanagar, Karnataka site with advanced process controls doubles its specialty capacity.","Capacity","https://www.indianchemicalnews.com/chemical/epsilon-carbon-commissions-300000-tpa-specialty-carbon-plant-in-karnataka-31466"],
 ["Aug 2026","Carbon black market forecast to end 2026 strongly","S&P Global reports prices moving with carbon black oil and the crude complex.","Markets","https://www.spglobal.com/energy/en/news-research/latest-news/chemicals/081026-carbon-black-market-players-forecast-strong-end-of-2026-despite-ongoing-challenges"],
 ["2026","PCBL Chemical approved for acetylene black project","Government approval for a \u20b9329 crore plant making a conductive additive for lithium-ion cells.","Battery materials","https://www.sahi.com/news/pcbl-chemical-gets-green-light-for-329-crore-acetylene-black-project-229-PE1_CORP"],
 ["Jul 2026","Tyre-to-tyre circularity project in Europe","Pirelli, Pyrum, Synthos and BASF are putting upgraded recovered carbon black back into new tyres.","Circularity","https://www.specialchem.com/polymer-additives/news/recovered-carbon-black-and-pyrolysis-oil-basf-and-partners-advance-tire-circularity"],
 ["Jun 2026","Orion CEO on EU carbon trading","Argues the EU ETS overlooks carbon black chemistry and risks moving emissions to Asia.","Regulation","https://www.european-rubber-journal.com/article/2099280/orion-chief-warns-eu-carbon-policy-risks-shifting-jobs-emissions-to-asia"],
 ["Feb 2026","Himadri commissions 70,000 MTPA specialty line","Total carbon black capacity at its Hooghly operations reaches 250,000 MTPA.","Capacity","https://www.chemanalyst.com/NewsAndDeals/NewsDetails/himadri-speciality-chemical-commissions-70000-mtpa-carbon-black-41260"],
 ["Jan 2026","Cabot and PowerCo sign battery materials supply agreement","Multi-year supply of conductive carbons for EV battery electrodes.","Battery materials","https://cabotog.gcs-web.com/node/26546"]
];
$('refList').innerHTML=REFS.map((r,i)=>`<li id="ref${i+1}">${esc(r)}</li>`).join('')+[].map((n,i)=>`<li id="ref${REFS.length+i+1}">${esc(n[1])}. ${esc(n[0])}. <a href="${n[4]}" target="_blank" rel="noopener">Source</a></li>`).join('');

/* ---------- process ---------- */
const ST=[
 {n:"Feedstock",what:"Heavy, highly aromatic oil is the raw material. It is stored hot, filtered and preheated so it atomises well at the reactor nozzles.",kv:[["Typical sources","FCC decant oil, coal tar distillates, ethylene cracker tar"],["Key quality","Aromaticity (BMCI), sulfur, alkali metals, asphaltenes"],["Handling","Heated storage, strainers, preheat for viscosity"]],lev:["Higher aromaticity usually improves yield","Sodium and potassium in the oil lower structure","Oil temperature sets viscosity and atomisation"],watch:["Strainer differential pressure and pump discharge","Oil temperature at the lances","Quality changes between tanks"],r:[14,16]},
 {n:"Reactor",what:"Fuel burns with preheated air to form a very hot gas stream. Feedstock sprayed in at the choke cracks into carbon; primary particles form and fuse into aggregates in a fraction of a second.",kv:[["Reaction temperature","Roughly 1,200 to 1,900 °C, by grade"],["Sets","Particle size, size spread and structure"],["Typical yield","Roughly 40 to 65 % on feedstock for rubber grades, lower for high-surface-area grades"]],lev:["Air-to-oil ratio, the main surface area lever","Potassium additive for structure","Lance type, size and position for mixing"],watch:["Coke and grit from poor atomisation or impingement","Refractory hot spots and skin temperatures","Stable air, fuel and oil flows"],r:[14,16]},
 {n:"Quench",what:"Water sprays stop the reaction. Which lance is active sets residence time. Too early leaves extractables on the surface; too late oxidises the black, adding porosity but burning yield.",kv:[["Medium","Water through atomising lances"],["Sets","Residence time"],["Affects","NSA, porosity, toluene discoloration, yield"]],lev:["Active quench position","Water flow and atomisation","Secondary quench to protect downstream units"],watch:["Smoke temperature after the quench","Lance condition and water quality","New quench position after grade changes"],r:[14]},
 {n:"Air preheater",what:"The hot smoke heats the incoming process air. Hotter air means less fuel is burned to reach reaction temperature, which helps both yield and energy use.",kv:[["Duty","Recovers heat from smoke into process air"],["Benefit","Lower fuel use, higher yield"],["Limits","Inlet smoke temperature, material limits"]],lev:["Preheat air temperature","Inlet smoke temperature control"],watch:["Fouling that slowly lowers air temperature","Tube leaks that send air into the smoke","Temperatures during start-up and ramp-down"],r:[16]},
 {n:"Main bag filter",what:"Fabric filters separate the black from the tail gas. The tail gas, rich in CO and hydrogen, is a low-calorific fuel for the dryer, boilers or power generation.",kv:[["Separates","Fluffy black from tail gas"],["Tail gas use","Dryer firing, steam, power"],["Key limits","Above acid dew point, below bag temperature limit"]],lev:["Pulse cleaning pressure and sequence","Inlet gas temperature"],watch:["Differential pressure trend","Stack opacity, a sign of a torn bag","Condensation that blinds bags or corrodes the housing"],r:[15,16]},
 {n:"Pelletizer",what:"Fluffy black is too dusty to ship. In a wet pin pelletizer it is mixed with water and usually a binder to form beads that handle and convey cleanly.",kv:[["Equipment","Wet pin mixer"],["Water","Wet beads carry around half their weight as water"],["Controls","Water ratio, binder, rotor speed"]],lev:["Water-to-black ratio","Binder type and dose","Pin condition and speed"],watch:["Pellet hardness and fines","Wet, muddy beads from excess water","Weak, dusty beads from too little"],r:[14]},
 {n:"Rotary dryer",what:"A rotating drum, usually heated by burning tail gas, drives the water from the beads. Product temperature must be controlled: overheated black can smoulder and its properties can shift.",kv:[["Heating","Tail gas burned in a firebox around the drum"],["Target","Heating loss within customer spec, often below about 1.5 %"],["Critical rule","Never stop a hot drum"]],lev:["Firing rate and product temperature","Purge gas flow","Throughput and drum fill"],watch:["Drive amps, rollers, trunnions and girth gear","Black smoke at the stack","Product temperature excursions"],r:[11,14]},
 {n:"Storage and packing",what:"Dried beads are screened, pass magnets that catch tramp metal, and go to silos, then out as bags, bulk bags or bulk. Every transfer adds attrition.",kv:[["Equipment","Screens, magnets, elevators, silos, packers"],["Quality focus","Fines, grit, metal, pour density"],["Good practice","Gentle handling, first-in first-out"]],lev:["Screen and magnet maintenance","Drop heights and conveying speed","Silo inventory"],watch:["Fines rising between packing and customer","Metal pickup from worn equipment","Pour density, which sets bag filling"],r:[7,9,10]}
];
let cur=0;
function drawPFD(){const box=$('pfd').parentElement,w=box.clientWidth||900,cols=w<620?2:4,VW=cols===4?960:520,BW=cols===4?196:220,BH=70,M=10,gap=(VW-2*M-cols*BW)/(cols-1),rowH=cols===4?150:112,top=cols===4?46:16,rows=Math.ceil(ST.length/cols),VH=top+(rows-1)*rowH+BH+(cols===4?50:16);
 const SUB=["Aromatic oil, preheated","Fuel, air, potassium","Water stops the reaction","Heats the process air","Black out, tail gas out","Water and binder","Fired with tail gas","Screen, magnet, silo"];
 const pos=ST.map((_,i)=>{const r=Math.floor(i/cols);let c=i%cols;if(r%2)c=cols-1-c;return{x:M+c*(BW+gap),y:top+r*rowH}});
 let s='<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';
 for(let i=0;i<ST.length-1;i++){const p=pos[i],q=pos[i+1];
  if(p.y===q.y){const ltr=q.x>p.x;const x1=ltr?p.x+BW:p.x,x2=ltr?q.x-2:q.x+BW+2;s+=`<line class="arrow" x1="${x1}" y1="${p.y+BH/2}" x2="${x2}" y2="${p.y+BH/2}" marker-end="url(#ah)" style="color:var(--mute)"/>`}
  else s+=`<line class="arrow" x1="${p.x+BW/2}" y1="${p.y+BH}" x2="${q.x+BW/2}" y2="${q.y-2}" marker-end="url(#ah)" style="color:var(--mute)"/>`;}
 if(cols===4){const a=pos[3],r=pos[1],f=pos[4],d=pos[6];
  s+=`<path class="arrow" d="M${a.x+BW/2} ${a.y} V${a.y-24} H${r.x+BW/2} V${r.y-2}" marker-end="url(#ah)" style="color:var(--accent)"/><text class="lbl" x="${(a.x+r.x+BW)/2}" y="${a.y-30}" text-anchor="middle">Hot process air back to the reactor</text>`;
  s+=`<path class="arrow gas" d="M${f.x+BW/2} ${f.y+BH} V${f.y+BH+24} H${d.x+BW/2} V${d.y+BH+2}" marker-end="url(#ah)" style="color:var(--red)"/><text class="lbl" x="${(f.x+d.x+BW)/2}" y="${f.y+BH+42}" text-anchor="middle">Tail gas fuels the dryer, boiler or power</text>`;}
 ST.forEach((st,i)=>{const p=pos[i];s+=`<g class="blk${i===cur?' on':''}" data-i="${i}" tabindex="0" role="button" aria-label="${st.n}"><rect x="${p.x}" y="${p.y}" width="${BW}" height="${BH}" rx="10"/><text class="num" x="${p.x+14}" y="${p.y+22}">${String(i+1).padStart(2,'0')}</text><text x="${p.x+14}" y="${p.y+43}">${st.n}</text><text class="sub" x="${p.x+14}" y="${p.y+60}">${SUB[i]}</text></g>`});
 const svg=$('pfd');svg.setAttribute('viewBox',`0 0 ${VW} ${VH}`);svg.innerHTML=s;}
let _pw=0;addEventListener('resize',()=>{const w=$('pfd').parentElement.clientWidth;if((w<620)!==(_pw<620)){_pw=w;drawPFD()}});_pw=$('pfd').parentElement.clientWidth;
function showSt(i){cur=(i+ST.length)%ST.length;const s=ST[cur];drawPFD();
 $('stat').innerHTML=`<div><h3>${cur+1}. ${s.n}</h3><p>${s.what}${s.r.map(ref).join('')}</p><h4>Levers that matter</h4><ul>${s.lev.map(x=>`<li>${x}</li>`).join('')}</ul><h4>What to watch</h4><ul>${s.watch.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pnav"><button class="btn" data-go="-1">Previous unit</button><button class="btn red" data-go="1">Next unit</button></div></div><dl class="kv">${s.kv.map(k=>`<div><dt>${k[0]}</dt><dd>${k[1]}</dd></div>`).join('')}</dl>`;}
$('pfd').addEventListener('click',e=>{const g=e.target.closest('[data-i]');if(g)showSt(+g.dataset.i)});
$('pfd').addEventListener('keydown',e=>{const g=e.target.closest('[data-i]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showSt(+g.dataset.i);$('pfd').querySelector(`[data-i="${cur}"]`).focus()}});
$('stat').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)showSt(cur+ +b.dataset.go)});
showSt(0);

/* ---------- tests ---------- */
const TESTS=[
 ["Iodine adsorption number","D1510",2,"g/kg","Fast indicator of surface area. Can read low when the surface carries extractables or is oxidised.","Air-to-oil ratio, quench position"],
 ["Nitrogen surface area (NSA)","D6556",5,"m\u00b2/g","Total surface area, including pores.","Air-to-oil ratio, porosity from a late quench"],
 ["External surface area (STSA)","D6556",5,"m\u00b2/g","Surface area outside fine pores: the part rubber actually contacts.","Air-to-oil ratio, oil atomisation and mixing"],
 ["Oil absorption number (OAN)","D2414",3,"mL/100 g","Structure: how branched the aggregates are.","Potassium addition, feedstock alkali, reactor design"],
 ["Compressed OAN (COAN)","D3493",4,"mL/100 g","Structure that survives mixing forces.","As OAN, plus aggregate strength"],
 ["Tint strength","D3265",6,"% of reference","Fineness and the spread of aggregate sizes.","Air-to-oil ratio, mixing at the lances"],
 ["Toluene discoloration","D1618",12,"% transmittance","Extractable material left on the black.","Quench position, reaction temperature"],
 ["Heating loss","D1509",11,"%","Moisture content.","Dryer firing, product temperature, storage"],
 ["Ash content","D1506",13,"%","Inorganic matter.","Feedstock ash, quench and pelletizer water quality"],
 ["Sieve residue (grit)","D1514",10,"mg/kg","Coke and foreign particles that cause defects in rubber.","Atomisation, coke build-up, refractory, screens, magnets"],
 ["Pour density","D1513",7,"kg/m\u00b3","Bulk density of pellets.","Pelletizing, structure"],
 ["Individual pellet hardness","D5230",8,"gf","Strength of single pellets in handling.","Binder, bead moisture, drying"],
 ["Fines content","D1508",9,"%","Dust in pelleted black.","Pellet strength, pelletizer, conveying and attrition"]
];
$('testRows').innerHTML=TESTS.map(t=>`<tr><td>${t[0]}</td><td>ASTM ${t[1]}${ref(t[2])}</td><td>${t[3]}</td><td>${t[4]}</td><td>${t[5]}</td></tr>`).join('');

/* ---------- cause and effect ---------- */
const MX=[
 ["Air-to-oil ratio","u","n","d","u","The main surface area lever: more of the oil burns to heat the reactor."],
 ["Potassium addition","n","d","n","n","Alkali ions reduce aggregate branching. Small changes in dose go a long way."],
 ["Feedstock alkali (Na, K)","n","d","n","n","Acts like potassium addition. Check it when OAN drifts after a tank change."],
 ["Quench moved downstream","u","n","d","n","Mostly raises NSA through surface oxidation; STSA changes less. Toluene discoloration improves."],
 ["Process air preheat temperature","n","n","u","n","Less fuel is burned to reach reaction temperature."],
 ["Feedstock aromaticity (BMCI)","n","u","u","n","More aromatic oil converts to carbon more efficiently; structure tends to rise slightly."]
];
const SYM={u:'<span class="u" aria-label="increases">↑</span>',d:'<span class="d" aria-label="decreases">↓</span>',n:'<span class="n" aria-label="little or no direct effect">–</span>'};
$('mxRows').innerHTML=MX.map(m=>`<tr><td><b>${m[0]}</b></td><td>${SYM[m[1]]}</td><td>${SYM[m[2]]}</td><td>${SYM[m[3]]}</td><td>${SYM[m[4]]}</td><td>${m[5]}</td></tr>`).join('');

/* ---------- grades ---------- */
const GR=[["N110",145,113],["N115",160,113],["N121",121,132],["N134",142,127],["N220",121,114],["N231",121,92],["N234",120,125],["N299",108,124],["N326",82,72],["N330",82,102],["N339",90,120],["N347",90,124],["N351",68,120],["N358",84,150],["N375",90,114],["N539",43,111],["N550",43,121],["N650",36,122],["N660",36,90],["N683",35,133],["N762",27,65],["N772",30,65],["N774",29,72],["N787",30,80]];
const SER={"1":["#f1f2f3","N100 series","Very high abrasion treads"],"2":["#8fa6c9","N200 series","Passenger and truck treads"],"3":["#ff7a2f","N300 series","Treads and general reinforcement"],"5":["#7ee08a","N500 series","Inner liners, sidewalls, extrusion"],"6":["#e8d264","N600 series","Carcass, inner liners, moulded goods"],"7":["#c39bff","N700 series","Mechanical rubber goods, hoses, seals"]};
const vis={};Object.keys(SER).forEach(k=>vis[k]=true);let sel="N330";
$('legend').innerHTML=Object.entries(SER).map(([k,s])=>`<button class="chip" data-k="${k}" aria-pressed="true"><i style="background:${s[0]}"></i>${s[1]}</button>`).join('');
$('legend').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;vis[b.dataset.k]=!vis[b.dataset.k];b.setAttribute('aria-pressed',vis[b.dataset.k]);drawG()});
const svg=$('gchart');
function drawG(){const W=Math.max(320,svg.clientWidth||700),H=Math.round(W*(W>700?.42:.64)),L=46,R=14,T=12,B=40;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const x=v=>L+(v-20)/(170-20)*(W-L-R),y=v=>H-B-(v-55)/(160-55)*(H-T-B);let o='';
 for(let v=40;v<=160;v+=20)o+=`<line x1="${x(v)}" x2="${x(v)}" y1="${T}" y2="${H-B}" stroke="currentColor" opacity=".1"/><text x="${x(v)}" y="${H-B+16}" text-anchor="middle">${v}</text>`;
 for(let v=60;v<=160;v+=20)o+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".1"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
 o+=`<text x="${(W+L)/2}" y="${H-4}" text-anchor="middle">Iodine number, g/kg</text><text transform="translate(12 ${(H-B)/2}) rotate(-90)" text-anchor="middle">OAN, mL/100 g</text>`;
 const small=W<560;
 GR.forEach(g=>{const k=g[0][1];if(!vis[k])return;const on=g[0]===sel;o+=`<g class="pt" data-g="${g[0]}" tabindex="0" role="button" aria-label="${g[0]}: iodine ${g[1]}, OAN ${g[2]}"><circle cx="${x(g[1])}" cy="${y(g[2])}" r="${on?9:6}" fill="${SER[k][0]}" stroke="${on?'#fff':'#0e0f11'}" stroke-width="2"/>${!small||on?`<text class="lab" x="${x(g[1])+10}" y="${y(g[2])-8}">${g[0]}</text>`:''}</g>`});
 svg.innerHTML=o;}
svg.style.color='var(--ink)';
function selG(n,scroll){sel=n;drawG();$('gRows').querySelectorAll('tr').forEach(t=>t.classList.toggle('on',t.dataset.g===n));if(scroll){const r=$('gRows').querySelector(`[data-g="${n}"]`);r&&r.scrollIntoView({block:'nearest'})}}
$('gRows').innerHTML=GR.map(g=>`<tr data-g="${g[0]}" tabindex="0"><td><b>${g[0]}</b></td><td>${g[1]}</td><td>${g[2]}</td><td>${SER[g[0][1]][2]}</td></tr>`).join('');
$('gRows').addEventListener('click',e=>{const t=e.target.closest('tr');if(t)selG(t.dataset.g)});
$('gRows').addEventListener('keydown',e=>{const t=e.target.closest('tr');if(t&&e.key==='Enter')selG(t.dataset.g)});
svg.addEventListener('click',e=>{const p=e.target.closest('[data-g]');if(p)selG(p.dataset.g,true)});
svg.addEventListener('keydown',e=>{const p=e.target.closest('[data-g]');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();selG(p.dataset.g,true)}});
const gro=new ResizeObserver(drawG);gro.observe(svg);selG(sel);

/* ---------- troubleshooting ---------- */
const TR=[
 ["Reactor","OAN (structure) drifting",0,["Potassium additive flow or solution strength changed","Alkali content of the feedstock changed","Unstable air-to-oil ratio or atomisation"],["Trend potassium flow and check solution strength","Compare feedstock tank analyses","Check lance pressures and condition"]],
 ["Reactor","Surface area (iodine) too high",0,["Oil flow dropped at constant air, often a partly blocked lance or strainer","Quench further downstream than intended","Wrong air-to-oil setpoint for the grade"],["Compare oil flow with lance pressure","Confirm the active quench position","Check the ratio against the recipe"]],
 ["Reactor","Yield has dropped",0,["Lower preheat air temperature from a fouled air preheater","Quench too late, burning formed black","Less aromatic feedstock","Poor atomisation"],["Check the preheat temperature trend","Verify the quench position","Review feedstock BMCI","Inspect the oil lances"]],
 ["Reactor","Grit (sieve residue) increasing",0,["Coke from oil impinging on refractory","Worn or dribbling lances","Heavy, asphaltene-rich feedstock"],["Inspect lances and spray pattern","Check refractory condition at the next opportunity","Review feedstock quality","Check screens and magnets downstream"]],
 ["Feedstock","Feedstock flow fluctuating",0,["Choked strainer","Pump problem","Partly blocked lance","Oil temperature, and so viscosity, swinging"],["Hold the control valve steady in manual if your procedure allows","Compare header pressure with valve opening: falling pressure points to the pump or strainer, rising pressure to the lances","Check oil temperature"]],
 ["Filter","Main filter differential pressure rising",0,["Low pulse air pressure or failed pulse valves","Bags blinded by condensation","Higher dust loading"],["Check pulse pressure and the valve sequence","Check inlet temperature against the dew point","Inspect for wet or caked bags when possible"]],
 ["Filter","Bags or housing corroding",0,["Gas falling below the acid dew point so condensate forms"],["Check inlet gas temperature first","Look for cold spots and damaged insulation","Check for air in-leakage cooling the gas"]],
 ["Dryer","Black smoke at the dryer stack",0,["Incomplete combustion: too little air for the fuel","Unstable flame during cold start-up","A crack in the drum shell letting black into the flue gas"],["Check the air-to-fuel ratio","Check burner atomisation during start-up","Inspect the shell for cracks"]],
 ["Dryer","Dryer drive amps high",0,["Mechanical drag at trunnion rollers, riding rings, thrust roller or girth gear","Build-up inside the drum"],["Listen for abnormal noise","Check roller lubrication, alignment and skew","Check girth gear and pinion contact"]],
 ["Dryer","Product fire in the dryer",1,["Product overheated or held too long at high temperature"],["Follow your site emergency procedure","Cut heat input and stop air entering the drum","Keep the drum rotating: do not stop a hot dryer","Do not open up until it is safe and cooled"]],
 ["Conveying","Screw conveyor amps high and steady",0,["Silo full and backing up into the screw","Hard, lumpy or wet product","Mechanical drag such as a bearing or bent flight"],["Check the silo level first","Check product from the dryer","Check the non-drive end and listen for rubbing"]],
 ["Conveying","Screw amps spiked, then stayed low",0,["Coupling, shear pin or shaft failure","Screw turning but not conveying"],["Isolate before inspecting","Confirm the non-drive end is turning","Compare inlet and discharge temperatures"]],
 ["Quality","Fines low at packing, high at the customer",0,["Weak pellets: high attrition or low crush strength","Binder dose or bead moisture off target"],["Test pellet hardness and attrition, not only fines","Review binder dosing and bead moisture","Check drop heights and conveying"]],
 ["Quality","Metal in packed product but not at the dryer",0,["Wear in screws, elevators or silos after the dryer","Magnets not working or not cleaned"],["Inspect conveyors and elevator buckets","Check magnet strength and cleaning records","Inspect silo internals for corrosion"]],
 ["Quality","Bulk bags heaping at the top",0,["Low pour density: the bag fills before reaching weight"],["Check pour density first","Then check pellet size distribution"]],
 ["Safety","Entry into a combustor or vessel",1,["Connected headers may carry CO-rich gas from operating units"],["Positive isolation with blinds or seals, not a closed valve alone","Purge and ventilate","Gas test for CO, oxygen and flammables","Permit and confined-space entry procedure"]]
];
const AREAS=["All",...new Set(TR.map(t=>t[0]))];let ta="All";
$('tf').innerHTML=AREAS.map(a=>`<button class="chip" data-a="${a}" aria-pressed="${a==='All'}">${a}</button>`).join('');
$('tlist').innerHTML=TR.map((t,i)=>`<details class="ti" id="t${i}"><summary><span class="area">${t[0]}</span><span class="sym">${t[1]}${t[2]?'<span class="crit">Safety-critical</span>':''}</span></summary><div class="body"><div><h5>Likely causes</h5><ul>${t[3].map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h5>First checks</h5><ul>${t[4].map(x=>`<li>${x}</li>`).join('')}</ul></div></div></details>`).join('');
function tfil(){const q=$('tq').value.trim().toLowerCase();let n=0;TR.forEach((t,i)=>{const h=(t.join(' ')).toLowerCase();const ok=(ta==='All'||t[0]===ta)&&(!q||q.split(/\s+/).every(w=>h.includes(w)));$('t'+i).hidden=!ok;if(ok)n++});$('tnone').hidden=n>0}
$('tf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ta=b.dataset.a;$('tf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));tfil()});
$('tq').addEventListener('input',tfil);

/* ---------- calculators ---------- */
const f=(v,d=0)=>isFinite(v)?v.toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d}):'–';


/* ---------- glossary ---------- */
const GL=[["Aggregate","Primary particles fused together in the reactor; the real unit of carbon black."],["Primary particle","The smallest roughly spherical unit, tens of nanometres across."],["Structure","How branched the aggregates are, measured by OAN."],["OAN","Oil absorption number, ASTM D2414."],["COAN","Compressed OAN, ASTM D3493: structure after crushing."],["Iodine number","Iodine adsorption, ASTM D1510: a fast surface area indicator."],["NSA","Nitrogen surface area including pores, ASTM D6556."],["STSA","External surface area excluding fine pores, ASTM D6556."],["Tint strength","Darkening power in a white paste, ASTM D3265."],["Toluene discoloration","Extractables test, ASTM D1618."],["Pour density","Bulk density of pellets, ASTM D1513."],["Fines","Dust in pelleted black, ASTM D1508."],["Grit","Sieve residue, ASTM D1514, often coke."],["Heating loss","Moisture, ASTM D1509."],["BMCI","Bureau of Mines Correlation Index: feedstock aromaticity."],["CBFS","Carbon black feedstock oil."],["Air-to-oil ratio","Process air per unit of feedstock; the main surface area lever."],["Choke","Narrow reactor throat where the gas speeds up and oil is injected."],["Quench","Water injection that stops the reaction."],["Air preheater","Exchanger that heats process air with hot smoke."],["Tail gas","CO- and hydrogen-rich off-gas used as fuel."],["Pin mixer","The usual wet pelletizer."],["Binder","Pelletizing additive that strengthens beads."],["Riding ring","Steel tyre that carries a rotary drum on trunnion rollers."],["Girth gear","Ring gear on the dryer drum, driven by a pinion."],["Thrust roller","Roller that limits a drum's axial movement."],["rCB","Recovered carbon black from pyrolysis of end-of-life tyres."],["Specialty black","Grades for plastics, coatings, inks, cables and batteries."]];
function gl(){const q=$('gq').value.trim().toLowerCase();$('gl').innerHTML=GL.filter(g=>!q||(g[0]+' '+g[1]).toLowerCase().includes(q)).map(g=>`<div><dt>${g[0]}</dt><dd>${g[1]}</dd></div>`).join('')||'<p class="mute">No term matches.</p>'}
$('gq').addEventListener('input',gl);gl();

/* ---------- search ---------- */
const DOCS=[];
ST.forEach((s,i)=>DOCS.push({k:"Process",t:s.n,s:s.what,h:"#process",go:()=>showSt(i),x:[s.n,s.n,s.what,...s.lev,...s.watch,...s.kv.flat()].join(' ')}));
TESTS.forEach(t=>DOCS.push({k:"Test method",t:t[0]+" (ASTM "+t[1]+")",s:t[4]+" Influenced by: "+t[5].toLowerCase()+".",h:"#tests",x:t.join(' ')+' '+t[0]}));
MX.forEach(m=>DOCS.push({k:"Cause and effect",t:m[0],s:m[5],h:"#effects",x:m[0]+' '+m[0]+' '+m[5]+' effect raise increase'}));
TR.forEach((t,i)=>DOCS.push({k:"Troubleshooting",t:t[1],s:"Likely causes: "+t[3].join('; ')+".",h:"#t"+i,go:()=>{ta='All';$('tq').value='';$('tf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.a==='All'));tfil();$('t'+i).open=true},x:[t[1],t[1],t[0],...t[3],...t[4]].join(' ')}));
Object.entries(SER).forEach(([k,s])=>DOCS.push({k:"Grades",t:s[1],s:s[2]+": "+GR.filter(g=>g[0][1]===k).map(g=>g[0]).join(', ')+".",h:"#grades",go:()=>selG(GR.find(g=>g[0][1]===k)[0],true),x:s[1]+' grade '+s[2]+' '+GR.filter(g=>g[0][1]===k).map(g=>g[0]).join(' ')}));
GL.forEach(g=>DOCS.push({k:"Glossary",t:g[0],s:g[1],h:"#glossary",x:g[0]+' '+g[0]+' '+g[1]}));
DOCS.push({k:"Shift toolkit",t:"Yield and oil usage",s:"Yield on feedstock, oil per tonne and carbon efficiency.",h:"#calc",go:()=>window.openTool&&openTool("yield"),x:"yield oil consumption tonne carbon efficiency production calculator tool"},{k:"Shift toolkit",t:"Value of a yield gain",s:"Feedstock and money saved per yield point.",h:"#calc",go:()=>window.openTool&&openTool("value"),x:"yield saving value money cost price calculator tool"},{k:"Shift toolkit",t:"Air-to-oil ratio and % combustion",s:"Air-to-oil ratio, excess air and overall combustion from the feedstock analysis.",h:"#calc",go:()=>window.openTool&&openTool("combustion"),x:"air oil ratio combustion excess air stoichiometric k factor calculator tool"},{k:"Shift toolkit",t:"Quench water estimate",s:"Water needed to cool the smoke to a target temperature.",h:"#calc",go:()=>window.openTool&&openTool("quench"),x:"quench water temperature cooling smoke calculator tool"},{k:"Shift toolkit",t:"Energy per tonne",s:"Feedstock, fuel gas and power intensity per tonne of black.",h:"#calc",go:()=>window.openTool&&openTool("energy"),x:"energy gj tonne fuel gas power electricity kwh co2 intensity calculator tool"},{k:"Shift toolkit",t:"Pelletizer and dryer load",s:"Pellet water, evaporation and dryer heat duty.",h:"#calc",go:()=>window.openTool&&openTool("dryer"),x:"dryer pelletizer pellet moisture water evaporation heat duty calculator tool"},{k:"Shift toolkit",t:"Feedstock blend",s:"SG, BMCI and sulphur of a two-tank blend.",h:"#calc",go:()=>window.openTool&&openTool("blend"),x:"blend feedstock tank sg sulphur sulfur bmci calculator tool"},{k:"Shift toolkit",t:"Feedstock BMCI calculator",s:"BMCI from boiling point and specific gravity.",h:"#calc",go:()=>window.openTool&&openTool("bmci"),x:"bmci aromaticity boiling specific gravity feedstock calculator tool"},{k:"Shift toolkit",t:"Unit converter",s:"Temperature, pressure, flow, air flow and energy units.",h:"#calc",go:()=>window.openTool&&openTool("convert"),x:"unit convert conversion bar psi kpa temperature nm3 scfm gcal mmbtu calculator tool"});
const STOP=new Set("the a an is are my why what how does do of to in on for and or with it at be can i we our you your from this that when which should".split(' '));
const SYN={structure:"oan",dbp:"oan",surface:"iodine nsa stsa",area:"iodine",smoke:"black stack",amp:"amps",current:"amps",dust:"fines",metal:"magnet",grit:"sieve coke",coke:"grit",dp:"differential filter",oil:"feedstock",potassium:"oan",drum:"dryer",conveyor:"screw",liner:"inner n500",tread:"treads",carcass:"carcass",aromatic:"bmci",moisture:"heating loss",isolation:"entry",efficiency:"yield"};
const tok=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w&&!STOP.has(w)).map(w=>w.length>4?w.replace(/(ing|ed|es|s)$/,''):w);
DOCS.forEach(d=>{d.tt=tok(d.t);d.xx=tok(d.x)});
function search(q){const ws=tok(q),ex=ws.map(w=>[w,1]);q.toLowerCase().split(/\W+/).forEach(w=>{if(SYN[w])tok(SYN[w]).forEach(s=>ex.push([s,.5]))});
 const sc=DOCS.map(d=>{let s=0;ex.forEach(([w,wt])=>{if(d.tt.includes(w))s+=3*wt;else if(d.xx.includes(w))s+=wt;else if(w.length>4&&d.xx.some(x=>x.startsWith(w.slice(0,5))))s+=.4*wt});return{d,s}}).filter(r=>r.s>=1.5).sort((a,b)=>b.s-a.s).slice(0,5);
 const box=$('results');
 if(!q.trim()){box.innerHTML='';return}
 if(!sc.length){box.innerHTML='<p style="color:var(--on-dark-mute);margin:0">Nothing in the guide matches that yet. Try a property (OAN, iodine), a unit (dryer, filter) or a symptom (high amps, black smoke).</p>';return}
 box.innerHTML=sc.map(({d},i)=>`<a class="res" href="${d.h}" data-r="${i}"><small>${d.k}</small><b>${esc(d.t)}</b><span>${esc(d.s)}</span></a>`).join('');
 box.querySelectorAll('[data-r]').forEach(a=>a.addEventListener('click',()=>{const g=sc[+a.dataset.r].d.go;if(g)g()}));}
$('searchForm').addEventListener('submit',e=>{e.preventDefault();search($('q').value)});
$('q').addEventListener('input',()=>{if($('q').value.trim().length>2)search($('q').value);else $('results').innerHTML=''});

/* ---------- toc scrollspy, menu, year ---------- */
const links=[...document.querySelectorAll('#toc a')];
const spy=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}})},{rootMargin:'-30% 0px -60% 0px'});
document.querySelectorAll('.doc section').forEach(s=>spy.observe(s));
const mb=$('menuBtn');mb.addEventListener('click',()=>{const o=$('nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)});
document.querySelectorAll('.yr').forEach(y=>y.textContent=new Date().getFullYear());
}
