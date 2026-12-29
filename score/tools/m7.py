import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from m import *
CH=[('Am9',57,[9,0,4,7,11]),('Fmaj7',53,[5,9,0,4]),('D6/9',50,[2,6,9,11,4]),('G6/9',55,[7,11,2,4,9])]
def turns(name,J):
    T0=J[0]['grid']-J[0]['step']*.2;T=[];last=J[-1]['t0']-T0
    if name in('whole',):
        L=[44,52,48,48,36,44,40];B=[0,13,12,12,9,11,10];t=0
        for h in(0,1):
            for i,n in enumerate(L):
                w=[10,12,10,12] if i==0 else [B[i]]*4
                for c,d in enumerate(w):T.append((T0+t*.4,T0+(t+d)*.4,c));t+=d
        return T0,T
    e=0
    while (e+1)*8.8<=last+1:
        cut=10
        if name in('seven','remade') or (name=='learn' and e<6) or (name=='wrong' and e>=4):cut=14
        r=e%2 if name!='tape' else (e+1)%2
        T+= [(T0+e*8.8,T0+e*8.8+cut*.4,r*2),(T0+e*8.8+cut*.4,T0+(e+1)*8.8,r*2+1)];e+=1
    return T0,T
def rep(name):
    X=get(name+'.f32');x=X.mean(1);J=json.load(open(name+'.json'));T0,T=turns(name,J);ok=bs=0;bad=[]
    for a,b,c in T:
        if b>len(x)/sr:continue
        S,k=spec(x,a+.15,b-.05);q=np.array([sum(lev(S,k,m)**2 for m in range(36+pc,80,12))**.5 for pc in range(12)])**.7;sc=[]
        for n,bm,ps in CH:
            t=np.array([1. if i in ps else 0 for i in range(12)]);t[bm%12]=1.7;sc.append(np.corrcoef(q,t)[0,1])
        g=int(np.argmax(sc));ok+=g==c;bad+=[] if g==c else ['%s@%.0f as %s'%(CH[c][0],a,CH[g][0])];lows=list(range(33,52));lo=lows[int(np.argmax([lev(S,k,m) for m in lows]))];bs+=lo%12==CH[c][1]%12
    L=loud(x);body=L[2:-14];by={}
    for n in J:
        if not n.get('tune') or n['t0']>len(x)/sr-2 or (name=='whole' and n['voice']!=0 and n['midi']>0 and False):continue
        S,k=spec(x,n['t0']+.04,max(n['t0']+.25,min(n['t1'],n['t0']+.6)));o=max(lev(S,k,m) for m in range(n['midi']-5,n['midi']+8) if abs(m-n['midi'])>1);by.setdefault(n['voice'],[]).append(float(db(lev(S,k,n['midi'])/o)))
    A=[v for q in by.values() for v in q];z=ac(x)
    print(name.ljust(8),'%.0f s peak %.2f'%(len(x)/sr,abs(X).max()),'pulse %.2f | chords %d/%d bass %d/%d'%(z[.4],ok,len(T),bs,len(T)),bad[:4],'| tune on top %d/%d med %+.1f'%(sum(v>0 for v in A),len(A),np.median(A)),{k:'%d/%d'%(sum(v>0 for v in q),len(q)) for k,q in by.items()},'| level span %.1f dB'%(np.percentile(body,95)-np.percentile(body,5)))
def lufs(f):
    o=subprocess.run(['ffmpeg','-nostats','-hide_banner','-f','f32le','-ar','44100','-ac','2','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr[-700:];import re;return re.findall(r'(I|LRA): +(-?[\d.]+)',o)
def seg(x,a,b):
    s=x[int(a*sr):int(b*sr)];F=np.abs(np.fft.rfft(s))**2;f=np.fft.rfftfreq(len(s),1/sr);t=F.sum();return ' '.join('%6.1f'%(db(np.sqrt(F[(f>=u)&(f<v)].sum()/t))) for u,v in((30,120),(120,250),(250,500),(500,1000),(1000,2000),(2000,5000)))+' | rms %.1f'%db(np.sqrt((s**2).mean()))
if __name__=='__main__':
    H=get('../r6/g-laying-out-piano.f32').mean(1);a=get('certain.f32').mean(1);b=get('seven.f32').mean(1);ta=json.load(open('certain.json'))[0]['grid'];tb=json.load(open('seven.json'))[0]['grid']
    print('bands 30-120-250-500-1k-2k-5k');print('5+6 chosen',seg(H,.35+17.6,.35+35.2));print('5+6 live  ',seg(a,ta,ta+17.6));print('7+4 chosen',seg(H,.35+35.2,.35+52.8));print('7+4 live  ',seg(b,tb+17.6,tb+35.2))
    for n in sys.argv[1:]:rep(n);print('        ',lufs(n+'.f32'))
