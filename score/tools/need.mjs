import fs from 'fs';import {writtenAt} from '../score.js';
const base={g:true,band:true,turn:22,seed:1,state:[],piano:false},c1=new Map(),co=new Map(),extra=new Map(),horn=new Map();
const go=(o,vs,S,map,scale=1)=>{for(let P=0;P<S;P++)for(const v of vs)for(const e of writtenAt(v,P,o)){if(!e.inst?.startsWith('band-'))continue;if(!Number.isFinite(e.midi)||!Number.isFinite(e.vel)||!(e.d>0))throw Error(JSON.stringify(e));const t=e.take||{},inst=e.inst.slice(5),steps=e.sec!=null?+(e.sec/.2).toFixed(1):inst==='marimba'?2:+(e.d*scale).toFixed(1);const k=[inst,e.midi,steps,t.prev||0,t.chord??'',t.fade||0].join();map.set(k,(map.get(k)||0)+1)}};
for(const eleven of['5+6','7+4','both'])for(const state of[[],['remade']])go({...base,plan:'laying',eleven,intro:2,tunes:[0],state},[0],44*18,c1);
for(const backwards of[false,true])go({...base,plan:'round',backwards,tunes:[0,1,2,3,4,5,6]},[0,1,2,3,4,5,6],1300,co);
for(let v=1;v<7;v++)go({...base,plan:v,tunes:[v]},[v,0],1200,co);
// Slow herring-remade (rate 0.734) and 13-count Herring endings: collect any longer/fade clarinet takes not yet covered
go({...base,plan:1,intro:0,tunes:[1],state:[true,'remade'],ending:'herring'},[1,0],80,extra,1/.734);
// Chapter 3 (Mooring, Version D): French horn across full speed, learning speed (0.75), stage ending, and whole-company round
for(const [o,S,sc] of [
  [{...base,plan:2,intro:0,tunes:[2]},96,1],
  [{...base,plan:2,intro:0,tunes:[2],ending:'mooring-noor'},96,1],
  [{...base,plan:2,intro:0,tunes:[2]},96,1/.75],
  [{...base,plan:'round',backwards:false,tunes:[0,1,2,3,4,5,6]},1300,1],
  [{...base,plan:'round',backwards:true,tunes:[0,1,2,3,4,5,6]},1300,1],
])go(o,[2],S,horn,sc);
// Stage-ending horn E4 fade take (0.96s = 4.8 steps, matching sketch/render_mooring.py)
for(const [k,n] of [...horn]){const r=k.split(',');if(r[5]==='1'&&+r[2]<4.8){horn.delete(k);r[2]='4.8';horn.set(r.join(),(horn.get(r.join())||0)+n);}}
// Collapse 5.3/5.4-step (0.75-rate) horn takes into existing 6-step (1.2s) takes; round 5.3 -> 5.4 and 2.7
const hasSix=new Set(['50','53','54','55','57','59','60','62','66']);
const hornRows=[];
const byMidi=new Map();
for(const [k,n] of horn){const r=k.split(',');let st=+r[2];if(Math.abs(st-5.3)<.15)st=5.4;if(Math.abs(st-2.7)<.15)st=2.7;const mk=r[1]+','+r[5];(byMidi.get(mk)||byMidi.set(mk,new Map()).get(mk)).set(st,(byMidi.get(mk).get(st)||0)+n);}
for(const [mk,durs] of byMidi){
  const [midi,fade]=mk.split(','),ds=[...durs.keys()].sort((a,b)=>a-b);
  for(const st of ds){if(st===5.4&&(durs.has(6)||hasSix.has(midi)))continue;hornRows.push(['horn',midi,String(st),'0','',fade,durs.get(st)]);}
}
// Organ chord takes newly needed for Mooring (stage-ending G6/9 fade, and 2.8s Am9 / D6/9 for 5-pulse posts at rate 0.75; none overlap Laying Out / top-herring durations)
const mooringChords=[
  ['chord','55','12.8','0','3','1',1],
  ['chord','57','14','0','0','0',1],
  ['chord','50','14','0','2','0',1],
];
// Chosen remade variations (herring-remade "The Answered Line", mooring-noor-remade "The Rope Song"): 7 non-colliding takes
const remadeTakes=[
  ['clarinet','77','6','0','','0',1],
  ['viola','71','8','0','','0',1],
  ['bassclar','40','9','0','','0',1],
  ['bassclar','48','6','0','','0',1],
  ['horn','65','6','0','','0',1],
  ['horn','64','4','0','','0',1],
  ['horn','67','2','0','','0',1],
];
// Chapter 4 (Mooring, Piet — Version T): solo viola, damped plucked cello, and 1-pulse horn D3 across rate 1, 0.75, and 2/3
const piet=new Map();
const goPiet=(o,fromP,toP,sc)=>{for(let P=fromP;P<toP;P++)for(const e of writtenAt(0,P,o)){if(!e.inst?.startsWith('band-'))continue;const inst=e.inst.slice(5);if(inst==='bare-foot'||inst==='rope')continue;const st=+(e.d*sc).toFixed(2);const k=[inst,e.midi,st,0,'',0].join();piet.set(k,(piet.get(k)||0)+1);}};
goPiet({...base,piet36:'alone',post:'none',wrist:false},0,72,1);
goPiet({...base,piet36:'together',post:'foot',wrist:true},0,72,1);
goPiet({...base,piet36:'loop',post:'foot',wrist:true},0,72,1);
goPiet({...base,piet36:'loop',post:'foot',wrist:true},0,72,1/.75);
goPiet({...base,piet36:'remade',post:'rope',wrist:false},0,56,1);
goPiet({...base,piet36:'remade',post:'rope',wrist:false},56,72,1.5);
const f=(m)=>[...m].map(([k,n])=>k.split(',').concat(n));
const baseCo=f(co).filter(x=>!c1.has(x.slice(0,6).join()));
const maxDur=(map,inst,midi,fade)=>Math.max(0,...[...map.keys()].map(k=>k.split(',')).filter(r=>r[0]===inst&&r[1]===midi&&r[5]===fade).map(r=>+r[2]));
const remadeSet=new Set(remadeTakes.map(r=>r[0]+','+r[1]));
const slow=f(extra).filter(([inst,midi,steps,,,fade])=>inst==='clarinet'&&!remadeSet.has(inst+','+midi)&&(fade==='1'?!maxDur(co,inst,midi,fade):+steps>Math.max(maxDur(c1,inst,midi,fade),maxDur(co,inst,midi,fade))+.5)).map(r=>[r[0],r[1],r[5]==='1'?r[2]:String(Math.max(8.4,Math.ceil(+r[2]*5)/5)),r[3],r[4],r[5],r[6]]);
const haveHorn=new Set([...hornRows,...remadeTakes].filter(r=>r[0]==='horn'&&r[5]==='0').map(r=>r[1]+','+Math.round(+r[2]*10)));
const pietTakes=f(piet).filter(r=>r[0]!=='horn'||!haveHorn.has(r[1]+','+Math.round(+r[2]*10))).sort((a,b)=>a[0].localeCompare(b[0])||+a[1]-+b[1]||+a[2]-+b[2]);
// Chapter 5 (Ebb, Version V): remade hum (Sunniva, Berit, low-held), wooden alto flute, and felt-muffled low marimba across rate 1, 0.75, and 2/3
const ebb=new Map();
const goEbb=(o,fromP,toP,sc)=>{for(let P=fromP;P<toP;P++)for(const e of writtenAt(0,P,o)){if(!e.inst?.startsWith('band-'))continue;const inst=e.inst.slice(5);const prev=(inst==='hum'||inst==='altoflute')?(e.take?.prev||0):0;const st=inst==='ebbmarimba'?2:+(e.d*sc).toFixed(2);const k=[inst,e.midi,st,prev,'',0].join();ebb.set(k,(ebb.get(k)||0)+1);}};
goEbb({...base,ebb45:'certain'},0,90,1);
goEbb({...base,ebb45:'loop'},0,90,1/.75);
goEbb({...base,ebb45:'hum'},0,72,1);
goEbb({...base,ebb45:'held'},0,18,1);
goEbb({...base,ebb45:'held'},0,18,1/.75);
goEbb({...base,ebb45:'remade'},0,18,1);
goEbb({...base,ebb45:'remade'},18,36,1.5);
goEbb({...base,ebb45:'remade'},36,72,1);
goEbb({...base,ebb45:'remade'},72,90,1.5);
const ebbTakes=f(ebb).sort((a,b)=>a[0].localeCompare(b[0])||+a[1]-+b[1]||+a[2]-+b[2]||+a[3]-+b[3]);
const coExtra=[...slow,...hornRows,...mooringChords,...remadeTakes,...pietTakes,...ebbTakes];
fs.writeFileSync(new URL('../samples/band-notes.json',import.meta.url),JSON.stringify({c1:f(c1),co:baseCo,co_extra:coExtra}));
for(const m of[c1,co]){const c={};for(const k of m.keys()){const i=k.split(',')[0];c[i]=(c[i]||0)+1}console.log(m.size,c)}
console.log('co_extra',coExtra.length,'(clarinet:',slow.length,'horn:',hornRows.length,'chord:',mooringChords.length,'remade:',remadeTakes.length,'piet:',pietTakes.length,'ebb:',ebbTakes.length+')');
console.log('horn takes:',hornRows.map(r=>`${r[1]}@${(+r[2]*.2).toFixed(2)}s${r[5]==='1'?'(fade)':''}`).join(' '));
console.log('piet takes:',pietTakes.map(r=>`${r[0]}:${r[1]}@${(+r[2]*.2).toFixed(2)}s`).join(' '));
console.log('ebb takes:',ebbTakes.map(r=>`${r[0]}:${r[1]}@${(+r[2]*.2).toFixed(2)}s${r[3]!=='0'?`(p${r[3]})`:''}`).join(' '));
