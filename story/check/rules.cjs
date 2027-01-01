const path=require('path');const fs=require('fs');
const {Compiler,CompilerOptions}=require(path.join(__dirname,'../../play/vendor/inkjs/ink-full.cjs'));
const {Story}=require(path.join(__dirname,'../../play/vendor/inkjs/ink-full.cjs'));
const F=process.env.INK||path.join(__dirname,'../chapter1.ink');const FH={ResolveInkFilename:f=>path.resolve(path.dirname(F),f),LoadInkFileContents:f=>fs.readFileSync(f,'utf8')};
const full=fs.readFileSync(F,'utf8');const src0=fs.readFileSync(F,'utf8').replace(/^\uFEFF/,'');
const src=src0;const body=src0.split('// Said in passing')[0];let errs=[];
let json;
try{const c=new Compiler(src,new CompilerOptions(F,[],false,(m,t)=>errs.push(t+': '+m),FH));json=c.Compile().ToJson();}
catch(e){console.log('COMPILE FAIL',e.message,errs);process.exit(1)}
console.log('compile messages:',errs.length,errs);
const LAST='EAR: One, two, three.';
const NAMES=new Set(['Berit','Pell','Ambrose','Child','Driver','KNEE','SPINE','BREATH','HANDS','EAR']);
const TAG=/^(chapter: .+|scene: [a-z-]+|object: [a-z-]+|music: [a-z-]+|dance: [a-z-]+ memory=(0(\.\d+)?|1)( from=[\d.]+ to=[\d.]+)?( at=[a-z-]+)?|beat|learn: [a-z-]+ kind=(count|flock|lean|breathe|join|still|string|place|run)( writes=sure_[a-z_]+)?( most=0\.\d+)?( with=[a-z]+)?( at=[a-z-]+)?|try: [a-z-]+|pace: (walk|slow|wade|carry|still)|hold: [a-z-]+|move: [a-z]+ to=[a-z-]+|tide: (low|half|high|slack)|light: [a-z-]+|aim: .+|until: .+|way: .+|act: [a-z-]+|walk: \d+|auto)$/;
const CTAG=/^(voice: (KNEE|SPINE|BREATH|HANDS)|decision|at: [a-z-]+|do: (touch|hold|carry|sit|kneel|lie|stand|hang)|near: [a-z-]+|away|say|learned)$/;
const problems=new Map(),allLines=new Set(),allChoices=new Set(),tagsSeen=new Map();
const prob=(k,p)=>{if(!problems.has(k))problems.set(k,p)};
function walk(pick,roundtrip){
  let s=new Story(json);const lines=[],picks=[],out=[];let steps=0,objs=0,easy=0,hard=0;
  const hook=()=>{s.onError=(m)=>prob('runtime: '+m,picks.slice())};hook();
  while(true){
    const run=[];while(s.canContinue){const t=s.Continue().trim();const tg=s.currentTags;
      if(!t){if(tg.length)prob('tag on empty line: '+tg,1);continue}
      lines.push(t);run.push(t);out.push(t+(tg.length?'   {'+tg.join('; ')+'}':''));allLines.add(t);
      const m=t.match(/^([A-Z][A-Za-z]*):/);if(m&&!NAMES.has(m[1]))prob('unknown speaker: '+t,1);
      if(/^[A-Za-z]+: *$/.test(t))prob('empty speech',t);
      for(const x of tg){tagsSeen.set(x,(tagsSeen.get(x)||0)+1);if(!TAG.test(x))prob('bad tag: '+x,t);if(x.startsWith('object')&&!x.includes('tape'))objs++}
    }
    {const w=run.join(' ').split(/\s+/).filter(Boolean).length;if(run.length<=4)easy+=w;else hard+=w}if(!s.currentChoices.length)break;
    if(roundtrip){const j=s.state.ToJson();s=new Story(json);s.state.LoadJson(j);hook()}
    const cs=s.currentChoices;
    for(const c of cs){allChoices.add(c.text);for(const x of c.tags||[]){tagsSeen.set('CHOICE '+x,1);if(!CTAG.test(x))prob('bad choice tag: '+x,c.text)}
      if(/#/.test(c.text))prob('hash in choice',c.text)}
    const i=pick(cs,steps);picks.push(cs[i].text);out.push('   > '+cs[i].text);if((cs[i].tags||[]).includes('learned')&&walk.sure!=null)s.variablesState['sure_laying_out']=Math.max(s.variablesState['sure_laying_out'],walk.sure);s.ChooseChoiceIndex(i);
    if(++steps>200){prob('no end after 200',picks);break}
  }
  const ended=lines[lines.length-1]===LAST;if(!ended)prob('dead end after: '+lines[lines.length-1],picks);
  return {easy,hard,words:lines.concat(picks).join(' ').split(/\s+/).length,picks,ended,objs,v:n=>s.variablesState[n],out};
}
const stat=(n,r)=>{const w=r.map(x=>x.words).sort((a,b)=>a-b);console.log(n,'| paths',r.length,'| ended',r.filter(x=>x.ended).length,'| words min/median/max',w[0],w[w.length>>1],w[w.length-1],'| choices',Math.min(...r.map(x=>x.picks.length))+'-'+Math.max(...r.map(x=>x.picks.length)))};
const med=(r,k)=>r.map(x=>x[k]).sort((a,b)=>a-b)[r.length>>1];
const byVoice=v=>cs=>{const i=cs.findIndex(c=>(c.tags||[]).includes('voice: '+v));return i<0?0:i};
stat('scripted',[cs=>0,cs=>cs.length-1,...['KNEE','SPINE','BREATH','HANDS'].map(byVoice)].map(p=>walk(p)));
let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return (seed>>8)/0x800000};
const R=[];for(let i=0;i<1000;i++)R.push(walk(cs=>Math.floor(rnd()*cs.length),i%4===0));
stat('random',R);stat('random, all 5 optional objects',R.filter(r=>r.objs===5));stat('random, 3 objects',R.filter(r=>r.objs===3));
console.log('median words in runs of more than four lines',med(R,'hard'),'and of four or fewer',med(R,'easy'));
for(const v of [0.6,0.8]){walk.sure=v;const q=[];for(let i=0;i<200;i++)q.push(walk(cs=>Math.floor(rnd()*cs.length),i%4===0));stat('random, bouts report '+v,q)}walk.sure=null;
for(const n of ['laying_out','told','asked','c01_way_in','facing']){const c={};R.forEach(r=>c[r.v(n)]=(c[r.v(n)]||0)+1);console.log(n,c)}
const norm=s=>s.replace(/\s+/g,' ').trim();const joined=[...allLines,...allChoices].map(norm).join('\n');
// not looked for: slice_opening, the short opening of the shop by itself (?test=shop), which the chapter never goes through. A choice of words in the middle of a line ({saw_hook:this|that}) is looked for piece by piece
const miss=[];for(let l of body.replace(/=== slice_opening ===[\s\S]*?(?=\n=== )/,'').split('\n')){l=l.trim();if(!l||/^(\/\/|VAR|~|->|=|INCLUDE)/.test(l))continue;
  l=l.replace(/^- (?=\w+ (>=|==))[^:]+:/,'').replace(/^\{[^:|]+:/,'').replace(/\}$/,'').replace(/^[*\-\s]+(else: *)?/,'').replace(/^\{[^}]*\}\s*/,'');if(/^[^{#]+\{\w+:[^}]*\}/.test(l))l=l.split(' #')[0].replace(/\{\w+:([^}|]*)\|?([^}]*)\}/g,' | $1 | $2 | ');l=l.replace(/[\[\]{}]/g,'');
  for(const p of l.split(' | ')){const q=norm(p.split(' #')[0]);if(q&&q!=='else:'&&!/^(\w+:|[.,])$/.test(q)&&q!=='+ Go on.'&&!/^(->|> )/.test(q)&&!joined.includes(q))miss.push(q)}}
console.log('source lines never reached:',miss.length,miss);
console.log([...tagsSeen.keys()].sort().join('\n'));
console.log('problems:',problems.size,[...problems].slice(0,10));
console.log('dashes:',(src.match(/[\u2013\u2014]/g)||[]).length);
if(process.argv[2])fs.writeFileSync(process.argv[2],walk(cs=>Math.floor(rnd()*cs.length)).out.join('\n'));
const later=require('./later.cjs');const bad=[],B=later.barks(new Story(json),src);for(const{fn,what,how,out}of B){if(!out.length)bad.push('empty '+fn+' '+what+' '+how);for(const t of out){const v=t.match(/^(KNEE|SPINE|BREATH|HANDS|EAR): (.*)/);if(v&&v[2].split(/\s+/).length>8)bad.push('over eight words: '+t)}}
console.log('barks called:',B.length,'| bark problems:',bad);if(errs.length||problems.size||miss.length||bad.length)process.exitCode=1;
if(!process.env.INK){for(const n of Object.keys(later.CHAPTERS))later(n)}
