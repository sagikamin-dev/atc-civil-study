t=open('template.html').read()
def rep(a,b,cnt=1):
    global t
    assert t.count(a)==cnt,(a[:70],t.count(a))
    t=t.replace(a,b)
rep("function blank(){return {v:1,c:{},read:{},","function blank(){return {v:1,c:{},read:{},les:{},")
rep("  if(view==='sched')return schedView();","  if(view==='sched')return schedView();\n  if(view==='les')return lesson(arg);")
rep("""   <div class="acts"><button class="btn sec" data-sum="${c.id}">סיכום${S.read[c.id]?' ✓':''}</button><button class="btn sec" data-pr="${c.id}">תרגול</button></div></div>`});""",
"""   <div class="acts"><button class="btn sec lesb" data-les="${c.id}">${lesLabel(c.id)}</button><button class="btn sec" data-sum="${c.id}">סיכום</button><button class="btn sec" data-pr="${c.id}">תרגול</button></div></div>`});""")
rep("""    if(learn.length)h+=`<button class="btn pri" data-pd="${learn.join(',')}">תרגל את מה שלמדנו היום ▸</button>`;""",
"""    if(learn.length){const nxt=learn.find(c=>!lesDone(c))||learn[0];h+=`</div><button class="btn pri block" data-les="${nxt}">${lesDone(nxt)?'חזור על השיעור':'למד את השיעור של היום'}: ${esc(chName(nxt))} ▸</button><div class="row" style="margin-top:8px"><button class="btn sec" data-pd="${learn.join(',')}">תרגל את מה שלמדנו היום</button>`;}""")
rep("""${chs.map(c=>`<button class="chip" data-sum="${c}">${esc(chName(c))}${S.read[c]?' ✓':''}</button>`).join('')}<div class="muted" style="font-size:12.5px;margin-top:4px">קריאת הסיכום לפני השיעור עוזרת לקלוט אותו בכיתה.</div></div>`;""",
"""${chs.map(c=>`<button class="chip" data-les="${c}">${esc(chName(c))}${lesDone(c)?' ✓':''}</button>`).join('')}<div class="muted" style="font-size:12.5px;margin-top:4px">עבור על השיעור לפני הכיתה. ככה בכיתה אתה מזהה דברים במקום לשמוע אותם בפעם הראשונה.</div></div>`;""")
rep("""function bindCourse(){""","""function bindCourse(){
  app.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>openLesson(b.dataset.les));""")
rep("""    <div class="acts"><button class="btn sec" data-sum="${id}">סיכום${S.read[id]?' ✓':''}</button><button class="btn sec" data-pr="${id}">תרגול</button></div></div>`});""",
"""    <div class="acts"><button class="btn sec lesb" data-les="${id}">${lesLabel(id)}</button><button class="btn sec" data-pr="${id}">תרגול</button></div></div>`});""")
rep("""`<button class="lnk" data-sum="${it[2]}">${esc(it[1])}</button>`""","""`<button class="lnk" data-les="${it[2]}">${esc(it[1])}</button>`""")
rep("""  h+=`<div class="sticky"><button class="btn pri block" id="tst">סיימתי לקרוא · בדוק את עצמי ▸</button></div>`;""",
"""  h+=`<div class="sticky row"><button class="btn sec" data-les="${chid}">לשיעור המלא</button><button class="btn pri" id="tst">בדוק את עצמי ▸</button></div>`;""")
rep("""  $('#tst').onclick=()=>{S.read[chid]=1;save();startChapter(chid)};""","""  $('#tst').onclick=()=>{S.read[chid]=1;save();startChapter(chid)};
  app.querySelector('[data-les]').onclick=()=>openLesson(chid);""")
L=open('lesson_code.js').read()
rep("render();\n})();",L+"\nrender();\n})();")
C=open('lesson_css.css').read()
rep(".toast{",C+"\n.toast{")
open('template.html','w').write(t)
