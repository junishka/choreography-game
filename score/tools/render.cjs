// node render.cjs <score.js path> <outprefix> jobs.json   (jobs: {name:{duration,options,events:[[t,"s=>..."]],samples}})
const {chromium}=require('playwright'),http=require('http'),fs=require('fs');const [,,mod,pre,jobsf,...want]=process.argv;const jobs=JSON.parse(fs.readFileSync(jobsf));
(async()=>{const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];if(u==='/'){r.setHeader('content-type','text/html');return r.end('<!doctype html>')}
 r.setHeader('content-type','text/javascript');const f=u==='/score.js'?mod:require('path').join(__dirname,'..')+u;try{r.end(fs.readFileSync(f))}catch{r.statusCode=404;r.end()}}).listen(0);
 const b=await chromium.launch(),p=await b.newPage();p.on('console',m=>console.log('[page]',m.text()));p.on('pageerror',e=>console.log('[err]',e));await p.goto(`http://localhost:${srv.address().port}/`);
 for(const j of want.length?want:Object.keys(jobs)){const J=jobs[j];const r=await p.evaluate(async J=>{const m=await import('/score.js');let S=null;if(J.samples){S={};for(const f of J.samples)Object.assign(S,(await import('/samples/'+f)).default)}const t0=performance.now();
  const {buffer,notes}=await m.renderOffline({...J.options,duration:J.duration,recordings:S,events:J.events.map(([t,f])=>({t,do:eval(f)}))});const ms=performance.now()-t0;const n=buffer.length,a=new Float32Array(n*2),L=buffer.getChannelData(0),R=buffer.getChannelData(1);for(let i=0;i<n;i++){a[2*i]=L[i];a[2*i+1]=R[i]}
  const u=new Uint8Array(a.buffer),parts=[];for(let i=0;i<u.length;i+=3e6){let s='';const c=u.subarray(i,i+3e6);for(let k=0;k<c.length;k+=8192)s+=String.fromCharCode.apply(0,c.subarray(k,k+8192));parts.push(btoa(s))}return{parts,notes,ms}},J);
  fs.writeFileSync(pre+j+'.f32',Buffer.concat(r.parts.map(x=>Buffer.from(x,'base64'))));fs.writeFileSync(pre+j+'.json',JSON.stringify(r.notes));console.log(pre.split('/').pop()+j,(r.ms/1000).toFixed(1)+'s for',J.duration,'notes',r.notes.length)}
 await b.close();srv.close()})();
