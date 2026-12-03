p='template.html'; s=open(p,encoding='utf8').read()
def rep(old,new,cnt=1):
    global s
    assert s.count(old)==cnt, 'bad %d: %s'%(s.count(old),old[:70])
    s=s.replace(old,new)
rep('</style>','''.tcap{font-size:13px;color:var(--mute);margin:10px 0 6px}
.dtbl td b{color:var(--amber2)}
.tbgrp{margin:18px 0 8px;font-size:18px}
.tbnav{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px}
</style>''')
rep("""  if(T.svg&&DIAG[T.svg])h+=`<figure class="fig">${DIAG[T.svg]}</figure>`;""",
"""  if(T.svg&&DIAG[T.svg])h+=`<figure class="fig">${DIAG[T.svg]}</figure>`;
  (T.tbls||[]).forEach(k=>{if(DIAG[k])h+=`<figure class="fig">${DIAG[k]}</figure>`});""")
rep("""  ${T.svg&&DIAG[T.svg]?`<figure class="fig">${DIAG[T.svg]}</figure>`:''}""",
"""  ${T.svg&&DIAG[T.svg]?`<figure class="fig">${DIAG[T.svg]}</figure>`:''}
  ${(T.tbls||[]).map(k=>DIAG[k]?`<figure class="fig">${DIAG[k]}</figure>`:'').join('')}""")
rep('''   <button class="btn sec block" data-go="pod" style="margin-top:10px">🎧 האזנה בנהיגה</button>''',
'''   <button class="btn sec block" data-go="pod" style="margin-top:10px">🎧 האזנה בנהיגה</button>
   <button class="btn sec block" data-go="tables" style="margin-top:8px">📋 טבלאות לשינון</button>''')
rep("  if(view==='pod')return podView();","  if(view==='pod')return podView();\n  if(view==='tables')return tablesView();")
rep("function home(){","""const TBGROUPS=[['הפרדות בלי מכ"מ',['vert','longtime','longdist','deparr']],['הפרדות מכ"מ ומערבולות',['radarsep','wtcat','wakesep']],['מהירויות',['holdspd']],['חירום',['dump','commfail','sarph']],['מרחבים וטיסות ראייה',['classes','vfrcmp','heights']]];
function tablesView(){
  app.innerHTML=`<div class="top"><button class="btn ghost" id="hm">→ בית</button></div><h1 style="margin:6px 0 4px">📋 טבלאות לשינון</h1>
  <div class="tbnav">${TBGROUPS.map((g,i)=>`<button class="chip" data-tg="${i}">${esc(g[0])}</button>`).join('')}</div>
  ${TBGROUPS.map((g,i)=>`<h2 class="tbgrp" id="tg${i}">${esc(g[0])}</h2>`+g[1].filter(k=>DIAG[k]).map(k=>`<figure class="fig">${DIAG[k]}</figure>`).join('')).join('')}`;
  $('#hm').onclick=()=>go('home');
  app.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>document.getElementById('tg'+b.dataset.tg).scrollIntoView({behavior:'smooth'}));
  window.scrollTo(0,0)}
function home(){""")
open(p,'w',encoding='utf8').write(s)
print('tables ok')
s=open(p,encoding='utf8').read()
s=s.replace("fab.style.display=view==='q'?'none':'';","fab.style.display=(view==='q'||view==='tables'||view==='sum')?'none':'';",1)
open(p,'w',encoding='utf8').write(s)
