s=open('template.html',encoding='utf8').read()
data=''.join(open(f,encoding='utf8').read()+'\n' for f in ['data_all.js','teach.js','charts.js','diag.js','secmap.js','imgs.js','chartloc.js','qb1.js','qb2.js','qb3.js','qb4.js','extras.js','focus.js','wx.js','etaeat.js','charts2.js','visapp.js','emg2.js','expand.js','gloss.js','order.js','bidi.js'])
s=s.replace('/*DATA*/',data,1)
i=s.index('load();')
s=s[:i+7]+'for(const id in S.c){if(!CARDS[id])delete S.c[id]}'+s[i+7:]
open('index.html','w',encoding='utf8').write(s)
print(len(s))
