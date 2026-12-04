// ---- METAR / TAF: teaching, fixed TAF example, random generator with practice (Dec 4) ----
(function(){
const MI=CH.find(c=>c.id==='met').sum.findIndex(s=>s.h==='METAR, SPECI, TAF, ATIS');
const T=TEACH['METAR, SPECI, TAF, ATIS'];
// lesson text: TAF explained properly
T.p=T.p.filter(x=>!x.startsWith('מילים ב-TAF'));
T.p.splice(T.p.findIndex(x=>x.startsWith('עננים נמדדים'))+1,0,'גובה הענן ב-METAR וב-TAF הוא מעפ"ש: מעל פני השדה, לא מעל פני הים (מעפ"י). אם השדה נמצא 1,000 רגל מעל הים וכתוב BKN015, הבסיס 1,500 רגל מעל השדה, כלומר 2,500 רגל מעל הים.');
T.p.splice(2,0,'כיוון הרוח הוא תמיד הכיוון שממנו היא באה, לא הכיוון שאליו היא נושבת. 25010KT = רוח שבאה מ-250 מעלות (מדרום-מערב) ונושבת לכיוון 070, ב-10 קשר.',
 'לפני תופעה יכול להופיע סימן עוצמה: + = חזק, - = חלש, בלי סימן = בינוני. ‎+RA = גשם חזק, ‎-RA = גשם חלש, RA = גשם בינוני.');
T.p.push(
 'TAF היא תחזית לשדה. היא כתובה כמעט כמו METAR: רוח, ראות, תופעות (RA, TS וכו\', אותם קודים), עננים. ההבדל הוא שבמקום שעת תצפית יש טווח תוקף, ואחרי מצב הבסיס באות קבוצות שינוי.',
 'הסדר: TAF, שם התחנה, מתי פורסמה (011100Z), טווח התוקף (0112/0218 = מה-1 לחודש בשעה 12Z עד ה-2 בשעה 18Z), ואז מצב הבסיס. TAF לא חייבת להיות ל-24 שעות. בדרך כלל היא ל-24 או ל-30 שעות, ויש גם קצרות (9 או 12 שעות). תמיד בודקים בטווח התוקף.',
 'TX ו-TN: הטמפרטורה המקסימלית והמינימלית הצפויות בזמן התחזית, ומתי. TX24/0113Z = מקסימום 24 מעלות ב-1 לחודש בשעה 13Z. TN13/0204Z = מינימום 13 מעלות ב-2 בשעה 04Z.',
 'BECMG (הופך להיות): השינוי קורה בהדרגה בתוך הטווח שכתוב אחריו, ומשם הוא נשאר. המצב החדש תקף עד ה-BECMG הבא או עד סוף התחזית.',
 'TEMPO (זמני): בתוך הטווח יהיו לפרקים התנאים שכתובים אחריו. כשהטווח נגמר חוזרים למצב שהיה לפניו.',
 'PROB30 / PROB40: סיכוי של 30% או 40% שהתנאים שאחריו יקרו בטווח. יכול לבוא לבד או עם TEMPO (PROB30 TEMPO).',
 'הדרך הכי מהירה להבדיל: ב-METAR יש לחץ (Q1020). ב-TAF אין לחץ, ויש טווח תוקף.');
T.tbls=(T.tbls||[]).concat(['tafex','wxgen']);

const L=s=>`<div class="wxr" dir="ltr">${s}</div>`;
DIAG.tafex='<div class="tcap">דוגמה ל-TAF, שורה אחרי שורה</div>'+L('TAF LLBG 011100Z 0112/0218 27010KT 9999 SCT030 TX24/0113Z TN13/0204Z<br>BECMG 0115/0117 31015G25KT<br>TEMPO 0200/0206 4000 RA BKN012<br>PROB30 0203/0205 TSRA BKN010CB')+tbl(['קוד','מה זה'],[
 ['<bdi>TAF LLBG 011100Z</bdi>','תחזית לנתב"ג, פורסמה ב-1 לחודש בשעה 11:00Z'],
 ['<bdi>0112/0218</bdi>','בתוקף מה-1 בשעה 12Z עד ה-2 בשעה 18Z. זה 30 שעות'],
 ['<bdi>27010KT 9999 SCT030</bdi>','מצב הבסיס: רוח מ-270 ב-10 קשר, ראות 10 ק"מ ומעלה, 3-4 שמיניות ב-3,000 רגל'],
 ['<bdi>TX24/0113Z TN13/0204Z</bdi>','מקסימום 24 מעלות ב-1 בשעה 13Z. מינימום 13 מעלות ב-2 בשעה 04Z'],
 ['<bdi>BECMG 0115/0117 31015G25KT</bdi>','בין 15Z ל-17Z הרוח הופכת ל-310 ב-15 קשר עם משבים עד 25, <b>ונשארת כך עד סוף התחזית</b>'],
 ['<bdi>TEMPO 0200/0206 4000 RA BKN012</bdi>','ב-2 בין 00Z ל-06Z, לפרקים: ראות 4,000 מטר, גשם, 5-7 שמיניות ב-1,200 רגל. <b>אחרי <bdi>06Z</bdi> חוזרים ל-<bdi>9999 SCT030</bdi></b>'],
 ['<bdi>PROB30 0203/0205 TSRA BKN010CB</bdi>','סיכוי של 30% שב-2 בין 03Z ל-05Z תהיה סופת רעמים עם גשם, ו-CB ב-1,000 רגל']]);

// ---------- random generator ----------
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[Math.floor(Math.random()*a.length)];
const p2=n=>String(n).padStart(2,'0'),p3=n=>String(n).padStart(3,'0'),p4=n=>String(n).padStart(4,'0');
const N=n=>n.toLocaleString('en-US');
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const APS=[['LLBG','נתב"ג'],['LLHA','חיפה'],['LLER','רמון']];
const AMT={FEW:'1-2 שמיניות',SCT:'3-4 שמיניות',BKN:'5-7 שמיניות',OVC:'8 שמיניות (מעונן לגמרי)'};
const WXH={BR:'אובך לח',HZ:'אובך',DU:'אבק','-RA':'גשם חלש',RA:'גשם','+RA':'גשם חזק','-SHRA':'ממטרים חלשים',TSRA:'סופת רעמים עם גשם',FG:'ערפל'};
function wind(){if(Math.random()<.1)return{v:1,s:R(1,3)};const d=R(1,36)*10,s=R(3,20);return{d,s,g:Math.random()<.2?s+R(10,15):0}}
const wT=w=>w.v?`VRB${p2(w.s)}KT`:`${p3(w.d)}${p2(w.s)}${w.g?'G'+p2(w.g):''}KT`;
const wH=w=>w.v?`משתנה, ${w.s} קשר`:`מ-${p3(w.d)} מעלות, ${w.s} קשר${w.g?`, משבים עד ${w.g}`:''}`;
function clouds(bad,ts){const n=bad?R(1,3):R(0,2),L=[];let h=bad?R(4,15):R(15,40),ai=bad?R(1,2):R(0,1);const am=['FEW','SCT','BKN','OVC'];
 for(let i=0;i<n;i++){const a=am[Math.min(3,ai)];L.push({a,h});if(a==='OVC')break;h+=R(8,30);ai+=R(0,1)}
 if(ts&&L.length)L[0].cb=1;return L}
function state(force){const r=force||Math.random();
 if(r<.22)return{cavok:1};
 if(r<.55)return{vis:9999,wx:'',cl:clouds(false)};
 const vis=P([800,1200,1500,2500,3000,4000,5000,6000]);let wx=vis<1000?P(['FG','+RA','TSRA']):P(['BR','HZ','DU','-RA','RA','+RA','-SHRA','TSRA']);
 return{vis,wx,cl:clouds(true,wx==='TSRA')}}
const clT=c=>`${c.a}${p3(c.h)}${c.cb?'CB':''}`,clH=c=>`${AMT[c.a]} ב-${N(c.h*100)} רגל מעפ"ש${c.cb?' (CB)':''}`;
const sT=s=>s.cavok?'CAVOK':[s.vis===9999?'9999':p4(s.vis),s.wx,s.cl.length?s.cl.map(clT).join(' '):'NSC'].filter(Boolean).join(' ');
const visH=v=>v===9999?'10 ק"מ ומעלה':`${N(v)} מטר`;
const sH=s=>s.cavok?'CAVOK: ראות 10 ק"מ ומעלה, אין עננים משמעותיים מתחת ל-5,000 רגל, אין CB, אין מזג אוויר משמעותי':
 [`ראות ${visH(s.vis)}`,s.wx?`${WXH[s.wx]||s.wx}`:'',s.cl.length?s.cl.map(clH).join(', '):'אין עננות משמעותית'].filter(Boolean).join('. ');
const ceil=s=>{if(s.cavok)return null;const c=s.cl.find(c=>c.a==='BKN'||c.a==='OVC');return c?c.h*100:null};

const QS={};let QN=0;
function mkQ(q,ok,wrong,ex){const o=[ok];wrong.forEach(w=>{if(w!==undefined&&w!==null&&!o.includes(String(w)))o.push(String(w))});
 const opts=shuf(o.slice(0,4)),id='wq'+(++QN);QS[id]={ok:opts.indexOf(ok),ex};
 return `<div class="wxq" data-wq="${id}"><div class="wxqt">${q}</div><div class="wxo">${opts.map((x,i)=>`<button class="wxa" data-wxa="${i}">${x}</button>`).join('')}</div><div class="wxex"></div></div>`}

function gen(){
 const [ap,apH]=P(APS),d=R(2,25);
 // METAR
 const mh=R(0,23),mm=P(['00','30']),mw=wind(),ms=state(),t=R(6,33),td=t-R(1,14),q=R(1002,1028);
 const tp=n=>n<0?'M'+p2(-n):p2(n);
 const metar=`METAR ${ap} ${p2(d)}${p2(mh)}${mm}Z ${wT(mw)} ${sT(ms)} ${tp(t)}/${tp(td)} Q${q} NOSIG`;
 const mRows=[[`<bdi>METAR ${ap}</bdi>`,`תצפית מ${apH}`],[`<bdi>${p2(d)}${p2(mh)}${mm}Z</bdi>`,`ב-${d} לחודש בשעה ${p2(mh)}:${mm}Z`],[`<bdi>${wT(mw)}</bdi>`,'רוח '+wH(mw)],
  [`<bdi>${sT(ms)}</bdi>`,sH(ms)],[`<bdi>${tp(t)}/${tp(td)}</bdi>`,`טמפרטורה ${t}, נקודת טל ${td}`],[`<bdi>Q${q}</bdi>`,`QNH ${q}`],['<bdi>NOSIG</bdi>','אין שינוי משמעותי צפוי בשעתיים הקרובות']];
 // TAF
 const ih=P([5,11,17,23]),len=P([24,24,30,30,30,9,12]),st=ih+1,en=st+len; // hours counted from day d 00Z
 const at=h=>p2(d+Math.floor(h/24))+p2(h%24),atE=h=>h%24?at(h):p2(d+h/24-1)+'24';
 const atH=h=>`ה-${d+Math.floor(h/24)} בשעה ${p2(h%24)}Z`;
 const bw=wind(),bs=state(Math.random()*.55);
 const txh=st+R(1,Math.min(len-1,10)),tnh=st+R(1,len-1),tx=R(16,34),tn=Math.min(tx-6,R(5,22));
 const useT=len>=24&&Math.random()<.6;
 const G=[];const used=[];
 const slot=(w)=>{for(let k=0;k<20;k++){const s=R(st+1,en-w);if(!used.some(u=>s<u[1]&&s+w>u[0])){used.push([s,s+w]);return s}}return null};
 if(len>=12){const s=slot(2);if(s!==null)G.push({k:'BECMG',s,e:s+2,w:wind()})}
 if(Math.random()<.85){const w=R(3,Math.min(6,len-2)),s=slot(w);if(s!==null)G.push({k:'TEMPO',s,e:s+w,st:state(.6+Math.random()*.4)})}
 if(len>=12&&Math.random()<.6){const s=slot(2);if(s!==null)G.push({k:P(['PROB30','PROB40']),s,e:s+2,st:{vis:R(2,5)*1000,wx:'TSRA',cl:[{a:'BKN',h:R(8,20),cb:1}]}})}
 G.sort((a,b)=>a.s-b.s);
 const gT=g=>`${g.k} ${at(g.s)}/${atE(g.e)} ${g.w?wT(g.w):sT(g.st)}`;
 const taf=[`TAF ${ap} ${p2(d)}${p2(ih)}00Z ${at(st)}/${atE(en)} ${wT(bw)} ${sT(bs)}${useT?` TX${p2(tx)}/${at(txh)}Z TN${p2(tn)}/${at(tnh)}Z`:''}`].concat(G.map(gT));
 const tRows=[[`<bdi>TAF ${ap} ${p2(d)}${p2(ih)}00Z</bdi>`,`תחזית ל${apH}, פורסמה ב-${d} בשעה ${p2(ih)}:00Z`],[`<bdi>${at(st)}/${atE(en)}</bdi>`,`בתוקף מ${atH(st)} עד ${atH(en)}. ${len} שעות`],
  [`<bdi>${wT(bw)} ${sT(bs)}</bdi>`,`מצב הבסיס: רוח ${wH(bw)}. ${sH(bs)}`]];
 if(useT)tRows.push([`<bdi>TX${p2(tx)}/${at(txh)}Z TN${p2(tn)}/${at(tnh)}Z</bdi>`,`מקסימום ${tx} מעלות ב${atH(txh).slice(1)}. מינימום ${tn} ב${atH(tnh).slice(1)}`]);
 G.forEach(g=>tRows.push([`<bdi>${gT(g)}</bdi>`,g.k==='BECMG'?`בין ${atH(g.s)} ל-${p2(g.e%24)}Z הרוח הופכת ל-${wH(g.w)}, ונשארת כך עד סוף התחזית`:
  g.k==='TEMPO'?`בין ${atH(g.s)} ל-${p2(g.e%24)}Z, לפרקים: ${sH(g.st)}. אחר כך חוזרים למצב שלפני`:
  `סיכוי של ${g.k.slice(4)}% שבין ${atH(g.s)} ל-${p2(g.e%24)}Z: ${sH(g.st)}`]));

 // practice questions
 const pool=[];
 if(!mw.v)pool.push(()=>mkQ('לפי ה-METAR, מה הרוח?',wH(mw),[wH({d:(mw.d+180-1)%360+1,s:mw.s,g:mw.g}),wH({d:mw.d,s:mw.s+10,g:mw.g}),wH({d:Math.min(360,Math.max(10,mw.s*10)),s:Math.round(mw.d/10),g:0})],`3 ספרות ראשונות = מאיפה הרוח באה, לא לאן היא נושבת (${p3(mw.d)}), 2 אחריהן = קשרים (${mw.s})${mw.g?`, ו-G = משבים (${mw.g})`:''}.`));
 if(!ms.cavok)pool.push(()=>mkQ('לפי ה-METAR, מה הראות?',visH(ms.vis),ms.vis===9999?['9,999 מטר בדיוק','9,999 רגל','9 ק"מ']:[`${N(ms.vis)} רגל`,`${N(ms.vis*10)} מטר`,`${ms.vis/1000} ק"מ ומעלה`],ms.vis===9999?'9999 = 10 ק"מ ומעלה.':'הראות כתובה במטרים, 4 ספרות.'));
 if(!ms.cavok){const c=ceil(ms),f=ms.cl[0];pool.push(()=>mkQ('לפי ה-METAR, באיזה גובה השכבה הנמוכה ביותר עם 5 שמיניות ומעלה (BKN או OVC)?',c?`${N(c)} רגל`:'אין שכבה כזו',
  [c?'אין שכבה כזו':`${N((f?f.h:20)*100)} רגל`,c?`${N(c*10)} רגל`:'1,000 רגל',f&&f.a!=='BKN'&&f.a!=='OVC'?`${N(f.h*100)} רגל`:c?`${N(c/10)} רגל`:'5,000 רגל','2,500 רגל'],
  c?'הגובה כתוב במאות רגל מעפ"ש (מעל פני השדה). מחפשים את ה-BKN או OVC הראשון.':'אין BKN ואין OVC בדיווח.'))}
 pool.push(()=>mkQ('לפי ה-METAR, מה ה-QNH?',String(q),[q+10,q-10,q===1013?1015:1013],`Q${q} = QNH ${q}.`));
 pool.push(()=>mkQ('באיזו שעה נעשתה התצפית?',`${p2(mh)}:${mm}Z`,[`${p2((mh+2)%24)}:${mm}Z`,`${p2(d)}:${mm}Z`,`${p2((mh+22)%24)}:${mm}Z`],`${p2(d)}${p2(mh)}${mm}Z: יום ${d}, שעה ${p2(mh)}:${mm} ב-Z (UTC). זה לא שעון ישראל.`));
 pool.push(()=>mkQ('לפי ה-METAR, מה הטמפרטורה ומה נקודת הטל?',`טמפרטורה ${t}, טל ${td}`,[`טמפרטורה ${td}, טל ${t}`,`טמפרטורה ${t}, טל ${t-td}`,`טמפרטורה ${t+10}, טל ${td}`],'המספר הראשון הוא הטמפרטורה, השני אחרי ה-/ הוא נקודת הטל.'));
 pool.push(()=>mkQ('לפי ה-TAF, עד מתי התחזית בתוקף?',atH(en).replace('ה-','')+'',[atH(st).replace('ה-',''),atH(st+24).replace('ה-',''),`${d} בשעה ${p2(ih)}Z`],`${at(st)}/${atE(en)}: החלק שאחרי ה-/ הוא סוף התוקף.`));
 pool.push(()=>mkQ('לכמה שעות ה-TAF הזה?',`${len} שעות`,[24,30,9,12,6].filter(x=>x!==len).map(x=>`${x} שעות`),`מ${atH(st)} עד ${atH(en)} = ${len} שעות. TAF לא תמיד 24 שעות.`));
 const B=G.find(g=>g.k==='BECMG'),TM=G.find(g=>g.k==='TEMPO');
 if(B&&B.e+1<en){const h=R(B.e+1,en-1);pool.push(()=>mkQ(`לפי ה-TAF, מה הרוח הצפויה ב${atH(h).slice(1)}?`,wH(B.w),[wH(bw),wH({d:B.w.v?90:(B.w.d+90-1)%360+1,s:(B.w.s||5)+5,g:0}),'אי אפשר לדעת, ה-BECMG כבר נגמר'],'BECMG נשאר אחרי הטווח שלו, עד BECMG הבא או סוף התחזית.'))}
 if(TM&&!TM.st.cavok&&!bs.cavok&&TM.st.vis!==bs.vis){pool.push(()=>mkQ(`לפי ה-TAF, מה הראות הצפויה לפרקים ב${atH(TM.s+1).slice(1)}?`,visH(TM.st.vis),[visH(bs.vis),visH(TM.st.vis===800?1500:800),'אין שינוי בראות'],'זה בתוך טווח ה-TEMPO, אז לפרקים יש את הראות שלו.'));
  if(TM.e+1<en&&!G.some(g=>g.s<=TM.e+1&&g.e>TM.e))pool.push(()=>mkQ(`לפי ה-TAF, מה הראות הצפויה ב${atH(TM.e+1).slice(1)}?`,visH(bs.vis),[visH(TM.st.vis),visH(3000),'אי אפשר לדעת'],'TEMPO נגמר, אז חוזרים למצב הבסיס.'))}
 if(useT)pool.push(()=>mkQ('לפי ה-TAF, מה הטמפרטורה המקסימלית הצפויה?',`${tx} מעלות`,[`${tn} מעלות`,`${at(txh).slice(2)} מעלות`,`${tx+10} מעלות`],`TX = מקסימום. TX${p2(tx)}/${at(txh)}Z = ${tx} מעלות.`));
 const qs=shuf(pool).slice(0,3).map(f=>f()).join('');
 return `<div class="wxg"><div class="wxh"><b>תרגול קריאה: ${apH}</b><button class="chip" data-wxnew>🎲 הגרל דוגמה אחרת</button></div>
<div class="tcap">METAR</div>${L(metar)}<details><summary>הצג פענוח</summary>${tbl(['קוד','מה זה'],mRows)}</details>
<div class="tcap">TAF</div>${L(taf.join('<br>'))}<details><summary>הצג פענוח</summary>${tbl(['קוד','מה זה'],tRows)}</details>
<div class="tcap">שאלות על הדוגמה</div>${qs}</div>`}
Object.defineProperty(DIAG,'wxgen',{get:gen,enumerable:true,configurable:true});

if(typeof document!=='undefined'){
 const css=document.createElement('style');css.textContent=`.wxr{font-family:ui-monospace,Consolas,monospace;direction:ltr;text-align:left;background:#0b1620;border:1px solid #24384a;border-radius:8px;padding:8px 10px;margin:6px 0;line-height:1.7;word-break:break-word;font-size:14px}
.wxg{border:1px solid #24384a;border-radius:12px;padding:10px;margin-top:6px}.wxh{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.wxg details{margin:4px 0}.wxg summary{cursor:pointer;color:var(--amber2,#ffc46b);font-size:14px}
.wxq{margin:10px 0;padding-top:8px;border-top:1px dashed #24384a}.wxqt{font-weight:600;margin-bottom:6px}.wxo{display:grid;gap:6px}
.wxa{background:#11202c;border:1px solid #2b4357;color:inherit;border-radius:8px;padding:8px;text-align:right;font:inherit;cursor:pointer}
.wxa.ok{border-color:#3fbf7f;background:#12382a}.wxa.no{border-color:#e0566a;background:#3a1720}.wxex{font-size:14px;margin-top:6px;color:#cfe}`;
 document.head.appendChild(css);
 document.addEventListener('click',e=>{const n=e.target.closest('[data-wxnew]');if(n){const g=n.closest('.wxg');if(g)g.outerHTML=gen();return}
  const a=e.target.closest('[data-wxa]');if(!a)return;const box=a.closest('.wxq'),Q=QS[box.dataset.wq];if(!Q||box.dataset.done)return;box.dataset.done=1;
  const bs=box.querySelectorAll('.wxa'),i=+a.dataset.wxa;bs[Q.ok].classList.add('ok');if(i!==Q.ok)a.classList.add('no');
  box.querySelector('.wxex').textContent=(i===Q.ok?'נכון. ':'לא. ')+Q.ex});
}

// ---------- fixed reading questions (no "what does RA mean") ----------
const X=(q,o,e)=>QB.met.push([MI,q,o,e]);
X('איזה מהדיווחים הוא TAF? (א) LLBG 041200Z 0412/0512 25012KT 9999 SCT025  (ב) LLBG 041200Z 25012KT 9999 SCT025 21/12 Q1016 NOSIG',['א, כי אין בו לחץ ויש טווח תוקף','ב, כי יש בו לחץ','א, כי הוא קצר יותר','אי אפשר לדעת בלי המילה TAF'],'ב-METAR יש לחץ (Q1016). ב-TAF אין לחץ, ויש טווח תוקף (0412/0512).');
X('TAF LLBG 041100Z 0412/0518 ... עד מתי התחזית בתוקף?',['ה-5 לחודש בשעה 18Z','ה-4 לחודש בשעה 18Z','ה-5 לחודש בשעה 12Z','24 שעות אחרי 11Z'],'0412/0518: מה-4 בשעה 12Z עד ה-5 בשעה 18Z. זה 30 שעות, לא 24.');
X('TAF LLHA 101700Z 1018/1118 ... לכמה שעות התחזית?',['24 שעות','30 שעות','18 שעות','12 שעות'],'מה-10 בשעה 18Z עד ה-11 בשעה 18Z = 24 שעות.');
X('TAF LLBG 041100Z 0412/0518 27010KT 9999 SCT030 BECMG 0415/0417 31018KT. מה הרוח הצפויה ב-5 לחודש בשעה 06Z?',['310 ב-18 קשר','270 ב-10 קשר','270 ב-10 קשר, כי ה-BECMG נגמר ב-17Z','אי אפשר לדעת'],'BECMG נשאר אחרי הטווח שלו, עד BECMG הבא או סוף התחזית.');
X('TAF LLBG 041100Z 0412/0518 27010KT 9999 SCT030 TEMPO 0500/0504 3000 RA BKN010. מה הראות הצפויה ב-5 לחודש בשעה 08Z?',['10 ק"מ ומעלה','3,000 מטר','3,000 מטר לפרקים','אי אפשר לדעת'],'TEMPO הוא זמני. אחרי 04Z חוזרים למצב הבסיס: 9999.');
X('TAF LLBG 041100Z 0412/0518 27010KT 9999 SCT030 TEMPO 0500/0504 3000 RA BKN010. מה הראות הצפויה ב-5 לחודש בשעה 02Z?',['לפרקים 3,000 מטר','10 ק"מ ומעלה כל הזמן','3,000 מטר עד סוף התחזית','1,000 מטר'],'02Z בתוך טווח ה-TEMPO (00Z עד 04Z), אז לפרקים 3,000 מטר.');
X('ב-TAF כתוב TX27/0413Z TN15/0503Z. מה המשמעות?',['מקסימום 27 מעלות ב-4 בשעה 13Z, מינימום 15 ב-5 בשעה 03Z','מקסימום 27 ב-04:13 שעון ישראל','טמפרטורה 27, נקודת טל 15','רוח של 27 קשר ומשבים של 15'],'TX = מקסימום, TN = מינימום. אחרי ה-/ יום ושעה ב-Z.');
X('ב-TAF כתוב PROB30 0503/0505 TSRA BKN012CB. מה המשמעות?',['סיכוי של 30% לתנאים האלה ב-5 בין 03Z ל-05Z','התנאים יימשכו 30 דקות','ראות 30 מטר','30% מהשמיים מכוסים'],'PROB30 = סיכוי של 30% בטווח שאחריו.');
X('METAR LLBG 041200Z 25010KT 9999 SCT030 20/11 Q1014 NOSIG. מה כיוון הרוח?',['באה מ-250 מעלות','נושבת לכיוון 250 מעלות','באה מ-070 מעלות','באה מ-100 מעלות, 25 קשר'],'כיוון הרוח ב-METAR הוא מאיפה היא באה. 250 = באה מ-250 (ונושבת לכיוון 070).');
X('METAR LLER 041330Z 34015G27KT 9999 FEW040 26/08 Q1012 NOSIG. מה הרוח?',['מ-340, 15 קשר, משבים עד 27','מ-150, 34 קשר, משבים עד 27','מ-340, 27 קשר','מ-340, 15 קשר, ראות 27 ק"מ'],'3 ספרות כיוון, 2 ספרות קשרים, ו-G = משבים.');
X('METAR LLER 041400Z 30008KT 9999 BKN030 24/06 Q1013 NOSIG. אם השדה נמצא 1,000 רגל מעל פני הים, באיזה גובה מעל פני הים בסיס העננים?',['4,000 רגל','3,000 רגל','2,000 רגל','30,000 רגל'],'גובה הענן ב-METAR הוא מעפ"ש (מעל השדה): 3,000. מוסיפים את גובה השדה: 3,000 + 1,000 = 4,000 מעל הים.');
X('METAR LLBG 040800Z 22008KT 6000 RA SCT008 BKN015 OVC040 14/12 Q1009 NOSIG. באיזה גובה השכבה הנמוכה ביותר עם 5 שמיניות ומעלה?',['1,500 רגל','800 רגל','4,000 רגל','150 רגל'],'SCT008 הוא רק 3-4 שמיניות. ה-BKN הראשון הוא BKN015 = 1,500 רגל מעל השדה.');
X('METAR LLHA 040530Z VRB02KT 0800 FG BKN002 12/12 Q1018 NOSIG. בשעה כמה נעשתה התצפית בשעון ישראל בחורף?',['07:30','05:30','03:30','08:30'],'040530Z = 05:30 UTC. בחורף ישראל היא UTC+2, אז 07:30.');
})();
