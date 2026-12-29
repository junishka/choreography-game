import numpy as np,json,sys,subprocess,os
sr=44100;N='C C# D Eb E F F# G Ab A Bb B'.split();db=lambda x:20*np.log10(np.maximum(x,1e-9));import os;P=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../..')+'/'
def get(p):
    if p.endswith('.f32'):return np.fromfile(p,'<f4').reshape(-1,2).astype(float)
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar','44100','-'],capture_output=True).stdout,'<f4').reshape(-1,2).astype(float)
def onset(x,h=441,n=1024):
    fr=np.lib.stride_tricks.sliding_window_view(x,n)[::h]*np.hanning(n);S=np.abs(np.fft.rfft(fr,axis=1));return np.maximum(0,np.diff(S,axis=0)).sum(1)
def ac(x):
    o=onset(x);o=o-o.mean();return {l:float((o[:-k]*o[k:]).sum()/(o*o).sum()) for l,k in((.4,40),(.8,80))}
def half(x,lead=None):
    """share of the pulses between the counts on which something is struck"""
    o=onset(x);n=len(o);best=None
    for ph in range(80) if lead is None else [int(lead*100)]:
        c=[max(o[max(0,i-5):i+4]) for i in range(ph,n-85,80)]
        if best is None or sum(c)>best[0]:best=(sum(c),ph)
    ph=best[1];hit=tot=0
    for i in range(ph,n-85,80):
        b=np.median(o[max(0,i-60):i+100]);v=max(o[i+34:i+45]);q=max(o[i+15:i+28].max(),1e-9);tot+=1;hit+=v>1.6*q and v>1.5*b
    return hit/tot
def loud(x):
    w=int(.4*sr);return db(np.array([np.sqrt((x[i:i+w]**2).mean()) for i in range(0,len(x)-w,w)]))
def spec(x,a,b):
    s=x[int(a*sr):int(b*sr)];return np.abs(np.fft.rfft(s*np.hanning(len(s)),1<<17)),(1<<17)/sr
def lev(S,k,m):f=440*2**((m-69)/12)*k;return S[int(f*.983):int(f*1.017)+1].max()+1e-9
def full(p):
    X=get(p);x=X.mean(1);L=loud(x);body=L[2:-12];a=ac(x);F=np.abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/sr)
    print('==',os.path.basename(p),'%.1f s'%(len(x)/sr),'peak %.2f'%abs(X).max(),'| pulse .4s %.2f, count .8s %.2f, struck between counts %.0f%%'%(a[.4],a[.8],100*half(x)),'| level 5-95%% %.1f dB, 3s min/max %.1f/%.1f'%(np.percentile(body,95)-np.percentile(body,5),*(lambda q:(q.min(),q.max()))(np.convolve(body,np.ones(8)/8,'valid'))),'| <500Hz %.0f%% 500-1500 %.0f%% >2k %.1f%%'%(100*F[f<500].sum()/F.sum(),100*F[(f>=500)&(f<1500)].sum()/F.sum(),100*F[f>2000].sum()/F.sum()))
    j=p.replace('.f32','.json')
    if p.endswith('.f32') and os.path.exists(j):
        J=json.load(open(j));T=J['turns'];names={}
        for t in T:names.setdefault(t['name'],(t['bass'],t['pcs']))
        ok=bs=0;bad=[]
        for t in T:
            S,k=spec(x,t['t']+.15,t['end']-.05);c=np.array([sum(lev(S,k,m)**2 for m in range(36+pc,80,12))**.5 for pc in range(12)])**.7
            def sc(v):
                q=np.array([1. if i in v[1] else 0 for i in range(12)]);q[v[0]%12]=1.7;return np.corrcoef(c,q)[0,1]
            g=max(names,key=lambda n:sc(names[n]));good=g==t['name'] or names[g][0]%12==t['bass']%12;ok+=good;lows=list(range(31,47));lo=lows[int(np.argmax([lev(S,k,m) for m in lows]))]
            bs+=lo%12==t['bass']%12
            if not good:bad.append('%s@%.0fs as %s'%(t['name'],t['t'],g))
        tn=[n for n in J['notes'] if n['tune'] and n['t0']<len(x)/sr-1];by={}
        for n in tn:
            S,k=spec(x,n['t0']+.04,max(n['t0']+.25,min(n['t1'],n['t0']+.6)));o=max(lev(S,k,m) for m in range(n['midi']-5,n['midi']+8) if abs(m-n['midi'])>1);by.setdefault(n['who'],[]).append(float(db(lev(S,k,n['midi'])/o)))
        A=[v for q in by.values() for v in q];print('   chords %d/%d bass %d/%d'%(ok,len(T),bs,len(T)),bad[:5],'| tune on top %d/%d, median %+.1f dB;'%(sum(v>0 for v in A),len(A),np.median(A)),' '.join('%s %d/%d'%(w,sum(v>0 for v in q),len(q)) for w,q in by.items()))
        if 'whole' in p:
            A0=[0,44,96,144,192,228,272,307,312,356,373];nm='LO-1 Herring Noor Piet Ebb Reeds Holding STOP LO-2 end'.split();print('   level by phrase:',' '.join('%s %.1f'%(q,db(np.sqrt((x[int((.35+u*.4)*sr):int((.35+v*.4)*sr)]**2).mean()))) for q,u,v in zip(nm,A0,A0[1:])))
        return x,J
if __name__=='__main__':
    for p in sys.argv[1:]:full(p)
