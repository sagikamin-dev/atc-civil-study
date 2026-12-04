// ---- Course terms (מושגים): per-lesson terms box, full glossary, term questions (Dec 4) ----
(function(){
// [term, english, definition, extra match keys]
const G=[
['מרשה','ATC Clearance','הרשאה מהפיקוח לפעול לפי תנאים שנקבעו. למשל מרשה נחיתה (Cleared to land), מרשה המראה, מרשה גובה. בחומר נקרא לפעמים גם "אישור".',['מרשה','Clearance','אישור נחיתה','אישור המראה']],
['גבול מרשה','Clearance Limit','הנקודה שעד אליה המרשה תקף: נקודה משמעותית, שדה תעופה או גבול מרחב מבוקר.',['גבול מרשה','Clearance Limit']],
['אות קריאה (או"ק)','Aircraft Identification / Callsign','השם של המטוס בקשר. בו פונים אליו ובו הוא מזוהה.',['אות קריאה','או"ק','Callsign']],
['זע"ט','SSR / Transponder','המכ"מ המשני: המטוס משדר קוד (ובדרך כלל גם גובה). קודים מיוחדים: 7500 חטיפה, 7600 תקלת קשר, 7700 חירום.',['זע"ט','SSR','Transponder','טרנספונדר']],
['מכ"מ ראשוני','Primary Radar','מכ"מ שמזהה את ההחזר מגוף המטוס עצמו, בלי עזרה מהמטוס.',['מכ"מ ראשוני','Primary']],
['מכ"מ משני','Secondary Radar (SSR)','מכ"מ שמקבל תשובה מהטרנספונדר של המטוס: קוד וגובה.',['מכ"מ משני']],
['Indication','Indication','מטרה גולמית על המכ"מ.',['Indication']],
['Symbol','Symbol','מטרה מעובדת על המכ"מ.',['Symbol']],
['זיהוי מכ"מ','Radar Identification','לפני שנותנים שירותי מכ"מ חייבים לדעת בוודאות איזו מטרה היא המטוס, ולעדכן את הצוות.',['זיהוי מכ"מ','זיהוי (מגע) מכ"מ']],
['IDENT','IDENT','הטייס לוחץ על כפתור, והמטרה שלו מהבהבת על המכ"מ. שיטת זיהוי.',['IDENT']],
['פניית זיהוי','Identification Turn','פנייה של 30 מעלות לפחות כדי לזהות מטוס במכ"מ ראשוני.',['פניית זיהוי']],
['Handoff','Handoff','העברת מטוס ליחידה אחרת: תיאום והעברת קשר. האישור של הבקר המקבל: Radar Contact.',['Handoff']],
['Point out','Point out','הצבעה על מטוס לבקר אחר, בלי להעביר אליו את הקשר. האישור: Point out approved.',['Point out','Point Out']],
['Radar Contact','Radar Contact','האישור של הבקר המקבל שהוא קיבל את ה-Handoff ומזהה את המטוס.',['Radar Contact']],
['תמונת עולם','Traffic Information','מידע לטייס על תנועה אחרת: איפה לפי שעון, מרחק, לאן טס, סוג וגובה.',['תמונת עולם','Traffic information','Traffic Information']],
['בניצב','Abeam','נקודה בערך 90 מעלות מימין או משמאל לנתיב המטוס.',['בניצב','Abeam']],
['Shall','Shall','חובה.',['Shall']],
['Should','Should','מומלץ.',['Should']],
['May','May','אפשרי, מותר.',['May']],
['רת"א','Appropriate Authority','רשות התעופה האזרחית, הרשות המוסמכת.',['רת"א','Appropriate Authority']],
['פמ"ת','AIP','פרסום המידע התעופתי הרשמי של המדינה: נתיבים, מרחבים, שדות, נהלים.',['פמ"ת','AIP']],
['NOTAM','NOTAM','הודעה לצוותי אוויר על שינוי זמני או חדש (שדה, עזר ניווט, מרחב) שעוד לא בפמ"ת.',['NOTAM']],
['מעפ"ש','AGL / AAL','מעל פני השדה (או הקרקע). כך נמדד גובה העננים ב-METAR.',['מעפ"ש']],
['מעפ"י','AMSL','מעל פני הים.',['מעפ"י']],
['Altitude','Altitude','גובה מעל פני הים (מעפ"י), לפי QNH. באלפי רגל.',['Altitude','ALTITUDE']],
['FL','Flight Level','גובה לפי לחץ סטנדרטי (1013.2). שפה אחידה לכל המטוסים.',['FL']],
['QNH','QNH','כיול לחץ שבו מד הגובה מראה גובה מעל פני הים. אזורי (נתיבים ומרחב) או מקומי (CTR).',['QNH']],
['QNE','QNE','לחץ סטנדרטי 1013.2 (29.92). בו טסים ב-FL.',['QNE']],
['QFE','QFE','כיול לחץ שבו מד הגובה מראה 0 על השדה. גובה מעפ"ש.',['QFE']],
['בסיס ענן','Ceiling','גובה מעפ"ש של בסיס השכבה הנמוכה ביותר שמכסה יותר ממחצית השמיים (יותר מ-4/8). לפי הקורס: מתחת ל-5,000 רגל.',['Ceiling','בסיס ענן','בסיס הענן']],
['CTR','Control Zone','מרחב מבוקר שמתחיל מהקרקע ועד גבול עליון, סביב שדה.',['CTR','Control Zone']],
['CTA','Control Area','מרחב מבוקר שמתחיל מגובה מסוים מעל הקרקע ומעלה.',['CTA']],
['FIR','Flight Information Region','מרחב שבו ניתנים שירותי מידע והתרעה. ישראל: FIR תל אביב.',['FIR']],
['נתיב','Airway','מסדרון אווירי מוגדר שבו טסים בין נקודות.',['Airway']],
['Minimum Clean Speed','Minimum Clean Speed','המהירות הנמוכה ביותר שהמטוס יכול לטוס בה בתצורה חלקה, בלי גרר: בלי מדפים, מעצורים או גלגלים.',['Minimum Clean Speed','Clean Speed']],
['מהירות גישה','Approach Speed','1.3 ממהירות ההזדקרות בתצורת נחיתה, במשקל המרבי.',['מהירות גישה','מהירות הגישה']],
['PBN','Performance Based Navigation','ניווט לפי רמת יכולת הניווט של המטוס.',['PBN']],
['RNAV','Area Navigation','ניווט ישיר בין נקודות ציון, בלי תלות בעזרי קרקע.',['RNAV']],
['RNP','Required Navigation Performance','RNAV עם ניטור והתראה. המספר = דיוק רוחבי במייל ב-95% מהזמן.',['RNP']],
['ETA','Estimated Time of Arrival','זמן הגעה משוער, לפי תוכנית הטיסה. נותן הטייס.',['ETA']],
['EAT','Expected Approach Time','זמן גישה צפוי: מתי מטוס בהמתנה ייצא ממנה לגישה. נותן הבקר, בעיכוב של 10 דקות ומעלה.',['EAT']],
['EOBT','Estimated Off-Block Time','הזמן המשוער שבו המטוס יתחיל לזוז מהחנייה.',['EOBT']],
['תוכנית טיסה','Flight Plan','המידע שהטייס מגיש לפני הטיסה: נתיב, גובה, מהירות, זמנים, יעד ועוד.',['תוכנית טיסה','תוכנית הטיסה','Flight Plan']],
['Readback','Readback','הטייס חוזר על ההוראה כדי לוודא שהבין. חובה על נתיב, מסלול, לחץ, קוד, גובה, כיוון ומהירות.',['Readback']],
['SID','Standard Instrument Departure','נתיב יציאה סטנדרטי מפורסם מהשדה.',['SID']],
['STAR','Standard Arrival','נתיב הגעה סטנדרטי מפורסם לשדה.',['STAR']],
['IAF','Initial Approach Fix','נקודת תחילת הגישה. החיבור מה-STAR.',['IAF']],
['FAF / FAP','Final Approach Fix / Point','נקודת תחילת הגישה הסופית.',['FAF','FAP']],
['MAP','Missed Approach Point','הנקודה שבה מתחילים הליכה סביב בגישה לא מדויקת.',['MAP']],
['DA/H','Decision Altitude / Height','גובה ההחלטה בגישה מדויקת: אם אין קשר עין, הולכים סביב.',['DA/H','DA']],
['MDA/H','Minimum Descent Altitude / Height','גובה ההנמכה המזערי בגישה לא מדויקת.',['MDA/H','MDA']],
['OCA/H','Obstacle Clearance Altitude / Height','המושג החדש בדפיות לגובה המזערי בגישה. מחליף את גובה ההחלטה ואת גובה ההנמכה המזערי.',['OCA/H','OCA']],
['MSA גזרתי','Minimum Sector Altitude','גובה ביטחון גזרתי: 1,000 רגל מעל המכשול, ברדיוס 25 מייל סביב השדה, מחולק לגזרות.',['MSA','גזרתי']],
['MSA בטוח (אזורי)','Minimum Safe Altitude','גובה ביטחון אזורי: 1,000 רגל מעל המכשול, מחולק לקוביות (רשת) במפה. לטיסה מחוץ לנתיב.',['Minimum Safe','קוביות']],
['MEA','Minimum Enroute Altitude','גובה מזערי בנתיב: 1,000 רגל מעל המכשול, ומבטיח קליטת עזרי ניווט ורדיו.',['MEA']],
['MVA','Minimum Vector Altitude','גובה וקטור מזערי: הגובה המינימלי לווקטור. מופיע רק על צג הבקר, והטייס לא מכיר אותו.',['MVA']],
['המתנה','Holding','מעגל קבוע מעל נקודה שבו המטוס מחכה עד שאפשר להמשיך. סטנדרטי בפניות ימינה.',['המתנה','Holding']],
['ORBIT','Orbit (360)','סיבוב של 360 מעלות במקום, במקום המתנה.',['ORBIT','Orbit']],
['הליכה סביב','Go Around / Missed Approach','ביטול הנחיתה ועלייה חזרה, למשל כשאין קשר עין בגובה ההחלטה.',['הליכה סביב','Go around','Go Around','Missed Approach']],
['סופית','Final','הקטע האחרון של הגישה, בקו ישר אל המסלול.',['סופית','Final']],
['מפתן','Threshold','תחילת החלק של המסלול שמותר לנחות עליו.',['מפתן']],
['גישת ראייה','Visual Approach','חלק מטיסת IFR: בשלב הסופי הטייס נוחת לפי מבט החוצה. לא CVFR.',['גישת ראייה','Visual Approach']],
['גישה ישירה','Straight-in','נחיתה ישר מהסופית, בלי להיכנס למעגל השדה.',['גישה ישירה','Straight-in']],
['VMC','Visual Meteorological Conditions','תנאי מזג אוויר שמאפשרים טיסת ראייה.',['VMC']],
['IMC','Instrument Meteorological Conditions','תנאי מזג אוויר שמחייבים טיסת מכשירים.',['IMC']],
['IFR','Instrument Flight Rules','כללי טיסת מכשירים.',['IFR']],
['CVFR (כטר"מ)','Controlled VFR','טיסת ראייה מבוקרת: טיסת ראייה עם תוכנית טיסה, מרשה וקשר. רוב טיסות הראייה בישראל.',['CVFR','כטר"מ']],
['SCVFR','Special CVFR','טיסת ראייה מבוקרת מיוחדת, בתנאים גרועים יותר, רק בתוך CTR.',['SCVFR','SVFR']],
['AGVFR','Agricultural VFR','טיסת ראייה חקלאית.',['AGVFR']],
['RVSM','Reduced Vertical Separation Minimum','הפרדה אנכית מוקטנת של 1,000 רגל בין FL290 ל-FL410.',['RVSM']],
['מערבולות','Wake Turbulence','מערבולות שנוצרות מקצות הכנפיים של מטוס ומסוכנות למטוס שמאחוריו.',['מערבולות','Wake']],
['INCERFA','Uncertainty Phase','שלב אי ודאות בחיפוש והצלה.',['INCERFA']],
['ALERFA','Alert Phase','שלב התראה בחיפוש והצלה.',['ALERFA']],
['DETRESFA','Distress Phase','שלב מצוקה בחיפוש והצלה.',['DETRESFA']],
['ATIS','Automatic Terminal Information Service','שידור מוקלט קבוע של מידע השדה: מסלול, מזג אוויר, סוג גישה.',['ATIS']],
['קשר עין','Visual Contact','הטייס רואה את הקרקע, את המסלול או מטוס אחר.',['קשר עין']]
];
const lat=s=>/^[A-Za-z]/.test(s);
const rx=k=>lat(k)?new RegExp('(?<![A-Za-z])'+k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'(?![A-Za-z])','i'):null;
G.forEach(g=>{g.r=g[3].map(k=>lat(k)?rx(k):k)});
const has=(txt,g)=>g.r.some(r=>typeof r==='string'?txt.includes(r):r.test(txt));
const row=g=>`<tr><td><b>${g[0]}</b>${g[1]&&g[1]!==g[0]?`<div style="font-size:12px;color:#8aa"><bdi>${g[1]}</bdi></div>`:''}</td><td>${g[2]}</td></tr>`;
const box=list=>`<div class="tcap">📘 מושגים בשלב הזה</div><table class="dtbl"><thead><tr><th>מושג</th><th>מה זה</th></tr></thead><tbody>${list.map(row).join('')}</tbody></table>`;
const ORD=CH.map(c=>c.id).filter(id=>id!=='charts');
const stepTxt=(c,i)=>{const s=c.sum[i],T=TEACH[s.h]||{};return [...s.b,...(T.p||[]),T.ex||'',T.mem||''].join(' ')};
const cnt=(txt,g)=>g.r.reduce((n,r)=>n+(typeof r==='string'?txt.split(r).length-1:(txt.match(new RegExp(r.source,'gi'))||[]).length),0);
const defn=(txt,g)=>g[3].some(k=>new RegExp('(^|[\\s(\'"])'+k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'(\\s*\\([^)]*\\))?\\s*[:=]',lat(k)?'i':'').test(txt));
const first={};
G.forEach(g=>{let best=null;ORD.forEach((ch,ci)=>{const c=CH.find(x=>x.id===ch);c.sum.forEach((s,i)=>{const T=TEACH[s.h];if(!T)return;const txt=s.h+' '+stepTxt(c,i);const n=cnt(txt,g);if(!n)return;
  const head=g[3].some(k=>lat(k)?new RegExp('(?<![A-Za-z])'+k+'(?![A-Za-z])','i').test(s.h):s.h.includes(k));
  const d=head||defn(txt,g);if(!best||(d&&!best.d))best={d,ch,i}})});
 if(best)first[g[0]]=[best.ch,best.i]});
const at={};G.forEach(g=>{const f=first[g[0]];if(!f)return;const k=f.join('_');(at[k]=at[k]||[]).push(g)});
Object.keys(at).forEach(k=>{const [ch,i]=[k.slice(0,k.lastIndexOf('_')),+k.slice(k.lastIndexOf('_')+1)];const c=CH.find(x=>x.id===ch),T=TEACH[c.sum[i].h];const key='gl_'+k;DIAG[key]=box(at[k]);T.tbls=(T.tbls||[]).concat([key])});
{const un=G.filter(g=>!first[g[0]]);if(un.length){const c=CH.find(x=>x.id==='rbook'),T=TEACH[c.sum[0].h],k='gl_rbook_0';DIAG[k]=box((at['rbook_0']||[]).concat(un));if(!(T.tbls||[]).includes(k))T.tbls=(T.tbls||[]).concat([k]);un.forEach(g=>first[g[0]]=['rbook',0])}}
window.GLOSSAT=[];G.forEach(g=>{const f=first[g[0]];if(f)g[3].filter(lat).forEach(k=>window.GLOSSAT.push([k,f[0],f[1]]))});
DIAG.glossary='<div class="tcap">מילון מושגים</div><table class="dtbl"><thead><tr><th>מושג</th><th>מה זה</th></tr></thead><tbody>'+G.slice().sort((a,b)=>a[0].localeCompare(b[0],'he')).map(row).join('')+'</tbody></table>';
// term questions (only for terms not already asked "what is")
const asked=g=>Object.values(QB).some(qs=>qs.some(q=>q&&/מה זה|מה המשמעות|פירושו|מה הכוונה/.test(q[1])&&has(q[1],g)));
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
G.forEach(g=>{const f=first[g[0]];if(!f||asked(g)||!QB[f[0]])return;
 const pool=G.filter(o=>o!==g&&o[2]!==g[2]);const pos=x=>ORD.indexOf(x[0])*100+x[1];const same=pool.filter(o=>first[o[0]]&&first[o[0]][0]===f[0]&&pos(first[o[0]])<=pos(f));
 const wr=shuf(same.length>=3?same:pool).slice(0,3).map(o=>o[2]);
 QB[f[0]].push([f[1],`מה המשמעות של המושג "${g[0]}"?`,[g[2],...wr],`${g[0]} (${g[1]}): ${g[2]}`])});
})();
