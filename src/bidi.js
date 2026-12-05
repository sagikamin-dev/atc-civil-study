// ---- Bidi fix: isolate Latin words inside Hebrew text so mixed lines read in the right order (Dec 4) ----
(function(){
if(typeof document==='undefined'||!window.MutationObserver)return;
const HEB=/[֐-׿]/,LAT=/[A-Za-z]/;
const T0='[A-Za-z0-9](?:[A-Za-z0-9\\/+\\-]|[:.,\'](?=[A-Za-z0-9]))*';const RX=new RegExp('(?<![A-Za-z0-9])[A-Za-z](?:[A-Za-z0-9\\/+\\-]|[:.,\'](?=[A-Za-z0-9]))*(?:,? (?=[A-Za-z0-9])'+T0+')*','g');
const SKIP='bdi,[dir="ltr"],svg,script,style,textarea,input,select,code,pre,.wxr';
function fixNode(t){const s=t.nodeValue;if(!s||!HEB.test(s)||!LAT.test(s))return;const p=t.parentElement;if(!p||p.closest(SKIP))return;
 RX.lastIndex=0;let m,last=0;const f=document.createDocumentFragment();let n=0;
 while((m=RX.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));const b=document.createElement('bdi');b.textContent=m[0];f.appendChild(b);last=m.index+m[0].length;n++}
 if(!n)return;if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));p.replaceChild(f,t)}
function walk(root){if(root.nodeType===3){fixNode(root);return}if(root.nodeType!==1||root.closest&&root.closest(SKIP))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(fixNode)}
let q=[],sched=false;
const run=()=>{sched=false;const l=q;q=[];l.forEach(n=>{if(n.isConnected)walk(n)})};
new MutationObserver(ms=>{ms.forEach(m=>{m.addedNodes.forEach(n=>q.push(n));if(m.type==='characterData')q.push(m.target)});if(!sched&&q.length){sched=true;requestAnimationFrame(run)}})
 .observe(document.documentElement,{childList:true,subtree:true,characterData:true});
const start=()=>walk(document.body);if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
