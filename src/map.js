const fs=require('fs');
eval(fs.readFileSync('data_all.js','utf8')+fs.readFileSync('teach.js','utf8')+';global.CH=CH;global.T=TEACH');
const tok=s=>(s.toLowerCase().match(/[א-תa-z0-9]{2,}/g)||[]).map(w=>w.replace(/^[והבלמשכ](?=[א-ת]{3,})/,''));
const stop=new Set(['של','את','על','עם','זה','מה','לא','או','כל','אם','יש','הוא','היא','רק','גם','כמה','מי','איך','לפי','אחרי','לפני','בין','רגל','מייל','דקות','מטוס','מטוסים','הקורס']);
const out={};
CH.forEach(c=>{
  const secs=c.sum.map(s=>{const t=T[s.h];const txt=s.h+' '+s.h+' '+s.b.join(' ')+' '+t.p.join(' ')+' '+(t.ex||'')+' '+(t.mem||'');const m={};tok(txt).forEach(w=>{if(!stop.has(w))m[w]=(m[w]||0)+1});return m});
  const df={};secs.forEach(m=>Object.keys(m).forEach(w=>df[w]=(df[w]||0)+1));
  out[c.id]=c.sum.map(()=>[]);
  c.cards.forEach((k,i)=>{
    const id=k._id||c.id+'-'+i;const ws=tok(k[0]+' '+k[1]+' '+(k[2]||'')).filter(w=>!stop.has(w));
    let best=0,bs=-1;secs.forEach((m,j)=>{let s=0;ws.forEach(w=>{if(m[w])s+=Math.log(1+m[w])*Math.log(1+secs.length/df[w])});if(s>bs){bs=s;best=j}});
    out[c.id][best].push(id);
  });
});
fs.writeFileSync('secmap.js','const SECMAP='+JSON.stringify(out)+';\n');
CH.forEach(c=>{console.log('#',c.id);c.sum.forEach((s,j)=>{console.log(' ',s.h,'=>',out[c.id][j].length);})});
// print detail for review
const CARD={};CH.forEach(c=>c.cards.forEach((k,i)=>CARD[k._id||c.id+'-'+i]=k[0]));
if(process.argv[2]){const c=process.argv[2];CH.find(x=>x.id==c).sum.forEach((s,j)=>{console.log('##',s.h);out[c][j].forEach(id=>console.log('   ',CARD[id]))})}
