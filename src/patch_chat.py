p='template.html'; s=open(p,encoding='utf8').read()
def rep(old,new):
    global s
    assert s.count(old)==1, 'bad: '+old[:70]
    s=s.replace(old,new)

rep('</style>','''#chatFab{position:fixed;bottom:18px;left:16px;z-index:60;background:var(--amber);color:#1a1205;border:0;border-radius:999px;padding:12px 16px;font-weight:700;font-size:15px;box-shadow:0 6px 20px rgba(0,0,0,.45)}
#chat{position:fixed;inset:0;z-index:80;background:var(--bg);display:none;flex-direction:column}
#chat.on{display:flex}
#chat .ch-top{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line)}
#chat .ch-top b{font-size:17px}
#chat .ch-top .btn{white-space:nowrap}
#chat .ch-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}
#chat .m{padding:11px 13px;border-radius:14px;line-height:1.6;font-size:15.5px;white-space:pre-wrap;max-width:92%}
#chat .m.u{align-self:flex-start;background:var(--panel2);border:1px solid var(--line)}
#chat .m.a{align-self:flex-end;background:#13283a;border:1px solid #24435c;border-right:3px solid var(--amber)}
#chat .m.n{align-self:center;color:var(--mute);font-size:13.5px;text-align:center;background:none;white-space:normal}
#chat .ctx{font-size:13px;color:var(--mute);border:1px dashed var(--line);border-radius:10px;padding:8px 10px;white-space:pre-line}
#chat .src{font-size:12.5px;color:var(--mute);margin-top:6px}
#chat .sugg{display:flex;flex-wrap:wrap;gap:8px}
#chat .sugg button{background:var(--panel2);border:1px solid var(--line);border-radius:999px;padding:7px 12px;font-size:13.5px;color:inherit}
#chat .ch-in{display:flex;gap:8px;padding:10px 12px 14px;border-top:1px solid var(--line);max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}
#chat textarea{flex:1;resize:none;background:var(--panel2);color:inherit;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;font-size:16px;min-height:46px;max-height:140px}
#chat .lsec{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;white-space:normal}
#chat .lsec h4{margin:0 0 6px;color:var(--amber2)} #chat .lsec ul{margin:0;padding-right:18px}
.askx{margin-top:8px}
#app{padding-bottom:70px}
</style>''')

rep('<div id="zoom">','''<button id="chatFab">💬 שאל על החומר</button>
<div id="chat"><div class="ch-top"><b>שאל על החומר</b><div class="row" style="gap:6px"><button class="btn ghost" id="chNew" style="padding:6px 8px">שיחה חדשה</button><button class="btn ghost" id="chX" style="padding:6px 8px">✕ סגור</button></div></div>
<div class="ch-log" id="chLog"></div>
<div class="ch-in"><textarea id="chIn" rows="1" placeholder="למשל: מה ההבדל בין Class C ל-Class D?"></textarea><button class="btn pri" id="chGo">שלח</button></div></div>
<div id="zoom">''')

# typing in inputs must not trigger quiz keys
rep("document.addEventListener('keydown',e=>{if(keyHandler)keyHandler(e)});",
    "document.addEventListener('keydown',e=>{if(e.target&&/^(TEXTAREA|INPUT)$/.test(e.target.tagName))return;if(keyHandler)keyHandler(e)});")

# ask button inside explain box
rep("""  h+=`<h4>כל הפרטים למבחן</h4><ul>${sec.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`;
  return h}""","""  h+=`<h4>כל הפרטים למבחן</h4><ul>${sec.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`;
  h+=`<button class="btn sec block askx" data-ask="${XR.length?XR.findIndex(r=>r.id===id&&r.chosen===chosen):-1}">💬 עדיין לא ברור? שאל על זה</button>`;
  return h}""")

rep("""  const z=e.target.closest('[data-zoom]');if(z){openZoom(z.dataset.zoom)}""","""  const z=e.target.closest('[data-zoom]');if(z){openZoom(z.dataset.zoom);return}
  const ak=e.target.closest('[data-ask]');if(ak){const r=XR[+ak.dataset.ask];openChat(r?r:null);return}""")

rep("\nrender();\n})();","""
// ---------- chat ----------
const CHAT={msgs:[],ctx:null,busy:false,ab:null};let sampleFn;let chatPrevKeys=null;
const chLog=$('#chLog'),chIn=$('#chIn'),chEl=$('#chat');
function allSections(){const out=[];CH.forEach(c=>c.sum.forEach((sec,i)=>{const T=TEACH[sec.h]||{p:[]};out.push({ch:c.id,chT:c.t,h:sec.h,b:sec.b,T,text:(sec.h+' '+sec.b.join(' ')+' '+T.p.join(' ')+' '+(T.ex||'')+' '+(T.mem||'')).toLowerCase()})}));return out}
let SECS=null;
function searchMat(q,k){SECS=SECS||allSections();
  const toks=String(q).toLowerCase().split(/[\\s,.:;()?!"'\\/]+/).map(t=>t.replace(/^[הבלמשוכ](?=[\\u05d0-\\u05ea]{3})/,'')).filter(t=>t.length>1);
  const STOP=['מה','זה','זו','את','של','על','עם','או','גם','לא','כן','אם','מי','איך','למה','מתי','איפה','יש','אין','הוא','היא','בין','לי','אני','מהו','מהי','כל','רק','עוד','אחד','אחת','the','is','of','what'];
  const ts=toks.filter(t=>!STOP.includes(t));const N=SECS.length;
  const w=ts.map(t=>{const df=SECS.filter(x=>x.text.includes(t)).length;return df?Math.log((N+1)/df):0});
  const sc=SECS.map(x=>{let n=0;ts.forEach((t,i)=>{if(x.text.includes(t))n+=w[i];if(x.h.toLowerCase().includes(t))n+=w[i]})
    ;return {x,n}}).filter(o=>o.n>0).sort((a,b)=>b.n-a.n);
  return sc.slice(0,k||4).map(o=>o.x)}
function secText(x){return `[${x.chT} > ${x.h}]\\n`+x.T.p.join('\\n')+(x.T.ex?'\\nדוגמה: '+x.T.ex:'')+(x.T.mem?'\\nלזכור: '+x.T.mem:'')+'\\nנקודות: '+x.b.join(' | ')}
const CHAT_RULES=`אתה מורה פרטי לחניך בקורס בקרת טיסה בישראל (קורס 122), בחומר העיוני של בקרה אזרחית. הוא לא הקשיב בשיעורים, אז תסביר מאפס.
כללים:
- לפני שאתה עונה, השתמש בכלי search_material כדי למצוא מה כתוב בחומר של הקורס. אפשר לחפש כמה פעמים, במילים שונות (עברית ואנגלית, למשל "שירות מידע" ו-ATIS).
- תענה לפי החומר של הקורס. כשהקורס אומר משהו שונה מ-ICAO הרשמי, הקורס קובע למבחן, ותגיד את זה.
- אם משהו לא מופיע בחומר, תגיד "זה לא מופיע בחומר של הקורס" ואז תסביר מהידע הכללי שלך, רק אם אתה בטוח שזה נכון.
- עברית פשוטה וישירה, משפטים קצרים. בלי מקפים ארוכים. בלי Markdown: בלי כוכביות, בלי #. אפשר שורות חדשות ורשימה עם "-".
- קצר ככל האפשר: הסבר, דוגמה מהעבודה של בקר אם עוזרת, ומה חשוב לזכור למבחן.
- אם יש מלכודת נפוצה במבחן על הנושא, תציין אותה במשפט אחד.`;
function chatAdd(cls,text){const d=document.createElement('div');d.className='m '+cls;d.textContent=text;chLog.appendChild(d);chLog.scrollTop=chLog.scrollHeight;return d}
function chatIntro(){chLog.innerHTML='';
  if(CHAT.ctx){const c=document.createElement('div');c.className='ctx';c.textContent='על השאלה: '+CHAT.ctx.q+'\\nהתשובה הנכונה: '+CHAT.ctx.a+(CHAT.ctx.me&&CHAT.ctx.me!==CHAT.ctx.a?'\\nמה שבחרת: '+CHAT.ctx.me:'');chLog.appendChild(c)}
  const n=chatAdd('n',sampleFn===null?'הצ\\'אט עם Claude עובד כשפותחים את הכלי מתוך Claude. כאן אני מחפש בחומר ומציג את הקטעים שמתאימים לשאלה.':'שאל כל דבר על החומר. אני עונה לפי מה שנלמד בקורס.');
  const sg=document.createElement('div');sg.className='sugg';
  (CHAT.ctx?['למה התשובה הזאת נכונה?','למה מה שבחרתי לא נכון?','תן לי דוגמה מהעבודה']:['מה ההבדל בין Class C ל-Class D?','איך עובדת הפרדת WT במכ"מ?','מה זה QNH ומתי מכיילים 1013?']).forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{chIn.value=t;chatSend()};sg.appendChild(b)});
  chLog.appendChild(sg)}
async function openChat(r){
  if(r){const c=CARDS[r.id];CHAT.ctx={q:c.q,a:c.a,me:r.chosen,e:c.e,sec:CH[c.ci].sum[secOf(c)].h};CHAT.msgs=[]}
  chEl.classList.add('on');chatPrevKeys=keyHandler;setKeys(e=>{if(e.key==='Escape')closeChat()});
  if(sampleFn===undefined){try{sampleFn=await Promise.race([window.claude&&window.claude.use?window.claude.use('sample'):Promise.resolve(null),new Promise(r=>setTimeout(()=>r(null),4000))])}catch(e){sampleFn=null}}
  if(!CHAT.msgs.length)chatIntro();
  setTimeout(()=>chIn.focus(),50)}
function closeChat(){chEl.classList.remove('on');setKeys(chatPrevKeys);if(CHAT.ab)CHAT.ab.abort()}
function localAnswer(q){const hits=searchMat(q,3);
  if(!hits.length){chatAdd('n','לא מצאתי בחומר משהו שמתאים. נסה מילים אחרות, למשל המונח באנגלית.');return}
  hits.forEach(x=>{const d=document.createElement('div');d.className='m a lsec';d.innerHTML=`<h4>${esc(x.chT)}: ${esc(x.h)}</h4>`+x.T.p.slice(0,3).map(p=>`<p style="margin:4px 0">${esc(p)}</p>`).join('')+`<ul>${x.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`;chLog.appendChild(d)});chLog.scrollTop=chLog.scrollHeight}
async function chatSend(){
  const q=chIn.value.trim();if(!q||CHAT.busy)return;chIn.value='';
  const sg=chLog.querySelector('.sugg');if(sg)sg.remove();
  chatAdd('u',q);
  if(!sampleFn){localAnswer(q);return}
  let first=CHAT.msgs.length?q:CHAT_RULES+(CHAT.ctx?`\\n\\nהחניך שואל על שאלת תרגול:\\nשאלה: ${CHAT.ctx.q}\\nתשובה נכונה: ${CHAT.ctx.a}${CHAT.ctx.me&&CHAT.ctx.me!==CHAT.ctx.a?'\\nהוא בחר: '+CHAT.ctx.me:''}\\nהסבר קצר שיש באפליקציה: ${CHAT.ctx.e}\\nהנושא בחומר: ${CHAT.ctx.sec}`:'')+'\\n\\nהשאלה של החניך:\\n'+q;
  CHAT.msgs.push({role:'user',content:first});
  const out=chatAdd('a','חושב...');CHAT.busy=true;$('#chGo').disabled=true;const used=[];
  CHAT.ab=new AbortController();
  try{
    const r=await sampleFn(CHAT.msgs,{cache:false,signal:CHAT.ab.signal,modelTier:'default',
      onText:({text})=>{out.textContent=text;chLog.scrollTop=chLog.scrollHeight},
      tools:[{name:'search_material',description:'מחפש בחומר של הקורס (סיכומי שקפים והסברים) ומחזיר את הקטעים המתאימים ביותר. קלט: מילות חיפוש בעברית או באנגלית.',
        inputSchema:{type:'object',properties:{query:{type:'string'}},required:['query']},
        execute:({query})=>{const h=searchMat(query,4);h.forEach(x=>{if(!used.includes(x.h))used.push(x.h)});return h.length?h.map(secText).join('\\n\\n').slice(0,9000):'לא נמצא קטע מתאים. נסה מילים אחרות.'}}]});
    out.textContent=r.text||out.textContent;CHAT.msgs.push({role:'assistant',content:r.text||''});
    if(used.length){const s2=document.createElement('div');s2.className='src';s2.textContent='מהחומר: '+used.slice(0,4).join(' · ');out.appendChild(s2)}
  }catch(e){CHAT.msgs.pop();
    if(e&&e.code==='not_granted'){sampleFn=null;out.remove();chatAdd('n','אין הרשאה לשאול את Claude. מציג את הקטעים מהחומר במקום.');localAnswer(q)}
    else if(e&&e.name==='AbortError'){out.textContent='(בוטל)'}
    else{out.textContent=e&&e.code==='rate_limited'?'יותר מדי שאלות ברצף. חכה רגע ונסה שוב.':'משהו השתבש. נסה שוב.'}}
  CHAT.busy=false;$('#chGo').disabled=false;CHAT.ab=null}
$('#chatFab').onclick=()=>openChat(null);$('#chX').onclick=closeChat;
$('#chNew').onclick=()=>{CHAT.msgs=[];CHAT.ctx=null;chatIntro()};
$('#chGo').onclick=chatSend;
chIn.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();chatSend()}});
chIn.addEventListener('input',()=>{chIn.style.height='auto';chIn.style.height=Math.min(140,chIn.scrollHeight)+'px'});
render();
})();""")
open(p,'w',encoding='utf8').write(s)
print('chat ok')
