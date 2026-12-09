#!/usr/bin/env node
// PDD integrity checks — run: node tests/integrity.cjs (Node 18+, no dependencies)
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert(script,'Missing app script');new vm.Script(script);
function load(saved={}){
 const el=()=>({innerHTML:'',querySelectorAll:()=>[],querySelector:()=>null,insertAdjacentHTML:()=>{},addEventListener:()=>{},style:{},classList:{add:()=>{},remove:()=>{}}});
 const storage={...saved};
 const c={console,Math,Date,JSON,Set,Map,Array,Number,String,Boolean,Promise,window:{scrollTo:()=>{}},navigator:{},document:{documentElement:{dataset:{}},getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[]},localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>{storage[k]=v},removeItem:k=>{delete storage[k]}}};
 vm.createContext(c);
 vm.runInContext(script.replace(/go\('home'\);\s*$/,'')+';globalThis.audit={EDK,Q,RT,ALL,EXQ,SIGNQ,MQ,W,R,QV,DV,DVI,CD,SG3,GT,FT,SP,SYN,APP_VER,VER,openTopics:()=>go("sign"),PCQ,PCX,pcv,pcm,hm2,TP,app,quiz,ans,start,tmode,tids,DUP,getS:()=>S};',c,{timeout:10000});
 return {a:c.audit,storage};
}
const {a}=load();
// «Версия 65» (05.12): first pictures for 11 old questions (ChatGPT 30.11, only pictures without any error — ERRORS-2026-12-04.md); their progress is reset with 2026-12-05-img
const B65=new Set([70,73,81,502,566,608,616,760,763,776,779]);
// Questions later fixed in the rule-map review: their current text is checked against editorial/rules/fixes-*.json instead of older specs
const FIXED=new Set(fs.readdirSync(path.join(__dirname,'../editorial/rules')).filter(f=>/^fixes-\d+\.json$/.test(f)).flatMap(f=>JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules',f),'utf8'))).filter(x=>x.action==='edit'&&(x.q||x.o||x.m||x.e)).map(x=>x.id));
const F11=new Set(['fixes-11.json','fixes-12.json','fixes-13.json','fixes-14.json'].flatMap(f=>JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules',f),'utf8')).map(x=>x.id))); // + fixes-12 (29.11f, «Версия 63»: Q67, Q732, Q485, Q528 texts by review) — same newer mark // fixes-11 (29.11, «Версия 62», section C of the German review): re-edited questions carry the newer mark 2026-11-29-fix
assert.equal(a.Q.length,843); // 841 + D293 = Q841, D294 = Q842 (Версия 68, 09.12: pictures №293, №294 accepted by Eva 08.12/09.12) // 840 + D268 = Q840 (Версия 67, 08.12: retouched picture №268, «да» Евы; last 'new' in new-15.json) // 834 + 6 situation questions new-15 (Версия 66, 07.12: D286, D288, D291, D292, D295, D296; ids 834–839, after the new-14 block; D268 waits for a retouch) // 821 + 13 situation questions D259–D284 (29.11i, «Версия 64», new-14.json; ids 821–833, appended after the new-13 block) // 807 + 14 situation questions D258–D290 (29.11f, new-13.json, pictures 258–290; ids 807–820, appended after the new-12 block) // 806 + D248 (29.11f, picture 248 v3; appended last in new-12.json → Q806) // 792 + 14 situation questions D238–D256 (new-12.json, pictures 238–256; ids 792–805, appended after the fixes-11 block; D248 waits) // 786 + 6 new questions fixes-11 C205–C209, C211 (new-11.json, pictures 205–209, 211; ids 786–791, appended after the fixes-10 block) // 701 + 85 new questions fixes-10 (F113–F162 for the driver-view pictures 113–162, ids 701–749; S01–S40 without pictures, ids 750–785; appended last) // 655 + 42 new questions R1–R42 (new-questions-2026-11-09b.json) + 4 manual signs 2026-11-23 (ids 697-700, appended last)
assert.equal(a.EXQ.length,321); // Версия 68: +D294 (Q842, single, exam); // Версия 64: +6 single-choice situation questions of new-14 (D263, D266, D274, D275, D277, D280); // Версия 63 (29.11f): +9 single-choice situation questions of new-13 (D265, D270, D272, D281, D289 multi stay out); // Версия 63: +D248 (Q806, single); Версия 63: +11 single-choice situation questions (D250 multi, D255/D256 order stay out); // Версия 63: Q174 → DUP (near-repeat of Q105), out of the pools; // 2026-11-29: +4 new single-choice questions C205–C208 (C209, C211 have several correct answers and stay out of the exam, like every multi-answer question); 2026-11-25: +41 of the 49 picture questions of fixes-10 and +28 of the 36 questions without pictures (the rest stay out: Полезно знать, law-only exam:false or true/false → xt); 2026-11-23: the 17 «Какой знак означает…» questions about signs not in the CT manual (Q402–Q418) left the exam (user: as in the real test); 2026-11-21: Q113 has one correct answer (Move Over by law, fixes-5) and joins the exam; 2026-11-21: Q634 key fixed to one answer, so it joins the exam; +21 single-choice R-questions; 2026-11-15: single-choice picture questions join the exam (Q636, Q646, Q675), sign-group questions stay out
const B8M={163:83,164:606,165:607,166:302,167:84,168:66,169:285,170:278,171:500,172:131,173:496,174:495,175:499,176:141,177:182,178:60,179:121,180:122,181:615,182:617,183:526,184:153,185:563,186:497,187:177},B8=new Set(Object.values(B8M));
const B62M={58:63,188:299,189:483,190:586,191:62,192:94,193:98,194:102,195:105,196:301,197:604,198:751,199:761,200:764,201:766,202:769,203:772,204:778,205:786,206:787,207:788,208:789,209:790,211:791},B62=new Set([...Object.values(B62M),174,598]); // batch 62 (29.11): picture No. → question (No.58 replaces the Q63 scene; 205–211 → new questions C205–C209, C211); Q174 shares No.195 with Q105, Q598 shares the Q485 picture; mark 2026-11-29-img // batch 8 (27.11): picture No. → old exam question; these questions carry the newer picture mark 2026-11-27-img instead of their fixes-* mark
assert.equal(a.SIGNQ.length,58); // +4 manual signs 2026-11-23
assert.deepEqual([...a.SIGNQ.slice(-11,-7)],[697,698,699,700],'Manual signs 2026-11-23 are the last questions (earlier IDs unchanged)');
for(const id of [697,698,699,700])assert(a.Q[id][0]==='Что означает этот знак?'&&/^data:image\/png;base64,/.test(a.Q[id][4])&&a.Q[id][1][a.Q[id][2]]&&a.CD.some(c=>c.img===a.Q[id][4]),'Manual sign question and card '+id);
for(const [i,q] of a.Q.entries()){
 assert(Array.isArray(q[1])&&q[1].length&&q[1].every(x=>typeof x==='string'&&x.trim()),'Options '+i);
 assert(typeof q[0]==='string'&&q[0].trim()&&typeof q[3]==='string','Question '+i);
 if(q.m)assert(q.m.every(k=>Number.isInteger(k)&&k>=0&&k<q[1].length),'Multi key '+i);
 if(!q.o&&!q.p&&!q.n)assert(Number.isInteger(q[2])&&q[2]>=0&&q[2]<q[1].length,'Key '+i);
}
for(const [name,ids] of Object.entries({ALL:a.ALL,EXQ:a.EXQ,SIGNQ:a.SIGNQ,MQ:a.MQ})){
 assert.equal(ids.length,new Set(ids).size,'Duplicate '+name);
 for(const id of ids)assert(id>=0&&id<a.Q.length,'Invalid id '+name+': '+id);
}
for(const t of a.RT)for(const id of t.ids||[])assert(id>=0&&id<a.Q.length,'Topic ID');
assert(!script.includes("app.querySelectorAll('.opt')"),'NaN regression: broad selector');
assert(script.includes("app.querySelectorAll('.opt[data-k]')"),'Answer selector missing');
assert(script.includes('class="theory-help"'),'Compact theory icon missing');
for(const id of [635]){assert.equal(a.Q[id].m.length,2);assert(!a.EXQ.includes(id))}
assert.deepEqual([...a.Q[634].m],[0]);assert(a.EXQ.includes(634)); // 2026-11-21: the fixed option 3 is false, key = option 1 only (user «да»), so Q634 is single-choice and joins the exam
// Approved right-of-way scenario questions (editorial/PDD-right-of-way-new-questions-2026-11-05.md)
const svgOf=f=>fs.readFileSync(path.join(__dirname,'../editorial/svg',f),'utf8').replace(/\r/g,'').trim();
for(const [id,start,key,file] of [
 [636,'Вы полностью остановились у знака STOP',[2],'row-new-1-two-way-stop.svg'],
 [637,'Вы выезжаете с парковки магазина',[0,1],'row-new-2-driveway-sidewalk-v2.svg']]){
 const q=a.Q[id];
 assert(id in a.DV||q[0].startsWith(start),'New question text '+id); // with a driver-view picture (release 4) the short text is checked against question-texts.json below
 if(id in a.DV)assert(JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts[id].full.startsWith(start),'New question full text '+id);
 assert.equal(q[1].length,4,'New question options '+id);
 assert.deepEqual([...q.m],key,'New question key '+id);
 assert.equal(q[2],key[0],'New question primary key '+id);
 assert(a.RT[1].n==='Право проезда и перекрёстки'&&a.RT[1].ids.includes(id),'New question topic '+id);
 assert(a.MQ.includes(id)&&a.ALL.includes(id),'New question practice pool '+id);
 assert.equal(a.EXQ.includes(id),key.length===1,'Exam pool: single-choice picture question in, multi-answer out '+id);
 assert.equal(q.sc,1,'Scenario image style '+id);
 const prefix='data:image/svg+xml;charset=utf-8,';
 if(id in a.DV){assert(q.dv===1&&q[4].startsWith('img/dv/q'+id+'.jpg?v='),'Driver-view picture replaces the scheme '+id);svgOf(file)} // release 4: picture instead of the approved scheme (the SVG file stays in editorial/svg)
 else{assert(typeof q[4]==='string'&&q[4].startsWith(prefix),'Scheme data URI '+id);
 assert.equal(decodeURIComponent(q[4].slice(prefix.length)),svgOf(file),'Scheme matches approved SVG '+id);}
}
assert.equal(a.RT[1].ids.filter(i=>i<701).length,31,'Right-of-way topic size'); // +R19,R20,R37,R38; fixes-10 (ids 701+) checked below
// Right-of-way topic review 2026-11-08: every edited question equals editorial/review/row-edits-2026-11-08.json
const rowSpec=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/review/row-edits-2026-11-08.json'),'utf8'));
for(const e of rowSpec.edits){
 const q=a.Q[e.id];
 if(FIXED.has(e.id))continue; // re-edited in the rule-map review, checked against fixes-*.json
 if(e.q&&!(e.id in a.DV))assert.equal(q[0],e.q,'ROW text '+e.id); // questions with a driver-view picture get a short text (checked below)
 if(e.o)assert.deepEqual([...q[1]],e.o,'ROW options '+e.id);
 if(e.m){assert.deepEqual([...q.m],e.m,'ROW key '+e.id);assert.equal(q[2],e.m[0],'ROW primary key '+e.id)}
 if(e.e)assert.equal(q[3],e.e,'ROW explanation '+e.id);
 if(e.format)assert(!q.n,'ROW format changed '+e.id);
 if(e.moveTo!=null){assert(a.RT[e.moveTo].ids.includes(e.id)&&!a.RT[1].ids.includes(e.id),'ROW moved '+e.id)}
 else assert(a.RT[1].ids.includes(e.id),'ROW topic '+e.id);
}
assert.equal(a.Q[422][1].length,2,'Q422 stays true/false');
assert(!/^Неверно/.test(a.Q[422][3]),'Q422 explanation must not repeat the verdict');
assert(a.RT[1].t.includes('если подъезжаете почти одновременно, уступаете тому, кто справа'),'Right-of-way theory');
assert(a.EXQ.includes(307),'Q307 single-choice now in exam pool');
// Progress reset for edited questions: old answers are dropped once, other progress stays, rerun is idempotent
{
 const old=load({r:'{"64":1,"65":0,"27":1,"637":1}',w:'[65,27,637]',st:'[64]'});
 assert(!('64' in old.a.R)&&!('65' in old.a.R)&&!('637' in old.a.R),'Edited questions reset');
 assert.equal(old.a.R['27'],1,'Unchanged question progress kept');
 assert.deepEqual([...old.a.W],[27],'Edited questions removed from repeat list');
 assert.equal(old.storage.st,'[64]','Starred kept');
 const marks=JSON.parse(old.storage.qv);
 assert.equal(marks['64'],'2026-11-20-img','Revision mark saved'); // Q64: 2026-11-08 edit, then the driver-view picture of batch 5
 const again=load({...old.storage,r:'{"64":1,"27":1}'});
 assert.equal(again.a.R['64'],1,'Answer given after the change is kept on reload');
}
// Approved crash scenario questions C1/C2 (editorial/crash/PDD-crash-scenarios-2026-11-05.md): text, options, key and explanation must equal the approved record
const crashMd=fs.readFileSync(path.join(__dirname,'../editorial/crash/PDD-crash-scenarios-2026-11-05.md'),'utf8').replace(/\r/g,'');
const crashSub=(s,title)=>{const i=s.indexOf('### '+title);assert(i>=0,'Editorial subsection '+title);const j=s.indexOf('\n### ',i+4);return s.slice(i+4+title.length,j<0?undefined:j).trim()};
for(const [id,code] of [[638,'C1'],[639,'C2']]){
 const i=crashMd.indexOf('\n## '+code+'.');
 assert(i>=0,'Editorial section '+code);
 const sec=crashMd.slice(i,crashMd.indexOf('\n---',i));
 const opts=crashSub(sec,'Варианты (порядок до перемешивания)');
 const options=[...opts.matchAll(/^(\d)\. (.+)$/gm)].map(m=>m[2].trim());
 const key=JSON.parse(opts.match(/\*\*Ключ:\*\* `(\[[\d,]+\])`/)[1]);
 const q=a.Q[id];
 // C1 (Q638) got a driver-view picture 2026-11-18 (user: list items 6–16 accepted 17.11): the app shows the short text, the approved text is its full text
 assert(!(id in a.DV)||id===638,'Only C1 (Q638) has an approved driver-view picture '+code);
 if(id in a.DV)assert.equal(JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts[id].full,crashSub(sec,'Условие'),'Crash question full text '+code);
 else assert.equal(q[0],crashSub(sec,'Условие'),'Crash question text '+code);
 assert.deepEqual([...q[1]],options,'Crash question options '+code);
 assert.deepEqual([...q.m],key,'Crash question key '+code);
 assert.deepEqual(key,[0,1],'Crash approved key '+code);
 assert.equal(q[2],key[0],'Crash question primary key '+code);
 if(!FIXED.has(id))assert.equal(q[3],crashSub(sec,'Объяснение для приложения'),'Crash question explanation '+code); // fixes-8 (2026-11-23) rewrote the C1 explanation by the law; it is checked against the fix below
 assert(id in a.DV?q.dv===1:!q[4]&&!q.sc,'Crash question image only as an approved driver-view picture '+code);
 assert(a.RT[4].n==='Алкоголь, полиция, аварийные ситуации'&&a.RT[4].ids.includes(id),'Crash question topic '+code);
 assert(a.MQ.includes(id)&&a.ALL.includes(id),'Crash question practice pool '+code);
 assert(!a.EXQ.includes(id),'Crash question kept out of exam pool '+code);
}
assert.equal(a.RT[4].ids.filter(i=>i<701).length,25,'Alcohol/police/emergencies topic size (+N3 brake failure order, +N10 steering lock, +R1–R6)');
assert(a.RT[4].t.includes('§14-224')&&a.RT[4].t.includes('повредили пустую машину'),'Crash theory in topic');
// Progress samples use questions that the 2026-11-08 review did not edit (edited ones are reset by design).
const restored=load({w:'null',r:'{"27":1}'});
assert(Array.isArray(restored.a.W)&&restored.a.W.length===0,'Malformed repeat list not normalized');
assert.equal(restored.a.R['27'],1,'Unrelated progress lost');
for(const raw of ['null','[]','[1]','42','"x"','true','{']){
 const saved={r:raw,w:'[27]',st:'[27]',d:'[1]'};
 const checked=load(saved);
 assert.doesNotThrow(()=>checked.a.openTopics(),'Topics with malformed r='+raw);
 assert(checked.a.R&&typeof checked.a.R==='object'&&!Array.isArray(checked.a.R),'Progress map type for '+raw);
 assert.equal(Object.keys(checked.a.R).length,0,'Malformed progress falls back to empty map');
 for(const [key,value] of Object.entries(saved))assert.equal(checked.storage[key],value,'Loading must not overwrite '+key);
}
const validSaved={r:'{"27":1,"297":0}',w:'[27]',st:'[297]',d:'[1]'};
const valid=load(validSaved);
assert.doesNotThrow(()=>valid.a.openTopics(),'Topics with valid saved progress');
assert.equal(valid.a.R['27'],1,'Correct answer progress preserved');
assert.equal(valid.a.R['297'],0,'Incorrect answer progress preserved');
for(const [key,value] of Object.entries(validSaved))assert.equal(valid.storage[key],value,'Valid storage preserved: '+key);
const empty=load();
assert.doesNotThrow(()=>empty.a.openTopics(),'Topics without saved progress');
assert(a.EXQ.includes(675)&&a.EXQ.includes(646)&&a.EXQ.every(i=>a.Q[i][0]!=='К какой группе относится этот знак?'),'Picture questions in exam, sign-group out');
// Driver's-view pictures (editorial/img/driver-view, frame approved 2026-11-08): since 2026-11-17 every frame is pre-rendered to img/dv/q<id>.jpg
// by editorial/img/driver-view/build-app.cjs (user decision, variant A); the app shows the file. Checks: no embedded JPEG left, file per question,
// URL version = hash of the frame built from DV/dvf + app/*.jpg (so a changed frame without a rebuild fails here), sw.js precaches exactly these files.
{
 const B=require('../editorial/img/driver-view/build-app.cjs'),F=B.frames(html),DVP=JSON.parse(html.match(/const DVP=(\{[^}]*\});\/\*DVP\*\//)[1]);
 assert(!/data:image\/jpeg/.test(html)&&html.includes('const DVI={};/*DVI*/'),'No embedded JPEG pictures in index.html');
 assert.deepEqual(Object.keys(a.DV).map(Number).sort((x,y)=>x-y),[4,5,6,7,8,9,10,11,12,13,14,15,17,18,37,60,62,63,64,65,66,67,68,70,73,74,81,83,84,85,86,87,88,89,90,91,92,93,94,96,97,98,99,101,102,105,113,121,122,125,127,128,131,132,133,136,137,139,141,142,153,159,160,161,164,167,174,175,176,177,178,182,189,191,192,193,194,195,196,197,198,199,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,275,278,281,285,294,298,299,300,301,302,303,331,466,470,483,484,485,495,496,497,498,499,500,501,502,526,527,528,529,531,550,560,561,563,564,566,578,586,598,599,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,634,635,636,637,638,643,646,647,648,650,669,671,673,675,677,679,682,684,686,687,689,692,695,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,751,760,761,763,764,766,769,772,776,778,779,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840,841,842],'Driver-view questions'); // + batch 62 (29.11): 18 old exam questions (No.188–204, Q105=Q174 share No.195), Q598 = the Q485 picture, Q786–Q791 (No.205–209, 211); // + batch 7 (26.11): Q485, Q701–Q749 without Q736; + batch 8 (27.11): 25 old exam questions (No.163–187)
 assert.deepEqual(Object.keys(DVP).sort(),Object.keys(a.DV).sort(),'DVP has a file for every DV question');
 const imgs=B.images();assert(imgs.dash,'Dashboard image');
 // fixes-6 (released 2026-11-22) re-marked its questions <date>-fix, so the older picture-release marks below skip them (Q136, Q161, Q205, Q294, Q564, Q610); fixes-6 marks are checked at the end
 const B7=new Set([485,...Array.from({length:49},(_,i)=>701+i)]),B7P=new Set([742,743,744,745,747]); // batch 7 (26.11)
 const F6=new Set(['fixes-6.json','fixes-7.json','fixes-8.json','fixes-9.json','fixes-11.json','fixes-12.json'].flatMap(f=>JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules',f),'utf8')).map(x=>x.id))); // questions re-edited after the picture releases carry the newer fixes mark
 const FS=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/frames-sha.json'),'utf8')); // build-app.cjs list (09.12, checker LOW 08.12)
 assert.deepEqual(Object.keys(FS).sort(),Object.keys(a.DV).sort(),'frames-sha.json lists every DV frame');
 for(const [id,d] of Object.entries(a.DV)){
  const q=a.Q[id],svg=F.svg[id];
  assert(FS[id].v===F.url[id]&&FS[id].jpg===require('crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname,'..',F.url[id].replace(/\?.*$/,'')))).digest('hex'),'img/dv JPG is the one rendered for the current SVG (run build-app.cjs) '+id);
  assert.equal(q[4],F.url[id],'Driver-view picture path is current (run build-app.cjs) '+id);
  assert(q[4]===DVP[id]&&q.dv===1&&q.sc===1,'Driver-view image '+id);
  const file=path.join(__dirname,'..',q[4].replace(/\?.*$/,'')),buf=fs.readFileSync(file),sz=B.jpegSize(buf);
  assert(sz.w===1600&&sz.h===+svg.match(/viewBox="0 0 \d+ (\d+)"/)[1],'Picture size '+id);
  assert(typeof d[1]==='number'&&d[1]>=0&&d[1]<=80,'Dashboard speed '+id);
  const o=d[6]||{};assert(typeof imgs[d[0]]==='string'&&svg.includes(imgs[d[0]])&&svg.includes(imgs.dash)===!o.plain,'Scene and dashboard in frame '+id);
  assert.equal(q.pw===1,!!o.plain,'Plain picture (top view) keeps its 16:10 shape '+id);
  if(d[4])assert(typeof imgs[d[4]]==='string'&&svg.includes(imgs[d[4]]),'Mirror scene '+id);
  assert(svg.includes('#3d8bff')===!!o.high&&svg.includes('#35e06a')===!!(o.low||d[2]||d[3]),'Lit dashboard icons match DV options '+id);
  assert(/^2026-1[12]-\d\d-(img|fix|sit)$/.test(a.QV[id]),'Progress reset mark '+id);
  if([67,97,99,132,160,176,564,612,638].includes(+id)&&!F6.has(+id))assert.equal(a.QV[id],'2026-11-18-img','Release 2026-11-18 progress reset '+id);
  if([90,195,196,197,647].includes(+id)&&!F6.has(+id))assert.equal(a.QV[id],'2026-11-19-img','Release 3 progress reset '+id);
  if([68,85,92,139,198,199,201,202,204,205,206,207,208,209,210,214,215,275,300,531,637].includes(+id)){if(!F6.has(+id))assert.equal(a.QV[id],'2026-11-20-img','Release 4 progress reset '+id); /* Q203: re-edited by law 2026-11-21 (fixes-5) */assert(q.dv===1&&q[4].startsWith('img/dv/q'+id+'.jpg?v='),'Release 4 picture '+id)}
  if([5,6,8,9,10,11,12,13,14,15,18,37,64,65,189,192,193,211,212,213,294,298,331,527,528,529,605,634,635,636,646,648].includes(+id)&&!F6.has(+id))assert.equal(a.QV[id],'2026-11-20-img','Batch 5 progress reset '+id); // Q113, Q470: re-edited by law 2026-11-21 (fixes-5), mark 2026-11-21-fix; Q164: new picture in batch 6
  if([5,6,8,9,10,12,13,14,37,192,193,212,331,648].includes(+id))assert(o.plain&&q.pw===1,'Batch 5 sign picture without the dashboard '+id);
  if([4,7,17,63,74,86,87,88,89,91,93,96,101,125,127,128,133,136,137,142,159,161,164,167,178,191,194,281,303,466,484,498,501,550,560,561,609,610,611,613,614,618,619,643,650].includes(+id)&&!F6.has(+id)&&!B62.has(+id))assert.equal(a.QV[id],'2026-11-22-img','Batch 6 progress reset '+id); // items 53-92 + 100 (22.11); shared pictures: Q17=Q86, Q194=Q7, Q4=Q191=Q74
  if(+id===466)assert(o.plain&&q.pw===1,'Batch 6 top view without the dashboard 466');
  if(B7.has(+id)){if(!F11.has(+id))assert.equal(a.QV[id],+id===708?'2026-11-29-img':'2026-11-26-img','Batch 7 progress reset '+id); /* Q708: picture 120 v8 in «Версия 64» → newer mark */
   assert.equal(d[0],'q'+id,'Batch 7 own scene '+id);
   const app=path.join(__dirname,'../editorial/img/driver-view/app/q'+id+'.jpg');assert(fs.existsSync(app)&&imgs['q'+id]==='data:image/jpeg;base64,'+fs.readFileSync(app).toString('base64'),'Batch 7 scene copy in app/ '+id);
   assert.equal(!!o.plain,B7P.has(+id),'Batch 7 close-ups without the dashboard (155–158, 160) '+id);
   if(!o.plain)assert(d[4]==='q'+id+'r'&&o.ry===80,'Batch 7 mirror view '+id);
   assert.equal(!!o.low,+id===748||+id===749,'Batch 7 low-beam icon on No.161 (rain with wipers, §14-96a) and No.162 (Q748, Q749) '+id);}
  if(B8.has(+id)){if(!F11.has(+id))assert.equal(a.QV[id],'2026-11-27-img','Batch 8 progress reset '+id);
   assert.equal(d[0],'q'+id,'Batch 8 own scene '+id);
   const app=path.join(__dirname,'../editorial/img/driver-view/app/q'+id+'.jpg');assert(fs.existsSync(app)&&imgs['q'+id]==='data:image/jpeg;base64,'+fs.readFileSync(app).toString('base64'),'Batch 8 scene copy in app/ '+id);
   assert(!o.plain&&d[4]==='q'+id+'r'&&o.ry===(+id===500?130:80),'Batch 8 dashboard and mirror view (Q500/No.171: window lower, the motorcycle on the road — second check 27.11) '+id);
   assert.equal(!!o.high,+id===141,'Batch 8 high-beam icon only on No.176 (Q141) '+id);
   assert.equal(!!o.low,+id===182||+id===60,'Batch 8 low-beam icon only on No.177 (Q182) and No.178 (Q60: heavy rain, CGS §14-96a — second check 27.11) '+id);}
 }
 // batch 7 (26.11): German-sample pictures No.113–162 → Q701–Q749 (fixes-10 F113–F162) and No.146 → Q485; No.149 (Q736) added 27.11 (scene v5); No.153 (Q740) added 26.11
 {const f10=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-10.json'),'utf8'));
  for(const id of B7){assert(a.DV[id],'Batch 7 picture embedded '+id);const n=id===485?146:id<734?id-588:id-587,d=id===485?f10.find(x=>x.id===485):f10.find(x=>x.key==='F'+n);
   if(id!==738)assert.equal(a.Q[id][0],d.short,'Batch 7 short text = fixes-10 short '+id);} // re-edited later (fixes-14: Q738 short text by Eva's note) → checked against question-texts.json
  assert(a.DV[736]&&a.DV[736][1]===0&&a.DV[736][2]===1&&a.DV[736][3]===1,'Q736 (No.149): scene v5 embedded 27.11 — 0 mph, hazard lights'); // No.153 (Q740) embedded 26.11
  assert(a.DV[708][2]===1&&a.DV[708][1]===0,'Q708 (No.120): 0 mph, left signal');}
 // batch 8 (27.11): pictures No.163–187 → old exam questions (map: theory-work/pictures-2026-11-25/meta/map.txt); question texts unchanged, short text = full text
 {const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts;
  for(const [n,id] of Object.entries(B8M)){assert(a.DV[id],'Batch 8 picture embedded No.'+n+' Q'+id);
   assert(J[id]&&J[id].short===a.Q[id][0]&&J[id].full===a.Q[id][0]&&J[id].picture.startsWith('Картинка №'+n+' '),'Batch 8 question-texts entry (text unchanged) '+id);
   assert(a.EXQ.includes(+id),'Batch 8 question is an exam question '+id);}
  assert(a.DV[84][3]===1&&a.DV[84][1]===0,'Q84 (No.167): 0 mph, right signal');assert(a.DV[563][2]===1,'Q563 (No.185): left signal');assert(a.DV[526][2]===1&&a.DV[526][3]===0,'Q526 (No.183): left signal — merging out of the closing lane (second check 27.11)');assert(a.DV[177][3]===1&&a.DV[177][1]===55,'Q177 (No.187): 55 mph, right signal');}
 // batch 62 (29.11): No.58 (new Q63 scene), No.188–204 → old exam questions, No.205–209, 211 → new questions C205–C209, C211 (Q786–Q791); shared: Q174=Q105 (No.195), Q598=Q485.
 // Rear views: own for No.188–190, 203; the rest a library rear of a similar road (an existing app/<name>r.jpg, referenced). MUTCD faces composited: 190, 192, 196, 201, 205, 206, 208, 209.
 {const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts,N11=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-11.json'),'utf8'));
  const SP={63:[45,0,0],299:[0,1,0],483:[35,0,0],586:[50,0,0],62:[50,0,0],94:[45,0,0],98:[25,1,0],102:[55,0,0],105:[50,0,0],301:[0,0,1],604:[50,0,0],751:[15,0,0],761:[55,0,0],764:[60,0,0],766:[0,1,0],769:[25,1,0],772:[5,0,1],778:[30,0,0],786:[10,0,0],787:[25,0,0],788:[55,0,0],789:[0,0,0],790:[0,0,0],791:[20,0,0]};
  const REAR={63:'q63r',62:'q85r',94:'q470r',98:'q709r',102:'q714r',105:'q67r',301:'q161r',604:'q141r',751:'r30r',761:'q761r',764:'q716r',766:'q614r',769:'q90r',778:'q484r',786:'q303r',787:'q298r',788:'q60r',789:'q302r',790:'q125r',791:'q137r'};
  for(const [n,id] of Object.entries(B62M)){const d=a.DV[id],o=d[6]||{};assert(d,'Batch 62 picture embedded No.'+n+' Q'+id);
   assert.equal(d[0],'q'+id,'Batch 62 own scene '+id);assert.deepEqual([d[1],d[2],d[3]],SP[id],'Batch 62 speed and signals '+id);
   assert.equal(d[4],REAR[id]||'q'+id+'r','Batch 62 mirror view (own or library) '+id);assert(fs.existsSync(path.join(__dirname,'../editorial/img/driver-view/app/'+d[4]+'.jpg')),'Batch 62 mirror file '+id);
   assert(!o.plain&&o.ry===(id===63?0:id===761?160:80),'Batch 62 dashboard, mirror window (Q63 ry 0 as before, Q761 ry 160 — road in the interior mirror) '+id);
   assert(!o.high&&!!o.low===(id===604||id===788),'Batch 62 beam icons: low beam only on Q604 (dusk) and Q788 (rain, wipers — §14-96a; 06.12b, «да» Евы 08.12) '+id);
   assert.equal(a.QV[id],F11.has(id)?'2026-11-29-fix':'2026-11-29-img','Batch 62 progress reset '+id); // fixes-13 (Eva\'s app notes 29.11): Q604 text re-edited → newer mark
   const nw=N11.find(x=>x.pic===+n);
   if(nw)assert(J[id].short===nw.short&&J[id].full===nw.q&&a.Q[id][0]===nw.short,'Batch 62 new question shows the short text '+id);
   else assert(J[id].short===a.Q[id][0]&&J[id].full===a.Q[id][0],'Batch 62 old question text unchanged '+id);
   assert(J[id].picture.startsWith('Картинка №'+n+' '),'Batch 62 question-texts picture note '+id);}
  for(const [q,o] of [[174,105],[598,485]]){assert.equal(JSON.stringify(a.DV[q]),JSON.stringify(a.DV[o]),'Batch 62 shared picture Q'+q+'=Q'+o);assert.equal(a.QV[q],'2026-11-29-img','Batch 62 shared progress reset '+q);assert(J[q].picture.startsWith('Общая картинка с Q'+o),'Batch 62 shared note '+q)}}
 // fixes-11 new questions (29.11): C205–C209, C211 = Q786–Q791 in new-11.json order, after the fixes-10 block; single-choice ones join the exam, multi-answer ones (C209, C211) stay out like every multi question
 {const N11=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-11.json'),'utf8')).filter(x=>x.action==='new');
  assert.deepEqual(N11.map(x=>x.key),['C205','C206','C207','C208','C209','C211'],'new-11 order');
  N11.forEach((d,n)=>{const id=786+n,q=a.Q[id];assert.equal(q.k,d.key,'new-11 order: '+d.key+' is Q'+id);
   assert.deepEqual([...q[1]],d.o,'new-11 options '+d.key);assert.deepEqual([...q.m],d.m,'new-11 key '+d.key);assert.equal(q[2],d.m[0],'new-11 primary key '+d.key);assert.equal(q[3],d.e,'new-11 explanation '+d.key);
   assert(a.RT[d.topic].ids.includes(id)&&a.RT.filter(r=>(r.ids||[]).includes(id)).length===1,'new-11 one topic '+d.key);
   assert(a.MQ.includes(id)&&a.ALL.includes(id),'new-11 in practice pools '+d.key);
   assert.equal(a.EXQ.includes(id),d.m.length===1,'new-11 exam pool: single-choice only '+d.key);
   });
  // user 29.11: the correct option must not stand out by length — neither always the longest nor always the shortest (checker v62: a strict per-question rule is a reverse hint), so check the share over the block
  const LL=N11.filter(d=>d.m.length===1).map(d=>{const L=d.o.map(x=>x.length),c=L[d.m[0]],w=L.filter((_,i)=>i!==d.m[0]);return c>Math.max(...w)?1:c<Math.min(...w)?-1:0});
  assert(LL.filter(x=>x===1).length<=LL.length/3&&LL.filter(x=>x===-1).length<=LL.length/2,'new-11: correct option not mostly the longest or the shortest');
  assert(N11.filter(d=>d.m.length>1).every(d=>d.exam===false&&a.Q[786+N11.indexOf(d)].xt===1),'new-11: multi-answer questions marked exam:false (xt)');}
 // batch 63 (29.11d): situation pictures 238–256 → new questions D238–D256 (Q792–Q805, new-12.json), 246 → Q175, 253 → Q578 (no picture before).
 // Rear views: own for 249 (already mirrored), 253, 254, 255; the rest a library rear of a similar road. MUTCD faces composited: 239 R5-1, 240 R3-2, 241 R1-2.
 {const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts,N12=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-12.json'),'utf8')).filter(x=>x.action==='new');
  const M={248:806,238:792,239:793,240:794,241:795,242:796,245:797,246:175,247:798,249:799,250:800,251:801,252:802,253:578,254:803,255:804,256:805};
  const SP={806:[55,0,0],792:[25,0,0],793:[15,0,1],794:[0,1,0],795:[15,0,1],796:[25,0,0],797:[15,0,0],175:[60,0,0],798:[35,0,0],799:[55,0,0],800:[20,0,0],801:[0,0,0],802:[45,0,0],578:[40,1,0],803:[60,0,0],804:[0,1,0],805:[55,0,0]};
  const REAR={806:'q564r',793:'q703r',794:'q299r',795:'q66r',796:'q735r',797:'q195r',175:'q646r',798:'q153r',800:'q647r',801:'q199r',802:'q11r',805:'q564r'};
  for(const [n,id] of Object.entries(M)){const d=a.DV[id],o=d[6]||{};assert(d,'Batch 63 picture embedded No.'+n+' Q'+id);
   assert.equal(d[0],'q'+id,'Batch 63 own scene '+id);assert.deepEqual([d[1],d[2],d[3]],SP[id],'Batch 63 speed and signals '+id);
   assert.equal(d[4],REAR[id]||'q'+id+'r','Batch 63 mirror view (own or library) '+id);assert(fs.existsSync(path.join(__dirname,'../editorial/img/driver-view/app/'+d[4]+'.jpg')),'Batch 63 mirror file '+id);
   assert(!o.plain&&o.ry===80&&!o.high&&!o.low,'Batch 63 dashboard, mirror window, no beam icons '+id);
   assert.equal(a.QV[id],'2026-11-29-sit','Batch 63 progress reset '+id);
   const nw=N12.find(x=>x.pic===+n);
   if(nw){const sh=a.Q[id].o&&!/\(нажимайте шаги по порядку\)$/.test(nw.short)?nw.short+' (нажимайте шаги по порядку)':nw.short;
    assert(J[id].short===sh&&a.Q[id][0]===sh&&J[id].full.startsWith(nw.q.replace(/\s*\(нажимайте шаги по порядку\)\.?$/,'')),'Batch 63 new question shows the short text, full text kept '+id)}
   else assert(J[id].short===a.Q[id][0]&&J[id].full===a.Q[id][0],'Batch 63 old question text unchanged '+id);
   assert(J[id].picture.startsWith('Картинка №'+n+' '),'Batch 63 question-texts picture note '+id);}}
 // new-12 situation questions (29.11d): D238–D256 = Q792–Q805 in new-12.json order (action new), after the fixes-11 block; single-choice join the exam, multi (D250) and order (D255, D256) stay out (xt)
 {const N12=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-12.json'),'utf8')).filter(x=>x.action==='new');
  assert.deepEqual(N12.map(x=>x.key),['D238','D239','D240','D241','D242','D245','D247','D249','D250','D251','D252','D254','D255','D256','D248'],'new-12 order'); // D248 appended last on 29.11f (Q806)
  N12.forEach((d,n)=>{const id=792+n,q=a.Q[id];assert.equal(q.k,d.key,'new-12 order: '+d.key+' is Q'+id);assert.equal(q[3],d.e,'new-12 explanation '+d.key);
   if(d.type==='order'){assert(q.o===1&&q[2]===0&&!q.m,'new-12 order type '+d.key);assert.deepEqual([...q[1]].sort(),[...d.o].sort(),'new-12 order steps '+d.key)}
   else{assert.deepEqual([...q[1]],d.o,'new-12 options '+d.key);assert.deepEqual([...q.m],d.m,'new-12 key '+d.key);assert.equal(q[2],d.m[0],'new-12 primary key '+d.key)}
   assert(a.RT[d.topic].ids.includes(id)&&a.RT.filter(r=>(r.ids||[]).includes(id)).length===1,'new-12 one topic '+d.key);
   assert(a.MQ.includes(id)&&a.ALL.includes(id),'new-12 in practice pools '+d.key);
   assert.equal(a.EXQ.includes(id),d.exam!==false,'new-12 exam pool: exam:true only '+d.key);
   assert.equal(!!q.xt,d.exam===false,'new-12 xt = exam:false '+d.key);
   assert(d.exam!==false||d.type!=='single','new-12: exam:false only for multi/order '+d.key);});
  const LL=N12.filter(d=>d.type==='single').map(d=>{const L=d.o.map(x=>x.length),c=L[d.m[0]],w=L.filter((_,i)=>i!==d.m[0]);return c>Math.max(...w)?1:c<Math.min(...w)?-1:0});
  assert(LL.filter(x=>x===1).length<=LL.length/3&&LL.filter(x=>x===-1).length<=LL.length/2,'new-12: correct option not mostly the longest or the shortest');}
 // batch 63b (29.11f): situation pictures 258–290 → new questions D258–D290 (Q807–Q820, new-13.json). Own rears 270 (ry 50), 281; the rest a library rear of a similar road.
 // MUTCD faces composited: 272 W7-1 + W7-3P one-line, 276 R15-1, 283 R15-1, 285 W11-2 ×2. 258 is at night: high-beam icon lit.
 {const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts,N13=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-13.json'),'utf8')).filter(x=>x.action==='new');
  const M={258:807,261:808,264:809,265:810,267:811,270:812,272:813,276:814,281:815,282:816,283:817,285:818,289:819,290:820};
  const REAR={807:'q141r',808:'q726r',809:'q85r',810:'q199r',811:'q637r',813:'q153r',814:'q275r',816:'q705r',817:'q498r',818:'q647r',819:'q66r',820:'q275r'};
  for(const [n,id] of Object.entries(M)){const d=a.DV[id],o=d[6]||{},nw=N13.find(x=>x.pic===+n);assert(d&&nw,'Batch 63b picture embedded No.'+n+' Q'+id);
   assert.equal(d[0],'q'+id,'Batch 63b own scene '+id);assert.deepEqual([d[1],d[2],d[3]],[nw.speed,0,0],'Batch 63b speed (= draft field), no signals '+id);
   assert.equal(d[4],REAR[id]||'q'+id+'r','Batch 63b mirror view (own or library) '+id);assert(fs.existsSync(path.join(__dirname,'../editorial/img/driver-view/app/'+d[4]+'.jpg')),'Batch 63b mirror file '+id);
   assert(!o.plain&&o.ry===(id===812?50:80)&&!!o.high===(id===807)&&!o.low,'Batch 63b dashboard, mirror window, beam icon only at night '+id);
   assert.equal(a.QV[id],'2026-11-29-sit','Batch 63b progress reset '+id);
   assert(J[id].short===nw.short&&a.Q[id][0]===nw.short&&J[id].full.startsWith(nw.q),'Batch 63b new question shows the short text, full text kept '+id);
   assert(J[id].picture.startsWith('Картинка №'+n+' '),'Batch 63b question-texts picture note '+id);}}
 // new-13 situation questions (29.11f): D258–D290 = Q807–Q820 in new-13.json order (action new), after the new-12 block; single-choice join the exam, multi stay out (xt)
 {const N13=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-13.json'),'utf8')).filter(x=>x.action==='new');
  assert.deepEqual(N13.map(x=>x.key),['D258','D261','D264','D265','D267','D270','D272','D276','D281','D282','D283','D285','D289','D290'],'new-13 order');
  N13.forEach((d,n)=>{const id=807+n,q=a.Q[id];assert.equal(q.k,d.key,'new-13 order: '+d.key+' is Q'+id);assert.equal(q[3],d.e,'new-13 explanation '+d.key);
   assert.deepEqual([...q[1]],d.o,'new-13 options '+d.key);assert.deepEqual([...q.m],d.m,'new-13 key '+d.key);assert.equal(q[2],d.m[0],'new-13 primary key '+d.key);
   assert(a.RT[d.topic].ids.includes(id)&&a.RT.filter(r=>(r.ids||[]).includes(id)).length===1,'new-13 one topic '+d.key);
   assert(a.MQ.includes(id)&&a.ALL.includes(id),'new-13 in practice pools '+d.key);
   assert.equal(a.EXQ.includes(id),d.exam!==false,'new-13 exam pool: exam:true only '+d.key);
   assert.equal(!!q.xt,d.exam===false,'new-13 xt = exam:false '+d.key);
   assert((d.type==='single')===(d.exam!==false),'new-13: single = exam, multi = practice only '+d.key);});
  const LL=N13.filter(d=>d.type==='single').map(d=>{const L=d.o.map(x=>x.length),c=L[d.m[0]],w=L.filter((_,i)=>i!==d.m[0]);return c>Math.max(...w)?1:c<Math.min(...w)?-1:0});
  assert(LL.filter(x=>x===1).length<=LL.length/3&&LL.filter(x=>x===-1).length<=LL.length/2,'new-13: correct option not mostly the longest or the shortest');}
 // new-14 situation questions (29.11i, «Версия 64»): D259–D284 = Q821–Q833 in new-14.json order, after the new-13 block; pictures 259–284; picture 269 (side view) → Q599
 {const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts,N14=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-14.json'),'utf8')).filter(x=>x.action==='new');
  assert.deepEqual(N14.map(x=>x.key),['D259','D260','D262','D263','D266','D271','D274','D275','D277','D278','D279','D280','D284'],'new-14 order');
  const REAR={821:'q821r',822:'q822r',823:'q634r',824:'q197r',825:'r30r',826:'q646r',827:'q739r',828:'q197r',829:'q197r',830:'q729r',831:'r35r',832:'q275r',833:'q197r'};
  const SIG={L:[1,0],R:[0,1],'-':[0,0]};
  N14.forEach((d,n)=>{const id=821+n,q=a.Q[id],v=a.DV[id],o=v[6]||{};assert.equal(q.k,d.key,'new-14 order: '+d.key+' is Q'+id);assert.equal(q[3],d.e,'new-14 explanation '+d.key);
   assert.deepEqual([...q[1]],d.o,'new-14 options '+d.key);assert.deepEqual([...q.m],d.m,'new-14 key '+d.key);assert.equal(q[2],d.m[0],'new-14 primary key '+d.key);
   assert(a.RT[d.topic].ids.includes(id)&&a.RT.filter(r=>(r.ids||[]).includes(id)).length===1,'new-14 one topic '+d.key);
   assert(a.MQ.includes(id)&&a.ALL.includes(id),'new-14 in practice pools '+d.key);
   assert.equal(a.EXQ.includes(id),d.exam!==false,'new-14 exam pool: exam:true only '+d.key);assert.equal(!!q.xt,d.exam===false,'new-14 xt = exam:false '+d.key);
   assert((d.type==='single')===(d.exam!==false),'new-14: single = exam, multi = practice only '+d.key);
   assert(v&&v[0]==='q'+id&&v[4]===REAR[id],'new-14 picture and mirror view '+id);assert(fs.existsSync(path.join(__dirname,'../editorial/img/driver-view/app/'+v[4]+'.jpg')),'new-14 mirror file '+id);
   assert.deepEqual([v[1],v[2],v[3]],[d.speed,...SIG[d.signal]],'new-14 speed and signal (= draft fields) '+id);
   assert(!o.plain&&o.ry===(id===826?200:80)&&!o.high&&!!o.low===(id===821),'new-14 dashboard (Q826 mirror shift ry 200 — 06.12b), low beam only in fog (Q821) '+id);
   assert.equal(a.QV[id],'2026-11-29-sit','new-14 progress mark '+id);
   assert(J[id].short===d.short&&q[0]===d.short&&J[id].full.startsWith(d.q)&&J[id].picture.startsWith('Картинка №'+d.pic+' '),'new-14 short text, full text, picture note '+id);});
  const LL=N14.filter(d=>d.type==='single').map(d=>{const L=d.o.map(x=>x.length),c=L[d.m[0]],w=L.filter((_,i)=>i!==d.m[0]);return c>Math.max(...w)?1:c<Math.min(...w)?-1:0});
  assert(LL.filter(x=>x===1).length<=LL.length/3&&LL.filter(x=>x===-1).length<=LL.length/2,'new-14: correct option not mostly the longest or the shortest');
  const s9=a.DV[599];assert(s9&&s9[0]==='q599'&&s9[4]===''&&s9[6].plain&&a.Q[599].pw===1,'Q599: side view 269 without the dashboard');
  assert.equal(a.QV[599],'2026-11-29-img','Q599 progress reset for the new picture');assert(J[599].picture.startsWith('Картинка №269 '),'Q599 picture note');
  assert(!N14.some(d=>d.pic===257||d.pic===269),'257 and 269 are not new questions');}
 // new-15 situation questions («Версия 66», texts approved by Eva 07.12): D286–D296 with action 'new' = Q834–Q839 in new-15.json order, after the new-14 block;
 // D297 ('wait') waits for a corrected picture; D268 (retouched, «да» Евы 08.12) = Q840 in «Версия 67»; D293 = Q841 (multi, practice), D294 = Q842 (single, exam) in «Версия 68»;
 // the first seven are multi (practice only) and show the full question; D293/D294 show the approved short question (dusk, one light / red light, crosswalk are in the picture).
 // The app shows the approved full question (short = q): it carries numbers the picture cannot show (130 ft, 50 ft, siren) — checker 07.12.
 {const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts,N15=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-15.json'),'utf8')).filter(x=>x.action==='new');
  assert.deepEqual(N15.map(x=>x.key),['D286','D288','D291','D292','D295','D296','D268','D293','D294'],'new-15 order'); // D268 moved to the end before its release (Q840, «Версия 67»), then D293, D294 (Q841, Q842, «Версия 68»)
  const REAR={834:'q161r',835:'q141r',836:'q836r',837:'q96r',838:'q838r',839:'q707r',840:'q176r',841:'q141r',842:'q176r'},DVT=JSON.parse(html.match(/const DVT=(\{[^}]*\});/)[1]),SIG={L:[1,0],R:[0,1],'-':[0,0]};
  N15.forEach((d,n)=>{const id=834+n,q=a.Q[id],v=a.DV[id],o=v[6]||{};assert.equal(q.k,d.key,'new-15 order: '+d.key+' is Q'+id);assert.equal(q[3],d.e,'new-15 explanation '+d.key);
   assert.deepEqual([...q[1]],d.o,'new-15 options '+d.key);assert.deepEqual([...q.m],d.m,'new-15 key '+d.key);assert.equal(q[2],d.m[0],'new-15 primary key '+d.key);
   assert(a.RT[d.topic].ids.includes(id)&&a.RT.filter(r=>(r.ids||[]).includes(id)).length===1,'new-15 one topic '+d.key);
   assert(a.MQ.includes(id)&&a.ALL.includes(id),'new-15 in practice pools '+d.key);
   if(id===842)assert(d.type==='single'&&d.exam===true&&a.EXQ.includes(id)&&!q.xt&&q.m.length===1,'new-15: D294 single, in the exam '+d.key);
   else assert(d.type==='multi'&&d.exam===false&&!a.EXQ.includes(id)&&q.xt===1,'new-15: multi, practice only '+d.key);
   assert(v&&v[0]==='q'+id&&v[4]===REAR[id],'new-15 picture and mirror view '+id);assert(fs.existsSync(path.join(__dirname,'../editorial/img/driver-view/app/'+v[4]+'.jpg')),'new-15 mirror file '+id);
   assert.deepEqual([v[1],v[2],v[3]],[d.speed,...SIG[d.signal]],'new-15 speed and signal (= draft fields) '+id);
   assert(!o.plain&&o.ry===80&&!o.high&&!!o.low===(id===835||id===841),'new-15 dashboard, low beam only at night or dusk (Q835, Q841) '+id);
   assert.equal(a.QV[id],id>840?'2026-12-09-sit':id===840?'2026-12-08-sit':'2026-12-07-sit','new-15 progress mark '+id);
   assert((id>840||d.short===d.q)&&q[0]===d.short&&DVT[id]===d.short&&J[id].short===d.short&&J[id].full.startsWith(d.q)&&J[id].picture.startsWith('Картинка №'+d.pic+' '),'new-15 short text, full text, picture note '+id);});
  const W15=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/new-15.json'),'utf8')).filter(x=>x.action!=='new');
  assert.deepEqual(W15.map(x=>x.key+':'+x.action),['D297:wait'],'new-15 waiting questions');
  assert(!a.Q.some(q=>W15.some(d=>d.key===q.k)),'new-15 waiting questions are not in the app');}
  // Editor notes (✍️, 29.11g): only with the key saved on Eva's phone (?ed=<key>); the key itself is never in the code; the service on eva-server is never cached by sw.js
 {const nb=html.match(/\/\*PDD-NOTES-BEGIN[\s\S]*?\/\*PDD-NOTES-END\*\//);assert(nb,'Notes block');
  assert(nb[0].includes("EDU='https://eva-3002.2-28-138-151.sslip.io/api/notes'")&&!/X-Key':'[A-Za-z0-9]{16,}/.test(html)&&!/edk['"],\s*['"][A-Za-z0-9]{16,}/.test(html),'Notes: service address, no key in the code');
  assert(html.includes('${EDK?`<button class="opt" id="edbt"')&&html.includes("${EDK?`<button class='opt' onclick='edl()'>"),'Notes: ✍️ button and the list only in editor mode');
  assert(/edx\(t\.text\)/.test(nb[0])&&/edx\(b\.text\)/.test(nb[0]),'Notes: texts are escaped');
  assert.equal(a.EDK,null,'No editor mode without the key');
  assert(fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8').includes("if(new URL(e.request.url).origin!==location.origin)return;"),'sw.js: other sites not cached');}
 const sw=fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8'),m=sw.match(/const C='([^']*)',P=(\[[^\]]*\]);\/\*PRE\*\//);
 assert(m,'sw.js precache marker');const P=JSON.parse(m[2]);
 assert.deepEqual(P,Object.keys(a.DV).map(id=>DVP[id]),'sw.js precaches every driver-view picture');
 assert.equal(m[1],B.cacheName(P),'sw.js cache name follows the picture set');
 assert(/caches\.open\(C\)\.then\(c=>c\.add\(new Request\('\.\/'/.test(sw),'sw.js caches the app shell on install');
 assert(!/((E|M))|машину E/.test(a.Q[213][0]+a.Q[213][1].join(' ')),'Q213 has no labels of the old scheme');
 const DT=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts;
 for(const id of Object.keys(a.DV))assert.equal(a.Q[id][0],DT[id].short,'Short text with picture '+id);
 // the app skips PDD_FIX texts for questions in DVT, so DVT must cover exactly the DV questions (a fix text then lives only as "full" — update "short" by hand)
 assert.deepEqual(Object.keys(JSON.parse(html.match(/const DVT=(\{[^}]*\});/)[1])).sort(),Object.keys(a.DV).sort(),'DVT covers exactly the driver-view questions');
 assert.deepEqual([...a.Q[213].m],[0,1],'Q213 key');
 // batch 6 (22.11), text edits with the user's «да»: Q87 option 1 (green over your lane), Q17 explanation in Russian, Q561 option 2 (after the divider starts); keys unchanged
 assert.equal(a.Q[87][1][0],'Двигаться в сторону стрелки нельзя, пока она не погаснет и над вашей полосой не загорится зелёная стрелка или зелёный сигнал','Q87 option 1');assert.deepEqual([...a.Q[87].m],[0],'Q87 key');
 assert.equal(a.Q[17][3],'Сбавьте скорость и проезжайте осторожно. Стр. 45.','Q17 explanation');assert.equal(a.Q[17][2],1,'Q17 key');
 assert.equal(a.Q[561][1][1],'Быть готовым к встречному движению на вашей проезжей части после начала разделителя','Q561 option 2');assert.deepEqual([...a.Q[561].m],[0],'Q561 key');
 assert.deepEqual([4,17,191,194].map(i=>a.DV[i][0]),['q74','q86','q74','q7'],'Batch 6 shared pictures');assert(a.DV[63][6].ry===0&&a.DV[63][1]===45&&a.DV[611][6].ry===200&&a.DV[611][1]===50&&a.DV[96][1]===25,'Batch 6 special frames Q63/Q611/Q96');
}
// Parking distances follow the law (CGS §14-251 as amended by P.A. 25-65, eff. 2025-10-01): 30 ft from STOP/YIELD, intersections and marked crosswalks; hydrant 10 ft. User decision 2026-11-08: law only.
{
 // User decision 2026-11-23 (replaces 2026-11-08 «law only»): the answer follows the law, and the manual's 25 ft is named in the explanation with one standard sentence
assert(!/пешеходнS* (безопаснS* )?зон/.test(script),'No pedestrian safety zone rules left');
assert.equal((script.replace(/В учебнике 2023 года — 25 футов до знака STOP \(стр\. 37\), но действующий закон \(§14-251\(b\)\(3\)\) требует 30\./g,'').replace(/в учебнике 2023 года — 25 футов до знака STOP, но действующий закон требует 30/g,'').match(/25 футов[^'"]{0,40}(Stop|STOP)|(Stop|STOP)[^'"]{0,40}25 футов/g)||[]).length,0,'25 ft at STOP only in the standard manual-vs-law sentence');
for(const id of [20,69,70,72,282,291,436,622])assert(a.Q[id][3].endsWith('В учебнике 2023 года — 25 футов до знака STOP (стр. 37), но действующий закон (§14-251(b)(3)) требует 30.'),'Manual 25 ft named in Q'+id);
 for(const id of [291,622])assert(JSON.stringify(a.Q[id].n).includes('30')&&a.Q[id][1][0].endsWith(': 30'),'Number answer 30 for Q'+id);
 assert(a.Q[70][1][a.Q[70][2]].startsWith('Нельзя ближе 30 футов'),'Q70 key 30 ft');
 for(const id of [20,69,70,72,282,291,436,597,622])assert(a.QV[id],'Parking question progress reset '+id);
}
// New questions 2026-11-09 (editorial/new-questions/new-questions-2026-11-09.json): app text equals the spec, extras stay out of the exam
{
 const nqDir=path.join(__dirname,'../editorial/new-questions'),specs=fs.readdirSync(nqDir).filter(f=>/^new-questions-.*\.json$/.test(f)).sort().map(f=>JSON.parse(fs.readFileSync(path.join(nqDir,f),'utf8')));
 const spec={topicExtra:specs.find(x=>x.topicExtra).topicExtra,questions:specs.flatMap(x=>Array.isArray(x)?x:x.questions)};
 assert.equal(new Set(spec.questions.map(d=>d.key)).size,spec.questions.length,'Unique keys of new questions');
 const XT=a.RT.findIndex(x=>x.n===spec.topicExtra.n);assert(XT>0&&a.RT[XT].t===spec.topicExtra.t,'Extra topic');
 const DVQ=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts;
 for(const d of spec.questions){
  if(d.type==='sign'){const s=a.SG3.find(x=>x[1]===d.name);assert(s&&s[2]===d.e&&s[0].startsWith('data:image/svg+xml'),'Sign '+d.key);assert(a.CD.some(c=>c.a===d.name),'Sign card '+d.key);continue}
  const ids=a.Q.map((q,i)=>q.k===d.key?i:-1).filter(i=>i>=0);assert.equal(ids.length,1,'One question '+d.key);const id=ids[0],q=a.Q[id];if(FIXED.has(id))continue;
  assert.equal(q[3],d.e,'Explanation '+d.key);
  if(d.type==='tf'){assert.equal(q[0],d.q+' (верно или неверно?)');assert.equal(q[2],d.v?0:1,'TF key '+d.key);assert.equal(q.t,1)}
  else if(d.type==='order'){assert.equal(q[0],d.q+' (нажимайте шаги по порядку)');assert.deepEqual([...q[1]],d.o);assert.equal(q.o,1)}
  else if(d.type==='number'){assert.equal(q[0],d.q+' (введите число)');assert.deepEqual([...q.n],d.n)}
  else{assert.equal(q[0],id in a.DV?DVQ[id].short:d.q,'Text '+d.key);assert.deepEqual([...q[1]],d.o,'Options '+d.key);assert.deepEqual([...q.m],d.m,'Key '+d.key)}
  const t=d.topic==='extra'?XT:d.topic;assert(a.RT[t].ids.includes(id)&&a.MQ.includes(id),'Topic and pool '+d.key);
  if(d.topic==='extra')assert(q.xt===1&&!a.EXQ.includes(id),'Extra kept out of exam '+d.key);
  if(d.img)assert(id in a.DV?q.dv===1&&q[4].startsWith('img/dv/q'+id+'.jpg?v='):typeof q[4]==='string'&&q[4].startsWith('data:image/svg+xml'),'Image '+d.key); // batch 5: a driver-view picture replaces the SVG (N7 = Q648)
  assert(d.en&&(d.en.q||d.en.name),'English kept in spec '+d.key);
 }
}
// Rule-map tagging fixes 2026-11-09: no two same-meaning sign names among the options; 'регулировщик', not 'флагман'
assert(!/флагман/i.test(script),'No флагман');
for(let run=0;run<30;run++){const r=load();for(const q of r.a.Q){if(q[0]!=='Что означает этот знак?')continue;const G=[['Впереди пешеходный переход','Пешеходный переход с табличкой-стрелкой'],['Двустороннее движение','Конец разделённой дороги (Divided Highway Ends)'],['Дорожные работы','Работы на обочине (Shoulder Work)','Работы коммунальных служб (Utility Work Ahead)'],['Железнодорожный переезд','Крест «Railroad Crossing»','Переезд со шлагбаумом и мигающими огнями']];const c=q[1][q[2]];for(const g of G)if(g.includes(c))assert(q[1].filter(o=>g.includes(o)).length===1,'A same-meaning sign offered as a wrong option: '+q[1].join(' / '))}}
// Question fixes from the rule-map review (editorial/rules/fixes-*.json): the app equals the reviewed text, progress is reset
{
 const dir=path.join(__dirname,'../editorial/rules'),DTX=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts;
 const fixes=fs.readdirSync(dir).filter(f=>/^fixes-\d+\.json$/.test(f)).sort((x,y)=>parseInt(x.slice(6))-parseInt(y.slice(6))).flatMap(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'))).filter(x=>x.action==='edit'&&(x.q||x.o||x.m||x.e||x.img));
 // a later fixes file may edit the same field again (applied in order): check each field against its last edit
 for(const f of fixes.map((x,i)=>{const o={...x};for(const k of ['q','o','m','e','img'])if(fixes.slice(i+1).some(y=>y.id===x.id&&y[k]))delete o[k];return o})){const q=a.Q[f.id];assert(q,'Fixed question exists '+f.id);
  if(f.q&&!(f.id in a.DV))assert(q[0]===f.q||q[0].startsWith(f.q+' ('),'Fix text '+f.id); // a picture question shows its short text; the fix text is its full text in question-texts.json
  if(f.q&&f.id in a.DV)assert.equal(DTX[f.id].full,f.q,'Fix text kept as full text '+f.id);
  if(f.o)assert.deepEqual(q.p?Array.from(q.p,x=>x.join(' → ')):[...q[1]],f.o,'Fix options '+f.id);
  if(f.m){assert.deepEqual([...q.m],f.m,'Fix key '+f.id);assert.equal(q[2],f.m[0],'Fix primary key '+f.id)}
  if(f.e)assert.equal(q[3],f.e,'Fix explanation '+f.id);
  if(f.img&&f.id in a.DV)assert(q.dv===1&&q[4].startsWith('img/dv/q'+f.id+'.jpg?v='),'Driver-view picture replaces the fix scheme '+f.id); // Q90: the fix scheme is superseded by the picture
  if(f.img&&!(f.id in a.DV))assert(q.sc===1&&q[4]==='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(fs.readFileSync(path.join(__dirname,'../editorial/svg',f.img),'utf8').replace(/\r/g,'').trim()),'Fix picture '+f.id);
  assert(a.QV[f.id],'Fix progress reset '+f.id);}
}
// Topic theory is built from editorial/theory/*.md (node editorial/theory/build-theory.cjs); the app text must match the files exactly
for(const m of JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/theory/topics.json'),'utf8'))){
 assert.equal(a.RT[m.rt].n,m.n,'Theory topic name '+m.file);
 assert.equal(a.RT[m.rt].t,fs.readFileSync(path.join(__dirname,'../editorial/theory',m.file),'utf8').split(String.fromCharCode(13)).join('').trim(),'Theory text '+m.file);
 const T=a.RT[m.rt].t,B=T.split(/\n\s*\n/);
 assert(!/<\/?[a-z]/i.test(T)&&!/^###|^\d+\. /m.test(T),'Only ##, paragraphs, - lists and ** in theory '+m.file);
 assert.equal(T.replace(/\*\*(.+?)\*\*/g,'').includes('**'),false,'Balanced ** in '+m.file);
 assert(B.every(x=>!(x.startsWith('## ')&&x.includes('\n'))),'Heading block without text '+m.file);
 assert(B[B.length-1].startsWith('Учебник Connecticut DMV')&&B.slice(0,-1).every(x=>!x.startsWith('Учебник Connecticut DMV')),'Only the last line is the sources line '+m.file);
}
// Sign-group theory GT[0..4] is built from editorial/theory/signs/<group>-*.md (build-theory.cjs, 23.11); colour lines "- [#rrggbb] …" render as swatches
{const sd=path.join(__dirname,'../editorial/theory/signs'),SF=fs.readdirSync(sd).filter(f=>/^\d+-.*\.md$/.test(f));
 assert.deepEqual(SF.map(f=>parseInt(f)).sort(),[0,1,2,3,4],'One theory file per sign group 0-4');
 for(const f of SF){const g=a.GT[parseInt(f)],T=fs.readFileSync(path.join(sd,f),'utf8').replace(/\r\n?/g,'\n').trim();
  assert.equal(g.t,T,'Sign theory text '+f);assert(T.length>1000,'Sign theory is full, not a stub '+f);
  assert(!/<\/?[a-z]/i.test(T)&&!/^###|^\d+\. /m.test(T),'Only ##, paragraphs, - lists and ** in sign theory '+f);
  assert(T.split(/\n\s*\n/).pop().startsWith('Учебник Connecticut DMV'),'Sources line last in '+f);
  const H=a.FT(T);assert(!H.includes('**')&&!/\[#[0-9a-f]{6}\]/.test(H),'Sign theory renders (bold, swatches) '+f);}
 assert.equal((a.FT(a.GT[0].t).match(/border-radius:5px;background:#/g)||[]).length,9,'Nine colour swatches in shapes and colours');
}
// fixes-5 (law review 2026-11-21): its questions keep the reset mark of that release
const F7=new Set(['fixes-7.json','fixes-9.json'].flatMap(f=>JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules',f),'utf8')).map(x=>x.id))); // fixes-7 re-edits Q257 and Q419, fixes-9 (LOW) re-edits more (newer marks below)
for(const x of JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-5.json'),'utf8')))if(!F7.has(x.id)&&!B8.has(x.id)&&!B62.has(x.id)&&!F11.has(x.id)&&!B65.has(x.id))assert.equal(a.QV[x.id],'2026-11-21-fix','fixes-5 progress reset '+x.id);
// fixes-6 (released 2026-11-22, 30 questions): its questions keep the reset mark of that release (build-fixes.cjs 2026-11-22)
{const f6=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-6.json'),'utf8'));assert.equal(f6.length,30,'fixes-6 has 30 questions');
 const F8=new Set(['fixes-8.json','fixes-9.json'].flatMap(f=>JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules',f),'utf8')).map(x=>x.id)));for(const x of f6)if(!F8.has(x.id)&&!B8.has(x.id)&&!B62.has(x.id)&&!F11.has(x.id)&&!B65.has(x.id)&&![175,578].includes(x.id))assert.equal(a.QV[x.id],'2026-11-22-fix','fixes-6 progress reset '+x.id);} // re-edited in fixes-8 → newer mark; Q175, Q578 got a picture in batch 63 (2026-11-29-sit)
// Newest fixes file (fixes-7, full review 2026-11, HIGH first): edits and "mark" entries (sign data / generator changed in index.html) carry the mark of build-fixes.cjs 2026-11-23
{const f7=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-7.json'),'utf8'));
 const F9=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-9.json'),'utf8')).map(x=>x.id));for(const x of f7)if(!F9.has(x.id)&&!B8.has(x.id)&&!B62.has(x.id)&&!F11.has(x.id)&&!B65.has(x.id))assert.equal(a.QV[x.id],'2026-11-23-fix','fixes-7 progress reset '+x.id); // re-edited in fixes-9 → newer mark
 assert(!/\b00\b/.test(a.Q[257][1][0])&&a.Q[257][1][0].includes('$500')&&a.Q[257][1][0].includes('$1000'),'Q257 keeps the dollar amounts');
 for(const q of a.Q)for(const s of [q[0],q[3],...q[1]])assert(!/(до|штраф|fine)\s+0{2,}/i.test(s),'No amount lost its leading digit: '+s.slice(0,80));
 // «Какой знак означает…»: no distractor means the same as the key (SYNG), and the four renamed signs are told apart
 const name=new Map(a.SP.map(s=>[s[0],s[1]]));let n=0;
 for(const q of a.Q){if(!/^Какой знак означает «/.test(q[0]))continue;n++;const N=q[1].map(o=>name.get((o.match(/src='([^']*)'/)||[])[1]));assert(N.every(Boolean),'Sign options known '+q[0]);
  assert.equal('Какой знак означает «'+N[q[2]]+'»?',q[0],'Key image matches '+q[0]);for(const [i,x] of N.entries())if(i!==q[2])assert(!a.SYN(x,N[q[2]]),'Synonym distractor in '+q[0]+': '+x);}
 assert.equal(n,64,'Sign-name questions');
 for(const s of ['Парк, место для пикника (Parks and Recreation)','Площадка отдыха у дороги (Rest Area)','Резкие повороты направо и налево (Right and Left Turns)','Плавные изгибы вправо и влево (Road Curves to Right and Left)'])assert(a.SP.some(x=>x[1]===s),'Sign name '+s);
 assert(a.SP.find(x=>x[1]==='Слияние полос (Merge)')[2].includes('в обеих полосах'),'Merge: both lanes (manual p. 49)');}
// App version (PDD-VERSION, 2026-11-23): shown on home and «Ещё»; bumped once per release by editorial/release-version.cjs
for(let i=402;i<=418;i++)assert(/^Какой знак означает/.test(a.Q[i][0])&&a.Q[i].xt===1&&!a.EXQ.includes(i)&&a.ALL.includes(i),'Non-manual sign Q'+i+' is practice-only');
assert(a.APP_VER.n>=55,'Version counts earlier releases: 55 GitHub Pages deployments up to 2026-11-23');
assert(Number.isInteger(a.APP_VER.n)&&a.APP_VER.n>=0&&/^\d{4}-\d\d-\d\d$/.test(a.APP_VER.d)&&a.APP_VER.w.trim(),'APP_VER');
assert.equal(a.VER(),'Версия '+a.APP_VER.n+' от '+a.APP_VER.d.slice(8)+'.'+a.APP_VER.d.slice(5,7)+'.'+a.APP_VER.d.slice(0,4));
assert(script.includes("${VER()}</p>`;window.scrollTo(0,0)}")&&(script.match(/\$\{VER\(\)\}/g)||[]).length===2,'Version on home and in «Ещё»');
// fixes-8 (MEDIUM of the full review, released 2026-11-23 as «Версия 56»): every question of the file carries its reset mark
{const f8=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-8.json'),'utf8')),f9=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-9.json'),'utf8')),F9=new Set(f9.map(x=>x.id)),F10E=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-10.json'),'utf8')).filter(x=>x.action==='edit').map(x=>x.id));
 for(const x of f8)if(!F9.has(x.id)&&!F10E.has(x.id)&&!B8.has(x.id)&&!B62.has(x.id)&&!F11.has(x.id)&&!B65.has(x.id))assert.equal(a.QV[x.id],'2026-11-23-fix','fixes-8 progress reset '+x.id); // re-edited in fixes-10 (Q485) → newer mark
 // fixes-9 (LOW of the full review, «Версия 57»): once released (APP_VER 57+, build-fixes.cjs <date>) every question of the file carries one new mark;
 // the date must not be 2026-11-23: 19 questions of fixes-9 were already marked 2026-11-23-fix by fixes-8 and would keep old progress
 if(a.APP_VER.n>=57){const m=a.QV[f9[0].id];assert(/^\d{4}-\d\d-\d\d-fix$/.test(m)&&m!=='2026-11-23-fix','fixes-9 release mark '+m);for(const x of f9)if(!F10E.has(x.id)&&!B8.has(x.id)&&!B62.has(x.id)&&!F11.has(x.id)&&!B65.has(x.id)&&x.id!==599)assert.equal(a.QV[x.id],m,'fixes-9 progress reset '+x.id);} // Q599: picture 269 in «Версия 64» → newer mark 2026-11-29-img
 // fixes-10 («Версия 58», build-fixes.cjs 2026-11-25): its edits of old questions (Q485 explanation for picture 146) carry a mark newer than fixes-9's
 if(a.APP_VER.n>=58)for(const id of F10E){const m=a.QV[id];if(a.DV[id]&&m==='2026-11-26-img')continue; /* Q485: picture 146 in batch 7 — newer mark */assert(/^\d{4}-\d\d-\d\d-fix$/.test(m)&&m!=='2026-11-23-fix'&&m!==a.QV[f9[0].id],'fixes-10 progress reset '+id+' '+m);}}
// fixes-10 (2026-11-25, «Версия 58»): 49 new questions F113–F162 for the driver-view pictures 113–162 (ids 701–749) and 36 questions S01–S40 without pictures (ids 750–785), appended after the manual signs
// in file order (earlier ids unchanged); new topic «Исправность машины» appended after «Полезно знать»; «Полезно знать» and exam:false (law-only) stay out of the exam
{const f10=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-10.json'),'utf8')),N=f10.filter(x=>x.action==='new');
 assert.equal(N.length,85,'fixes-10 new questions: 49 for pictures + 36 without');
 const VT=a.RT.findIndex(t=>t.n==='Исправность машины'),XT=a.RT.findIndex(t=>t.n==='Полезно знать (не из учебника)');
 assert.equal(VT,23,'«Исправность машины» is RT[23]');assert(XT>=0&&XT<VT,'«Исправность машины» after «Полезно знать»');
 assert.equal(a.RT.length,24,'24 topics');
 // saved theory marks th/d are GT indices: GT = 5 sign groups + RT[0..22] + «Дополнительные знаки» (GT[XG], XG=28 since v57) + the new topic, so no old index moves (checker 25.11)
 assert(a.GT.length===30&&/^Дополнительные знаки/.test(a.GT[28].n)&&a.GT[29]===a.RT[VT]&&a.RT.slice(0,23).every((t,i)=>a.GT[5+i]===t),'GT indices of old topics unchanged, new topic last');
 N.forEach((d,n)=>{const id=701+n,q=a.Q[id];
  assert.equal(q.k,d.key,'fixes-10 order: '+d.key+' is Q'+id);
  if(d.type==='tf'){assert(q.t===1&&q[0]===d.q+' (верно или неверно?)'&&q[2]===(d.v?0:1),'fixes-10 true/false '+d.key);assert.equal(d.exam,false,'true/false stays out of the exam '+d.key)}
  else{if(id!==738)assert.equal(q[0],a.DV[id]&&d.short?d.short:d.q,'fixes-10 text '+d.key); /* Q738: short text shortened in fixes-14 */ /* with a driver-view picture (batch 7, 26.11) the app shows the "short" text; S-questions with a batch-62 picture (29.11) keep their full text */if(!F11.has(id)){ /* re-edited later (fixes-12: Q732) */assert.deepEqual([...q[1]],d.o,'fixes-10 options '+d.key);
  assert.deepEqual([...q.m],d.m,'fixes-10 key '+d.key);assert.equal(q[2],d.m[0],'fixes-10 primary key '+d.key);}}if(!F11.has(id))assert.equal(q[3],d.e,'fixes-10 explanation '+d.key);
  const t=d.topic==='extra'?XT:d.topic==='vehicle'?VT:d.topic;
  assert(a.RT[t].ids.includes(id)&&a.RT.filter(r=>(r.ids||[]).includes(id)).length===1,'fixes-10 one topic '+d.key);
  assert(a.MQ.includes(id)&&a.ALL.includes(id),'fixes-10 in practice pools '+d.key);
  const out=d.topic==='extra'||d.exam===false;
  assert.equal(a.EXQ.includes(id),!out,'fixes-10 exam pool '+d.key);assert.equal(q.xt===1,out,'fixes-10 xt '+d.key);});
 assert.deepEqual([...a.RT[VT].ids],N.map((d,n)=>d.topic==='vehicle'?701+n:-1).filter(i=>i>=0),'«Исправность машины» holds the vehicle questions');
 assert.equal(a.RT[VT].ids.length,14,'«Исправность машины»: 8 picture questions (155–162) + 6 without pictures');
 for(const e of f10.filter(x=>x.action==='edit'))assert(e.id<701,'fixes-10 edits touch old questions only');}
// Версия 61 (user 2026-11-28): section «Вопросы с картинками» — every question with a scene picture (q.sc: DV photos — driver's view, top-down, close-up — and drawn schemes) that the app shows anywhere (practice pool ALL or a topic), without the DUP duplicates; built automatically; only a home tile, not a GT topic
{const P=a.PCQ(),VIS=new Set(a.ALL);a.GT.forEach((_,i)=>a.tids(i).forEach(x=>VIS.add(x)));
 const EXP=a.Q.map((q,i)=>(q.dv===1||q.sc===1&&String(q[4]||'').startsWith('data:image/svg+xml'))&&VIS.has(i)&&!a.DUP.includes(i)&&![598,17,202].includes(i)?i:-1).filter(i=>i>=0);
 assert.equal(P.length,new Set(P).size,'Photo section: no duplicates');
 assert.deepEqual([...P],[...EXP],'Photo section = every visible DV picture or drawn scheme, minus DUP');
 assert(Object.keys(a.DV).every(id=>P.includes(+id)||!VIS.has(+id)||a.DUP.includes(+id)||[598,17,202].includes(+id)),'Every visible DV picture is in the section (new pictures join automatically)');
 assert(P.includes(200),'Drawn scheme Q200 included');
 for(const id of [4,5,6,7,15,17,18,64,68,74])assert(!P.includes(id),'Hidden or duplicate question stays out '+id);
 const md5=s=>require('crypto').createHash('md5').update(s).digest('hex'),pic=i=>{const s=String(a.Q[i][4]);return s.startsWith('img/')?md5(fs.readFileSync(path.join(__dirname,'..',s.split('?')[0]))):md5(s)},seen={};for(const i of P){const k=pic(i);assert(!seen[k]||seen[k]===37&&i===331,'Same picture twice (file content): Q'+seen[k]+'=Q'+i);seen[k]=i} // Версия 63 (checker v62): compare file contents, not the ?v= mark; Q37/Q331: one sign, two different questions (meaning / group)
 assert(a.DUP.includes(174)&&!a.ALL.includes(174)&&!a.EXQ.includes(174),'Q174 is a DUP of Q105');
 assert.deepEqual([...a.PCX],[598,17,202]);for(const i of a.PCX)assert(!P.includes(i)&&P.some(j=>pic(j)===pic(i)),'Q'+i+' reuses a picture shown once in the section');assert(a.ALL.includes(598),'Q598 stays in practice');
 assert.equal(P.length,281,'Photo section size 09.12 (snapshot: update when pictures are added)'); // Версия 68 (09.12): +2 new-15 questions Q841 (D293), Q842 (D294) // Версия 67 (08.12): +1 new-15 question Q840 (D268) // Версия 66 (07.12): +6 new-15 questions Q834–Q839 // Версия 65 (05.12): +11 (first pictures of Q70, Q73, Q81, Q502, Q566, Q608, Q616, Q760, Q763, Q776, Q779) // Версия 64 (29.11i): +14 (new-14 Q821–Q833 + Q599 side view 269) // 29.11f: +14 (new-13 D258–D290, Q807–Q820) // 29.11f: +1 (D248 Q806) // Версия 63: +16 (situation pictures 238–256: 14 new questions + Q175, Q578); −3 (Q174 DUP; Q598, Q202 share a file with Q485, Q531; Q17 = Q86 was already hidden) // 28.11: 194; batch 62 (29.11): +25 (Q63 already had a picture)
 // «Версия 65» (05.12): first pictures — own scene file, progress reset, close-ups without the dashboard, own rear views (Q566, Q776), low beam in fog/night
 for(const id of B65){const d=a.DV[id];assert(d&&d[0]==='q'+id,'V65 own scene '+id);assert.equal(a.QV[id],'2026-12-05-img','V65 progress reset '+id);
  assert.equal(!!(d[6]||{}).plain,id===73||id===779,'V65 plain picture (Q73 wipers, Q779 pedals) '+id);}
 assert(a.DV[566][4]==='q566r'&&a.DV[776][4]==='q776r'&&a.DV[761][4]==='q761r'&&a.DV[792][4]==='q792r','V65 own rear views');
 assert(a.DV[763][6].low&&a.DV[760][6].low&&a.DV[776][1]===0&&!a.DV[776][2]&&!a.DV[776][3],'V65 low beam on Q763/Q760; Q776 stopped without hazards (the key would show)');
 assert(a.DV[692][0]==='q692','V65 Q692 own scene file');
 {const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts,DVT=JSON.parse(html.match(/const DVT=(\{[^}]*\});/)[1]);
  for(const id of B65)assert(DVT[id]===a.Q[id][0]&&J[id]&&J[id].short===a.Q[id][0]&&J[id].full===a.Q[id][0]&&/^Картинка №\d+ /.test(J[id].picture),'V65 first picture: question text unchanged, texts entry '+id);}
 assert.deepEqual([...a.GT.map(g=>g.n)],['Формы и цвета','Регулирующие знаки (Regulatory)','Предупреждающие знаки (Warning)','Указатели и услуги (Guide)','Дорожные работы и переезды',...a.RT.slice(0,23).map(t=>t.n),'Дополнительные знаки (не из учебника)','Исправность машины'],'GT topics and indexes unchanged (progress th/d keys)');
 assert.equal(a.GT.length,30);assert(!a.GT.some(g=>/картинк/i.test(g.n)),'Photo section is not a GT topic');
 const saved={qv:JSON.stringify(a.QV),th:'[0,5,29]',d:'[1,6]',r:JSON.stringify({[P[0]]:1,[P[1]]:0,[P[2]]:1}),w:JSON.stringify([P[1]])},Lo=load(saved),b=Lo.a,n=P.length;
 b.hm2();assert(b.app.innerHTML.includes("onclick='TP(10)'")&&b.app.innerHTML.includes('Вопросы с картинками')&&b.app.innerHTML.includes('Фото и схемы: '+n),'Home tile');
 b.TP(10);const h=b.app.innerHTML;assert(h.includes('📸 Вопросы с картинками')&&h.includes('Поехали ('+(n-2)+')')&&h.includes('Поехали (2)')&&h.includes('Поехали ('+n+')'),'Section screen: modes w/o/a');
 assert(h.includes('Верно 2 · Неверно 1 · Без ответа '+(n-3)),'Section progress bar');
 b.pcm('o');let S=b.getS();assert.equal(S.pc,1);assert.equal(S.mode,'o');assert(S.g==null,'Section quiz is not a topic quiz');assert.deepEqual([...S.ids].sort((x,y)=>x-y),[P[0],P[2]].sort((x,y)=>x-y));
 assert(b.app.innerHTML.includes('← К разделу'),'Quiz back link to the section');
 b.pcm('a');assert.equal(b.getS().ids.length,n);
 b.pcm('w');S=b.getS();assert.equal(S.ids.length,n-2);assert(!S.ids.includes(P[0])&&S.ids.includes(P[1]));
 S.i=S.ids.findIndex(x=>{const q=b.Q[x];return x!==P[1]&&!q.o&&!q.p&&!q.n&&!q.m&&!q.t});assert(S.i>=0,'A single-choice question in the section');
 const id=S.ids[S.i],q=b.Q[id];b.ans((q[2]+1)%q[1].length);S=b.getS();assert.equal(S.ids.length,n-1,'Mode w re-queues a wrong answer');assert.equal(S.ids[S.ids.length-1],id);assert.equal(JSON.parse(Lo.storage.r)[id],0,'Wrong answer saved in R');assert(JSON.parse(Lo.storage.w).includes(id),'Wrong answer saved in W');
 S.i=S.ids.length;b.quiz();assert(b.app.innerHTML.includes("pcm('w')\">Ещё раз")&&b.app.innerHTML.includes('onclick="pcv()">К разделу'),'Section end screen buttons');
 assert.equal(Lo.storage.th,saved.th,'Theory marks untouched');assert.equal(Lo.storage.d,saved.d,'Topic done marks untouched');
 b.TP(10);b.pcm('a');b.tmode(5,'a');assert(!b.app.innerHTML.includes('← К разделу')&&b.app.innerHTML.includes('← К темам')&&b.getS().pc==null,'Section flag does not leak into topic quizzes');}
// fixes-11 (29.11, «Версия 62»): section C of the German review — 19 edits (texts/options/keys) + 4 sign questions (Q32/Q320 Keep Right, Q242/Q414 Hill) whose explanation lives in the sign data
// fixes-12 (29.11f, «Версия 63»): Q67, Q732, Q485, Q528 — options/keys/explanations by the review of 29.11e; re-edited Q528 overrides its fixes-11 text
// fixes-13 (Версия 64, Eva's app notes 29.11 5a363f8a8b + bbb28113ef): Q604 short text in her words, «и видно становится меньше» removed; options and key unchanged
{const f13=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-13.json'),'utf8'));assert.deepEqual(f13.map(x=>x.id),[604],'fixes-13 ids');
 const q=a.Q[604],T='Вы едете 50 миль/ч в сумерках. Дорогу видно только на 200 футов вперёд. Что это значит?';assert.equal(q[0],T,'Q604 text');assert.equal(f13[0].q,T);
 assert.equal(q[3],f13[0].e,'Q604 explanation');assert(q[3].includes('(CGS §14-96u). Поэтому')&&!q[3].includes('видно становится меньше'),'Q604 explanation edit');
 assert.equal(q[2],0,'Q604 key');assert.equal(a.QV[604],'2026-11-29-fix','Q604 progress reset');}
const f12=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-12.json'),'utf8')),F12=new Set(f12.map(x=>x.id));
{assert.deepEqual([...F12].sort((x,y)=>x-y),[67,485,528,732],'fixes-12 ids');
 for(const x of f12){const q=a.Q[x.id];assert.equal(x.action,'edit');assert.deepEqual([...q[1]],x.o,'fixes-12 options '+x.id);assert.equal(q[3],x.e,'fixes-12 explanation '+x.id);
  assert.deepEqual([...q.m],x.m,'fixes-12 key '+x.id);assert.equal(q[2],x.m[0],'fixes-12 first key '+x.id);assert(/^\d{4}-\d\d-\d\d-fix$/.test(a.QV[x.id])&&a.QV[x.id]>='2026-11-29-fix','fixes-12 progress reset '+x.id);}
 assert.deepEqual([...a.Q[67].m],[2]);assert.deepEqual([...a.Q[732].m],[0]);assert.deepEqual([...a.Q[485].m],[0,1]);assert.deepEqual([...a.Q[528].m],[1]);}
{const f11=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-11.json'),'utf8')),m=a.QV[f11[0].id];
 assert(/^\d{4}-\d\d-\d\d-fix$/.test(m)&&m>='2026-11-29-fix','fixes-11 release mark '+m);
 for(const x of f11){assert.equal(a.QV[x.id],m,'fixes-11 progress reset '+x.id);
  if(x.action==='edit'&&!F12.has(x.id)){const q=a.Q[x.id];if(x.o)assert.deepEqual([...q[1]],x.o,'fixes-11 options '+x.id);if(x.e)assert.equal(q[3],x.e,'fixes-11 explanation '+x.id);
   if(x.m){assert.deepEqual([...q.m],x.m,'fixes-11 key '+x.id);assert.equal(q[2],x.m[0],'fixes-11 first key '+x.id)}}}
 assert.equal(f11.filter(x=>x.action==='edit').length,19,'fixes-11 edits');assert.equal(f11.filter(x=>x.action==='mark').length,4,'fixes-11 sign marks');
 assert(!f11.some(x=>x.id===100||x.id===521),'Q100, Q521 dropped after review');
 assert(a.Q[247][1].length===6&&a.Q[584][1].length===5,'Q247 six options, Q584 five');
 for(const [id,t] of [[32,'это требование знака, а не совет (учебник, стр. 48)'],[320,'это требование знака, а не совет (учебник, стр. 48)'],[242,'грузовики и автобусы, часто набирают скорость (учебник, стр. 24)'],[414,'грузовики и автобусы, часто набирают скорость (учебник, стр. 24)']])assert(String(a.Q[id][3]).includes(t),'fixes-11 sign explanation '+id);}
console.log('PASS: fixes-11 section C + batch 62 pictures (No.58, 188–209, 211) + new questions C205–C211 (Версия 62), photo section «Вопросы с картинками» (Версия 61), rule-map fixes, new questions N1-N11 and extra topic G1, G2, G4, G5, parking 30 ft (law), driver-view pictures Q65/Q68/Q213/Q294 + 13 R questions (16:10, high/low beam icons) + 9 list pictures 2026-11-18 (Q99 top view) + release 3 (Q90, Q195, Q196, Q197, Q647; speedometer marks) + batch 6 (45 questions: items 53-92 + 100, Q466 top view, texts Q87/Q17/Q561), questions, IDs, keys, new right-of-way scenario questions and schemes, crash scenario questions C1/C2 and their theory, right-of-way review edits and progress reset, exam pools, NaN UI guard, repeat list, malformed/valid topic progress and storage preservation.');
// Версия 64 (29.11i): Q708 gets picture No.120 v8 (truck on the far side, waving; one straight centre line), progress reset once
{const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/img/driver-view/question-texts.json'),'utf8')).texts;
 assert(J[708].picture.startsWith('Картинка №120 v8 ')&&a.QV[708]==='2026-11-29-img'&&a.DV[708][0]==='q708'&&a.DV[708][4]==='q708r','Q708 picture 120 v8');}
// fixes-14 («Версия 65», Eva's app notes 29.11): short texts under the picture — Q738 and Q210 — only the essentials, the rest is read from the picture; progress reset
{const f14=JSON.parse(fs.readFileSync(path.join(__dirname,'../editorial/rules/fixes-14.json'),'utf8'));assert.deepEqual(f14.map(x=>x.id).sort((x,y)=>x-y),[210,738]);assert(f14.every(x=>x.action==='mark'));
 assert.equal(a.Q[738][0],'Из двора задним ходом выезжает машина. Что делать?');assert.equal(a.Q[210][0],'Вы подъезжаете к переезду. Что правильно?');
 assert.equal(a.QV[738],'2026-11-29-fix');assert.equal(a.QV[210],'2026-11-29-fix');assert.deepEqual([...a.Q[210].m],[0,1]);assert.equal(a.Q[738][2],2);}
