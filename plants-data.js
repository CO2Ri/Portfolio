// Carbon black plants, city-level locations. Compiled Dec 2026 from company filings, reports and press releases (see SOURCES).
// p = pathway id, g = grades (r rubber, s specialty, c conductive), cap = nameplate kt/yr where published.
window.PATHWAYS = [
  { id: 'furnace', short: 'oil furnace', name: 'Oil furnace', color: '#ff7a2f',
    def: 'Heavy aromatic feedstock oil is sprayed into a hot gas stream from burning natural gas or oil, partially combusted in a refractory reactor and quenched with water. It makes about 95% of the world\'s carbon black, from N100 to N700 grades and most specialty blacks.',
    limits: ['Feedstock oil is 60–70% of cash cost and tied to crude prices', 'Around 2–2.5 t CO₂ per tonne of product', 'SO₂ and NOₓ controls (SCR, WSA, scrubbers) now required in the US and EU', 'Yield is capped by partial combustion: typically 40–65% on oil', 'Tail-gas use decides plant economics'] },
  { id: 'thermal', short: 'thermal black', name: 'Thermal black', color: '#f2c14e',
    def: 'Natural gas is cracked in the absence of air in pairs of hot brick-lined generators that alternate between heating and making black. It gives very large, low-structure particles (N990) for seals, hoses and wire coatings.',
    limits: ['Very few producers left; Cancarb is the largest', 'Batch cycle, low output per unit', 'Depends on cheap natural gas', 'Narrow grade range (N990, N991)'] },
  { id: 'acetylene', short: 'acetylene black', name: 'Acetylene black', color: '#5ec8e5',
    def: 'Acetylene is decomposed exothermically at about 2,500 °C. The result is very pure, highly conductive carbon with high structure, used in lithium-ion battery electrodes and power cables.',
    limits: ['Acetylene feedstock is expensive', 'Very small plants compared with furnace lines', 'Demand tied to battery and cable cycles', 'Competition from conductive furnace grades and CNTs'] },
  { id: 'gaslamp', short: 'gas or lamp black', name: 'Gas and lamp black', color: '#c792ea',
    def: 'The oldest routes. Gas black condenses carbon from an oil-vapour flame onto cooled rollers; lamp black collects soot from oil burned in open pans. Both serve inks, coatings and pigments that need a specific tone.',
    limits: ['Very few plants left', 'Low throughput and high labour', 'Niche pigment demand only', 'Emission control is harder on open processes'] },
  { id: 'plasma', short: 'plasma', name: 'Plasma pyrolysis', color: '#e9edf0',
    def: 'Electric plasma splits natural gas (methane) into carbon black and hydrogen, with no direct CO₂ from the reaction. The hydrogen is sold, or used for ammonia.',
    limits: ['Needs large amounts of low-carbon electricity', 'Only one commercial-scale plant so far', 'High capital cost per tonne', 'Grade range still being qualified by tyre makers'] },
  { id: 'recovered', short: 'rCB', name: 'Recovered (rCB)', color: '#6fd08c',
    def: 'End-of-life tyres are pyrolysed. The char left over is milled, purified and pelletised into recovered carbon black (rCB), and the pyrolysis oil can feed furnace reactors.',
    limits: ['Ash (silica, zinc) of 10–20% limits use in treads', 'Grade consistency depends on tyre input', 'Plants are small: 5–30 kt/yr', 'ASTM standards for rCB are still evolving'] }
];

window.PLANTS = [
  // Cabot (Item 2 Properties, Cabot 10-K FY2022)
  { c:'Cabot', city:'Franklin, Louisiana', co:'United States', lat:29.79, lon:-91.50, p:'furnace', g:'rs' },
  { c:'Cabot', city:'Ville Platte, Louisiana', co:'United States', lat:30.69, lon:-92.27, p:'furnace', g:'r' },
  { c:'Cabot', city:'Pampa, Texas', co:'United States', lat:35.54, lon:-100.96, p:'furnace', g:'rs' },
  { c:'Cabot', city:'Sarnia, Ontario', co:'Canada', lat:42.97, lon:-82.40, p:'furnace', g:'rs' },
  { c:'Cabot', city:'Altamira', co:'Mexico', lat:22.39, lon:-97.94, p:'furnace', g:'r' },
  { c:'Cabot', city:'Campana', co:'Argentina', lat:-34.16, lon:-58.96, p:'furnace', g:'r' },
  { c:'Cabot', city:'Mauá', co:'Brazil', lat:-23.67, lon:-46.46, p:'furnace', g:'rs' },
  { c:'Cabot', city:'Cartagena', co:'Colombia', lat:10.39, lon:-75.48, p:'furnace', g:'r' },
  { c:'Cabot (49% affiliate)', city:'Valencia', co:'Venezuela', lat:10.16, lon:-68.00, p:'furnace', g:'r' },
  { c:'Cabot', city:'Valašské Meziříčí', co:'Czechia', lat:49.47, lon:17.97, p:'furnace', g:'r' },
  { c:'Cabot', city:'Port-Jérôme', co:'France', lat:49.48, lon:0.57, p:'furnace', g:'r' },
  { c:'Cabot', city:'Ravenna', co:'Italy', lat:44.42, lon:12.20, p:'furnace', g:'r' },
  { c:'Cabot', city:'Botlek, Rotterdam', co:'Netherlands', lat:51.89, lon:4.28, p:'furnace', g:'rs' },
  { c:'Cabot', city:'Tianjin (plant 1)', co:'China', lat:39.08, lon:117.20, p:'furnace', g:'rs' },
  { c:'Cabot', city:'Tianjin (plant 2, ex-Tokai)', co:'China', lat:39.02, lon:117.30, p:'furnace', g:'r' },
  { c:'Cabot (70%)', city:'Shanghai', co:'China', lat:31.23, lon:121.47, p:'furnace', g:'r' },
  { c:'Cabot (60%)', city:'Xingtai', co:'China', lat:37.07, lon:114.50, p:'furnace', g:'r' },
  { c:'Cabot', city:'Cilegon', co:'Indonesia', lat:-6.02, lon:106.05, p:'furnace', g:'r' },
  { c:'Cabot', city:'Chiba', co:'Japan', lat:35.61, lon:140.11, p:'furnace', g:'r' },
  { c:'Cabot', city:'Shimonoseki', co:'Japan', lat:33.96, lon:130.94, p:'furnace', g:'r' },
  { c:'Cabot', city:'Port Dickson', co:'Malaysia', lat:2.52, lon:101.80, p:'furnace', g:'r', note:'E2C elastomer composites' },
  // Birla Carbon
  { c:'Birla Carbon', city:'Hickok (Ulysses), Kansas', co:'United States', lat:37.58, lon:-101.36, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'North Bend, Louisiana', co:'United States', lat:29.83, lon:-91.40, p:'furnace', g:'rs' },
  { c:'Birla Carbon', city:'Hamilton, Ontario', co:'Canada', lat:43.26, lon:-79.87, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Cubatão', co:'Brazil', lat:-23.89, lon:-46.42, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Camaçari', co:'Brazil', lat:-12.70, lon:-38.32, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Tiszaújváros', co:'Hungary', lat:47.93, lon:21.08, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Trecate', co:'Italy', lat:45.43, lon:8.74, p:'furnace', g:'rs' },
  { c:'Birla Carbon', city:'Gajano, Cantabria', co:'Spain', lat:43.45, lon:-3.75, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Alexandria', co:'Egypt', lat:31.20, lon:29.92, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Yeosu', co:'South Korea', lat:34.76, lon:127.66, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Angthong', co:'Thailand', lat:14.59, lon:100.45, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Rayong', co:'Thailand', lat:12.68, lon:101.28, p:'furnace', g:'r', note:'Opened November 2026' },
  { c:'Birla Carbon', city:'Weifang', co:'China', lat:36.71, lon:119.16, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Jining', co:'China', lat:35.41, lon:116.59, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Patalganga, Maharashtra', co:'India', lat:18.91, lon:73.20, p:'furnace', g:'rs' },
  { c:'Birla Carbon', city:'Renukoot, Uttar Pradesh', co:'India', lat:24.21, lon:83.03, p:'furnace', g:'r' },
  { c:'Birla Carbon', city:'Gummidipoondi, Tamil Nadu', co:'India', lat:13.41, lon:80.11, p:'furnace', g:'r' },
  // Orion
  { c:'Orion', city:'Borger, Texas', co:'United States', lat:35.67, lon:-101.40, p:'furnace', g:'rs' },
  { c:'Orion', city:'Orange, Texas', co:'United States', lat:30.09, lon:-93.74, p:'furnace', g:'r' },
  { c:'Orion', city:'Belpre, Ohio', co:'United States', lat:39.27, lon:-81.57, p:'furnace', g:'rs' },
  { c:'Orion', city:'Ivanhoe (New Iberia), Louisiana', co:'United States', lat:30.00, lon:-91.82, p:'furnace', g:'r' },
  { c:'Orion', city:'La Porte, Texas', co:'United States', lat:29.67, lon:-95.02, p:'furnace', g:'c', note:'Conductive additives plant' },
  { c:'Orion', city:'Paulínia', co:'Brazil', lat:-22.76, lon:-47.15, p:'furnace', g:'rs' },
  { c:'Orion', city:'Berre-l\'Étang', co:'France', lat:43.48, lon:5.17, p:'furnace', g:'c', note:'Conductive additives plant' },
  { c:'Orion', city:'Ambès', co:'France', lat:44.92, lon:-0.53, p:'furnace', g:'r' },
  { c:'Orion', city:'Kalscheuren, Cologne', co:'Germany', lat:50.86, lon:6.91, p:'gaslamp', g:'s', note:'World\'s longest-running carbon black plant; also furnace lines' },
  { c:'Orion (joint venture)', city:'Dortmund', co:'Germany', lat:51.51, lon:7.47, p:'furnace', g:'r' },
  { c:'Orion', city:'Malmö', co:'Sweden', lat:55.60, lon:13.00, p:'furnace', g:'r' },
  { c:'Orion', city:'Jasło', co:'Poland', lat:49.75, lon:21.47, p:'furnace', g:'r', note:'Circular grades from tyre pyrolysis oil' },
  { c:'Orion', city:'Ravenna', co:'Italy', lat:44.45, lon:12.27, p:'furnace', g:'rs' },
  { c:'Orion', city:'Gqeberha (Port Elizabeth)', co:'South Africa', lat:-33.96, lon:25.60, p:'furnace', g:'r', note:'Only carbon black plant in Sub-Saharan Africa' },
  { c:'Orion', city:'Yeosu', co:'South Korea', lat:34.86, lon:127.72, p:'furnace', g:'rs' },
  { c:'Orion', city:'Bupyeong, Incheon', co:'South Korea', lat:37.49, lon:126.72, p:'furnace', g:'s' },
  { c:'Orion', city:'Qingdao', co:'China', lat:36.07, lon:120.38, p:'furnace', g:'rs' },
  { c:'Orion', city:'Huaibei', co:'China', lat:33.95, lon:116.80, p:'furnace', g:'rs' },
  // Tokai Carbon group
  { c:'Tokai Carbon', city:'Ishinomaki', co:'Japan', lat:38.43, lon:141.30, p:'furnace', g:'r' },
  { c:'Tokai Carbon', city:'Chita (Taketoyo)', co:'Japan', lat:34.85, lon:136.92, p:'furnace', g:'rs' },
  { c:'Tokai Carbon', city:'Wakamatsu, Kitakyushu', co:'Japan', lat:33.90, lon:130.81, p:'furnace', g:'r' },
  { c:'Tokai Carbon', city:'Rayong', co:'Thailand', lat:12.72, lon:101.15, p:'furnace', g:'r', note:'New site replacing the earlier Thai plant' },
  { c:'Tokai Carbon (Cancarb)', city:'Medicine Hat, Alberta', co:'Canada', lat:50.04, lon:-110.68, p:'thermal', g:'s' },
  { c:'Tokai Carbon (Sid Richardson)', city:'Big Spring, Texas', co:'United States', lat:32.25, lon:-101.48, p:'furnace', g:'r' },
  { c:'Tokai Carbon (Sid Richardson)', city:'Borger, Texas', co:'United States', lat:35.64, lon:-101.44, p:'furnace', g:'r' },
  { c:'Tokai Carbon (Sid Richardson)', city:'Addis, Louisiana', co:'United States', lat:30.35, lon:-91.27, p:'furnace', g:'r' },
  // Continental Carbon
  { c:'Continental Carbon', city:'Ponca City, Oklahoma', co:'United States', lat:36.71, lon:-97.08, p:'furnace', g:'r' },
  { c:'Continental Carbon', city:'Phenix City, Alabama', co:'United States', lat:32.47, lon:-85.00, p:'furnace', g:'r' },
  { c:'Continental Carbon', city:'Sunray, Texas', co:'United States', lat:36.02, lon:-101.82, p:'furnace', g:'r' },
  { c:'Continental Carbon India', city:'Near New Delhi', co:'India', lat:28.67, lon:77.45, p:'furnace', g:'r' },
  // PCBL
  { c:'PCBL', city:'Durgapur, West Bengal', co:'India', lat:23.52, lon:87.31, p:'furnace', g:'r' },
  { c:'PCBL', city:'Palej, Gujarat', co:'India', lat:21.92, lon:73.07, p:'furnace', g:'rs' },
  { c:'PCBL', city:'Mundra, Gujarat', co:'India', lat:22.84, lon:69.72, p:'furnace', g:'rs' },
  { c:'PCBL', city:'Kochi, Kerala', co:'India', lat:10.05, lon:76.35, p:'furnace', g:'r' },
  { c:'PCBL', city:'Chennai, Tamil Nadu', co:'India', lat:13.18, lon:80.20, p:'furnace', g:'r' },
  // Other Indian producers
  { c:'Epsilon Carbon', city:'Vijayanagar, Ballari, Karnataka', co:'India', lat:15.18, lon:76.66, p:'furnace', g:'r' },
  { c:'Ralson Goodluck Carbon', city:'Ludhiana, Punjab', co:'India', lat:30.90, lon:75.85, p:'furnace', g:'r' },
  { c:'Himadri Speciality Chemical', city:'Mahistikry, Hooghly, West Bengal', co:'India', lat:22.85, lon:88.20, p:'furnace', g:'rs' },
  // China and Taiwan
  { c:'Jiangxi Black Cat', city:'Jingdezhen, Jiangxi', co:'China', lat:29.27, lon:117.18, p:'furnace', g:'r', note:'China\'s largest producer; further plants in other provinces' },
  { c:'Longxing Chemical', city:'Shahe, Hebei', co:'China', lat:36.86, lon:114.50, p:'furnace', g:'r' },
  { c:'Jinneng Science & Technology', city:'Qihe, Dezhou, Shandong', co:'China', lat:36.79, lon:116.76, p:'furnace', g:'r' },
  { c:'China Synthetic Rubber Corp.', city:'Kaohsiung', co:'Taiwan', lat:22.62, lon:120.30, p:'furnace', g:'r' },
  // Japan
  { c:'Mitsubishi Chemical', city:'Kurosaki, Kitakyushu', co:'Japan', lat:33.87, lon:130.76, p:'furnace', g:'s' },
  { c:'Asahi Carbon', city:'Niigata', co:'Japan', lat:37.92, lon:139.05, p:'furnace', g:'r' },
  { c:'Denka', city:'Omuta, Fukuoka', co:'Japan', lat:33.03, lon:130.45, p:'acetylene', g:'c' },
  // Russia
  { c:'Omsk Carbon Group', city:'Omsk', co:'Russia', lat:54.99, lon:73.37, p:'furnace', g:'rs' },
  { c:'Omsk Carbon Group', city:'Volgograd', co:'Russia', lat:48.71, lon:44.51, p:'furnace', g:'r' },
  { c:'Yaroslavl Technical Carbon', city:'Yaroslavl', co:'Russia', lat:57.63, lon:39.87, p:'furnace', g:'r' },
  // Specialty and new routes
  { c:'Imerys', city:'Willebroek', co:'Belgium', lat:51.06, lon:4.36, p:'furnace', g:'c', note:'Conductive blacks for batteries and polymers' },
  { c:'Monolith', city:'Hallam, Nebraska', co:'United States', lat:40.53, lon:-96.79, p:'plasma', g:'r' },
  // Recovered carbon black
  { c:'Pyrum Innovations', city:'Dillingen, Saarland', co:'Germany', lat:49.35, lon:6.73, p:'recovered', g:'r' },
  { c:'Enviro Systems', city:'Åsensbruk', co:'Sweden', lat:58.80, lon:12.42, p:'recovered', g:'r' },
  { c:'Bolder Industries', city:'Maryville, Missouri', co:'United States', lat:40.35, lon:-94.87, p:'recovered', g:'r' },
  { c:'Contec', city:'Szczecin', co:'Poland', lat:53.43, lon:14.55, p:'recovered', g:'r' }
];

window.SOURCES = [
  ['Cabot 10-K FY2022, Item 2 Properties', 'https://www.sec.gov/Archives/edgar/data/16040/000156459022038228/cbt-10k_20220930.htm'],
  ['Orion, Rubber Blacks technical data (location map)', 'https://orioncarbons.com/wp-content/uploads/2023/04/gb_r150_ea_rubber_blacks_170522_web.pdf'],
  ['Orion plants in Europe and worldwide (CHEManager, July 2025)', 'https://chemanager-online.com/en/news/orion-plans-to-shut-down-carbon-black-plants'],
  ['Birla Carbon, ISCC PLUS plants', 'https://www.birlacarbon.com/?p=993'],
  ['Birla Carbon opens Rayong, Thailand (Nov 2026)', 'https://www.pv-magazine-india.com/press-releases/birla-carbon-inaugurates-rayong-plant-in-thailand/'],
  ['PCBL plant capacities (European Rubber Journal)', 'https://www.european-rubber-journal.com/article/2096792/pcbl-selects-site-for-new-carbon-black-plant-facility'],
  ['Tokai Carbon acquires Sid Richardson', 'https://european-rubber-journal.com/article/2066802/tokai-carbon-to-acquire-sid-richardson'],
  ['Tokai Carbon moves Thai plant to Rayong', 'https://www.european-rubber-journal.com/article/2092021/tokai-carbon-building-new-carbon-black-plant-in-thailand'],
  ['Cabot buys Tokai Carbon (Tianjin)', 'https://tyrepress.com/2021/11/cabot-buys-tokais-tianjin-carbon-black-plant-for-9-million'],
  ['Continental Carbon plants (US EPA settlement)', 'https://www.epa.gov/node/76441'],
  ['China capacity ranking (China Rubber Industry Association)', 'https://e.cria.org.cn/a/1778595397925625857']
];

// Plant-level specs, only where a company or press source publishes them. Keyed "company|city".
// cap = nameplate kt/yr, lines = production lines, since = start year, iscc = ISCC PLUS certified, web = plant-specific site
window.SPECS = {
  'Birla Carbon|Angthong': { cap: 275, note: "Birla Carbon's largest plant" },
  'Birla Carbon|Rayong': { cap: 120, since: 2026 },
  'Birla Carbon|Tiszaújváros': { cap: 130, note: 'Published 2022 capacity, before a further 40 kt expansion' },
  'Birla Carbon|Alexandria': { since: 1994 },
  'Orion|Huaibei': { cap: '65–70', since: 2023, note: "Orion's newest plant, specialty and high-end rubber grades" },
  'Orion|Qingdao': { since: 1994, iscc: true },
  'Orion|Gqeberha (Port Elizabeth)': { lines: 3, note: 'Two hard-black lines and one soft-black line. Only carbon black plant in Sub-Saharan Africa' },
  'Orion|Kalscheuren, Cologne': { note: "World's longest-running carbon black plant, operating for over 125 years. Gas, lamp and furnace blacks" },
  'Orion|Jasło': { iscc: true },
  'Cabot|Tianjin (plant 2, ex-Tokai)': { since: 2006 },
  'PCBL|Durgapur, West Bengal': { cap: 164, lines: 3 },
  'PCBL|Kochi, Kerala': { cap: 93, lines: 2, note: 'Joined PCBL in 1996 through a merger' },
  'PCBL|Palej, Gujarat': { cap: 142 },
  'PCBL|Mundra, Gujarat': { cap: 205 },
  'PCBL|Chennai, Tamil Nadu': { note: 'Greenfield plant run by PCBL (TN) Ltd' },
  'Epsilon Carbon|Vijayanagar, Ballari, Karnataka': { cap: 215, since: 2021, note: 'Third-largest carbon black capacity in India' },
  'Himadri Speciality Chemical|Mahistikry, Hooghly, West Bengal': { cap: 250, note: '130 kt of the total is specialty black, the largest specialty site in the world' },
  'Tokai Carbon (Cancarb)|Medicine Hat, Alberta': { cap: 54, lines: 6, since: 1973, web: 'https://www.cancarb.com', note: "World's largest thermal black plant (Thermax brand)" },
  'Monolith|Hallam, Nebraska': { cap: 14, since: 2020, note: 'Olive Creek 1, the first commercial-scale methane pyrolysis plant' },
  'Pyrum Innovations|Dillingen, Saarland': { since: 2020, note: 'About 20,000 t of end-of-life tyres a year across three reactors' }
};
['Hickok (Ulysses), Kansas','North Bend, Louisiana','Hamilton, Ontario','Cubatão','Camaçari','Tiszaújváros','Trecate','Gajano, Cantabria','Alexandria','Yeosu','Angthong','Weifang','Jining','Patalganga, Maharashtra','Renukoot, Uttar Pradesh','Gummidipoondi, Tamil Nadu']
  .forEach(c => { const k = 'Birla Carbon|' + c; window.SPECS[k] = Object.assign({ iscc: true }, window.SPECS[k]); });

// Company profiles: headquarters, published group capacity and website.
window.COMPANIES = {
  'Cabot': { hq: 'Boston, USA', web: 'https://www.cabotcorp.com' },
  'Birla Carbon': { hq: 'Mumbai, India and Marietta, USA', cap: 'Over 2,000 kt', web: 'https://www.birlacarbon.com' },
  'Orion': { hq: 'Houston area, USA', web: 'https://www.orioncarbons.com' },
  'Tokai Carbon': { hq: 'Tokyo, Japan', web: 'https://www.tokaicarbon.co.jp/en/' },
  'Continental Carbon': { hq: 'Houston, USA', web: 'https://www.continentalcarbon.com' },
  'PCBL': { hq: 'Kolkata, India', cap: '790 kt', web: 'https://www.pcblltd.com' },
  'Epsilon Carbon': { hq: 'Mumbai, India', cap: '215 kt', web: 'https://www.epsiloncarbon.com' },
  'Himadri Speciality Chemical': { hq: 'Kolkata, India', cap: '250 kt', web: 'https://www.himadri.com' },
  'Ralson Goodluck Carbon': { hq: 'Ludhiana, India' },
  'Jiangxi Black Cat': { hq: 'Jingdezhen, China' },
  'Longxing Chemical': { hq: 'Hebei, China' },
  'Jinneng Science & Technology': { hq: 'Shandong, China' },
  'China Synthetic Rubber Corp.': { hq: 'Taipei, Taiwan' },
  'Mitsubishi Chemical': { hq: 'Tokyo, Japan', web: 'https://www.m-chemical.co.jp/en/' },
  'Asahi Carbon': { hq: 'Niigata, Japan', web: 'https://www.asahicarbon.co.jp' },
  'Denka': { hq: 'Tokyo, Japan', web: 'https://www.denka.co.jp/eng/' },
  'Omsk Carbon Group': { hq: 'Omsk, Russia', web: 'https://www.omskcarbongroup.com' },
  'Yaroslavl Technical Carbon': { hq: 'Yaroslavl, Russia' },
  'Imerys': { hq: 'Paris, France', web: 'https://www.imerys-graphite-and-carbon.com' },
  'Monolith': { hq: 'Lincoln, Nebraska, USA', web: 'https://monolith-corp.com' },
  'Pyrum Innovations': { hq: 'Dillingen, Germany', web: 'https://www.pyrum.net' },
  'Enviro Systems': { hq: 'Gothenburg, Sweden', web: 'https://envirosystems.se' },
  'Bolder Industries': { hq: 'Boulder, Colorado, USA', web: 'https://www.bolderindustries.com' },
  'Contec': { hq: 'Szczecin, Poland' }
};

window.SOURCES.push(
  ['Birla Carbon plant list (Aditya Birla Group)', 'https://www.adityabirla.com/businesses/companies/birla-carbon'],
  ['Birla Carbon Tiszaújváros expansion (Plasteurope)', 'https://plasteurope.com/news/detail.asp?id=251174'],
  ['Orion plant notes (Orion carbon black page)', 'https://orioncarbons.com/?p=1602'],
  ['Orion second plant in China, Qingdao since 1994', 'https://www.businesswire.com/news/home/20210830005537/en/Orion-Engineered-Carbons-Initiates-Construction-of-Second-Plant-in-China'],
  ['Epsilon Carbon capacity 215 kt (KNN India)', 'https://knnindia.co.in/news/newsdetails/sectors/manufacturing/epsilon-carbon-begins-indias-first-n134-carbon-black-production-at-vijayanagar'],
  ['Himadri Mahistikry expansion (Indian Chemical News)', 'https://www.indianchemicalnews.com/chemical/lite/himadri-speciality-chemical-commissions-70000-mtpa-line-29466'],
  ['Cancarb sixth unit, 54 kt (Canadian Plastics)', 'https://www.canplastics.com/canplastics/cancarb-completes-sixth-unit-expansion-at-alberta-facility/1003455484/'],
  ['Monolith Olive Creek 1 (ICIS)', 'https://icis.com/explore/resources/news/2022/01/05/10722011/insight-us-monolith-to-expand-world-s-largest-methane-pyrolysis-plant'],
  ['Pyrum Dillingen capacity (Tyrepress)', 'https://tyrepress.com/2021/11/pyrum-to-supply-continental-from-expanded-pyrolysis-plant']
);
