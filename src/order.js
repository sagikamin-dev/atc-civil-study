// ---- Make lesson checks never ask about something not taught yet (Dec 4) ----
(function(){
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ');
const ORDER=CH.map(c=>c.id);
const stepText=(c,i)=>{const s=c.sum[i],T=TEACH[s.h]||{};return [s.h,...s.b,...(T.p||[]),T.ex||'',T.mem||'',...(T.focus||[]),T.svg&&typeof DIAG[T.svg]==='string'?strip(DIAG[T.svg]):'',...(T.tbls||[]).filter(k=>!/^gl_/.test(k)&&k!=='wxgen').map(k=>strip(DIAG[k]))].join(' \n ')};
const TX={};ORDER.forEach(ch=>{const c=CH.find(x=>x.id===ch);TX[ch]=c.sum.map((s,i)=>stepText(c,i))});
const before={};let acc='';ORDER.forEach(ch=>{before[ch]=acc;acc+=TX[ch].join(' ')});
const cum=(ch,t)=>before[ch]+' '+TX[ch].slice(0,t+1).join(' ');
const ACR=/(?<![A-Za-z0-9])[A-Z]{2,8}(?:\/[A-Z]{1,2})?(?![A-Za-z0-9])/g;
const IGN=new Set(['OK','KT','NM','UTC','PM','AM','LLBG','LLHA','LLER','LLOV','LLSD','LLIB','LLET','LLMG','TAF','METAR','MINIMUM','FUEL','TOWER','SUGGEST','CONTACT','CLEARED','REPORT','TRAFFIC','STOP','HOLD','LAND','RADAR','SERVICE','TERMINATED','IDENTIFIED','WILCO','ROGER','AFFIRM','NEGATIVE','UNABLE','CANCEL','MAYDAY','PAN','EMERGENCY','HF','UHF']);
function tokens(q){const t=[q[1],...(q[2]||[])].join(' ');const s=new Set();(t.match(ACR)||[]).forEach(a=>{if(!IGN.has(a)&&!/^(TX|TN)$/.test(a))s.add(a)});return [...s]}
const taughtIn=(txt,tok)=>new RegExp('(?<![A-Za-z])'+tok.replace(/[\/]/g,'\\/')+'(?![A-Za-z])','i').test(txt);
const POS={};ORDER.forEach((ch,i)=>POS[ch]=i);
const GAT={};(window.GLOSSAT||[]).forEach(([k,ch,i])=>{const K=k.toUpperCase();const p=POS[ch]*100+i;if(GAT[K]===undefined||p<GAT[K])GAT[K]=p});
const taughtAt=(ch,t,tok)=>{const K=tok.toUpperCase();if(GAT[K]!==undefined)return POS[ch]*100+t>=GAT[K];return taughtIn(cum(ch,t),tok)};
const UNT=[];
Object.keys(QB).forEach(ch=>{if(!TX[ch]||ch==='charts')return;QB[ch].forEach(q=>{if(!q)return;const tk=tokens(q);if(!tk.length)return;
 let t=q[0];while(t<TX[ch].length&&!tk.every(k=>taughtAt(ch,t,k)))t++;
 if(t>=TX[ch].length){q.untaught=tk.filter(k=>!taughtAt(ch,TX[ch].length-1,k));UNT.push([ch,q[0],q.untaught.join(','),q[1].slice(0,60)])}
 else if(t>q[0])q[0]=t})});
window.__UNTAUGHT=UNT;
})();
