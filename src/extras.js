// ---- Additions from the course summaries (Dec 2026) ----
(function(){
const sec=(ch,i)=>CH.find(c=>c.id===ch).sum[i];
const add=(ch,i,...b)=>sec(ch,i).b.push(...b);
const T=(ch,i)=>TEACH[sec(ch,i).h];
const R='<span style="color:var(--amber2)">',E='</span>';

// tables
Object.assign(DIAG,{
longtime:'<div class="tcap">הפרדה בזמן, בלי מכ"מ</div>'+tbl(['','אותו כיוון','חוצים','מנוגדים'],[
 ['<b>שומרים גובה</b>','15 דק\'<br>10 דק\' עם עזרי ניווט<br>5 דק\' (הקדמי מהיר ב-20 קשר)<br>3 דק\' (הקדמי מהיר ב-40 קשר)','15 דק\'<br>10 דק\' עם עזרי ניווט','-'],
 ['<b>מטפסים או מנמיכים</b>','15 דק\'<br>10 דק\' עם עזרי ניווט<br>5 דק\' (בטווח 10 דק\' מעזר הניווט)','15 דק\'<br>10 דק\' עם עזרי ניווט','10 דק\' מרגע החצייה'],
 ['<b>יציאה ממעגל המתנה</b>','5 דקות','5 דקות','5 דקות']])
 +'<div class="tcap">ממריאים אחד אחרי השני</div>'+tbl(['מצב','הפרדה'],[['מתפצלים ב-45° ומעלה מיד אחרי ההמראה','1 דק\''],['הקדמי מהיר ב-40 קשר','2 דק\''],['האחורי יחצה את גובה הקדמי, בלי הפרדה אנכית','5 דק\'']]),
longdist:'<div class="tcap">הפרדה במרחק DME, בלי מכ"מ</div>'+tbl(['','אותו כיוון','חוצים','מנוגדים'],[
 ['<b>שומרים גובה</b>','20 מייל<br>10 מייל (הקדמי מהיר ב-20 קשר)','20 מייל<br>10 מייל (20 קשר)<br>רק בגזרה עד 90°','-'],
 ['<b>מטפסים או מנמיכים</b>','10 מייל','-','10 מייל אחרי שחלפו']]),
deparr:'<div class="tcap">ממריא מול נוחת</div>'+tbl(['ממריא','נוחת בגישה מלאה','נוחת בגישה ישירה'],[['בכל הכיוונים','עד פניית הנוהל','עד 5 דק\' לפני המפתן'],['בכיוון ששונה ב-45°','עד 3 דק\' לפני המפתן','עד 3 דק\' לפני המפתן'],['אסור להמריא','פחות מ-3 דק\'','פחות מ-3 דק\'']]),
vert:'<div class="tcap">הפרדה אנכית</div>'+tbl(['גובה','הפרדה'],[['עד FL290','1,000 רגל'],['FL290 ומעלה, בלי RVSM','2,000 רגל'],['FL290 עד FL410 כולל, ב-RVSM','1,000 רגל'],['מעל FL410','2,000 רגל תמיד'],['אובדן תמונת מכ"מ (זמני)','חצי: 500 במקום 1,000, 1,000 במקום 2,000']])+'<div class="tcap">גבהים עד FL290: צפונה ומערבה זוגי. מזרחה ודרומה אי זוגי.</div>',
radarsep:'<div class="tcap">הפרדת מכ"מ (לפי AIP ישראל)</div>'+tbl(['מרחב','מינימום'],[['ACC','5 מייל'],['TMA','3 מייל'],['מבנה סטנדרטי','+1 (סה"כ 6 ב-ACC)'],['שני מבנים','+2 (סה"כ 7 ב-ACC)'],['באותו מעגל המתנה','אין הפרדה רוחבית רגילה']])
 +'<div class="tcap">איך מודדים</div>'+tbl(['בין','מודדים'],[['ראשוני לראשוני','מרכז למרכז'],['משני לראשוני','קצה המשני למרכז הראשוני'],['משני למשני','קצה לקצה']])+'<div class="tcap">ההחזרים אף פעם לא נוגעים או חופפים, אלא אם יש הפרדה אנכית.</div>',
wakesep:'<div class="tcap">הפרדת מערבולות במכ"מ (מייל). חלה כשהעוקב ישירות מאחור, או חוצה פחות מ-1,000 רגל מתחת.</div>'+tbl(['קדמי','עוקב','הפרדה'],[['Heavy או B757','Heavy','4'],['Heavy או B757','Medium או B757','5'],['Heavy או B757','Light','6'],['Medium','Light','5'],['A380','Heavy','6'],['A380','A380','לא נדרש'],['A380','Medium','7'],['A380','Light','8']])+'<div class="tcap">B757 מוגדר Medium. כשהוא <b>קדמי</b> מתייחסים אליו כמו Heavy.</div>',
wtcat:'<div class="tcap">קטגוריות מערבולות (משקל המראה מרבי)</div>'+tbl(['קטגוריה','משקל'],[['Light','מתחת ל-7,000 ק"ג'],['Medium','7,000 עד 136,000 ק"ג'],['Heavy','מעל 136,000 ק"ג'],['Super','מעל 370,000 ק"ג (A380)']]),
classes:'<div class="tcap">סיווג מרחבים</div>'+tbl(['מרחב','מי טס','הפרדה','מידע'],[['A','רק IFR','כולם מכולם','-'],['B','IFR + VFR','כולם מכולם','-'],['C','IFR + VFR','IFR מ-IFR ומ-VFR. VFR מ-IFR','ל-VFR על VFR'],['D','IFR + VFR','IFR מ-IFR','IFR על VFR. VFR על כולם'],['E','IFR + VFR','IFR מ-IFR','לכולם, אם הבקר יכול'],['F','IFR + VFR','IFR מ-IFR כשאפשר','לכולם, אם ביקשו'],['G','IFR + VFR (בישראל בלי IFR)','אין','לכולם, אם ביקשו']]),
holdspd:'<div class="tcap">מהירות מרבית במעגל המתנה</div>'+tbl(['גובה','סילון','בוכנה / טורבו-פרופ','סילון בחיתחותים'],[['עד 14,000 רגל','230','170','280 או Mach 0.8'],['14,000 עד FL200','240','240','280 או Mach 0.8'],['FL200 עד FL340','265','265','280 או Mach 0.8'],['מעל FL340','Mach 0.83','Mach 0.83','Mach 0.83']])
 +'<div class="tcap">בקרת מהירות</div>'+tbl(['כלל','ערך'],[['מתחת ל-FL250','IAS, שינויים של 10 קשר'],['FL250 ומעלה','Mach, שינויים של 0.01'],['הצוות שומר בטווח','±10 קשר או ±0.02 Mach'],['נוחת סילון מתחת ל-FL150','לא פחות מ-220 קשר'],['אחרי ה-IF','שינוי של עד ±20 קשר'],['בתוך 4 מייל מהמפתן','אין בקרת מהירות'],['במעגל המתנה','אין בקרת מהירות']]),
dump:'<div class="tcap">השלכת דלק</div>'+tbl(['נושא','ערך'],[['איפה','עדיף מעל הים. לא מעל אזור מאוכלס ולא ליד סופות רעמים'],['גובה מינימלי','6,000 רגל'],['הפרדה אופקית','10 מייל, אבל לא מאחור'],['מאחור','15 דקות או 50 מייל'],['מעל המשליך','1,000 רגל'],['מתחת למשליך','3,000 רגל']]),
commfail:'<div class="tcap">תקלת קשר (אנקס 2)</div>'+tbl(['מצב','מה הטייס עושה'],[['VMC','נשאר ב-VMC, נוחת בשדה המתאים הקרוב ומדווח. או ממשיך IFR לפי כללי IMC'],['IMC בלי מכ"מ','שומר גובה ומהירות אחרונים 20 דק\', ואז לפי תוכנית הטיסה'],['IMC עם מכ"מ','7 דק\' מהמאוחר: הגעה לגובה, כיול 7600, או אי דיווח בנקודה'],['על וקטור','חוזר לנתיב המתוכנן'],['ביעד','מנמיך קרוב ל-EAT, ואם אין אז ל-ETA. נוחת תוך 30 דק\'']]),
sarph:'<div class="tcap">שלבי חיפוש והצלה</div>'+tbl(['שלב','מתי'],[['INCERFA (אי ודאות)','30 דק\' בלי קשר, או 30 דק\' אחרי ETA בלי הגעה. רק אם יש ספק לגבי בטיחות המטוס'],['ALERFA (התרעה)','ניסיונות קשר נכשלו. קיבל אישור נחיתה ולא נחת תוך 5 דק\'. יכולת ההטסה נפגעה. חטיפה'],['DETRESFA (מצוקה)','גם בירורים נוספים נכשלו. הדלק לא יספיק. נחיתת אונס סבירה או בוצעה']]),
heights:'<div class="tcap">גבהים מזעריים</div>'+tbl(['טיסה','ביום','בלילה'],[['CVFR','1,000 רגל ב-600 מ\' (אזור מאוכלס). 500 רגל ב-600 מ\' (אחר)','1,000 רגל ב-3 ק"מ (שטח עד 5,000). 2,000 רגל ב-3 ק"מ (מעל 5,000)'],['IFR (אם לא פורסם)','1,000 רגל ב-8 ק"מ (שטח עד 5,000). 2,000 רגל ב-8 ק"מ (מעל)','כמו ביום'],['AGVFR (שיוט)','200 רגל ב-100 מ\'','1,000 רגל ב-1 ק"מ']]),
vfrcmp:'<div class="tcap">השוואת טיסות ראייה</div>'+tbl(['','CVFR','SCVFR','AGVFR'],[['איפה','נתיבים נמוכים או מרחב','רק ב-CTR','נתיבים ואזורים ייעודיים'],['ראות','5 ק"מ (8 מעל 10,000)','1,500 מ\'','1,500 מ\''],['מעננים אופקית','1,500 מ\'','1,500 מ\'','1,500 מ\''],['מתחת לשכבה (מעל 4/8)','1,000 רגל','200 רגל','-'],['מעל עננים','לא כשמעל 4/8. ב-CTR בכלל לא','בכלל לא','ביום לא מעל 4/8. בלילה בכלל לא'],['קשר עין','עם הקרקע','עם הקרקע ועם המסלול','רציף עם הקרקע'],['עוד','-','אור יום, 150 שעות, ביקש ואושר','-']])
});

// tables per lesson step
const tb=(ch,i,...k)=>{const t=T(ch,i);if(t)t.tbls=(t.tbls||[]).concat(k)};
tb('law',3,'vfrcmp','heights');tb('law',4,'vfrcmp');tb('law',5,'vfrcmp');tb('law',7,'heights');
tb('a2',5,'commfail');tb('a11',3,'sarph');
tb('d4444',4,'longdist');tb('d4444',5,'deparr');
tb('rbook',6,'radarsep');tb('rbook',7,'vert');tb('rbook',9,'holdspd');tb('rbook',10,'dump');
tb('maps',3,'holdspd');

// new key points
add('met',0,'נימבוס: קידומת לענן שמוריד גשם (נימבוסטרטוס, קומולונימבוס).');
add('met',6,'QFE: מתוקן לגובה השדה (מעפ"ש). משמש לכיול ובדיקת מד הגובה.','QNH מקומי: נמדד בשדה. משמש מטוסים ב-CTR.','QNH אזורי: נמדד בבית דגן. משמש ב-TMA, בפלוטו, בחגב ובמגדלים הסמוכים. השפה המשותפת בנתיבים ובמרחב (Altitude, באלפי רגל).');
add('met',7,'METAR מתעדכן בדרך כלל כל חצי שעה. TAF היא תחזית ל-24 שעות.','SKC: אין עננות בכלל.','קודים: TS סופת רעמים, DZ טפטוף, RA גשם, SN שלג, GR ברד, BR אובך לח, FG ערפל, HZ אובך, SS סופת חול, DS סופת אבק. "+" חזק, "-" חלש.');
add('tech',5,'מערבולות שוקעות 500-900 רגל ומתפזרות לצדדים עד כ-5 מייל.','התמודדות: הפרדה, זמן, שינוי נתיב או גובה, OFFSET (טיסה מקבילה).');
add('law',7,'הפרדה אנכית בנתיב: 1,000 רגל, ומעל FL290 2,000 רגל כשאין RVSM.');
add('a11',1,'Class B: IFR ו-VFR, כולם מופרדים מכולם. Class E: IFR מופרד מ-IFR, ומידע לכולם אם הבקר יכול. Class F: IFR מ-IFR כשאפשר.');
add('d4444',2,'גבהים עד FL290: צפונה ומערבה זוגי, מזרחה ודרומה אי זוגי.');
add('d4444',7,'Super: מעל 370,000 ק"ג (A380).','התמודדות של הבקר עם WT: הפרדה, שינוי גובה, או טיסה מקבילה (OFFSET).');
add('rbook',3,'העברת שליטה בלי תיאום מוקדם מותרת רק אם: תוכנית הטיסה והקוד ידועים למקבל, המטוס בכיסוי המכ"מ שלו, יש קשר טלפוני רציף, נקודת המעבר, הכיוון, הגבהים והמרווח קבועים בכתב הסכמה, והמקבל יודע גובה, מהירות וכיוון. המקבל יכול להפסיק את ההסכם בכל רגע.');
add('rbook',6,'ביטול הפרדה אנכית: רק בנתיבים נגדיים, הבקר בקשר עם שניהם ונותן לשניהם מידע תנועה, אחד הטייסים מדווח שחלף על השני, והבקר רואה במכ"מ שחלפו. הפרדת WT נשמרת תמיד.');
add('rbook',10,'הוראת התחמקות (Avoiding action): רק במישור האופקי, לא משנים גובה. TURN LEFT/RIGHT IMMEDIATELY HEADING (שלוש ספרות) TO AVOID (UNIDENTIFIED) TRAFFIC (שעון ומרחק).','ASSIST: Acknowledge (אישור קבלה), Separate (הפרדה), Silence (שקט בתדר), Inform (יידוע הגורמים), Support (תמיכה), Time (זמן לצוות להחליט).');
add('emg',1,'בספר מכ"מ זה נקרא ASSIST: Acknowledge, Separate, Silence, Inform, Support, Time.');

// fix: B757 behind Heavy = 5
QB.rbook.forEach(q=>{if(q[1].startsWith('B757 אחרי Heavy')){q[2]=['5 מייל','4 מייל','6 מייל','3 מייל'];q[3]='B757 כעוקב מקבל כמו Medium: 5 מייל. רק כשהוא קדמי מתייחסים אליו כמו Heavy. Heavy אחרי Heavy או B757 = 4.'}});

// new questions
QB.met.push(
[6,'באיזה לחץ משתמשים מטוסים ב-TMA ובפלוטו?',['QNH אזורי','QNH מקומי','QFE','QNE'],'QNH אזורי נמדד בבית דגן ומשמש את המרחב והנתיבים. QNH מקומי משמש ב-CTR.'],
[6,'איפה נמדד ה-QNH האזורי?',['בבית דגן','בכל שדה תעופה','בנתב"ג בלבד','במטוס'],'המקומי נמדד בשדה, האזורי בבית דגן.'],
[6,'מטוס טס בתוך CTR. באיזה לחץ הוא משתמש?',['QNH מקומי','QNH אזורי','QNE','QFE'],'ב-CTR משתמשים בלחץ שנמדד בשדה עצמו.'],
[7,'מה המשמעות של GR ב-METAR?',['ברד','גשם','ערפל','אובך'],'GR = Hail. RA גשם, FG ערפל, HZ אובך.'],
[7,'מה המשמעות של BR ב-METAR?',['אובך לח (Mist)','ערפל','ברד','סופת חול'],'BR = Mist. ערפל זה FG.'],
[7,'ב-METAR כתוב +TSRA. מה זה?',['סופת רעמים עם גשם חזק','גשם חלש','טפטוף חזק','סופת חול'],'+ חזק, TS סופת רעמים, RA גשם.'],
[7,'מה המשמעות של SKC?',['אין עננות בכלל','מעט עננות','אין שינוי משמעותי','ראות מעל 10 ק"מ'],'NOSIG = אין שינוי. CAVOK = ראות וענן בסדר.']);
QB.tech.push(
[5,'בכמה שוקעות המערבולות מתחת למטוס?',['500-900 רגל','100-200 רגל','2,000-3,000 רגל','הן עולות למעלה'],'הן שוקעות ומתפזרות לצדדים עד כ-5 מייל.'],
[5,'איזה מהבאים אינו דרך להתמודד עם מערבולות?',['הגברת מהירות למטוס הקדמי','הפרדה','שינוי גובה','טיסה מקבילה (OFFSET)'],'מטוס מהיר אמנם יוצר פחות מערבולות, אבל זו לא דרך ההתמודדות. ההתמודדות: הפרדה, זמן, שינוי נתיב או גובה.']);
QB.a11.push(
[1,'ב-Class E, מי מופרד ממי?',['IFR מ-IFR בלבד','כולם מכולם','IFR מכולם','אף אחד'],'כמו ב-D. ההבדל: ב-E המידע ל-VFR ניתן רק אם הבקר יכול.'],
[1,'באיזה מרחב גם VFR מופרד מכולם?',['Class B','Class C','Class D','Class E'],'A ו-B: כולם מכולם. ב-A רק IFR.']);
QB.d4444.push(
[2,'מטוס טס מערבה מתחת ל-FL290. איזה גובה מתאים לו?',['FL260','FL250','FL270','FL230'],'צפונה ומערבה זוגי. FL260 זוגי.'],
[7,'מאיזה משקל מטוס נחשב Super?',['מעל 370,000 ק"ג','מעל 136,000 ק"ג','מעל 250,000 ק"ג','מעל 560,000 ק"ג'],'Heavy מעל 136,000. Super מעל 370,000 (A380).']);
QB.rbook.push(
[6,'מתי מותר לבטל הפרדה אנכית בין שני מטוסים?\nא. הנתיבים נגדיים\nב. אחד הטייסים דיווח שחלף על השני\nג. הבקר רואה במכ"מ שחלפו',['כל התנאים יחד','א\' בלבד','ב\' או ג\'','א\' ו-ב\' בלבד'],'צריך את כולם, וגם קשר עם שני המטוסים ומידע תנועה לשניהם. והפרדת WT נשמרת תמיד.',0],
[6,'A380 אחרי A380. מה הפרדת המערבולות?',['לא נדרשת','6 מייל','4 מייל','8 מייל'],'בטבלה: A380 אחרי A380 = לא נדרש (NR).'],
[10,'בהוראת התחמקות ממטוס לא מזוהה, הבקר:',['נותן כיוון בלבד, בלי שינוי גובה','נותן הוראת טיפוס','נותן הוראת הנמכה','נותן כיוון וגובה יחד'],'Avoiding action ניתנת רק במישור האופקי.'],
[10,'מה מייצגת האות S השנייה ב-ASSIST?',['Support, לעזור לטייס בכל דרך','Silence, שקט בתדר','Separate, הפרדה','Speed, מהירות'],'Acknowledge, Separate, Silence, Inform, Support, Time.'],
[3,'מה מהבאים אינו תנאי להעברת שליטה בלי תיאום מוקדם?',['שני הבקרים יושבים באותו חדר','המטוס בכיסוי המכ"מ של המקבל','תוכנית הטיסה והקוד ידועים למקבל','נקודת המעבר קבועה בכתב הסכמה'],'אם הבקרים לא יושבים יחד, צריך קשר טלפוני רציף. ישיבה באותו חדר אינה תנאי.']);
})();
// animated axes: real 3D model drawn on canvas, always animating
(function(){
const card=(k,t,en,axTxt,where,ctl,move)=>`<div class="ax-card"><div class="ax-t">${t} <span>(${en})</span></div>
 <canvas class="ax3d" data-ax="${k}" width="240" height="180"></canvas>
 <div class="ax-c">סביב <b>${axTxt}</b>: ${where}</div><div class="ax-c">שולט: <b>${ctl}</b></div><div class="ax-c">${move}</div></div>`;
DIAG.axes=`<style>
.ax-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.ax-card{background:var(--bg2,#0b1620);border:1px solid var(--line,#24384a);border-radius:12px;padding:10px;text-align:center}
.ax-t{font-weight:700;color:var(--amber2,#ffc46b);font-size:17px}.ax-t span{color:var(--mute,#8aa);font-weight:400;font-size:13px}
.ax-c{font-size:13.5px;margin-top:3px;line-height:1.5}.ax-c b{color:#ffd28a}
canvas.ax3d{width:100%;max-width:260px;aspect-ratio:4/3;display:block;margin:4px auto}
</style><div class="ax-wrap">
${card('roll','גלגול','Roll','ציר האורך','קו מהאף לזנב','מאזנות (בקצות הכנפיים)','כנף אחת עולה והשנייה יורדת')}
${card('pitch','עלרוד','Pitch','ציר הרוחב','קו מקצה כנף לקצה כנף','הגה גובה (בזנב האופקי)','האף עולה ויורד')}
${card('yaw','סבסוב','Yaw','הציר האנכי','קו מלמעלה למטה דרך מרכז הכובד','הגה כיוון (דוושות)','האף זז ימינה ושמאלה')}
</div><div class="tcap" style="text-align:center">הקו הכתום הוא הציר, והמטוס מסתובב סביבו. האף צבוע בכחול. החלק הכתום במטוס הוא ההגה ששולט בתנועה.</div>`;
})();
// 3D renderer (body axes: x = right wing, y = nose, z = up)
const AX3D=(function(){
 const F=[];const B='#d5e0ea',G='#ffb43c',N='#4fb0ff';
 const box=(x0,x1,y0,y1,z0,z1,c,tag)=>{const v=(x,y,z)=>[x,y,z];
  const P=[v(x0,y0,z0),v(x1,y0,z0),v(x1,y1,z0),v(x0,y1,z0),v(x0,y0,z1),v(x1,y0,z1),v(x1,y1,z1),v(x0,y1,z1)];
  [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]].forEach(q=>F.push({p:q.map(i=>P[i]),c,tag}))};
 box(-.45,.45,-4.6,4.2,-.45,.45,B);                       // fuselage
 const nz=[0,5.6,0],nb=[[-.45,4.2,-.45],[.45,4.2,-.45],[.45,4.2,.45],[-.45,4.2,.45]];
 for(let i=0;i<4;i++)F.push({p:[nb[i],nb[(i+1)%4],nz],c:N}); // nose
 box(-5.2,-3.2,-.2,1.3,-.06,.06,B);box(-3.2,3.2,-.2,1.3,-.06,.06,B);box(3.2,5.2,-.2,1.3,-.06,.06,B); // wing
 box(-5.2,-3.2,-.7,-.2,-.06,.06,G,'roll');box(3.2,5.2,-.7,-.2,-.06,.06,G,'roll');box(-3.2,3.2,-.7,-.2,-.06,.06,B); // ailerons
 box(-2,2,-4.1,-3.4,-.05,.05,B);box(-2,2,-4.6,-4.1,-.05,.05,G,'pitch'); // stabilizer + elevator
 box(-.06,.06,-3.9,-3.2,.45,2.3,B);box(-.06,.06,-4.6,-3.9,.45,2.3,G,'yaw'); // fin + rudder
 const rot=(p,ax,a)=>{const c=Math.cos(a),s=Math.sin(a),[x,y,z]=p;
  return ax==='x'?[x,y*c-z*s,y*s+z*c]:ax==='y'?[x*c+z*s,y,-x*s+z*c]:[x*c-y*s,x*s+y*c,z]};
 const CAMS={roll:[-0.8,-0.38],pitch:[-1.25,-0.22],yaw:[-0.55,-0.75]}; // [around z, around x]: roll from behind, pitch from the side, yaw from above
 function draw(cv,t){const k=cv.dataset.ax;const cm=CAMS[k];const cam=p=>{let q=rot(p,'z',cm[0]);return rot(q,'x',cm[1])};const dpr=Math.min(2,window.devicePixelRatio||1);
  const W=cv.clientWidth||240,H=W*0.75;if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  const amp={roll:.6,pitch:.4,yaw:.45}[k],ang=amp*Math.sin(t/700),axis={roll:'y',pitch:'x',yaw:'z'}[k];
  const D=17,f=W*(k==='yaw'?1.2:1.45),cx=W/2,cy=H*(k==='yaw'?.48:.52);
  const proj=p=>{const q=cam(p);const d=q[1]+D;return [cx+f*q[0]/d,cy-f*q[2]/d,d]};
  const axisLine=()=>{const L=7.5,a=axis==='x'?[[-L,0,0],[L,0,0]]:axis==='y'?[[0,-L,0],[0,L,0]]:[[0,0,-L*.55],[0,0,L*.55]];
   const A=proj(a[0]),Bp=proj(a[1]);g.save();g.strokeStyle='#ffb43c';g.lineWidth=2.5;g.shadowColor='#ffb43c';g.shadowBlur=8;g.setLineDash([7,5]);
   g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(Bp[0],Bp[1]);g.stroke();g.restore()};
  axisLine();
  // ghost: neutral position outline (fuselage + wing)
  g.save();g.strokeStyle='rgba(213,224,234,.28)';g.lineWidth=1;g.setLineDash([3,3]);
  [[[-5.2,-.2,0],[5.2,-.2,0],[5.2,1.3,0],[-5.2,1.3,0]],[[0,-4.6,0],[0,5.6,0]]].forEach(poly=>{g.beginPath();poly.map(proj).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(poly.length>2)g.closePath();g.stroke()});g.restore();
  const L=[.35,-.45,.82];const faces=F.map(fc=>{const pts=fc.p.map(p=>rot(p,axis,ang));
   const u=pts[1].map((v,i)=>v-pts[0][i]),w=pts[2].map((v,i)=>v-pts[0][i]);
   let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const nl=Math.hypot(...n)||1;n=n.map(v=>v/nl);
   const P=pts.map(proj);return {P,z:P.reduce((s,p)=>s+p[2],0)/P.length,c:fc.c,lit:.45+.55*Math.abs(n[0]*L[0]+n[1]*L[1]+n[2]*L[2]),tag:fc.tag}});
  faces.sort((a,b)=>b.z-a.z);
  faces.forEach(fc=>{let c=fc.c;if(fc.tag&&fc.tag!==k)c=B;const h=c.match(/\w\w/g).map(x=>parseInt(x,16)*fc.lit|0);
   g.fillStyle=`rgb(${h[0]},${h[1]},${h[2]})`;g.strokeStyle='rgba(10,20,30,.35)';g.lineWidth=.6;g.beginPath();fc.P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.stroke()});
  // arc arrow around the axis showing current direction
  {const R=k==='yaw'?2.4:1.7,off=k==='roll'?6.9:k==='pitch'?-6.3:0,dir=Math.cos(t/700)>=0?1:-1,pts=[];
   for(let i=0;i<=24;i++){const a=ang-dir*0.9+dir*1.8*i/24+(k==='yaw'?Math.PI/2:Math.PI/2);let p=axis==='y'?[R*Math.cos(a),off,R*Math.sin(a)]:axis==='x'?[off,R*Math.cos(a),R*Math.sin(a)]:[R*Math.cos(a),R*Math.sin(a),2.9];pts.push(proj(p))}
   g.save();g.strokeStyle='#ffb43c';g.fillStyle='#ffb43c';g.lineWidth=2.2;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
   const e=pts[pts.length-1],s=pts[pts.length-3],an=Math.atan2(e[1]-s[1],e[0]-s[0]);g.beginPath();g.moveTo(e[0]+7*Math.cos(an),e[1]+7*Math.sin(an));g.lineTo(e[0]+7*Math.cos(an+2.4),e[1]+7*Math.sin(an+2.4));g.lineTo(e[0]+7*Math.cos(an-2.4),e[1]+7*Math.sin(an-2.4));g.closePath();g.fill();g.restore()}
  // the axis in front of the plane too, faint, so it reads as going through it
  g.globalAlpha=.45;axisLine();g.globalAlpha=1;
  const c=proj([0,0,0]);g.fillStyle='#4fb0ff';g.beginPath();g.arc(c[0],c[1],3,0,7);g.fill()}
 function loop(t){document.querySelectorAll('canvas.ax3d').forEach(cv=>{if(cv.offsetParent)draw(cv,t)});requestAnimationFrame(loop)}
 if(typeof window!=='undefined'&&window.requestAnimationFrame)requestAnimationFrame(loop);
 return {draw};
})();
