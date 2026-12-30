import fs from 'fs';import {writtenAt} from '../score.js';
const base={g:true,band:true,turn:22,seed:1,state:[],piano:false},c1=new Map(),co=new Map(),extra=new Map();
const go=(o,vs,S,map,scale=1)=>{for(let P=0;P<S;P++)for(const v of vs)for(const e of writtenAt(v,P,o)){if(!e.inst?.startsWith('band-'))continue;if(!Number.isFinite(e.midi)||!Number.isFinite(e.vel)||!(e.d>0))throw Error(JSON.stringify(e));const t=e.take||{},inst=e.inst.slice(5),steps=e.sec!=null?+(e.sec/.2).toFixed(1):inst==='marimba'?2:+(e.d*scale).toFixed(1);const k=[inst,e.midi,steps,t.prev||0,t.chord??'',t.fade||0].join();map.set(k,(map.get(k)||0)+1)}};
for(const eleven of['5+6','7+4','both'])for(const state of[[],['remade']])go({...base,plan:'laying',eleven,intro:2,tunes:[0],state},[0],44*18,c1);
for(const backwards of[false,true])go({...base,plan:'round',backwards,tunes:[0,1,2,3,4,5,6]},[0,1,2,3,4,5,6],1300,co);
for(let v=1;v<7;v++)go({...base,plan:v,tunes:[v]},[v,0],1200,co);
// Slow herring-remade (rate 0.734) and 13-count Herring endings: collect any longer/fade clarinet takes not yet covered
go({...base,plan:1,intro:0,tunes:[1],state:[true,'remade'],ending:'herring'},[1,0],80,extra,1/.734);
const f=(m)=>[...m].map(([k,n])=>k.split(',').concat(n));
const baseCo=f(co).filter(x=>!c1.has(x.slice(0,6).join()));
const maxDur=(map,inst,midi,fade)=>Math.max(0,...[...map.keys()].map(k=>k.split(',')).filter(r=>r[0]===inst&&r[1]===midi&&r[5]===fade).map(r=>+r[2]));
const slow=f(extra).filter(([inst,midi,steps,,,fade])=>inst==='clarinet'&&(fade==='1'?!maxDur(co,inst,midi,fade):+steps>Math.max(maxDur(c1,inst,midi,fade),maxDur(co,inst,midi,fade))+.5)).map(r=>[r[0],r[1],r[5]==='1'?r[2]:String(Math.max(8.4,Math.ceil(+r[2]*5)/5)),r[3],r[4],r[5],r[6]]);
fs.writeFileSync(new URL('../samples/band-notes.json',import.meta.url),JSON.stringify({c1:f(c1),co:baseCo,co_extra:slow}));
for(const m of[c1,co]){const c={};for(const k of m.keys()){const i=k.split(',')[0];c[i]=(c[i]||0)+1}console.log(m.size,c)}
console.log('co_extra',slow.length,slow.map(r=>`${r[0]}:${r[1]}@${(+r[2]*.2).toFixed(2)}s${r[5]==='1'?'(fade)':''}`));
