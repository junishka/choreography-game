from m7 import *
x=get('whole.f32').mean(1);J=json.load(open('whole.json'));T0=J[0]['grid'];L=[44,52,48,48,36,44,40];t=0;nm='LO Herring Noor Piet Ebb Reeds Holding'.split()
for h in(0,1):
    r=[]
    for n,d in zip(nm,L):
        e=d-(5 if n=='Holding' else 0);s=x[int((T0+t*.4)*sr):int((T0+(t+e)*.4)*sr)];tn=[k for k in J if k['tune'] and T0+t*.4-.1<=k['grid']<T0+(t+d)*.4-.1];g=[]
        for k in tn:
            S,q=spec(x,k['t0']+.04,max(k['t0']+.25,min(k['t1'],k['t0']+.6)));o=max(lev(S,q,m) for m in range(k['midi']-5,k['midi']+8) if abs(m-k['midi'])>1);g.append(lev(S,q,k['midi'])>o)
        r.append('%s %.1f peak %.2f (%d/%d)'%(n,db(np.sqrt((s**2).mean())),abs(s).max(),sum(g),len(g)));t+=d
    s=x[int((T0+(t-4)*.4)*sr):int((T0+t*.4)*sr)];print(' | '.join(r),'| hush %.1f'%db(np.sqrt((s**2).mean())))
