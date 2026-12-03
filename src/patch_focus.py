p='template.html'; s=open(p,encoding='utf8').read()
def rep(old,new):
    global s
    assert s.count(old)==1, 'bad %d: %s'%(s.count(old),old[:70])
    s=s.replace(old,new)
rep('</style>','''.focus{background:linear-gradient(180deg,rgba(255,180,60,.10),rgba(255,180,60,.04));border:1px solid rgba(255,180,60,.35);border-radius:14px;padding:12px 14px;margin:10px 0 14px}
.focus .fh{font-weight:700;color:var(--amber2);margin-bottom:6px;font-size:15px}
.focus ul{margin:0;padding-right:18px}.focus li{margin:5px 0;line-height:1.55}
.focus b{color:#ffd28a}
.sec-block .focus{margin-top:8px}
details.allp summary{cursor:pointer;color:var(--mute);font-size:13.5px;margin-top:6px}
</style>''')
rep("function home(){","""const fmtF=t=>esc(t).replace(/\\*\\*(.+?)\\*\\*/g,'<b>$1</b>');
function focusHTML(T,title){return T&&T.focus&&T.focus.length?`<div class="focus"><div class="fh">${title||'🎯 מה חשוב פה למבחן'}</div><ul>${T.focus.map(f=>`<li>${fmtF(f)}</li>`).join('')}</ul></div>`:''}
function home(){""")
# lesson step: focus right under the title
rep("""  <article class="lesson fade"><h2>${esc(sec.h)}</h2>""","""  <article class="lesson fade"><h2>${esc(sec.h)}</h2>
  ${focusHTML(T)}""")
# explain box
rep("""  h+=`<h4>החומר: ${esc(sec.h)}</h4>`+T.p.map(x=>`<p>${esc(x)}</p>`).join('');""","""  h+=`<h4>החומר: ${esc(sec.h)}</h4>`+focusHTML(T)+T.p.map(x=>`<p>${esc(x)}</p>`).join('');""")
# chapter summary page: focus first, tables, then all key points folded
rep("""  c.sum.forEach(s=>{h+=`<div class="sec-block fade"><h3>${esc(s.h)}</h3><ul>${s.b.map(b=>b.startsWith('💡')?`<li class="tip">${esc(b)}</li>`:`<li>${esc(b)}</li>`).join('')}</ul></div>`});""",
"""  c.sum.forEach(s=>{const T=TEACH[s.h]||{};const tb=[T.svg&&DIAG[T.svg]&&/<table/.test(DIAG[T.svg])?T.svg:null].concat(T.tbls||[]).filter(k=>k&&DIAG[k]);
    const pts=`<ul>${s.b.map(b=>b.startsWith('💡')?`<li class="tip">${esc(b)}</li>`:`<li>${esc(b)}</li>`).join('')}</ul>`;
    h+=`<div class="sec-block fade"><h3>${esc(s.h)}</h3>${focusHTML(T,'🎯 למבחן')}${tb.map(k=>`<figure class="fig">${DIAG[k]}</figure>`).join('')}${T.focus?`<details class="allp"><summary>כל הפרטים (${s.b.length})</summary>${pts}</details>`:pts}</div>`});""")
open(p,'w',encoding='utf8').write(s)
print('focus ok')
