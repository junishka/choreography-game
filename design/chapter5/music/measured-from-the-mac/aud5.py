# What the sketches of chapter five's music measure, from the Mac.  python3 aud5.py <out5 folder> <now5 folder>
import sys,subprocess,numpy as np
D,N=sys.argv[1],sys.argv[2]; SR=44100
def dec(p):
    b=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-f','f32le','-ar',str(SR),'-ac','2','-'],capture_output=True).stdout
    return np.frombuffer(b,dtype=np.float32).reshape(-1,2)
def db(x): return 20*np.log10(max(1e-9,float(np.sqrt(np.mean(x.astype(np.float64)**2)))))
def seg(x,a,b): return x[int(a*SR):int(b*SR)]
ref=np.fromfile(N+'/ref-noor-certain.f32',dtype=np.float32).reshape(-1,2); top=np.fromfile(N+'/ref-from-the-top-to-the-end-of-his-half.f32',dtype=np.float32).reshape(-1,2)
r=db(seg(ref,0,19.2)); print(f'ref-noor-certain 0-19.2 s: {r:.1f} dB RMS; his half in the run 66.9-81.3: {db(seg(top,66.9,81.3)):.1f}')
X={}
for v in 'UVW':
    m=dec(f'{D}/ebb-{v}.mp3'); X[v]=m
    print(f'ebb-{v}: {len(m)/SR:.1f} s peak {np.abs(m).max():.2f} | stage 0-18 {db(seg(m,0,18)):.1f} ({db(seg(m,0,18))-r:+.1f} against ref) | each nine {[round(db(seg(m,k*3.6,k*3.6+3.6)),1) for k in range(5)]} | out five against in four, nines 1-4: {np.mean([db(seg(m,k*3.6,k*3.6+2))-db(seg(m,k*3.6+2,k*3.6+3.6)) for k in range(4)]):+.1f} dB | gap 22-26 {db(seg(m,22,26)):.0f} | loops 26-62 {db(seg(m,26,62)):.1f}, around the join 43.2-44.8 {db(seg(m,43.2,44.8)):.1f} | slow nine 66-80.4 {db(seg(m,66,80.4)):.1f} | hum 84-88.8 {db(seg(m,84,88.8)):.1f}, after the stop 89.6-92 {db(seg(m,89.6,92)):.0f}')
    q=dec(f'{D}/ebb-remade-{v}.mp3'); print(f'  remade: {len(q)/SR:.1f} s peak {np.abs(q).max():.2f} | 0-21.6 {db(seg(q,0,21.6)):.1f} ({db(seg(q,0,21.6))-r:+.1f}) | nines {[round(db(seg(q,a,b)),1) for a,b in [(0,3.6),(3.6,9),(9,12.6),(12.6,16.2),(16.2,21.6)]]}')
    p=dec(f'{D}/piece-so-far-5-{v}.mp3'); n=min(len(p),len(top)); a,b=seg(p,1,80)[:,0],seg(top,1,80)[:,0]
    # mp3 adds a small delay: find it
    L=4096; c=np.correlate(a[SR*10:SR*10+20000],b[SR*10-L:SR*10+20000+L],'valid'); lag=L-int(np.argmax(c)); g=np.dot(np.roll(a,-lag)[SR:-SR],b[SR:-SR])/np.dot(b[SR:-SR],b[SR:-SR])
    d=np.roll(a,-lag)[SR:-SR]-g*b[SR:-SR]
    print(f'  piece so far: {len(p)/SR:.1f} s peak {np.abs(p).max():.2f} | first 80 s against the game\'s render: gain {20*np.log10(g):+.2f} dB, what differs {db(d)-db(b):.0f} dB under it | his half 66.9-81.3 {db(seg(p,66.9,81.3)):.1f}, Ebb 81.3-99.3 {db(seg(p,81.3,99.3)):.1f}, the 0.4 s each side of the join {db(seg(p,80.9,81.3)):.1f} / {db(seg(p,81.3,81.7)):.1f}')
for a,b in (('U','V'),('U','W'),('V','W')):
    print(f'ebb-{a} against ebb-{b}: stage sections differ by {db(seg(X[a],0,18)-seg(X[b],0,18))-db(seg(X[a],0,18)):+.1f} dB relative (0 would be unrelated sound of equal level, very negative the same file)')
