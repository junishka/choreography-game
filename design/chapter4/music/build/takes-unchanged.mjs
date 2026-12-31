const a=(await import(process.argv[2])).default,b=(await import(process.argv[3])).default;
const flat=o=>{const m=new Map();for(const i in o)for(const p in o[i])for(const t of [].concat(o[i][p])){const k=i+'|'+p+'|'+JSON.stringify(t);m.set(k,(m.get(k)||0)+1)}return m};
const A=flat(a),B=flat(b);let kept=0,lost=0;for(const [k,n] of A){if((B.get(k)||0)>=n)kept+=n;else lost+=n}
let nA=0,nB=0;for(const n of A.values())nA+=n;for(const n of B.values())nB+=n;
const added={};for(const [k,n] of B){const d=n-(A.get(k)||0);if(d>0){const i=k.split('|')[0];added[i]=(added[i]||0)+d}}
console.log('old takes',nA,'found unchanged in new',kept,'lost',lost,'| new file has',nB,'| added by instrument',JSON.stringify(added));
