#!/usr/bin/env node
// Write the situation questions of 29.11i («Версия 64», editorial/rules/new-14.json: D259–D284, pictures 259–284) into index.html.
// Run from the repo root: node editorial/rules/build-new-14.cjs
// Appended after the new-13 block (PDD-NEW-13-END), so they get the next free ids: Q821.. in file order (action 'new' only;
// 'skip' entries: D269 — picture 269 goes to Q599 (near-repeat); D257 — uphill with wheels away from the curb contradicts the CT manual p. 37). Never reorder or delete entries after a release — append only.
// Types: single, multi, order (o = steps in the right order; the app shuffles them, x.o=1, x[2]=0). exam:false -> xt=1.
// The short text (DVT) and the pictures (DV, QV) are added by the picture embed script of batch 63b.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../..'),file=path.join(root,'index.html');
const all=JSON.parse(fs.readFileSync(path.join(__dirname,'new-14.json'),'utf8'));
const OS=' (нажимайте шаги по порядку)',MS=' Выберите все верные ответы.';
const keys=new Set();
const data=all.filter(x=>x.action==='new').map(d=>{
 if(!d.key||keys.has(d.key))throw new Error('missing or duplicate key: '+d.key);keys.add(d.key);
 if(!Number.isInteger(d.topic))throw new Error(d.key+': bad topic '+d.topic);
 if(!['single','multi','order'].includes(d.type))throw new Error(d.key+': unsupported type '+d.type);
 if(!Array.isArray(d.o)||d.o.length<2||d.o.some(s=>!s))throw new Error(d.key+': options');
 if(!d.q||!d.e)throw new Error(d.key+': q/e');
 if(d.type==='order'){if(d.exam!==false)throw new Error(d.key+': order must be exam:false');
  return {key:d.key,topic:d.topic,t:'o',q:d.q.replace(/\s*\(нажимайте шаги по порядку\)\.?\s*$/,'')+OS,o:d.o,e:d.e,nx:true}}
 if(!Array.isArray(d.m)||!d.m.length||d.m.some(i=>!d.o[i]))throw new Error(d.key+': key');
 if(d.type==='single'&&d.m.length!==1)throw new Error(d.key+': single needs one key');
 if(d.type==='multi'&&d.m.length<2)throw new Error(d.key+': multi needs 2+ keys');
 const q=d.type==='multi'&&!/Выберите все верные ответы\.$/.test(d.q)?d.q+MS:d.q;
 return {key:d.key,topic:d.topic,q,o:d.o,m:d.m,e:d.e,nx:d.exam===false||undefined}});
const block=`/*PDD-NEW-14-BEGIN: situation questions 29.11i (editorial/rules/new-14.json, built by build-new-14.cjs): D259–D284 with pictures 259–284. Appended after the new-13 block, so earlier question IDs do not move. */
const PDD_NEW_14=${JSON.stringify(data)};
PDD_NEW_14.forEach(d=>{let x;if(d.t==='o'){x=[d.q,d.o.slice(),0,d.e];x.o=1}else{x=[d.q,d.o,d.m[0],d.e];x.m=d.m}if(d.nx)x.xt=1;x.k=d.key;Q.push(x);MQ.push(Q.length-1);RT[d.topic].ids.push(Q.length-1)});
/*PDD-NEW-14-END*/`;
let h=fs.readFileSync(file,'utf8');
const re=/\/\*PDD-NEW-14-BEGIN[\s\S]*?\/\*PDD-NEW-14-END\*\//,anchor='/*PDD-NEW-13-END*/';
if(re.test(h))h=h.replace(re,()=>block);
else{if(h.split(anchor).length!==2)throw new Error('anchor not unique');h=h.replace(anchor,()=>anchor+'\n'+block)}
fs.writeFileSync(file,h);console.log('new-14 situation questions written:',data.length,data.map(d=>d.key).join(' '));
