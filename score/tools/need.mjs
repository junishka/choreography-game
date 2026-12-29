import fs from 'fs';import {writtenAt} from '../score.js';
const base={g:true,band:true,turn:22,seed:1,state:[],piano:false},c1=new Map(),co=new Map();
const go=(o,vs,S,map)=>{for(let P=0;P<S;P++)for(const v of vs)for(const e of writtenAt(v,P,o)){if(!e.inst?.startsWith('band-'))continue;if(!Number.isFinite(e.midi)||!Number.isFinite(e.vel)||!(e.d>0))throw Error(JSON.stringify(e));const t=e.take||{},inst=e.inst.slice(5),tune=e.tune||inst==='chord'||v===0&&!e.tune&&map===c1;const k=[inst,e.midi,inst==='marimba'?2:e.d,t.prev||0,t.chord??'',t.fade||0].join();map.set(k,(map.get(k)||0)+1)}};
for(const eleven of['5+6','7+4','both'])for(const state of[[],['remade']])go({...base,plan:'laying',eleven,intro:2,tunes:[0],state},[0],44*18,c1);
for(const backwards of[false,true])go({...base,plan:'round',backwards,tunes:[0,1,2,3,4,5,6]},[0,1,2,3,4,5,6],1300,co);
for(let v=1;v<7;v++)go({...base,plan:v,tunes:[v]},[v,0],1200,co);
const f=(m)=>[...m].map(([k,n])=>k.split(',').concat(n));fs.writeFileSync(new URL('../samples/band-notes.json',import.meta.url),JSON.stringify({c1:f(c1),co:f(co).filter(x=>!c1.has(x.slice(0,6).join()))}));
for(const m of[c1,co]){const c={};for(const k of m.keys()){const i=k.split(',')[0];c[i]=(c[i]||0)+1}console.log(m.size,c)}
