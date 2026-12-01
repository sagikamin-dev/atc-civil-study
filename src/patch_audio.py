p='template.html'; s=open(p,encoding='utf8').read()
old="""  <div class="chips" id="pCh">"""
assert s.count(old)==1
s=s.replace(old,"""  <div class="pod-now" style="border-right-color:var(--green)"><div class="lbl">הקלטה מוכנה · 4 דקות · ממשיכה גם כשהמסך כבוי</div>
   <div style="font-weight:700;font-size:17px;margin-bottom:8px">חזרה לנסיעה: אנקס 11, 4444, ספר מכ"מ וחירומים</div>
   <audio id="aud" src="drive.mp3" controls preload="metadata" style="width:100%"></audio>
   <div class="pod-opts" style="justify-content:center">
    <button class="chip" id="aB">‎-15 שנ'</button>${[1,1.25,1.5,1.75,2].map(r=>`<button class="chip ${(S.audRate||1)===r?'on':''}" data-ar="${r}">×${r}</button>`).join('')}<button class="chip" id="aF">‎+15 שנ'</button>
   </div></div>
  <h3 style="margin:16px 0 6px">או: הקראה של כל השיעורים בקול המכשיר</h3>
  <div class="chips" id="pCh">""")
old2="""  $('#pPlay').onclick=podPlay;"""
assert s.count(old2)==1
s=s.replace(old2,"""  const aud=$('#aud');aud.playbackRate=S.audRate||1;aud.addEventListener('loadedmetadata',()=>{aud.playbackRate=S.audRate||1;if(S.audPos&&S.audPos<aud.duration-5)aud.currentTime=S.audPos});
  aud.addEventListener('timeupdate',()=>{S.audPos=aud.currentTime;if(Math.round(aud.currentTime)%5===0)save()});
  aud.addEventListener('play',()=>{podStop();podUI()});
  app.querySelectorAll('[data-ar]').forEach(b=>b.onclick=()=>{S.audRate=+b.dataset.ar;aud.playbackRate=S.audRate;save();app.querySelectorAll('[data-ar]').forEach(x=>x.classList.toggle('on',x===b))});
  $('#aB').onclick=()=>{aud.currentTime=Math.max(0,aud.currentTime-15)};$('#aF').onclick=()=>{aud.currentTime=Math.min(aud.duration||0,aud.currentTime+15)};
  $('#pPlay').onclick=()=>{aud.pause();podPlay()};""")
open(p,'w',encoding='utf8').write(s)
print('audio ok')
