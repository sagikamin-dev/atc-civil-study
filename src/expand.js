// ---- Spell out acronyms in lesson text: on first use, and again as a reminder after a long gap (Dec 4) ----
(function(){
const EXP={
IAF:'Initial Approach Fix, נקודת תחילת הגישה',IF:'Intermediate Fix, נקודת ביניים',FAF:'Final Approach Fix, תחילת הגישה הסופית',FAP:'Final Approach Point, תחילת הגישה הסופית',
MAPt:'Missed Approach Point, נקודת הליכה סביב',MAP:'Missed Approach Point, נקודת הליכה סביב',
'DA/H':'Decision Altitude/Height, גובה החלטה',DA:'Decision Altitude, גובה החלטה','MDA/H':'Minimum Descent Altitude/Height, גובה הנמכה מזערי',MDA:'Minimum Descent Altitude, גובה הנמכה מזערי',
'OCA/H':'Obstacle Clearance Altitude/Height',OCA:'Obstacle Clearance Altitude',
MSA:'Minimum Sector/Safe Altitude',MEA:'Minimum Enroute Altitude',MVA:'Minimum Vector Altitude',
ETA:'Estimated Time of Arrival, זמן הגעה משוער',EAT:'Expected Approach Time, זמן גישה צפוי',EOBT:'Estimated Off-Block Time',
SID:'Standard Instrument Departure',STAR:'Standard Arrival',ILS:'Instrument Landing System',LOC:'Localizer',GP:'Glide Path',
VOR:'VHF Omnidirectional Range',DME:'Distance Measuring Equipment',NDB:'Non-Directional Beacon',RNAV:'Area Navigation',RNP:'Required Navigation Performance',PBN:'Performance Based Navigation',
RDH:'Reference Datum Height',TDZE:'Touchdown Zone Elevation',ALS:'Approach Light System',RVR:'Runway Visual Range',ROD:'Rate of Descent',ARP:'Aerodrome Reference Point',
IAS:'Indicated Airspeed',TAS:'True Airspeed',KIAS:'Knots Indicated Airspeed',
ACC:'Area Control Center, בקרת מרחב',APP:'Approach, יחידת גישה',TWR:'Tower, מגדל',TMA:'Terminal Control Area',CTR:'Control Zone',CTA:'Control Area',FIR:'Flight Information Region',
ATIS:'Automatic Terminal Information Service',AIP:'Aeronautical Information Publication',NOTAM:'Notice to Airmen',SSR:'Secondary Surveillance Radar',
TCAS:'Traffic Collision Avoidance System',ACAS:'Airborne Collision Avoidance System',RVSM:'Reduced Vertical Separation Minimum',
VMC:'Visual Meteorological Conditions',IMC:'Instrument Meteorological Conditions',IFR:'Instrument Flight Rules',VFR:'Visual Flight Rules',CVFR:'Controlled VFR, טיסת ראייה מבוקרת',
SCVFR:'Special CVFR',AGVFR:'Agricultural VFR',CAVOK:'Ceiling And Visibility OK',
METAR:'Meteorological Aerodrome Report',TAF:'Terminal Aerodrome Forecast',SPECI:'Special Report',
CB:'Cumulonimbus',TCU:'Towering Cumulus',UTC:'Coordinated Universal Time',QDM:'כיוון מגנטי אל התחנה',QDR:'כיוון מגנטי מהתחנה',
SAR:'Search and Rescue, חיפוש והצלה',ELT:'Emergency Locator Transmitter',WTC:'Wake Turbulence Category'};
const keys=Object.keys(EXP).sort((a,b)=>b.length-a.length);
const esc=k=>k.replace(/[\/]/g,'\\/');
const RX=new RegExp('(?<![A-Za-z0-9])('+keys.map(esc).join('|')+')(?![A-Za-z0-9])','g');
const ORDER=CH.map(c=>c.id);
const last={};// acronym -> chapter index of last use
ORDER.forEach((ch,ci)=>{const c=CH.find(x=>x.id===ch);c.sum.forEach(s=>{const T=TEACH[s.h];if(!T||!T.p)return;
 const doneHere=new Set();
 T.p=T.p.map(par=>{return par.replace(RX,(m,k,off,str)=>{
  const prev=last[k];last[k]=ci;
  if(doneHere.has(k))return m;
  const need=prev===undefined||ci-prev>=2;
  if(!need)return m;
  const after=str.slice(off+m.length,off+m.length+3);
  if(/^\s*\(/.test(after)||/^ =/.test(after)||/\(\s*$/.test(str.slice(Math.max(0,off-2),off)))return m;
  const full=EXP[k].split(',')[0];if(str.includes(full))return m;
  doneHere.add(k);return `${m} (${EXP[k]})`;
 })});
 // also count uses in ex/key points, so reminders are about real gaps
 [T.ex||'',...s.b].join(' ').replace(RX,(m,k)=>{last[k]=ci;return m});
})});
})();
