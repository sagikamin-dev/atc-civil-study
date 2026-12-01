p='template.html'; s=open(p,encoding='utf8').read()
def rep(old,new):
    global s
    assert s.count(old)==1, 'bad: '+old[:70]
    s=s.replace(old,new)

rep('</style>','''.pod-now{background:var(--panel);border:1px solid var(--line);border-right:3px solid var(--amber);border-radius:16px;padding:16px;margin:12px 0}
.pod-now .lbl{color:var(--mute);font-size:13px;margin-bottom:6px}
.pod-now .txt{font-size:19px;line-height:1.6;min-height:92px}
.pod-ctl{display:flex;gap:10px;justify-content:center;align-items:center;margin:10px 0}
.pod-ctl button{border-radius:999px;border:1px solid var(--line);background:var(--panel2);color:inherit;width:58px;height:58px;font-size:22px}
.pod-ctl #pPlay{width:84px;height:84px;font-size:32px;background:var(--amber);color:#1a1205;border:0}
.pod-opts{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.pod-bar{height:6px;background:var(--panel2);border-radius:9px;overflow:hidden;margin-top:6px}.pod-bar i{display:block;height:100%;background:var(--amber)}
</style>''')

rep('''    <button class="btn sec" data-go="weak">הכי הרבה טעויות</button>
   </div>''','''    <button class="btn sec" data-go="weak">הכי הרבה טעויות</button>
   </div>
   <button class="btn sec block" data-go="pod" style="margin-top:10px">🎧 האזנה בנהיגה</button>''')

rep("  if(view==='home')return home();","  if(view!=='pod')podStop();\n  if(view==='pod')return podView();\n  if(view==='home')return home();")

rep("function home(){",r"""// ---------- podcast ----------
const POD={q:[],i:0,playing:false,timer:null,voice:null,wake:null,rate:1,gen:0};
function podSpeak(t){t=String(t).replace(/💡/g,'').replace(/[“”"״]/g,'').replace(/\s*→\s*/g,', ואז ').replace(/\s>\s/g,', ואז ').replace(/±/g,'פלוס מינוס ')
  .replace(/(\d)\s?%/g,'$1 אחוז').replace(/°/g,' מעלות').replace(/\bFL\s?(\d+)/g,'פלייט לבל $1').replace(/\bNM\b/g,'מייל').replace(/\s=\s/g,' זה ')
  .replace(/\s?\/\s?/g,' או ').replace(/[()]/g,', ').replace(/\s*\n\s*/g,'. ').replace(/\s{2,}/g,' ').replace(/\s+,/g,',').replace(/(,\s*)+/g,', ').replace(/,\s*\./g,'.').trim();return t}
function podChunks(t){const out=[];const parts=[];podSpeak(t).split(/(?<=[.?!])\s+/).forEach(x=>{x=x.trim();if(!x)return;if(parts.length&&(parts[parts.length-1].length<70||x.length<25)&&parts[parts.length-1].length+x.length<230)parts[parts.length-1]+=' '+x;else parts.push(x)});
  parts.forEach(x=>{
  while(x.length>220){let k=x.lastIndexOf(',',220);if(k<80)k=x.lastIndexOf(' ',220);if(k<40)k=220;out.push(x.slice(0,k+1));x=x.slice(k+1).trim()}if(x)out.push(x)});return out}
function podBuild(){const sel=S.pod.chs,q=[];let segs=0;
  CH.forEach(c=>{if(!sel.includes(c.id))return;
    c.sum.forEach((sec,si)=>{const T=TEACH[sec.h]||{p:[]};const lab=(SHORT[c.id]||c.t)+' · '+sec.h;const seg=segs++;
      const add=(t,pause,show)=>podChunks(t).forEach((x,k,a)=>q.push({t:x,show:show||x,lab,seg,pause:k===a.length-1?(pause||300):150}));
      add((si===0?'פרק חדש: '+c.t+'. ':'')+'הנושא: '+sec.h+'.',700);
      T.p.forEach(x=>add(x,500));
      if(T.ex)add('דוגמה מהעבודה. '+T.ex,500);
      if(T.mem)add('איך לזכור. '+T.mem,700);
      if(S.pod.det)sec.b.forEach(b=>add(b,350));
      if(S.pod.quiz){const ids=(BYCH[c.id]||[]).filter(id=>CARDS[id].qb&&CARDS[id].s===si&&!CARDS[id].img).slice(0,30);
        shuffle(ids.slice()).slice(0,2).forEach(id=>{const k=CARDS[id];const opts=optList(k);
          add('שאלת חזרה. '+k.q,400);
          add('האפשרויות: '+opts.map((o,j)=>LET[j]+'. '+o).join('. ')+'.',6000);
          add('התשובה: '+k.a+'. '+(k.e||''),900)})}
    })});
  POD.q=q;POD.segN=segs}
function podPickVoice(){const v=speechSynthesis.getVoices().filter(v=>/^(he|iw)/i.test(v.lang));POD.voice=v.find(x=>/google/i.test(x.name))||v[0]||null;return POD.voice}
async function podWake(on){try{if(on&&'wakeLock'in navigator&&!POD.wake){POD.wake=await navigator.wakeLock.request('screen');POD.wake.addEventListener('release',()=>{POD.wake=null})}if(!on&&POD.wake){POD.wake.release();POD.wake=null}}catch(e){}}
function podStop(){if(!window.speechSynthesis)return;POD.gen++;POD.playing=false;clearTimeout(POD.timer);speechSynthesis.cancel();podWake(false)}
function podUI(){const it=POD.q[POD.i];const L=$('#pLbl'),T=$('#pTxt');if(!L)return;
  L.textContent=it?it.lab:'';T.textContent=it?it.show:'סיימת את כל הקטעים.';
  $('#pPlay').textContent=POD.playing?'⏸':'▶';
  $('#pPos').textContent=it?`קטע ${it.seg+1} מתוך ${POD.segN}`:'';$('#pBar').style.width=(POD.q.length?POD.i/POD.q.length*100:0)+'%'}
function podStep(){const g=POD.gen;if(!POD.playing)return;const it=POD.q[POD.i];
  if(!it){POD.playing=false;S.pod.i=0;save();podWake(false);podUI();return}
  S.pod.i=POD.i;save();podUI();
  const u=new SpeechSynthesisUtterance(it.t);u.lang='he-IL';if(POD.voice)u.voice=POD.voice;u.rate=S.pod.rate||1;
  let done=false;const fin=()=>{if(done||g!==POD.gen)return;done=true;POD.i++;POD.timer=setTimeout(podStep,it.pause/(S.pod.rate||1))};
  u.onend=fin;u.onerror=e=>{if(e.error==='interrupted'||e.error==='canceled')return;fin()};
  speechSynthesis.speak(u)}
function podPlay(){if(POD.playing){podStop();podUI();return}
  if(!POD.q.length)podBuild();if(POD.i>=POD.q.length)POD.i=0;
  POD.gen++;POD.playing=true;podWake(true);speechSynthesis.cancel();podStep()}
function podSeg(d){const cur=POD.q[POD.i]?POD.q[POD.i].seg:0;let tgt=cur+d;
  if(d<0&&POD.q[POD.i]&&POD.i>0&&POD.q[POD.i-1].seg===cur)tgt=cur;
  tgt=Math.max(0,Math.min(POD.segN-1,tgt));const j=POD.q.findIndex(x=>x.seg===tgt);if(j<0)return;
  const was=POD.playing;podStop();POD.i=j;if(was)podPlay();else podUI()}
function podView(){
  S.pod=S.pod||{chs:['a11','d4444','rbook','emg'],quiz:true,det:false,rate:1,i:0};
  const ok=!!window.speechSynthesis;
  app.innerHTML=`<div class="top"><button class="btn ghost" id="hm">→ בית</button></div>
  <h1 style="margin:6px 0 4px">🎧 האזנה בנהיגה</h1>
  <p class="muted" style="margin:0 0 10px">ההסברים מהשיעורים בקול, ואחרי כל נושא שאלת חזרה: שומעים שאלה ואפשרויות, יש כמה שניות לחשוב, ואז התשובה וההסבר.</p>
  ${ok?'':'<div class="box ex"><b>הדפדפן לא תומך בהקראה</b>נסה לפתוח ב-Chrome.</div>'}
  <div class="chips" id="pCh">${CH.map(c=>`<button class="chip ${S.pod.chs.includes(c.id)?'on':''}" data-c="${c.id}">${esc(SHORT[c.id]||c.t)}</button>`).join('')}</div>
  <div class="pod-opts">
   <button class="chip ${S.pod.quiz?'on':''}" id="pQ">שאלות חזרה</button>
   <button class="chip ${S.pod.det?'on':''}" id="pD">גם רשימת הפרטים</button>
   ${[0.85,1,1.15,1.3].map(r=>`<button class="chip ${S.pod.rate===r?'on':''}" data-r="${r}">×${r}</button>`).join('')}
  </div>
  <div class="pod-now"><div class="lbl" id="pLbl"></div><div class="txt" id="pTxt"></div><div class="pod-bar"><i id="pBar"></i></div><div class="muted" id="pPos" style="font-size:12.5px;margin-top:6px"></div></div>
  <div class="pod-ctl"><button id="pNext" aria-label="נושא הבא">⏭</button><button id="pPlay">▶</button><button id="pPrev" aria-label="נושא קודם">⏮</button></div>
  <p class="muted" id="pVoice" style="font-size:13px;text-align:center"></p>
  <p class="muted" style="font-size:13px;text-align:center">השאר את המסך דולק (הכלי מנסה למנוע ממנו לכבות). חבר לבלוטות' של הרכב ולחץ ▶.</p>`;
  $('#hm').onclick=()=>go('home');
  const rebuild=()=>{podStop();S.pod.i=0;save();podBuild();POD.i=0;podUI()};
  app.querySelectorAll('#pCh .chip').forEach(b=>b.onclick=()=>{const id=b.dataset.c;const a=S.pod.chs;const k=a.indexOf(id);if(k>=0){if(a.length>1)a.splice(k,1)}else a.push(id);b.classList.toggle('on',a.includes(id));rebuild()});
  $('#pQ').onclick=e=>{S.pod.quiz=!S.pod.quiz;e.target.classList.toggle('on',S.pod.quiz);rebuild()};
  $('#pD').onclick=e=>{S.pod.det=!S.pod.det;e.target.classList.toggle('on',S.pod.det);rebuild()};
  app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{S.pod.rate=+b.dataset.r;save();app.querySelectorAll('[data-r]').forEach(x=>x.classList.toggle('on',x===b))});
  $('#pPlay').onclick=podPlay;$('#pNext').onclick=()=>podSeg(1);$('#pPrev').onclick=()=>podSeg(-1);
  podBuild();POD.i=Math.min(S.pod.i||0,Math.max(0,POD.q.length-1));podUI();
  if(ok){const sv=()=>{const v=podPickVoice();const el=$('#pVoice');if(el)el.textContent=v?'קול: '+v.name:'לא נמצא קול בעברית במכשיר. אפשר להוסיף בהגדרות: המרת טקסט לדיבור, עברית.'};sv();speechSynthesis.onvoiceschanged=sv}
  setKeys(e=>{if(e.key===' '){e.preventDefault();podPlay()}})}
function home(){""")
open(p,'w',encoding='utf8').write(s)
print('pod ok')
