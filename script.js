// ════════════════════════════════════════
// DATA
// ════════════════════════════════════════
const PHONES = {
  iphone17: {
    brand:'Apple', name:'iPhone 17', price:799, tier:'flagship',
    scores:{ display:74, camera:71, performance:95, battery:60, value:75, software:90 },
    specs:{
      'Display': '6.3" Super Retina XDR OLED',
      'Resolution': '2622×1206 px, 460 PPI',
      'Refresh Rate': '120Hz ProMotion',
      'Brightness': '3000 nits peak',
      'Chip': 'Apple A19 (3nm)',
      'RAM': '8 GB',
      'Storage': '128 GB – 512 GB',
      'Main Camera': '48MP f/1.6',
      'Ultrawide': '48MP f/2.2',
      'Telephoto': '12MP 2× optical',
      'Front Camera': '18MP f/1.9 AF',
      'Video': '4K@60fps ProRes',
      'Battery': '3,600 mAh',
      'Wired Charging': '25W',
      'Wireless': '20W MagSafe',
      'OS': 'iOS 19',
      'IP Rating': 'IP68',
      '5G': '✓',
      'Satellite': '✓ Emergency',
    },
    pros:['Superior display sharpness (460 PPI)','Wider f/1.6 main aperture for low-light','48MP ultrawide — class-leading','18MP front camera with autofocus','Dolby Vision HDR + ProRes video','Satellite connectivity','Long software support','Privacy & ecosystem'],
  },
  iphone17pro: {
    brand:'Apple', name:'iPhone 17 Pro', price:999, tier:'flagship',
    scores:{ display:88, camera:92, performance:97, battery:72, value:74, software:95 },
    specs:{
      'Display': '6.3" ProMotion OLED',
      'Resolution': '2622×1206 px, 460 PPI',
      'Refresh Rate': '1–120Hz ProMotion',
      'Brightness': '3000 nits peak',
      'Chip': 'Apple A19 Pro (3nm)',
      'RAM': '8 GB',
      'Storage': '256 GB – 1 TB',
      'Main Camera': '48MP f/1.6',
      'Ultrawide': '48MP f/2.2',
      'Telephoto': '12MP 5× periscope',
      'Front Camera': '18MP f/1.9 AF',
      'Video': '4K@120fps ProRes',
      'Battery': '4,000 mAh',
      'Wired Charging': '25W',
      'Wireless': '25W MagSafe',
      'OS': 'iOS 19',
      'IP Rating': 'IP68',
      '5G': '✓',
      'Satellite': '✓ Emergency',
    },
    pros:['Pro camera with 5× periscope zoom','4K@120fps ProRes video recording','1–120Hz adaptive refresh rate','Action Button customization','USB 3 high-speed data','Titanium build quality','Advanced Apple Intelligence AI'],
  },
  iphone17ultra: {
    brand:'Apple', name:'iPhone 17 Ultra', price:1299, tier:'ultra',
    scores:{ display:95, camera:98, performance:99, battery:82, value:68, software:99 },
    specs:{
      'Display': '6.9" ProMotion OLED',
      'Resolution': '2868×1320 px, 460 PPI',
      'Refresh Rate': '1–120Hz ProMotion',
      'Brightness': '3000 nits peak',
      'Chip': 'Apple A19 Ultra (3nm)',
      'RAM': '16 GB',
      'Storage': '512 GB – 2 TB',
      'Main Camera': '50MP f/1.4',
      'Ultrawide': '48MP f/2.2',
      'Telephoto': '12MP 5× + periscope',
      'Front Camera': '18MP f/1.9 AF',
      'Video': '4K@120fps ProRes',
      'Battery': '4,800 mAh',
      'Wired Charging': '45W',
      'Wireless': '30W MagSafe',
      'OS': 'iOS 19',
      'IP Rating': 'IP69',
      '5G': '✓',
      'Satellite': '✓ Full satellite',
    },
    pros:['World-class 50MP f/1.4 main camera','Largest iPhone display ever','IP69 dust/water protection','Full satellite communication','45W fast charging','16GB RAM for pro tasks'],
  },
  iphone16: {
    brand:'Apple', name:'iPhone 16', price:699, tier:'flagship',
    scores:{ display:70, camera:68, performance:88, battery:60, value:80, software:88 },
    specs:{
      'Display': '6.1" Super Retina XDR OLED',
      'Resolution': '2556×1179 px, 460 PPI',
      'Refresh Rate': '60Hz',
      'Brightness': '2000 nits peak',
      'Chip': 'Apple A18 (3nm)',
      'RAM': '8 GB',
      'Storage': '128 GB – 512 GB',
      'Main Camera': '48MP f/1.6',
      'Ultrawide': '12MP f/2.2',
      'Telephoto': '12MP 2× optical',
      'Front Camera': '12MP f/1.9 AF',
      'Video': '4K@60fps',
      'Battery': '3,561 mAh',
      'Wired Charging': '18W',
      'Wireless': '15W MagSafe',
      'OS': 'iOS 19',
      'IP Rating': 'IP68',
      '5G': '✓',
      'Satellite': '✓',
    },
    pros:['Excellent value for an Apple flagship','Apple Intelligence on-device AI','Compact 6.1" form factor','Strong A18 chip performance','USB-C connectivity'],
  },
  iphonese4: {
    brand:'Apple', name:'iPhone SE 4', price:499, tier:'budget',
    scores:{ display:55, camera:58, performance:78, battery:45, value:88, software:80 },
    specs:{
      'Display': '4.7" OLED',
      'Resolution': '1334×750 px, 326 PPI',
      'Refresh Rate': '60Hz',
      'Brightness': '2000 nits peak',
      'Chip': 'Apple A16 (4nm)',
      'RAM': '8 GB',
      'Storage': '64 GB – 256 GB',
      'Main Camera': '48MP f/1.6',
      'Ultrawide': '—',
      'Telephoto': '—',
      'Front Camera': '12MP f/2.2',
      'Video': '4K@60fps',
      'Battery': '2,942 mAh',
      'Wired Charging': '20W',
      'Wireless': '15W MagSafe',
      'OS': 'iOS 19',
      'IP Rating': 'IP67',
      '5G': '✓',
      'Satellite': '—',
    },
    pros:['Cheapest iPhone with Apple Intelligence','Compact & pocketable 4.7" size','Solid A16 chip','USB-C with MagSafe wireless'],
  },
  s26: {
    brand:'Samsung', name:'Galaxy S26', price:799, tier:'flagship',
    scores:{ display:72, camera:73, performance:93, battery:76, value:76, software:82 },
    specs:{
      'Display': '6.3" Dynamic AMOLED 2X',
      'Resolution': '2340×1080 px, 409 PPI',
      'Refresh Rate': '120Hz Adaptive',
      'Brightness': '3000 nits peak',
      'Chip': 'Snapdragon 8 Elite 2 (3nm)',
      'RAM': '12 GB',
      'Storage': '128 GB – 512 GB',
      'Main Camera': '50MP f/1.8',
      'Ultrawide': '12MP f/2.2',
      'Telephoto': '10MP 3× optical',
      'Front Camera': '12MP f/2.2',
      'Video': '8K@30fps, 4K@60fps',
      'Battery': '4,000 mAh',
      'Wired Charging': '45W',
      'Wireless': '15W',
      'OS': 'Android 16 / One UI 8',
      'IP Rating': 'IP68',
      '5G': '✓',
      'Satellite': '—',
    },
    pros:['8K video recording capability','Better 3× optical zoom','Larger battery + faster 45W charging','12 GB RAM for multitasking','Android flexibility & customization','USB-C fast data transfer'],
  },
  s26plus: {
    brand:'Samsung', name:'Galaxy S26+', price:999, tier:'flagship',
    scores:{ display:80, camera:78, performance:94, battery:85, value:74, software:83 },
    specs:{
      'Display': '6.7" Dynamic AMOLED 2X',
      'Resolution': '2556×1179 px, 393 PPI',
      'Refresh Rate': '120Hz Adaptive',
      'Brightness': '3000 nits peak',
      'Chip': 'Snapdragon 8 Elite 2 (3nm)',
      'RAM': '12 GB',
      'Storage': '256 GB – 512 GB',
      'Main Camera': '50MP f/1.8',
      'Ultrawide': '12MP f/2.2',
      'Telephoto': '10MP 3× optical',
      'Front Camera': '12MP f/2.2',
      'Video': '8K@30fps',
      'Battery': '4,900 mAh',
      'Wired Charging': '65W',
      'Wireless': '15W',
      'OS': 'Android 16 / One UI 8',
      'IP Rating': 'IP68',
      '5G': '✓',
      'Satellite': '—',
    },
    pros:['Huge 4,900 mAh battery','65W ultra-fast wired charging','Large 6.7" display','12GB RAM multitasking','8K video recording'],
  },
  s26ultra: {
    brand:'Samsung', name:'Galaxy S26 Ultra', price:1299, tier:'ultra',
    scores:{ display:93, camera:97, performance:96, battery:88, value:70, software:86 },
    specs:{
      'Display': '6.9" QHD+ AMOLED',
      'Resolution': '3088×1440 px, 502 PPI',
      'Refresh Rate': '1–120Hz Adaptive',
      'Brightness': '3000 nits peak',
      'Chip': 'Snapdragon 8 Elite 2 (3nm)',
      'RAM': '12 GB',
      'Storage': '256 GB – 1 TB',
      'Main Camera': '200MP f/1.7',
      'Ultrawide': '12MP f/2.2',
      'Telephoto': '50MP 5× + 10MP 10×',
      'Front Camera': '12MP f/2.2',
      'Video': '8K@30fps',
      'Battery': '5,000 mAh',
      'Wired Charging': '65W',
      'Wireless': '15W',
      'OS': 'Android 16 / One UI 8',
      'IP Rating': 'IP68',
      '5G': '✓',
      'Satellite': '—',
    },
    pros:['200MP main camera — industry leading','Dual telephoto (5× + 10×)','502 PPI QHD+ display','S Pen stylus included','5,000 mAh battery + 65W charging','Best zoom camera on any phone'],
  },
  s25: {
    brand:'Samsung', name:'Galaxy S25', price:749, tier:'flagship',
    scores:{ display:72, camera:70, performance:90, battery:72, value:78, software:80 },
    specs:{
      'Display': '6.2" Dynamic AMOLED 2X',
      'Resolution': '2340×1080 px, 416 PPI',
      'Refresh Rate': '120Hz Adaptive',
      'Brightness': '2600 nits peak',
      'Chip': 'Snapdragon 8 Elite (3nm)',
      'RAM': '12 GB',
      'Storage': '128 GB – 256 GB',
      'Main Camera': '50MP f/1.8',
      'Ultrawide': '12MP f/2.2',
      'Telephoto': '10MP 3× optical',
      'Front Camera': '12MP f/2.2',
      'Video': '8K@30fps',
      'Battery': '4,000 mAh',
      'Wired Charging': '45W',
      'Wireless': '15W',
      'OS': 'Android 15 / One UI 7',
      'IP Rating': 'IP68',
      '5G': '✓',
      'Satellite': '—',
    },
    pros:['Great value at $749','Galaxy AI features','Compact 6.2" form','Solid last-gen flagship chip'],
  },
  a56: {
    brand:'Samsung', name:'Galaxy A56', price:449, tier:'budget',
    scores:{ display:62, camera:60, performance:65, battery:80, value:90, software:72 },
    specs:{
      'Display': '6.7" Super AMOLED',
      'Resolution': '2400×1080 px, 394 PPI',
      'Refresh Rate': '120Hz',
      'Brightness': '1200 nits peak',
      'Chip': 'Exynos 1580',
      'RAM': '8 GB',
      'Storage': '128 GB – 256 GB',
      'Main Camera': '50MP f/1.8',
      'Ultrawide': '8MP f/2.2',
      'Telephoto': '—',
      'Front Camera': '12MP f/2.2',
      'Video': '4K@60fps',
      'Battery': '5,000 mAh',
      'Wired Charging': '45W',
      'Wireless': '—',
      'OS': 'Android 16 / One UI 8',
      'IP Rating': 'IP67',
      '5G': '✓',
      'Satellite': '—',
    },
    pros:['Biggest battery in the lineup','Best budget value Samsung','Large 6.7" display','45W fast charging','microSD card slot'],
  },
  zfold7: {
    brand:'Samsung', name:'Galaxy Z Fold 7', price:1799, tier:'ultra',
    scores:{ display:88, camera:85, performance:94, battery:72, value:55, software:88 },
    specs:{
      'Display': '7.6" Foldable AMOLED (main)',
      'Resolution': '2176×1812 px, 374 PPI',
      'Refresh Rate': '120Hz Adaptive',
      'Brightness': '2600 nits peak',
      'Chip': 'Snapdragon 8 Elite 2 (3nm)',
      'RAM': '12 GB',
      'Storage': '256 GB – 1 TB',
      'Main Camera': '200MP f/1.7',
      'Ultrawide': '12MP f/2.2',
      'Telephoto': '10MP 5× optical',
      'Front Camera': '10MP f/2.2',
      'Video': '8K@30fps',
      'Battery': '4,400 mAh',
      'Wired Charging': '65W',
      'Wireless': '15W',
      'OS': 'Android 16 / One UI 8',
      'IP Rating': 'IPX8',
      '5G': '✓',
      'Satellite': '—',
    },
    pros:['Unique foldable tablet-phone','7.6" tablet display for productivity','S Pen support','Multitasking powerhouse','200MP main camera'],
  },
};

// Full model table data by tab
const TABLE_DATA = {
  display: {
    rows: ['Display Size','Display Type','Resolution (PPI)','Refresh Rate','Peak Brightness'],
    data: {
      'iPhone 17':     ['6.3"','OLED','460','120Hz','3000 nits'],
      'iPhone 17 Pro': ['6.3"','ProMotion OLED','460','1–120Hz','3000 nits'],
      'iPhone 17 Ultra':['6.9"','ProMotion OLED','460','1–120Hz','3000 nits'],
      'iPhone 16':     ['6.1"','OLED','460','60Hz','2000 nits'],
      'iPhone SE 4':   ['4.7"','OLED','326','60Hz','2000 nits'],
      'Galaxy S26':    ['6.3"','AMOLED 2X','409','120Hz','3000 nits'],
      'Galaxy S26+':   ['6.7"','AMOLED 2X','393','120Hz','3000 nits'],
      'Galaxy S26 Ultra':['6.9"','QHD+ AMOLED','502','1–120Hz','3000 nits'],
      'Galaxy S25':    ['6.2"','AMOLED 2X','416','120Hz','2600 nits'],
      'Galaxy A56':    ['6.7"','Super AMOLED','394','120Hz','1200 nits'],
      'Z Fold 7':      ['7.6" (unfolded)','Foldable AMOLED','374','120Hz','2600 nits'],
    }
  },
  camera: {
    rows: ['Main Camera','Ultrawide','Telephoto','Front Camera','Video (max)'],
    data: {
      'iPhone 17':     ['48MP f/1.6','48MP f/2.2','12MP 2×','18MP f/1.9 AF','4K@60 ProRes'],
      'iPhone 17 Pro': ['48MP f/1.6','48MP f/2.2','12MP 5×','18MP f/1.9 AF','4K@120 ProRes'],
      'iPhone 17 Ultra':['50MP f/1.4','48MP f/2.2','12MP 5×+periscope','18MP f/1.9 AF','4K@120 ProRes'],
      'iPhone 16':     ['48MP f/1.6','12MP f/2.2','12MP 2×','12MP f/1.9','4K@60'],
      'iPhone SE 4':   ['48MP f/1.6','—','—','12MP f/2.2','4K@60'],
      'Galaxy S26':    ['50MP f/1.8','12MP f/2.2','10MP 3×','12MP f/2.2','8K@30'],
      'Galaxy S26+':   ['50MP f/1.8','12MP f/2.2','10MP 3×','12MP f/2.2','8K@30'],
      'Galaxy S26 Ultra':['200MP f/1.7','12MP f/2.2','50MP 5×+10MP 10×','12MP f/2.2','8K@30'],
      'Galaxy S25':    ['50MP f/1.8','12MP f/2.2','10MP 3×','12MP f/2.2','8K@30'],
      'Galaxy A56':    ['50MP f/1.8','8MP f/2.2','—','12MP f/2.2','4K@60'],
      'Z Fold 7':      ['200MP f/1.7','12MP f/2.2','10MP 5×','10MP f/2.2','8K@30'],
    }
  },
  performance: {
    rows: ['Chip','RAM','Storage Options','Benchmark (AnTuTu est.)'],
    data: {
      'iPhone 17':     ['Apple A19 (3nm)','8 GB','128–512 GB','~2,100K'],
      'iPhone 17 Pro': ['Apple A19 Pro (3nm)','8 GB','256 GB – 1 TB','~2,250K'],
      'iPhone 17 Ultra':['Apple A19 Ultra (3nm)','16 GB','512 GB – 2 TB','~2,350K'],
      'iPhone 16':     ['Apple A18 (3nm)','8 GB','128–512 GB','~1,900K'],
      'iPhone SE 4':   ['Apple A16 (4nm)','8 GB','64–256 GB','~1,600K'],
      'Galaxy S26':    ['SD 8 Elite 2 (3nm)','12 GB','128–512 GB','~2,200K'],
      'Galaxy S26+':   ['SD 8 Elite 2 (3nm)','12 GB','256–512 GB','~2,200K'],
      'Galaxy S26 Ultra':['SD 8 Elite 2 (3nm)','12 GB','256 GB – 1 TB','~2,200K'],
      'Galaxy S25':    ['SD 8 Elite (3nm)','12 GB','128–256 GB','~2,100K'],
      'Galaxy A56':    ['Exynos 1580','8 GB','128–256 GB','~850K'],
      'Z Fold 7':      ['SD 8 Elite 2 (3nm)','12 GB','256 GB – 1 TB','~2,200K'],
    }
  },
  battery: {
    rows: ['Battery Capacity','Wired Charging','Wireless Charging','Reverse Wireless','Est. Battery Life'],
    data: {
      'iPhone 17':     ['3,600 mAh','25W','20W MagSafe','—','~22 hrs video'],
      'iPhone 17 Pro': ['4,000 mAh','25W','25W MagSafe','—','~25 hrs video'],
      'iPhone 17 Ultra':['4,800 mAh','45W','30W MagSafe','—','~29 hrs video'],
      'iPhone 16':     ['3,561 mAh','18W','15W MagSafe','—','~20 hrs video'],
      'iPhone SE 4':   ['2,942 mAh','20W','15W MagSafe','—','~14 hrs video'],
      'Galaxy S26':    ['4,000 mAh','45W','15W','✓','~25 hrs video'],
      'Galaxy S26+':   ['4,900 mAh','65W','15W','✓','~30 hrs video'],
      'Galaxy S26 Ultra':['5,000 mAh','65W','15W','✓','~32 hrs video'],
      'Galaxy S25':    ['4,000 mAh','45W','15W','✓','~25 hrs video'],
      'Galaxy A56':    ['5,000 mAh','45W','—','—','~33 hrs video'],
      'Z Fold 7':      ['4,400 mAh','65W','15W','✓','~22 hrs video'],
    }
  },
  connectivity: {
    rows: ['5G','Wi-Fi','Bluetooth','USB','IP Rating','Satellite'],
    data: {
      'iPhone 17':     ['✓','Wi-Fi 7','BT 5.3','USB-C 3.1','IP68','Emergency'],
      'iPhone 17 Pro': ['✓','Wi-Fi 7','BT 5.3','USB 3 (10Gbps)','IP68','Emergency'],
      'iPhone 17 Ultra':['✓','Wi-Fi 7','BT 5.3','USB 3 (10Gbps)','IP69','Full Satellite'],
      'iPhone 16':     ['✓','Wi-Fi 7','BT 5.3','USB-C','IP68','Emergency'],
      'iPhone SE 4':   ['✓','Wi-Fi 6','BT 5.3','USB-C','IP67','—'],
      'Galaxy S26':    ['✓','Wi-Fi 7','BT 5.4','USB 3.2','IP68','—'],
      'Galaxy S26+':   ['✓','Wi-Fi 7','BT 5.4','USB 3.2','IP68','—'],
      'Galaxy S26 Ultra':['✓','Wi-Fi 7','BT 5.4','USB 3.2','IP68','—'],
      'Galaxy S25':    ['✓','Wi-Fi 7','BT 5.4','USB 3.2','IP68','—'],
      'Galaxy A56':    ['✓','Wi-Fi 6','BT 5.3','USB-C','IP67','—'],
      'Z Fold 7':      ['✓','Wi-Fi 7','BT 5.4','USB 3.2','IPX8','—'],
    }
  }
};

const QUIZ_OPTIONS = [
  { id:'photo', icon:'📷', label:'Best Camera', apple:true },
  { id:'video', icon:'🎬', label:'8K Video', apple:false },
  { id:'gaming', icon:'🎮', label:'Gaming', apple:true },
  { id:'battery', icon:'🔋', label:'Long Battery', apple:false },
  { id:'zoom', icon:'🔭', label:'Zoom Photos', apple:false },
  { id:'compact', icon:'📦', label:'Compact Size', apple:true },
  { id:'ecosystem', icon:'🍎', label:'Apple Ecosystem', apple:true },
  { id:'android', icon:'🤖', label:'Android Freedom', apple:false },
  { id:'price', icon:'💰', label:'Best Value', apple:false },
  { id:'foldable', icon:'📱', label:'Foldable Phone', apple:false },
  { id:'stylus', icon:'✏️', label:'Stylus / S-Pen', apple:false },
  { id:'privacy', icon:'🔒', label:'Privacy First', apple:true },
];

// ════════════════════════════════════════
// RENDER FUNCTIONS
// ════════════════════════════════════════

function getPhone(id){ return PHONES[id]; }

function getAppleSel(){ return document.getElementById('appleSelect').value; }
function getSamsungSel(){ return document.getElementById('samsungSelect').value; }

function overall(phone){
  const s = phone.scores;
  return Math.round((s.display+s.camera+s.performance+s.battery+s.value+s.software)/6);
}

function renderScoreBars(containerId, phone, barClass){
  const cats = ['display','camera','performance','battery','value','software'];
  const labels = ['Display','Camera','Perf','Battery','Value','Software'];
  const el = document.getElementById(containerId);
  el.innerHTML = cats.map((c,i)=>`
    <div class="score-row">
      <div class="score-row-label">${labels[i]}</div>
      <div class="score-bar-bg">
        <div class="score-bar-fill ${barClass}" style="width:${phone.scores[c]}%" data-target="${phone.scores[c]}"></div>
      </div>
      <div class="score-val">${phone.scores[c]}</div>
    </div>
  `).join('');
}

function renderSpecTable(apple, samsung){
  const keys = Object.keys(apple.specs);
  document.getElementById('specHeadApple').textContent = apple.name;
  document.getElementById('specHeadSamsung').textContent = samsung.name;

  const wins = {};
  const numericKeys = ['Resolution','RAM','Battery','Wired Charging','Wireless'];
  keys.forEach(k=>{
    const av = apple.specs[k]; const sv = samsung.specs[k];
    if(!av||!sv||av==='—'||sv==='—'){wins[k]='tie';return;}
    // Simple heuristic: extract first number
    const an=parseFloat(av.replace(/[^0-9.]/g,'')||0);
    const sn=parseFloat(sv.replace(/[^0-9.]/g,'')||0);
    if(an>sn) wins[k]='apple';
    else if(sn>an) wins[k]='samsung';
    else wins[k]='tie';
  });

  document.getElementById('specTableBody').innerHTML = keys.map(k=>{
    const aw = wins[k]==='apple';
    const sw = wins[k]==='samsung';
    return `<div class="spec-table-row">
      <div class="spec-cat">${k}</div>
      <div class="spec-val ${aw?'spec-win':''}">${apple.specs[k]||'—'}${aw?'<span class="win-badge">WIN</span>':''}</div>
      <div class="spec-val ${sw?'spec-win':''}">${samsung.specs[k]||'—'}${sw?'<span class="win-badge">WIN</span>':''}</div>
    </div>`;
  }).join('');
}

function renderBreakdown(apple, samsung){
  const cats = ['display','camera','performance','battery','value','software'];
  const labels = ['Display','Camera','Performance','Battery','Value','Software'];
  const el = document.getElementById('breakdownRows');
  el.innerHTML = cats.map((c,i)=>{
    const as=apple.scores[c], ss=samsung.scores[c];
    const aw=as>ss, sw=ss>as;
    return `<div class="breakdown-row">
      <div class="breakdown-cat">${labels[i]}</div>
      <div class="breakdown-scores">
        <div class="bd-score bd-apple ${aw?'bd-win':''}">${as}</div>
        <div class="bd-vs">vs</div>
        <div class="bd-score bd-samsung ${sw?'bd-win':''}">${ss}</div>
      </div>
    </div>`;
  }).join('');
}

function renderVerdict(apple, samsung){
  document.getElementById('verdictAppleModel').textContent = apple.name;
  document.getElementById('verdictSamsungModel').textContent = samsung.name;
  document.getElementById('verdictApplePros').innerHTML = apple.pros.map(p=>`<li>${p}</li>`).join('');
  document.getElementById('verdictSamsungPros').innerHTML = samsung.pros.map(p=>`<li>${p}</li>`).join('');

  const ao = overall(apple), so = overall(samsung);
  const winner = ao>=so ? apple : samsung;
  const loser = ao>=so ? samsung : apple;
  const winnerBadge = document.getElementById('verdictWinnerBadge');

  if(ao!==so){
    winnerBadge.style.display='block';
    if(winner===samsung){
      document.querySelector('.samsung-verdict').appendChild(winnerBadge);
    } else {
      document.querySelector('.apple-verdict').appendChild(winnerBadge);
    }
  }

  document.getElementById('ovTitle').textContent = `${winner.name} EDGES AHEAD`;
  document.getElementById('ovText').textContent =
    `Both ${apple.name} and ${samsung.name} are exceptional devices. ${winner.name} leads with an overall score of ${overall(winner)} vs ${overall(loser)}, excelling in ${getCategoryWins(winner, loser)}. ${loser.name} counters with strengths in ${getCategoryWins(loser, winner)}. At ${winner.price <= loser.price ? 'the same' : 'a higher'} price point, ${winner.name} offers the stronger all-round package — but neither device is a wrong choice.`;
}

function getCategoryWins(winner, loser){
  const cats = ['display','camera','performance','battery','value','software'];
  const labels = ['display','camera','performance','battery','value','software'];
  const wins = cats.filter((c,i)=>winner.scores[c]>loser.scores[c]).map(c=>c);
  return wins.slice(0,3).join(', ') || 'several areas';
}

// ════════════════════════════════════════
// RADAR CHART
// ════════════════════════════════════════
let radarAnimFrame;

function drawRadar(apple, samsung){
  const canvas = document.getElementById('radarChart');
  const ctx = canvas.getContext('2d');
  const W=380,H=380;
  canvas.width=W; canvas.height=H;

  const cats=['Display','Camera','Perf','Battery','Value','Software'];
  const N=cats.length;
  const cx=W/2,cy=H/2,R=130;

  ctx.clearRect(0,0,W,H);

  // Grid
  for(let r=1;r<=5;r++){
    ctx.beginPath();
    for(let i=0;i<N;i++){
      const ang=-Math.PI/2+(2*Math.PI/N)*i;
      const rx=cx+R*(r/5)*Math.cos(ang);
      const ry=cy+R*(r/5)*Math.sin(ang);
      i===0?ctx.moveTo(rx,ry):ctx.lineTo(rx,ry);
    }
    ctx.closePath();
    ctx.strokeStyle='rgba(255,255,255,.06)';
    ctx.lineWidth=1;
    ctx.stroke();
  }
  // Spokes + labels
  for(let i=0;i<N;i++){
    const ang=-Math.PI/2+(2*Math.PI/N)*i;
    ctx.beginPath();
    ctx.moveTo(cx,cy);
    ctx.lineTo(cx+R*Math.cos(ang),cy+R*Math.sin(ang));
    ctx.strokeStyle='rgba(255,255,255,.08)';
    ctx.lineWidth=1;
    ctx.stroke();

    const lx=cx+(R+22)*Math.cos(ang);
    const ly=cy+(R+22)*Math.sin(ang);
    ctx.fillStyle='rgba(255,255,255,.4)';
    ctx.font='bold 11px JetBrains Mono, monospace';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.fillText(cats[i],lx,ly);
  }

  // Draw shape
  function drawShape(scores, color, glowColor){
    const keys=['display','camera','performance','battery','value','software'];
    ctx.beginPath();
    for(let i=0;i<N;i++){
      const ang=-Math.PI/2+(2*Math.PI/N)*i;
      const v=scores[keys[i]]/100;
      const px=cx+R*v*Math.cos(ang);
      const py=cy+R*v*Math.sin(ang);
      i===0?ctx.moveTo(px,py):ctx.lineTo(px,py);
    }
    ctx.closePath();
    ctx.fillStyle=color.replace(')',',0.12)').replace('rgb','rgba');
    ctx.fill();
    ctx.strokeStyle=color;
    ctx.lineWidth=2;
    ctx.shadowColor=glowColor;
    ctx.shadowBlur=12;
    ctx.stroke();
    ctx.shadowBlur=0;

    // dots
    for(let i=0;i<N;i++){
      const ang=-Math.PI/2+(2*Math.PI/N)*i;
      const v=scores[keys[i]]/100;
      ctx.beginPath();
      ctx.arc(cx+R*v*Math.cos(ang),cy+R*v*Math.sin(ang),4,0,Math.PI*2);
      ctx.fillStyle=color; ctx.fill();
    }
  }

  drawShape(apple.scores,'#0a84ff','rgba(10,132,255,0.8)');
  drawShape(samsung.scores,'#ffd60a','rgba(255,214,10,0.8)');
  document.getElementById('radarLabelApple').textContent=apple.name;
  document.getElementById('radarLabelSamsung').textContent=samsung.name;
}

// ════════════════════════════════════════
// STICKY BAR
// ════════════════════════════════════════
function updateStickyBar(apple, samsung){
  document.getElementById('stickyApple').textContent=apple.name;
  document.getElementById('stickySamsung').textContent=samsung.name;
  const cats=['Display','Camera','Perf','Battery','Value','Software'];
  const keys=['display','camera','performance','battery','value','software'];
  document.getElementById('stickyScores').innerHTML=cats.map((c,i)=>`
    <div class="sticky-score-item">
      <div class="sticky-score-num" style="color:${apple.scores[keys[i]]>=samsung.scores[keys[i]]?'var(--apple)':'var(--samsung)'}">${Math.max(apple.scores[keys[i]],samsung.scores[keys[i]])}</div>
      <div class="sticky-score-label">${c}</div>
    </div>
  `).join('');
}

window.addEventListener('scroll',()=>{
  const bar=document.getElementById('stickyBar');
  const hero=document.querySelector('.hero');
  if(hero && window.scrollY > hero.offsetHeight){
    bar.classList.add('visible');
  } else {
    bar.classList.remove('visible');
  }
});

// ════════════════════════════════════════
// PRICE GRID
// ════════════════════════════════════════
const ALL_PRICE_PHONES=[
  {id:'iphonese4'},{id:'a56'},{id:'iphone16'},{id:'s25'},{id:'iphone17'},{id:'s26'},
  {id:'iphone17pro'},{id:'s26plus'},{id:'iphone17ultra'},{id:'s26ultra'},{id:'zfold7'}
];

function buildPriceGrid(filter='all'){
  const grid=document.getElementById('priceGrid');
  const phones=ALL_PRICE_PHONES
    .map(p=>PHONES[p.id])
    .filter(p=>{
      if(filter==='all') return true;
      if(filter==='apple') return p.brand==='Apple';
      if(filter==='samsung') return p.brand==='Samsung';
      return p.tier===filter;
    })
    .sort((a,b)=>a.price-b.price);

  grid.innerHTML=phones.map(p=>`
    <div class="price-card ${p.brand==='Apple'?'apple-card':'samsung-card'}">
      <div class="price-card-brand ${p.brand==='Apple'?'apple':'samsung'}">${p.brand==='Apple'?'Apple':'Samsung'}</div>
      <div class="price-card-model">${p.name}</div>
      <div class="price-card-price">$${p.price}</div>
      <div class="price-card-tier tier-${p.tier}">${p.tier}</div>
      <div style="margin-top:10px;font-family:var(--mono);font-size:.65rem;color:var(--muted)">Score: ${overall(p)}/100</div>
    </div>
  `).join('');
}

window.filterPrices=function(f,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  buildPriceGrid(f);
};

// ════════════════════════════════════════
// FULL TABLE (TABS)
// ════════════════════════════════════════
let currentTab='display';
const MODELS_ORDER=['iPhone 17','iPhone 17 Pro','iPhone 17 Ultra','iPhone 16','iPhone SE 4','Galaxy S26','Galaxy S26+','Galaxy S26 Ultra','Galaxy S25','Galaxy A56','Z Fold 7'];
const APPLE_MODELS=['iPhone 17','iPhone 17 Pro','iPhone 17 Ultra','iPhone 16','iPhone SE 4'];
const SAMSUNG_MODELS=['Galaxy S26','Galaxy S26+','Galaxy S26 Ultra','Galaxy S25','Galaxy A56','Z Fold 7'];

function buildFullTable(tab, search=''){
  const tabData=TABLE_DATA[tab];
  const head=document.getElementById('fullTableHead');
  const body=document.getElementById('fullTableBody');

  const filteredModels=MODELS_ORDER.filter(m=>
    !search||m.toLowerCase().includes(search.toLowerCase())||
    tabData.data[m]?.some(v=>v.toLowerCase().includes(search.toLowerCase()))
  );

  head.innerHTML=`<tr>
    <th>SPEC</th>
    ${filteredModels.map(m=>`<th class="${APPLE_MODELS.includes(m)?'col-apple':'col-samsung'}">${m}</th>`).join('')}
  </tr>`;

  body.innerHTML=tabData.rows.map(row=>`
    <tr>
      <td class="spec-key">${row}</td>
      ${filteredModels.map(m=>{
        const vals=tabData.data[m]||[];
        const idx=tabData.rows.indexOf(row);
        const v=vals[idx]||'—';
        const allVals=filteredModels.map(mm=>{
          const mvals=tabData.data[mm]||[];
          return mvals[idx]||'—';
        });
        // highlight check/cross
        const isCheck=v==='✓';
        const isCross=v==='—'||v==='✗';
        let cls='';
        if(isCheck) cls='check';
        else if(isCross) cls='cross';
        return `<td class="${cls}">${v}</td>`;
      }).join('')}
    </tr>
  `).join('');
}

window.switchTab=function(tab,btn){
  currentTab=tab;
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  buildFullTable(tab,document.getElementById('tableSearch').value);
};

window.filterTable=function(search){
  buildFullTable(currentTab,search);
};

// ════════════════════════════════════════
// QUIZ
// ════════════════════════════════════════
function buildQuiz(){
  const el=document.getElementById('quizOptions');
  el.innerHTML=QUIZ_OPTIONS.map(o=>`
    <div class="quiz-option" id="qo-${o.id}" onclick="toggleQuiz('${o.id}',${o.apple})">
      <span class="opt-icon">${o.icon}</span>
      ${o.label}
    </div>
  `).join('');
}

const selectedOpts={};
window.toggleQuiz=function(id,apple){
  if(selectedOpts[id]){
    delete selectedOpts[id];
    document.getElementById('qo-'+id).classList.remove('selected-apple','selected-samsung');
  } else {
    selectedOpts[id]=apple;
    document.getElementById('qo-'+id).classList.add(apple?'selected-apple':'selected-samsung');
  }
};

window.runQuiz=function(){
  const opts=Object.values(selectedOpts);
  if(opts.length===0){alert('Please select at least one option!');return;}
  const appleVotes=opts.filter(v=>v).length;
  const samsungVotes=opts.filter(v=>!v).length;
  const res=document.getElementById('quizResult');
  if(appleVotes>=samsungVotes){
    res.className='quiz-result show apple-result';
    res.innerHTML=`<div class="quiz-result-brand" style="color:var(--apple)">iPhone</div><div class="quiz-result-text">Based on your priorities, an Apple iPhone is your best match.<br>Consider the <strong>iPhone 17 Pro</strong> for the best all-round experience.</div>`;
  } else {
    res.className='quiz-result show samsung-result';
    res.innerHTML=`<div class="quiz-result-brand" style="color:var(--samsung)">Samsung</div><div class="quiz-result-text">Based on your priorities, a Samsung Galaxy is your best match.<br>Consider the <strong>Galaxy S26</strong> for the best all-round experience.</div>`;
  }
  res.scrollIntoView({behavior:'smooth',block:'nearest'});
};

// ════════════════════════════════════════
// MAIN UPDATE
// ════════════════════════════════════════
window.updateComparison=function(){
  const apple=getPhone(getAppleSel());
  const samsung=getPhone(getSamsungSel());

  // Score cards
  document.getElementById('appleCardModel').textContent=apple.name;
  document.getElementById('samsungCardModel').textContent=samsung.name;
  document.getElementById('appleOverallScore').textContent=overall(apple);
  document.getElementById('samsungOverallScore').textContent=overall(samsung);
  renderScoreBars('appleScoreBars',apple,'bar-apple');
  renderScoreBars('samsungScoreBars',samsung,'bar-samsung');

  // Spec table
  renderSpecTable(apple,samsung);

  // Radar
  drawRadar(apple,samsung);
  renderBreakdown(apple,samsung);

  // Verdict
  renderVerdict(apple,samsung);

  // Sticky
  updateStickyBar(apple,samsung);
};

// ════════════════════════════════════════
// INIT
// ════════════════════════════════════════
document.addEventListener('DOMContentLoaded',()=>{
  updateComparison();
  buildPriceGrid();
  buildFullTable('display');
  buildQuiz();
});