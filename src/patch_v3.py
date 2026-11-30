import re
p='template.html'; s=open(p,encoding='utf8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    assert n>=1, 'missing: '+old[:80]
    if cnt==1: assert n==1, 'multiple: '+old[:80]
    s=s.replace(old,new)

# ---------- CSS ----------
rep('</style>','''.strip .q,.chk .q,.qq{white-space:pre-line}
.chart{position:relative;margin:0 0 12px;background:#fff;border-radius:12px;overflow:hidden;border:1px solid var(--line)}
.chart img{display:block;width:100%;max-height:340px;object-fit:contain;cursor:zoom-in;background:#fff}
.chart .zb{position:absolute;bottom:8px;left:8px;background:rgba(8,18,28,.85);color:#fff;border:1px solid var(--line);border-radius:9px;padding:6px 10px;font-size:13px}
.xbtn{margin-top:10px}
.xbox{margin-top:10px;background:var(--panel2);border:1px solid var(--line);border-right:3px solid var(--amber);border-radius:12px;padding:14px;font-size:15px;line-height:1.6}
.xbox h4{margin:12px 0 6px;color:var(--amber2);font-size:16px}
.xbox .ans{margin:2px 0}.xbox .ans b{color:var(--green)}.xbox .ans.me b{color:var(--red)}
.xbox p{margin:6px 0}.xbox ul{padding-right:18px;margin:6px 0}.xbox li{margin:4px 0}
.xbox .fig{background:var(--bg2)}
#zoom{position:fixed;inset:0;z-index:90;background:rgba(3,8,14,.96);display:none;touch-action:none;overflow:hidden}
#zoom.on{display:block}
#zoom img{position:absolute;top:0;left:0;transform-origin:0 0;user-select:none;-webkit-user-drag:none;background:#fff;max-width:none}
#zoom .zt{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:8px;justify-content:space-between;z-index:2}
#zoom .zt div{display:flex;gap:8px}
#zoom .zt button{background:rgba(16,30,44,.92);color:#fff;border:1px solid var(--line);border-radius:10px;min-width:44px;height:44px;font-size:18px;padding:0 12px}
#zoom .zh{position:absolute;bottom:12px;left:0;right:0;text-align:center;color:var(--mute);font-size:12.5px}
</style>''')
rep('<div class="toast" id="toast"></div>','''<div class="toast" id="toast"></div>
<div id="zoom"><div class="zt"><button id="zx">✕ סגור</button><div><button id="zm">−</button><button id="zr">↺</button><button id="zp">+</button></div></div><img id="zi" alt=""><div class="zh">גלגלת או צביטה = זום · גרירה = הזזה · לחיצה כפולה = הגדלה</div></div>''')

# ---------- cards from QB ----------
rep("CH.forEach((c,ci)=>{BYCH[c.id]=[];c.cards.forEach((k,i)=>{const id=k._id||c.id+'-'+i;CARDS[id]={id,ch:c.id,ci,q:k[0],a:k[1],e:k[2]||'',w:k[3]||null};BYCH[c.id].push(id)})});",
"""CH.forEach((c,ci)=>{BYCH[c.id]=[];c.cards.forEach((k,i)=>{const id=k._id||c.id+'-'+i;CARDS[id]={id,ch:c.id,ci,q:k[0],a:k[1],e:k[2]||'',w:k[3]||null};BYCH[c.id].push(id)})});
for(const ch in SECMAP)(SECMAP[ch]||[]).forEach((ids,si)=>ids.forEach(id=>{if(CARDS[id]&&CARDS[id].s==null)CARDS[id].s=si}));
const IMGSEC={charts:[null,'c08','c21','c12','sd21']};
for(const ch in QB){const ci=CH.findIndex(c=>c.id===ch);if(ci<0)continue;const ids=[];
  QB[ch].forEach((x,n)=>{const id='x-'+ch+'-'+n;const ans=x[4];const fx=ans!=null;const ai=fx?ans:0;const o=x[2];
    CARDS[id]={id,ch,ci,q:x[1],a:o[ai],w:o.filter((_,j)=>j!==ai),e:x[3]||'',s:x[0],qb:1,fixed:fx?o.slice():null,img:x[5]||(IMGSEC[ch]&&IMGSEC[ch][x[0]])||null};ids.push(id)});
  BYCH[ch]=ids.concat(BYCH[ch])}
const LET='אבגדהו';
function optList(c){return c.fixed?c.fixed.slice():shuffle([c.a].concat(c.w))}
function optsHTML(opts){return opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="k">${LET[k]}</span><span>${esc(o)}</span></button>`).join('')}
function chartHTML(key){return IMG[key]?`<div class="chart"><img src="${IMG[key]}" data-zoom="${key}" alt="דפית"><button class="zb" data-zoom="${key}">🔍 הגדל</button></div>`:''}
function secOf(c){const ch=CH[c.ci];if(c.s!=null&&ch.sum[c.s])return c.s;
  const words=(c.q+' '+c.a).split(/[\\s,.:()?"']+/).filter(w=>w.length>2);let best=0,bs=-1;
  ch.sum.forEach((sec,i)=>{const t=sec.h+' '+sec.b.join(' ');let sc=0;words.forEach(w=>{if(t.includes(w))sc++});if(sc>bs){bs=sc;best=i}});return best}
const XR=[];
function xb(id,chosen){const k=XR.push({id,chosen})-1;return `<button class="btn sec block xbtn" data-x="${k}">📖 הסבר לי את החומר</button><div class="xbox" hidden></div>`}
function explainHTML(id,chosen){const c=CARDS[id];const ch=CH[c.ci];const si=secOf(c);const sec=ch.sum[si];const T=TEACH[sec.h]||{p:[]};
  let h=`<div class="ans"><b>התשובה הנכונה:</b> ${esc(c.a)}</div>`;
  if(chosen!=null&&chosen!==c.a)h+=`<div class="ans me"><b>מה שבחרת:</b> ${esc(chosen)}</div>`;
  if(c.e)h+=`<h4>למה</h4><p>${esc(c.e)}</p>`;
  h+=`<h4>החומר: ${esc(sec.h)}</h4>`+T.p.map(x=>`<p>${esc(x)}</p>`).join('');
  if(T.svg&&DIAG[T.svg])h+=`<figure class="fig">${DIAG[T.svg]}</figure>`;
  if(T.img&&T.img!==c.img)h+=chartHTML(T.img);
  if(T.ex)h+=`<div class="box ex"><b>דוגמה מהעבודה</b>${esc(T.ex)}</div>`;
  if(T.mem)h+=`<div class="box mem"><b>איך לזכור</b>${esc(T.mem)}</div>`;
  h+=`<h4>כל הפרטים למבחן</h4><ul>${sec.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`;
  return h}
""")

# ---------- question view ----------
rep("""<div class="q">${esc(c.q)}</div></div>`;
  if(c.w){
    const opts=shuffle([c.a].concat(c.w));s.opts=opts;
    h+=`<div class="opts">${opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="k">${k+1}</span><span>${esc(o)}</span></button>`).join('')}</div><div id="after"></div>""",
"""<div class="q">${esc(c.q)}</div></div>`;
  if(c.img)h+=chartHTML(c.img);
  if(c.w){
    const opts=optList(c);s.opts=opts;
    h+=`<div class="opts">${optsHTML(opts)}</div><div id="after"></div>""")
rep("""${c.e?`<div class="muted" style="margin-top:6px">${esc(c.e)}</div>`:''}</div>
     <div class="row">""","""${c.e?`<div class="muted" style="margin-top:6px">${esc(c.e)}</div>`:''}${xb(id,null)}</div>
     <div class="row">""")
rep("""${!ok&&s.mode!=='exam'?'<div class="why muted">הכרטיס יחזור עוד כמה שאלות.</div>':''}</div>
  <button""","""${!ok&&s.mode!=='exam'?'<div class="why muted">השאלה תחזור עוד כמה שאלות.</div>':''}${xb(id,s.opts[k])}</div>
  <button""")
# end screen + weak list explain
rep("""${c.e?`<div class="muted" style="font-size:13.5px">${esc(c.e)}</div>`:''}</li>`}).join('')}</ul></div>`}
  app.innerHTML=h;$('#hm')""","""${c.e?`<div class="muted" style="font-size:13.5px">${esc(c.e)}</div>`:''}${xb(id,null)}</li>`}).join('')}</ul></div>`}
  app.innerHTML=h;$('#hm')""")
rep("""<div class="qq">${esc(c.q)}</div><div class="aa">${esc(c.a)}</div></li>`}).join('')}</ul></div>`}""","""<div class="qq">${esc(c.q)}</div><div class="aa">${esc(c.a)}</div>${c.e?`<div class="muted" style="font-size:13.5px">${esc(c.e)}</div>`:''}${xb(id,null)}</li>`}).join('')}</ul></div>`}""")

# exam: only exam-style bank
rep("let pool=[];chs.forEach(c=>pool=pool.concat(BYCH[c].filter(id=>CARDS[id].w)));","let pool=[];chs.forEach(c=>pool=pool.concat(BYCH[c].filter(id=>CARDS[id].qb)));")
rep("rad:'מכ\"מ ותקשורת',","rad:'מכ\"מ ותקשורת',charts:'דפיות',")

# ---------- lesson ----------
rep("""  const pool=(SECMAP[c.id]&&SECMAP[c.id][step]||[]).filter(id=>CARDS[id]);
  const pick=pool.slice().sort((a,b)=>{const A=st(a),B=st(b);return ((A?A.b:-1)-(B?B.b:-1))||(Math.random()-.5)});
  let chosen=[];const mc=pick.find(id=>CARDS[id].w);if(mc)chosen.push(mc);const other=pick.find(id=>id!==mc);if(other)chosen.push(other);""",
"""  const byKnow=a=>a.slice().sort((x,y)=>{const A=st(x),B=st(y);return ((A?A.b:-1)-(B?B.b:-1))||(Math.random()-.5)});
  let chosen=byKnow(BYCH[c.id].filter(id=>CARDS[id].qb&&CARDS[id].s===step)).slice(0,3);
  if(chosen.length<2){const old=byKnow((SECMAP[c.id]&&SECMAP[c.id][step]||[]).filter(id=>CARDS[id]&&CARDS[id].w));chosen=chosen.concat(old.slice(0,2-chosen.length))}""")
rep("""  ${T.svg&&DIAG[T.svg]?`<figure class="fig">${DIAG[T.svg]}</figure>`:''}
  ${T.ex?""","""  ${T.svg&&DIAG[T.svg]?`<figure class="fig">${DIAG[T.svg]}</figure>`:''}
  ${T.img?chartHTML(T.img):''}
  ${T.ex?""")
rep("""<details class="keyp"><summary>נקודות המפתח (מהשקפים)</summary>""","""<details class="keyp" open><summary>כל הפרטים למבחן</summary>""")
rep("lesChecks={ids:chosen,done:0,arg};","lesChecks={ids:chosen,done:0,arg,img:T.img||null};")
rep("""  wrap.innerHTML=`<div class="q">${esc(c.q)}</div>`;""","""  wrap.innerHTML=`<div class="q">${esc(c.q)}</div>${c.img&&c.img!==lesChecks.img?chartHTML(c.img):''}`;""")
rep("""const finish=ok=>{grade(id,ok,false);lesChecks.done++;""","""const finish=(ok,chosen)=>{grade(id,ok,false);lesChecks.done++;""")
rep("""${ok?'':'<div class="why muted">הכרטיס הזה יחזור אליך מחר בסשן היומי.</div>'}`;""","""${ok?'':'<div class="why muted">השאלה תחזור אליך מחר בסשן היומי.</div>'}${xb(id,chosen===undefined?null:chosen)}`;""")
rep("""    const opts=shuffle([c.a].concat(c.w));const od=document.createElement('div');od.className='opts';
    od.innerHTML=opts.map((o,k)=>`<button class="opt" data-k="${k}"><span class="k">${k+1}</span><span>${esc(o)}</span></button>`).join('');""",
"""    const opts=optList(c);const od=document.createElement('div');od.className='opts';
    od.innerHTML=optsHTML(opts);""")
rep("""else x.classList.add('dim')});finish(ok)});""","""else x.classList.add('dim')});finish(ok,opts[k])});""")
rep("""<p class="muted" style="margin:0 0 12px">עכשיו הכי חשוב לתרגל. מחר הכרטיסים של הפרק יחזרו בסשן היומי.</p>""","""<p class="muted" style="margin:0 0 12px">עכשיו הכי חשוב לתרגל. מחר השאלות של הפרק יחזרו בסשן היומי.</p>""")

# keyboard: letters too
rep("""setKeys(e=>{if(!s.answered&&/^[1-4]$/.test(e.key)&&+e.key<=s.opts.length)pickOpt(+e.key-1);""","""setKeys(e=>{const li=LET.indexOf(e.key);if(!s.answered&&li>=0&&li<s.opts.length){pickOpt(li);return}if(!s.answered&&/^[1-4]$/.test(e.key)&&+e.key<=s.opts.length)pickOpt(+e.key-1);""")

# ---------- global delegation: explain + zoom ----------
rep("\nrender();\n})();","""
app.addEventListener('click',e=>{
  const b=e.target.closest('.xbtn');
  if(b){const box=b.nextElementSibling;if(box.hidden){if(!box.innerHTML){const r=XR[+b.dataset.x];box.innerHTML=explainHTML(r.id,r.chosen)}box.hidden=false;b.textContent='📖 הסתר הסבר'}else{box.hidden=true;b.textContent='📖 הסבר לי את החומר'}return}
  const z=e.target.closest('[data-zoom]');if(z){openZoom(z.dataset.zoom)}
});
const ZM={s:1,x:0,y:0,base:1,ptr:new Map(),pinch:null};
const zEl=$('#zoom'),zImg=$('#zi');let prevKeys=null;
function zApply(){zImg.style.transform=`translate(${ZM.x}px,${ZM.y}px) scale(${ZM.s})`}
function zFit(){const W=zEl.clientWidth,H=zEl.clientHeight;const iw=zImg.naturalWidth,ih=zImg.naturalHeight;if(!iw)return;ZM.base=Math.min(W/iw,(H-70)/ih);ZM.s=ZM.base;ZM.x=(W-iw*ZM.s)/2;ZM.y=(H-ih*ZM.s)/2+20;zApply()}
function zAt(f,cx,cy){const ns=Math.min(ZM.base*8,Math.max(ZM.base*.8,ZM.s*f));const k=ns/ZM.s;ZM.x=cx-(cx-ZM.x)*k;ZM.y=cy-(cy-ZM.y)*k;ZM.s=ns;zApply()}
function openZoom(key){zImg.onload=zFit;zImg.src=IMG[key];zEl.classList.add('on');if(zImg.complete)zFit();prevKeys=keyHandler;setKeys(e=>{if(e.key==='Escape')closeZoom();if(e.key==='+'||e.key==='=')zAt(1.3,zEl.clientWidth/2,zEl.clientHeight/2);if(e.key==='-')zAt(1/1.3,zEl.clientWidth/2,zEl.clientHeight/2)})}
function closeZoom(){zEl.classList.remove('on');setKeys(prevKeys);ZM.ptr.clear();ZM.pinch=null}
$('#zx').onclick=closeZoom;$('#zr').onclick=zFit;
$('#zp').onclick=()=>zAt(1.4,zEl.clientWidth/2,zEl.clientHeight/2);$('#zm').onclick=()=>zAt(1/1.4,zEl.clientWidth/2,zEl.clientHeight/2);
zEl.addEventListener('wheel',e=>{e.preventDefault();zAt(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY)},{passive:false});
zEl.addEventListener('dblclick',e=>{if(e.target.closest('button'))return;if(ZM.s>ZM.base*1.5)zFit();else zAt(2.5,e.clientX,e.clientY)});
zImg.addEventListener('pointerdown',e=>{zImg.setPointerCapture(e.pointerId);ZM.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ZM.ptr.size===2){const [a,b]=[...ZM.ptr.values()];ZM.pinch={d:Math.hypot(a.x-b.x,a.y-b.y)}}});
zImg.addEventListener('pointermove',e=>{if(!ZM.ptr.has(e.pointerId))return;const p=ZM.ptr.get(e.pointerId);
  if(ZM.ptr.size===1){ZM.x+=e.clientX-p.x;ZM.y+=e.clientY-p.y;zApply()}
  ZM.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ZM.ptr.size===2&&ZM.pinch){const [a,b]=[...ZM.ptr.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(ZM.pinch.d>0)zAt(d/ZM.pinch.d,(a.x+b.x)/2,(a.y+b.y)/2);ZM.pinch.d=d}});
const zUp=e=>{ZM.ptr.delete(e.pointerId);if(ZM.ptr.size<2)ZM.pinch=null};
zImg.addEventListener('pointerup',zUp);zImg.addEventListener('pointercancel',zUp);
window.addEventListener('resize',()=>{if(zEl.classList.contains('on'))zFit()});
render();
})();""")
open(p,'w',encoding='utf8').write(s)
print('ok')
s=open(p,encoding='utf8').read()
old="""const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));"""
assert old in s
s=s.replace(old,"""const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/\\d[\\d,.]*\\s?\\(\\d[\\d,.]*\\)/g,m=>'<span dir="ltr" style="unicode-bidi:isolate">'+m+'</span>');""")
open(p,'w',encoding='utf8').write(s)
