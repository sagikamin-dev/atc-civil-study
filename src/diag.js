// Diagrams for lessons. SVG uses classes styled in CSS (.dg)
const S0='<svg class="dg" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">';
const ARW='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fa"/></marker><marker id="ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fg"/></marker></defs>';
const PLANE=(x,y,s=1,r=0)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-18,0 L14,0 M-2,0 L-8,-12 M-2,0 L-8,12 M-16,0 L-19,-5 M-16,0 L-19,5" class="pl"/></g>`;
const tbl=(head,rows)=>`<table class="dtbl"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const DIAG={
forces:S0+ARW+`${PLANE(160,90,2.2)}
<line x1="160" y1="80" x2="160" y2="22" class="sa" marker-end="url(#ar)"/><text x="160" y="16">עילוי</text>
<line x1="160" y1="100" x2="160" y2="158" class="sm" marker-end="url(#ar)"/><text x="160" y="174">משקל</text>
<line x1="196" y1="90" x2="262" y2="90" class="sg" marker-end="url(#ag)"/><text x="288" y="94">דחף</text>
<line x1="122" y1="90" x2="58" y2="90" class="sr" marker-end="url(#ar)"/><text x="34" y="94">גרר</text></svg>`,
axes:S0+ARW+`${PLANE(160,95,2.6)}
<line x1="105" y1="95" x2="215" y2="95" class="dash"/><text x="250" y="99" class="am">גלגול: ציר אורך</text><text x="250" y="113" class="m">מאזנות</text>
<line x1="140" y1="45" x2="140" y2="145" class="dash"/><text x="70" y="40" class="am">עלרוד: ציר רוחב</text><text x="70" y="54" class="m">הגה גובה</text>
<circle cx="155" cy="95" r="5" class="fgr"/><text x="70" y="160" class="am">סבסוב: ציר אנכי</text><text x="70" y="174" class="m">הגה כיוון (דוושות)</text></svg>`,
aoa:S0+ARW+`<path d="M90,100 Q150,62 245,92 Q160,108 90,100 z" class="wing"/>
<line x1="90" y1="100" x2="245" y2="92" class="dash"/><text x="262" y="88" class="m">מיתר</text>
<line x1="20" y1="122" x2="90" y2="100" class="sb" marker-end="url(#ar)"/><text x="40" y="145" class="m">זרימת אוויר</text>
<path d="M120,101 A40,40 0 0 0 117,91" class="sa"/><text x="128" y="128" class="am">זווית התקפה</text>
<text x="80" y="88" class="m">שפת התקפה</text><text x="275" y="110" class="m">שפת זרימה</text>
<text x="160" y="30">מעבר לזווית הקריטית = הזדקרות</text></svg>`,
wake:S0+ARW+`${PLANE(60,50,1.6,180)}
<path d="M80,50 C130,58 180,80 290,110" class="dash"/>
<circle cx="150" cy="66" r="9" class="ring"/><circle cx="220" cy="86" r="12" class="ring"/><circle cx="285" cy="108" r="14" class="ring"/>
<line x1="40" y1="50" x2="40" y2="110" class="sa" marker-end="url(#ar)"/><text x="40" y="128" class="am">500-900 רגל</text>
<text x="200" y="150">שוקעות מטה ונמשכות עד כ-5 מייל</text><text x="200" y="166" class="m">כבד + איטי + נקי = הכי חזק</text></svg>`,
pitot:S0+`<rect x="40" y="70" width="240" height="40" rx="20" class="body"/>
<line x1="280" y1="80" x2="310" y2="80" class="sa"/><text x="290" y="70" class="am">פיטו</text><text x="290" y="58" class="m">לחץ טוטלי</text>
<circle cx="150" cy="70" r="4" class="fgr"/><text x="150" y="58" class="am">חריר סטטי</text>
<text x="160" y="135">סטטי: מד גובה, מד נסיקה</text><text x="160" y="152">פיטו + סטטי: מד מהירות</text>
<text x="160" y="170" class="m">דינמי = טוטלי פחות סטטי</text></svg>`,
clouds:S0+`<line x1="40" y1="60" x2="300" y2="60" class="dash"/><line x1="40" y1="110" x2="300" y2="110" class="dash"/>
<text x="22" y="64" class="m">18K</text><text x="22" y="114" class="m">8K</text>
<text x="190" y="30" class="am">גבוה: צירו</text><path d="M70,44 q20,-8 40,0 q20,-6 40,2" class="cl"/>
<text x="160" y="80" class="am">בינוני: אלטו</text><path d="M50,94 h70" class="cl" stroke-width="6"/>
<text x="200" y="140" class="am">נמוך: סטרטוס / קומולוס</text><path d="M50,150 q10,-20 25,-10 q12,-18 28,-2 q16,-6 18,12 z" class="clf"/>
<path d="M60,165 q-6,-40 10,-70 q4,-50 26,-70 l30,-6 l40,6 l-30,6 q16,40 10,70 q8,30 0,64 z" class="cbf" transform="translate(222,0) scale(.55,1)"/><text x="270" y="176" class="m">CB/TCU: לכל הגובה</text></svg>`,
fronts:S0+ARW+`<text x="80" y="20" class="am">חזית חמה</text>
<path d="M10,80 L150,80" class="sm"/><path d="M10,80 L150,40" class="sr"/><text x="40" y="94" class="m">קר</text><text x="110" y="40" class="m">חם מטפס לאט</text>
<path d="M30,60 h40 M70,48 h50" class="cl" stroke-width="5"/><text x="80" y="100" class="m">עננים שכבתיים</text>
<text x="240" y="20" class="am">חזית קרה</text>
<path d="M170,80 L310,80" class="sm"/><path d="M230,80 Q232,40 250,20" class="sr"/><text x="290" y="76" class="m">קר דוחף</text>
<path d="M232,78 q-4,-28 6,-46 q4,-12 14,-14 q10,8 6,22 q8,20 2,38 z" class="cbf"/><text x="240" y="100" class="m">CB, ערמתיים</text>
<text x="160" y="150">חם = חלק ושכבתי. קר = קשה וערמתי.</text></svg>`,
cb:S0+ARW+`<text x="55" y="20" class="am">1. קומולוס</text><path d="M30,160 q-4,-60 25,-110 q25,40 20,110 z" class="clf"/><line x1="55" y1="140" x2="55" y2="70" class="sg" marker-end="url(#ag)"/>
<text x="160" y="20" class="am">2. בגרות</text><path d="M110,160 q-6,-80 25,-128 l-30,-4 h110 l-30,4 q30,48 25,128 z" class="cbf"/><line x1="145" y1="150" x2="145" y2="60" class="sg" marker-end="url(#ag)"/><line x1="178" y1="60" x2="178" y2="150" class="sr" marker-end="url(#ar)"/><text x="160" y="176" class="m">הכי מסוכן</text>
<text x="270" y="20" class="am">3. דעיכה</text><path d="M240,160 q-6,-60 20,-110 l-20,-4 h70 l-20,4 q20,50 14,110 z" class="clf"/><line x1="272" y1="70" x2="272" y2="150" class="sr" marker-end="url(#ar)"/></svg>`,
fog:tbl(['סוג','איך נוצר','מתי ואיפה'],[['קרינה','הקרקע מתקררת בלילה ומקררת את האוויר','לילה בהיר, רוח עד 5 קשר, עמקים. שיא חצי שעה אחרי זריחה'],['הסעה','אוויר חם ולח עובר מעל קרקע קרה','מישור החוף. לא צריך לילה בהיר'],['קיטור','אוויר קר מעל מים חמים','מעל מקווי מים']]),
altim:S0+`<rect x="20" y="150" width="280" height="10" class="sea"/><text x="290" y="174" class="m">פני הים</text>
<rect x="60" y="130" width="60" height="20" class="gnd"/><text x="90" y="125" class="m">שדה</text>
<line x1="20" y1="60" x2="300" y2="60" class="dash"/><text x="270" y="54" class="am">FL200 (TL)</text>
<line x1="20" y1="80" x2="300" y2="80" class="dash"/><text x="265" y="96" class="am">18,000 (TA)</text>
<text x="110" y="40">מעל: QNE 1013 (Flight Level)</text><text x="200" y="72" class="m">שכבת מעבר</text>
<text x="190" y="118">מתחת: QNH (Altitude)</text>
<text x="160" y="12" class="m">QFE = 0 על המסלול. QNH = גובה השדה מעל הים</text></svg>`,
metar:`<div class="metar mono"><span data-t="תחנה">LLBG</span> <span data-t="יום ושעה Z">011600Z</span> <span data-t="רוח 120° 12 קשר">12012KT</span> <span data-t="ראות מטרים">1400</span> <span data-t="גשם חזק">+RA</span> <span data-t="5-7/8 ב-2,200">BKN022</span> <span data-t="8/8 ב-5,000">OVC050</span> <span data-t="טמפ'/טל">15/07</span> <span data-t="QNH">Q1020</span> <span data-t="אין שינוי">NOSIG</span></div>`+tbl(['FEW','SCT','BKN','OVC'],[['1-2/8','3-4/8','5-7/8','8/8']]),
latlon:S0+`<circle cx="160" cy="90" r="78" class="globe"/>
<ellipse cx="160" cy="90" rx="78" ry="12" class="lat"/><ellipse cx="160" cy="55" rx="70" ry="10" class="lat2"/><ellipse cx="160" cy="125" rx="70" ry="10" class="lat2"/>
<ellipse cx="160" cy="90" rx="30" ry="78" class="lon"/><line x1="160" y1="12" x2="160" y2="168" class="lon"/>
<text x="290" y="94" class="am" text-anchor="end">משווה 0°</text><text x="62" y="22" class="am">קווי רוחב: 0-90 N/S</text><text x="62" y="174" class="am">קווי אורך: 0-180 E/W</text>
<circle cx="190" cy="66" r="4" class="fa"/><text x="196" y="62">ישראל 32N 35E</text></svg>`,
onesixty:S0+ARW+`<circle cx="30" cy="140" r="5" class="fgr"/><text x="30" y="160" class="m">מוצא</text>
<circle cx="290" cy="140" r="5" class="fgr"/><text x="290" y="160" class="m">יעד</text>
<line x1="30" y1="140" x2="290" y2="140" class="dash"/>
<line x1="30" y1="140" x2="160" y2="110" class="sr"/><text x="95" y="112" class="m">סטייה</text>
<line x1="160" y1="110" x2="290" y2="140" class="sg" marker-end="url(#ag)"/><text x="230" y="112" class="am">תיקון כפול</text>
<text x="160" y="40">1 מייל אחרי 60 מייל = 1°</text><text x="160" y="58" class="m">כדי להגיע ליעד: מבטלים את הסטייה + מוסיפים חזרה</text></svg>`,
ils:S0+ARW+`<rect x="230" y="120" width="80" height="10" class="rwy"/><text x="270" y="146" class="m">מסלול</text>
<line x1="20" y1="40" x2="240" y2="122" class="sa"/><text x="120" y="44" class="am">GS: למעלה/למטה (3°)</text>
<line x1="20" y1="125" x2="230" y2="125" class="sg"/><text x="100" y="145" class="ag">LOC: ימין/שמאל</text>
<text x="160" y="172" class="m">CAT I = 200 רגל · CAT II = 100 · CAT III = 0</text>
<g transform="translate(250,30)"><circle cx="0" cy="0" r="5" class="pw"/><circle cx="14" cy="0" r="5" class="pw"/><circle cx="28" cy="0" r="5" class="pr"/><circle cx="42" cy="0" r="5" class="pr"/><text x="21" y="20" class="m">PAPI תקין</text></g></svg>`,
vor:S0+ARW+`<circle cx="160" cy="95" r="8" class="fgr"/><text x="160" y="120" class="m">VOR</text>
${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${160+12*Math.sin(r)}" y1="${95-12*Math.cos(r)}" x2="${160+70*Math.sin(r)}" y2="${95-70*Math.cos(r)}" class="ray"/>`}).join('')}
${PLANE(250,95,1,180)}<text x="262" y="80" class="am">QDR 090</text>
<line x1="240" y1="105" x2="180" y2="105" class="sa" marker-end="url(#ar)"/><text x="210" y="122" class="am">QDM 270</text>
<text x="160" y="16" class="m">QDR = מהתחנה. QDM = אל התחנה</text></svg>`,
radar:tbl(['','ראשוני','משני (SSR)'],[['איך','הד מהגוף','שאלה ותשובה מטרנספונדר'],['צריך משהו במטוס?','לא','כן, משיב פעיל'],['זיהוי וגובה','אין','יש'],['החזרי שווא','יש (עננים, ציפורים)','אין'],['רואה מטוס בלי טרנספונדר?','כן','לא']]),
cvfr:S0+`<path d="M60,40 q20,-14 40,0 q20,-10 40,0 q20,-12 40,0 q20,-8 40,2 q-80,10 -160,-2 z" class="clf"/><text x="160" y="22" class="m">שכבה של יותר מחצי שמיים</text>
${PLANE(120,95,1.3)}<line x1="120" y1="48" x2="120" y2="85" class="sa"/><text x="80" y="70" class="am">1,000 רגל</text>
<path d="M260,90 q10,-14 25,-4 q8,-8 16,4 q-20,8 -41,0 z" class="clf"/><line x1="140" y1="95" x2="255" y2="95" class="sa"/><text x="200" y="112" class="am">1,500 מטר</text>
<text x="160" y="150">ראות: 5 ק"מ (8 ק"מ מעל 10,000)</text><text x="160" y="168" class="m">SCVFR: ראות 1,500 מ', 200 רגל מתחת, 1,500 מ' מהצד</text></svg>`,
msa:S0+`<circle cx="160" cy="90" r="70" class="globe"/><line x1="160" y1="20" x2="160" y2="160" class="dash"/><line x1="90" y1="90" x2="230" y2="90" class="dash"/>
<circle cx="160" cy="90" r="4" class="fgr"/><text x="160" y="104" class="m">ARP</text>
<text x="195" y="60" class="am">3,400</text><text x="125" y="60" class="am">2,500</text><text x="125" y="128" class="am">2,100</text><text x="195" y="128" class="am">4,700</text>
<text x="275" y="40" class="m">רדיוס 25 מייל</text><text x="262" y="170" class="m">1,000 רגל מעל המכשול</text></svg>`,
sidstar:S0+ARW+`<rect x="140" y="85" width="40" height="8" class="rwy"/><text x="160" y="110" class="m">שדה</text>
<path d="M180,89 C220,80 250,50 300,30" class="sg" marker-end="url(#ag)"/><text x="270" y="60" class="ag">SID: יציאה</text>
<path d="M20,160 C60,150 100,120 138,92" class="sa" marker-end="url(#ar)"/><text x="60" y="130" class="am">STAR: הגעה</text>
<text x="160" y="20" class="m">שיוט > STAR > גישה > נחיתה</text></svg>`,
holding:S0+ARW+`<path d="M90,70 H230 A30,30 0 0 1 230,130 H90 A30,30 0 0 1 90,70" class="sa"/>
<circle cx="90" cy="130" r="5" class="fgr"/><text x="90" y="155" class="m">נקודת ההמתנה</text>
<line x1="230" y1="130" x2="120" y2="130" class="sa" marker-end="url(#ar)"/><text x="160" y="60" class="am">פניות ימינה, 3°/שנייה</text>
<text x="160" y="100">לג: דקה (עד 14,000) · דקה וחצי (מעל)</text></svg>`,
approach:S0+`<line x1="20" y1="30" x2="290" y2="140" class="sa"/><rect x="280" y="140" width="40" height="6" class="rwy"/>
<circle cx="40" cy="38" r="4" class="fgr"/><text x="40" y="26" class="am">IAF</text>
<circle cx="150" cy="83" r="4" class="fgr"/><text x="150" y="71" class="am">FAF</text>
<line x1="230" y1="40" x2="230" y2="160" class="dash"/><text x="230" y="34" class="m">DA/H או MAP</text>
<text x="160" y="172" class="m">A&lt;91 · B 91-120 · C 121-140 · D 141-165 · E 166+</text></svg>`,
row:tbl(['מצב','מי נותן קדימות'],[['עקיפה','העוקף, סוטה ימינה'],['חזיתית','שניהם סוטים ימינה'],['מתכנסים, אותו סוג','מי שרואה את השני מימינו'],['סוגים שונים','ממונע > ספינת אוויר > דאון > כדור פורח (כל אחד נותן לבאים אחריו)'],['שני נוחתים','הגבוה נותן לנמוך (דאון תמיד עדיף)'],['קרקע','המסיע נותן לממריא']]),
classes:tbl(['מרחב','מי מותר','מי מופרד ממי'],[['A','רק IFR','כולם מכולם'],['C','IFR + VFR','IFR מכולם. VFR מ-IFR'],['D','IFR + VFR','IFR מ-IFR בלבד. השאר מידע'],['G','VFR (בישראל בלי IFR)','לא מבוקר, מידע לפי בקשה']]),
handoff:S0+ARW+`<line x1="160" y1="20" x2="160" y2="160" class="sr"/><text x="160" y="176" class="am">גבול</text>
<text x="80" y="30">יחידה A</text><text x="240" y="30">יחידה B</text>
${PLANE(70,95,1.3)}<line x1="90" y1="95" x2="150" y2="95" class="dash"/>
<text x="90" y="70" class="ag">קשר עובר כאן</text><text x="90" y="125" class="m">(5 דק' לפני / מיד במכ"מ)</text>
<text x="235" y="95" class="am">האחריות רק בגבול</text></svg>`,
vert:tbl(['גובה','הפרדה אנכית'],[['מתחת ל-FL290','1,000 רגל'],['FL290-FL410 ב-RVSM','1,000 רגל'],['FL290 ומעלה בלי RVSM','2,000 רגל'],['מעל FL410','2,000 רגל']]),
longtime:tbl(['מצב (אותו גובה, אותו כיוון)','זמן'],[['בסיס','15 דק\''],['עם עזרי ניווט','10 דק\''],['הקדמי מהיר ב-20 קשר','5 דק\''],['הקדמי מהיר ב-40 קשר','3 דק\''],['מנוגדים שחוצים גבהים','10 דק\' מהחצייה'],['ממריאים מתפצלים 45°','1 דק\''],['ממריאים, הקדמי מהיר ב-40','2 דק\''],['ממריא יחצה גובה של הקודם','5 דק\'']]),
wtcat:tbl(['קטגוריה','משקל'],[['Super','A380'],['Heavy','136,000 ק"ג ומעלה'],['Medium','7,000 עד 136,000'],['Light','מתחת ל-7,000']]),
handoff3:tbl(['סוג','מה עובר','תשובה'],[['Handoff','זיהוי + קשר','Radar contact'],['Point out','זיהוי, בלי קשר','Point out approved'],['Traffic','תיאום הפרדה','Traffic observed']]),
vector:S0+ARW+`<line x1="160" y1="20" x2="160" y2="160" class="sr"/><text x="160" y="176" class="m">גבול המרחב</text>
<line x1="138" y1="20" x2="138" y2="160" class="dash"/><text x="110" y="34" class="am">2.5 מייל</text>
${PLANE(40,110,1.2)}<path d="M58,110 L120,60" class="sa" marker-end="url(#ar)"/><text x="70" y="150" class="m">וקטור: כיוון + סיבה + גבול</text></svg>`,
wakesep:tbl(['קדמי \\ אחורי','Heavy','Medium','Light'],[['Super (A380)','6','7','8'],['Heavy (וגם B757)','4','5','6'],['Medium','-','-','5']])+'<div class="m" style="font-size:12.5px;margin-top:4px">במייל, הפרדת מכ"מ למערבולות</div>',
final:S0+ARW+`<rect x="270" y="86" width="44" height="8" class="rwy"/><line x1="40" y1="90" x2="270" y2="90" class="dash"/>
<line x1="60" y1="150" x2="130" y2="90" class="sa" marker-end="url(#ar)"/><text x="52" y="118" class="am">עד 30°</text>
<line x1="130" y1="100" x2="270" y2="100" class="sm"/><text x="200" y="116" class="am">לפחות 7 מייל</text>
<text x="160" y="40">מיוצב מייל לפני ה-GS, מלמטה</text><text x="160" y="58" class="m">אין בקרת מהירות ב-4 מייל האחרונים</text></svg>`,
dump:S0+`${PLANE(160,90,1.6)}<path d="M140,96 q-30,20 -60,50" class="dash"/>
<line x1="160" y1="60" x2="160" y2="80" class="sa"/><text x="160" y="52" class="am">1,000 רגל מעל</text>
<line x1="160" y1="100" x2="160" y2="150" class="sr"/><text x="160" y="168" class="am">3,000 רגל מתחת</text>
<text x="260" y="94" class="am">10 מייל לצד</text><text x="60" y="40" class="m">מאחור: 15 דק' / 50 מייל</text><text x="250" y="20" class="m">מעל 6,000 רגל, מעל הים</text></svg>`
};
