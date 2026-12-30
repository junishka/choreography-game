// Every round that is offered at Noor's and Pell's question, and she walks away from its cross, first to the left and then to the right, and stands still: is she in the picture, and is the cross or the arrow clear of the strip?
//   node away.cjs <picture prefix>
const L = require('./lib.cjs'), M = require('./marks.cjs'), out = process.argv[2];
(async()=>{let n=0;
for(const vp of [{width:1440,height:860},{width:1100,height:660}])for(const [q,r] of [['noor-asks',/yours again/],['noor-asks',/From the top/],['noor-asks',/by heart/],['pell-asks',/Herring once more\.?$/],['pell-asks',/From the top/],['pell-asks',/Herring.*by heart/]]){
const h=await L('?figure=plain&from='+q,vp),{p,w,ev,key}=h;await M.watch(h);let c=[];for(let i=0;i<80;i++){c=await ev(()=>MARKING.choices.map(c=>c.text));if(c.length>2)break;await key('Space');await w(200)}
const i=c.findIndex(x=>r.test(x));if(i<0){console.log(q,r,'no such answer',c);await h.b.close();continue}await w(400);await key(String(i+1));await w(1600);
for(const k of ['ArrowLeft','ArrowRight']){await p.keyboard.down('Shift');await p.keyboard.down(k);await w(5500);await p.keyboard.up(k);await p.keyboard.up('Shift');await w(5200);await p.screenshot({path:`${out}${String(n++).padStart(2,'0')}-${vp.width}-${k}.jpg`,type:'jpeg',quality:84})}
console.log(vp.width,q,r+'',(await M.told(h)).replace(/\s+/g,' ').slice(0,700),h.errs.slice(0,2));await h.b.close()}})()
