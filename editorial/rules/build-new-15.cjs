#!/usr/bin/env node
// Write the situation questions of new-15 («Версия 66», editorial/rules/new-15.json, texts approved by Eva 07.12) into index.html.
// Run from the repo root: node editorial/rules/build-new-15.cjs
// Appended after the new-14 block (PDD-NEW-14-END), so they get the next free ids: Q834.. in file order (action 'new' only;
// 'wait' entry D297 waits for a corrected picture; D268 waited for a retouch and was moved to the end before its release → Q840 in «Версия 67»; D293, D294 waited for pictures and were moved after D268 → Q841, Q842 in «Версия 68»). Never reorder or delete entries after a release — append only.
// Types: single, multi. exam:false -> xt=1. The short text (DVT) and the pictures (DV, QV) are added by Projects/PDD/theory-work/situations-2026-11-29/tools/embed66.cjs (Q834–Q839), embed67.cjs (Q840) and embed68.cjs (Q841, Q842) (outside this repo).
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../..'),file=path.join(root,'index.html');
const all=JSON.parse(fs.readFileSync(path.join(__dirname,'new-15.json'),'utf8'));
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
const block=`/*PDD-NEW-15-BEGIN: situation questions new-15 (editorial/rules/new-15.json, built by build-new-15.cjs): D286, D288, D291, D292, D295, D296 (Q834–Q839, «Версия 66»), D268 (Q840, «Версия 67»), D293, D294 (Q841, Q842, «Версия 68») with pictures of the same numbers. Appended after the new-14 block, so earlier question IDs do not move. */
const PDD_NEW_15=${JSON.stringify(data)};
PDD_NEW_15.forEach(d=>{let x;if(d.t==='o'){x=[d.q,d.o.slice(),0,d.e];x.o=1}else{x=[d.q,d.o,d.m[0],d.e];x.m=d.m}if(d.nx)x.xt=1;x.k=d.key;Q.push(x);MQ.push(Q.length-1);RT[d.topic].ids.push(Q.length-1)});
/*PDD-NEW-15-END*/`;
let h=fs.readFileSync(file,'utf8');
const re=/\/\*PDD-NEW-15-BEGIN[\s\S]*?\/\*PDD-NEW-15-END\*\//,anchor='/*PDD-NEW-14-END*/';
if(re.test(h))h=h.replace(re,()=>block);
else{if(h.split(anchor).length!==2)throw new Error('anchor not unique');h=h.replace(anchor,()=>anchor+'\n'+block)}
fs.writeFileSync(file,h);console.log('new-15 situation questions written:',data.length,data.map(d=>d.key).join(' '));
