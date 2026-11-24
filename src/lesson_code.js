
// ---------- lessons ----------
function lesN(ch){return CH.find(c=>c.id===ch).sum.length}
function lesDone(ch){return (S.les[ch]||0)>=lesN(ch)}
function lesLabel(ch){const n=lesN(ch),k=Math.min(S.les[ch]||0,n);return k>=n?'שיעור ✓':k?`שיעור ${k}/${n}`:'שיעור'}
function openLesson(ch){const k=S.les[ch]||0;go('les',{ch,step:k>=lesN(ch)?0:k})}
let lesChecks=null;
function lesson(arg){
  const c=CH.find(x=>x.id===arg.ch);const n=c.sum.length;const step=arg.step;
  if(step>=n)return lessonEnd(c);
  const sec=c.sum[step];const T=TEACH[sec.h]||{p:[]};
  const pool=(SECMAP[c.id]&&SECMAP[c.id][step]||[]).filter(id=>CARDS[id]);
  const pick=pool.slice().sort((a,b)=>{const A=st(a),B=st(b);return ((A?A.b:-1)-(B?B.b:-1))||(Math.random()-.5)});
  let chosen=[];const mc=pick.find(id=>CARDS[id].w);if(mc)chosen.push(mc);const other=pick.find(id=>id!==mc);if(other)chosen.push(other);
  lesChecks={ids:chosen,done:0,arg};
  let h=`<header class="top"><button class="btn ghost" data-home>→ יציאה</button><span class="pill">${esc(chName(c.id))} · שלב ${step+1}/${n}</span></header>
  <div class="dots">${c.sum.map((s,i)=>`<i class="${i<step?'d':i===step?'c':''}"></i>`).join('')}</div>
  <article class="lesson fade"><h2>${esc(sec.h)}</h2>
  ${T.p.map(p=>`<p>${esc(p)}</p>`).join('')}
  ${T.svg&&DIAG[T.svg]?`<figure class="fig">${DIAG[T.svg]}</figure>`:''}
  ${T.ex?`<div class="box ex"><b>דוגמה מהעבודה</b>${esc(T.ex)}</div>`:''}
  ${T.mem?`<div class="box mem"><b>איך לזכור</b>${esc(T.mem)}</div>`:''}
  <details class="keyp"><summary>נקודות המפתח (מהשקפים)</summary><ul>${sec.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></details>
  </article>
  ${chosen.length?`<h3 class="sec">בדוק שהבנת</h3><div id="checks"></div>`:''}
  <div class="row" style="margin-top:14px">${step>0?`<button class="btn sec" id="prev">→ הקודם</button>`:''}<button class="btn pri" id="nextStep" ${chosen.length?'disabled':''}>${step+1<n?'לשלב הבא ▸':'סיום השיעור ▸'}</button></div>
  ${chosen.length?`<div class="hint"><button class="btn ghost" id="skipChk" style="padding:4px">דלג על הבדיקה</button></div>`:''}`;
  app.innerHTML=h;
  app.querySelector('[data-home]').onclick=()=>go('home');
  const advance=()=>{S.les[c.id]=Math.max(S.les[c.id]||0,step+1);save();go('les',{ch:c.id,step:step+1})};
  $('#nextStep').onclick=advance;
  const pv=$('#prev');if(pv)pv.onclick=()=>go('les',{ch:c.id,step:step-1});
  const sk=$('#skipChk');if(sk)sk.onclick=()=>{$('#nextStep').disabled=false;sk.remove()};
  if(chosen.length)renderCheck(0);
}
function renderCheck(i){
  const box=$('#checks');if(!box)return;const id=lesChecks.ids[i];const c=CARDS[id];
  const wrap=document.createElement('div');wrap.className='strip chk fade';
  wrap.innerHTML=`<div class="q">${esc(c.q)}</div>`;
  box.appendChild(wrap);
  const finish=ok=>{grade(id,ok,false);lesChecks.done++;
    const fb=document.createElement('div');fb.className='fb '+(ok?'ok':'bad');
    fb.innerHTML=`<b>${ok?'נכון':'לא נכון'}</b>${ok?'':'התשובה: '+esc(c.a)}${c.e?`<div class="why">${esc(c.e)}</div>`:''}${ok?'':'<div class="why muted">הכרטיס הזה יחזור אליך מחר בסשן היומי.</div>'}`;
    wrap.appendChild(fb);
    if(i+1<lesChecks.ids.length)renderCheck(i+1);else{const nb=$('#nextStep');nb.disabled=false;const sk=$('#skipChk');if(sk)sk.remove()}};
  if(c.w){
    const opts=shuffle([c.a].concat(c.w));const od=document.createElement('div');od.className='opts';
    od.innerHTML=opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="k">${k+1}</span><span>${esc(o)}</span></button>`).join('');
    wrap.appendChild(od);
    od.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;const ok=opts[k]===c.a;
      od.querySelectorAll('.opt').forEach((x,j)=>{x.disabled=true;if(opts[j]===c.a)x.classList.add('ok');else if(j===k)x.classList.add('bad');else x.classList.add('dim')});finish(ok)});
  } else {
    const r=document.createElement('div');r.innerHTML=`<button class="btn sec block">נסה להיזכר, ואז הצג תשובה</button>`;wrap.appendChild(r);
    r.firstChild.onclick=()=>{r.innerHTML=`<div class="reveal"><div class="a">${esc(c.a)}</div></div><div class="row"><button class="btn sec" data-y="0" style="border-color:rgba(255,107,107,.5)">לא ידעתי</button><button class="btn sec" data-y="1" style="border-color:rgba(63,210,154,.6)">ידעתי</button></div>`;
      r.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{r.querySelector('.row').remove();finish(b.dataset.y==='1')})};
  }
}
function lessonEnd(c){
  S.les[c.id]=Math.max(S.les[c.id]||0,c.sum.length);S.read[c.id]=1;save();
  const nxt=CH[CH.indexOf(c)+1];
  let h=`<header class="top"><button class="btn ghost" data-home>→ חזרה</button><span class="pill">סוף השיעור</span></header>
  <section class="hero fade"><div class="lbl">סיימת שיעור</div><h2>${esc(c.t)}</h2>
  <p class="muted" style="margin:0 0 12px">עכשיו הכי חשוב לתרגל. מחר הכרטיסים של הפרק יחזרו בסשן היומי.</p>
  <div class="row"><button class="btn pri" data-pr="${c.id}">תרגל את הפרק עכשיו ▸</button>${nxt?`<button class="btn sec" data-les="${nxt.id}">לשיעור הבא: ${esc(chName(nxt.id))}</button>`:''}</div></section>
  <h3 class="sec">דף סיכום</h3>`;
  c.sum.forEach(s=>{h+=`<div class="sec-block"><h3>${esc(s.h)}</h3><ul>${s.b.map(b=>b.startsWith('💡')?`<li class="tip">${esc(b)}</li>`:`<li>${esc(b)}</li>`).join('')}</ul>${TEACH[s.h]&&TEACH[s.h].mem?`<div class="box mem" style="margin-top:8px"><b>איך לזכור</b>${esc(TEACH[s.h].mem)}</div>`:''}</div>`});
  app.innerHTML=h;
  app.querySelector('[data-home]').onclick=()=>go('home');
  app.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>startChapter(b.dataset.pr));
  app.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>openLesson(b.dataset.les));
}
