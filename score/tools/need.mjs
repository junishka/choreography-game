import fs from 'fs';import {writtenAt} from '../score.js';
const base={g:true,band:true,turn:22,seed:1,state:[],piano:false},c1=new Map(),co=new Map(),extra=new Map(),horn=new Map();
const go=(o,vs,S,map,scale=1)=>{for(let P=0;P<S;P++)for(const v of vs)for(const e of writtenAt(v,P,o)){if(!e.inst?.startsWith('band-'))continue;if(!Number.isFinite(e.midi)||!Number.isFinite(e.vel)||!(e.d>0))throw Error(JSON.stringify(e));const t=e.take||{},inst=e.inst.slice(5),steps=e.sec!=null?+(e.sec/.2).toFixed(1):inst==='marimba'?2:+(e.d*scale).toFixed(1);const k=[inst,e.midi,steps,t.prev||0,t.chord??'',t.fade||0].join();map.set(k,(map.get(k)||0)+1)}};
for(const eleven of['5+6','7+4','both'])for(const state of[[],['remade']])go({...base,plan:'laying',eleven,intro:2,tunes:[0],state},[0],44*18,c1);
for(const backwards of[false,true])go({...base,plan:'round',backwards,tunes:[0,1,2,3,4,5,6]},[0,1,2,3,4,5,6],1300,co);
for(let v=1;v<7;v++)go({...base,plan:v,tunes:[v]},[v,0],1200,co);
// Slow herring-remade (rate 0.734) and 13-count Herring endings: collect any longer/fade clarinet takes not yet covered
go({...base,plan:1,intro:0,tunes:[1],state:[true,'remade'],ending:'herring'},[1,0],80,extra,1/.734);
// Chapter 3 (Mooring, Version D): French horn across full speed, learning speed (0.75), remade (with 2/3 middle), stage ending, and whole-company round
for(const [o,S,sc] of [
  [{...base,plan:2,intro:0,tunes:[2]},96,1],
  [{...base,plan:2,intro:0,tunes:[2],ending:'mooring-noor'},96,1],
  [{...base,plan:2,intro:0,tunes:[2]},96,1/.75],
  [{...base,plan:2,intro:0,tunes:[2],state:[true,true,'remade'],ending:'mooring-noor'},96,1],
  [{...base,plan:'round',backwards:false,tunes:[0,1,2,3,4,5,6]},1300,1],
  [{...base,plan:'round',backwards:true,tunes:[0,1,2,3,4,5,6]},1300,1],
])go(o,[2],S,horn,sc);
// Remade slow stretch (pulses 16..33 at rate 2/3, plus notes crossing pulse 16 or 34)
const remO={...base,plan:2,intro:0,tunes:[2],state:[true,true,'remade'],ending:'mooring-noor'};
const tmSeg=[[0,1],[16,2/3],[34,1]],tmAt=(p)=>{let s=0,r=1,p0=0;for(const [q,rq] of tmSeg){if(p<q)break;s+=(q-p0)*.4/r;p0=q;r=rq;}return s+(p-p0)*.4/r;};
for(let P=0;P<96;P++)for(const e of writtenAt(2,P,remO)){if(e.inst!=='band-horn')continue;const t=e.take||{},sec=tmAt((P+e.d)/2)-tmAt(P/2),steps=t.fade?4.8:+(sec/.2).toFixed(1),k=['horn',e.midi,steps,0,'',t.fade||0].join();horn.set(k,(horn.get(k)||0)+1);}
// Stage-ending horn E4 fade take (0.96s = 4.8 steps, matching sketch/render_mooring.py)
for(const [k,n] of [...horn]){const r=k.split(',');if(r[5]==='1'&&+r[2]<4.8){horn.delete(k);r[2]='4.8';horn.set(r.join(),(horn.get(r.join())||0)+n);}}
// Collapse 5.3/5.4-step (0.75-rate) horn takes into 6-step (1.2s) when that pitch already needs a 6-step take; round 5.3 -> 5.4 and 2.7
const hornRows=[];
const byMidi=new Map();
for(const [k,n] of horn){const r=k.split(',');let st=+r[2];if(Math.abs(st-5.3)<.15)st=5.4;if(Math.abs(st-2.7)<.15)st=2.7;const mk=r[1]+','+r[5];(byMidi.get(mk)||byMidi.set(mk,new Map()).get(mk)).set(st,(byMidi.get(mk).get(st)||0)+n);}
for(const [mk,durs] of byMidi){
  const [midi,fade]=mk.split(','),ds=[...durs.keys()].sort((a,b)=>a-b);
  for(const st of ds){if(st===5.4&&durs.has(6))continue;hornRows.push(['horn',midi,String(st),'0','',fade,durs.get(st)]);}
}
// Organ chord takes newly needed for Mooring (stage-ending G6/9 fade, and 2.8s Am9 / D6/9 for 5-pulse posts at rate 0.75; none overlap Laying Out / top-herring durations)
const mooringChords=[
  ['chord','55','12.8','0','3','1',1],
  ['chord','57','14','0','0','0',1],
  ['chord','50','14','0','2','0',1],
];
const f=(m)=>[...m].map(([k,n])=>k.split(',').concat(n));
const baseCo=f(co).filter(x=>!c1.has(x.slice(0,6).join()));
const maxDur=(map,inst,midi,fade)=>Math.max(0,...[...map.keys()].map(k=>k.split(',')).filter(r=>r[0]===inst&&r[1]===midi&&r[5]===fade).map(r=>+r[2]));
const slow=f(extra).filter(([inst,midi,steps,,,fade])=>inst==='clarinet'&&(fade==='1'?!maxDur(co,inst,midi,fade):+steps>Math.max(maxDur(c1,inst,midi,fade),maxDur(co,inst,midi,fade))+.5)).map(r=>[r[0],r[1],r[5]==='1'?r[2]:String(Math.max(8.4,Math.ceil(+r[2]*5)/5)),r[3],r[4],r[5],r[6]]);
const coExtra=[...slow,...hornRows,...mooringChords];
fs.writeFileSync(new URL('../samples/band-notes.json',import.meta.url),JSON.stringify({c1:f(c1),co:baseCo,co_extra:coExtra}));
for(const m of[c1,co]){const c={};for(const k of m.keys()){const i=k.split(',')[0];c[i]=(c[i]||0)+1}console.log(m.size,c)}
console.log('co_extra',coExtra.length,'(clarinet:',slow.length,'horn:',hornRows.length,'chord:',mooringChords.length+')');
console.log('horn takes:',hornRows.map(r=>`${r[1]}@${(+r[2]*.2).toFixed(2)}s${r[5]==='1'?'(fade)':''}`).join(' '));
