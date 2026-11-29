#!/usr/bin/env node
// Write the new questions of fixes-11 (editorial/rules/new-11.json: C205–C209, C211, twins of section C with driver-view pictures 205–209, 211) into index.html.
// Run from the repo root: node editorial/rules/build-new-11.cjs
// Appended after the fixes-10 block (PDD-NEW-10-END), so they get the next free ids: Q786.. in file order. Never reorder or delete entries after a release — append only.
// topic: an RT index. The pictures (DV, DVT, QV) are added separately by the picture embed script of batch 62.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../..'),file=path.join(root,'index.html');
const all=JSON.parse(fs.readFileSync(path.join(__dirname,'new-11.json'),'utf8'));
const keys=new Set();
const data=all.filter(x=>x.action==='new').map(d=>{
 if(!d.key||keys.has(d.key))throw new Error('missing or duplicate key: '+d.key);keys.add(d.key);
 if(!Number.isInteger(d.topic))throw new Error(d.key+': bad topic '+d.topic);
 if(d.type!=='single'&&d.type!=='multi')throw new Error(d.key+': unsupported type '+d.type);
 if(!Array.isArray(d.o)||!Array.isArray(d.m)||!d.m.length||d.m.some(i=>!d.o[i]))throw new Error(d.key+': options/key');
 if(d.type==='single'&&d.m.length!==1)throw new Error(d.key+': single needs one key');
 if(!d.q||!d.e)throw new Error(d.key+': q/e');
 return {key:d.key,topic:d.topic,q:d.q,o:d.o,m:d.m,e:d.e,nx:d.exam===false||undefined}});
const block=`/*PDD-NEW-11-BEGIN: new questions fixes-11 (editorial/rules/new-11.json, built by build-new-11.cjs): twins of section C with pictures 205–209, 211. Appended after the fixes-10 block, so earlier question IDs do not move. */
const PDD_NEW_11=${JSON.stringify(data)};
PDD_NEW_11.forEach(d=>{const x=[d.q,d.o,d.m[0],d.e];x.m=d.m;if(d.nx)x.xt=1;x.k=d.key;Q.push(x);MQ.push(Q.length-1);RT[d.topic].ids.push(Q.length-1)});
/*PDD-NEW-11-END*/`;
let h=fs.readFileSync(file,'utf8');
const re=/\/\*PDD-NEW-11-BEGIN[\s\S]*?\/\*PDD-NEW-11-END\*\//,anchor='/*PDD-NEW-10-END*/';
if(re.test(h))h=h.replace(re,()=>block);
else{if(h.split(anchor).length!==2)throw new Error('anchor not unique');h=h.replace(anchor,()=>anchor+'\n'+block)}
fs.writeFileSync(file,h);console.log('fixes-11 new questions written:',data.length);
