p='template.html'; s=open(p,encoding='utf8').read()
def rep(old,new):
    global s
    assert s.count(old)==1, 'bad: '+old[:70]
    s=s.replace(old,new)

rep('</style>','''.chart{display:flex;justify-content:center}
.chart .cw{position:relative;display:inline-block;max-width:100%;line-height:0}
.chart .cw img{width:auto;height:auto;max-width:100%;max-height:340px;object-fit:initial}
.mk{position:absolute;border:3px solid #ff2fb0;border-radius:6px;box-shadow:0 0 0 3px rgba(255,47,176,.25),0 0 18px rgba(255,47,176,.6);pointer-events:none;animation:mkp 1.2s ease-in-out 3}
@keyframes mkp{50%{box-shadow:0 0 0 8px rgba(255,47,176,.15),0 0 28px rgba(255,47,176,.9)}}
#zmk{display:none;z-index:1}
.locb{margin-top:10px;border-color:rgba(255,47,176,.6)!important}
.locn{font-size:13.5px;color:#ffb3e3;margin-top:6px}
</style>''')
rep('<img id="zi" alt="">','<img id="zi" alt=""><div class="mk" id="zmk"></div>')

rep("""function chartHTML(key){return IMG[key]?`<div class="chart"><img src="${IMG[key]}" data-zoom="${key}" alt="דפית"><button class="zb" data-zoom="${key}">🔍 הגדל</button></div>`:''}""",
"""function chartHTML(key){return IMG[key]?`<div class="chart"><div class="cw" data-k="${key}"><img src="${IMG[key]}" data-zoom="${key}" alt="דפית"></div><button class="zb" data-zoom="${key}">🔍 הגדל</button></div>`:''}
const IMGWH={c08:[1657,2560],c21:[1402,2095],c12:[768,1024],sd21:[1382,2057]};
function locHTML(id){const c=CARDS[id];if(!c.loc)return '';return `<button class="btn sec block locb" data-loc="${id}">📍 הראה איפה זה כתוב בדפית</button>${c.loc[5]?`<div class="locn">${esc(c.loc[5])}</div>`:''}`}
function markChart(root,id){const c=CARDS[id];if(!c.loc)return;const L=c.loc,wh=IMGWH[L[0]];
  const cw=(root&&root.querySelector(`.cw[data-k="${L[0]}"]`))||app.querySelector(`.cw[data-k="${L[0]}"]`);if(!cw)return;
  cw.querySelectorAll('.mk').forEach(m=>m.remove());const m=document.createElement('div');m.className='mk';
  m.style.left=(L[1]/wh[0]*100)+'%';m.style.top=(L[2]/wh[1]*100)+'%';m.style.width=(L[3]/wh[0]*100)+'%';m.style.height=(L[4]/wh[1]*100)+'%';cw.appendChild(m)}""")

# cards get loc
rep("img:x[5]||(IMGSEC[ch]&&IMGSEC[ch][x[0]])||null};","img:x[5]||(IMGSEC[ch]&&IMGSEC[ch][x[0]])||null,loc:(ch==='charts'&&typeof CHLOC!=='undefined'&&CHLOC[n])||null};")

# question feedback
rep("""${xb(id,s.opts[k])}</div>
  <button""","""${locHTML(id)}${xb(id,s.opts[k])}</div>
  <button""")
rep("""  $('#nx').onclick=next;$('#nx').focus({preventScroll:true});""","""  $('#nx').onclick=next;$('#nx').focus({preventScroll:true});markChart(app,id);""")
# lesson checks
rep("""${xb(id,chosen===undefined?null:chosen)}`;""","""${locHTML(id)}${xb(id,chosen===undefined?null:chosen)}`;""")
rep("""    wrap.appendChild(fb);""","""    wrap.appendChild(fb);markChart(wrap,id);""")

# delegation
rep("""  const z=e.target.closest('[data-zoom]');if(z){openZoom(z.dataset.zoom);return}""",
"""  const lb=e.target.closest('[data-loc]');if(lb){const c=CARDS[lb.dataset.loc];openZoom(c.loc[0],c.loc);return}
  const z=e.target.closest('[data-zoom]');if(z){openZoom(z.dataset.zoom);return}""")

# zoom marker
rep("""function zApply(){zImg.style.transform=`translate(${ZM.x}px,${ZM.y}px) scale(${ZM.s})`}""",
"""const zMk=$('#zmk');
function zApply(){zImg.style.transform=`translate(${ZM.x}px,${ZM.y}px) scale(${ZM.s})`;
  if(ZM.loc){const L=ZM.loc;zMk.style.display='block';zMk.style.left=(ZM.x+L[1]*ZM.s-4)+'px';zMk.style.top=(ZM.y+L[2]*ZM.s-4)+'px';zMk.style.width=(L[3]*ZM.s+8)+'px';zMk.style.height=(L[4]*ZM.s+8)+'px'}else zMk.style.display='none'}
function zFocus(){const L=ZM.loc;if(!L||!zImg.naturalWidth)return;const W=zEl.clientWidth,H=zEl.clientHeight;
  const s=Math.max(ZM.base,Math.min(W*.8/L[3],(H-140)*.45/L[4],ZM.base*5));ZM.s=s;ZM.x=W/2-(L[1]+L[3]/2)*s;ZM.y=H/2-(L[2]+L[4]/2)*s;zApply()}""")
rep("""function openZoom(key){zImg.onload=zFit;zImg.src=IMG[key];zEl.classList.add('on');if(zImg.complete)zFit();""",
"""function openZoom(key,loc){ZM.loc=loc||null;zImg.onload=()=>{zFit();zFocus()};zImg.src=IMG[key];zEl.classList.add('on');if(zImg.complete){zFit();zFocus()}""")
open(p,'w',encoding='utf8').write(s)
print('loc ok')
s=open(p,encoding='utf8').read()
old="function render(arg){"
assert s.count(old)==1
s=s.replace(old,"function render(arg){const fab=document.getElementById('chatFab');if(fab)fab.style.display=view==='q'?'none':'';",1)
s=s.replace("#chatFab{position:fixed;bottom:18px;left:16px;z-index:60;background:var(--amber);color:#1a1205;border:0;border-radius:999px;padding:12px 16px;font-weight:700;font-size:15px;","#chatFab{position:fixed;bottom:16px;left:14px;z-index:60;background:var(--amber);color:#1a1205;border:0;border-radius:999px;padding:10px 14px;font-weight:700;font-size:14px;opacity:.95;")
open(p,'w',encoding='utf8').write(s)
