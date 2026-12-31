# The recordings of chapter four's music, measured from the Mac.  python3 aud4.py <sketch folder> <now4 folder> [version letters, default PQR]
import sys,subprocess,re,numpy as np,json
K,NOW=sys.argv[1],sys.argv[2]; VS=sys.argv[3] if len(sys.argv)>3 else 'PQR'; sr=44100
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar','44100','-'],capture_output=True).stdout,'<f4').reshape(-1,2).astype(float)
def lufs(p):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1])
db=lambda x:20*np.log10(max(x,1e-9)); rms=lambda x:np.sqrt((x**2).mean()) if len(x) else 0
def seg(x,a,b): return x[max(0,int(a*sr)):int(b*sr)]
N='C C# D D# E F F# G G# A A# B'.split()
def name(f): m=int(round(69+12*np.log2(f/440))); return N[m%12]+str(m//12-1)
def peaks(x,a,b,lo=60,hi=900,n=5):
    s=seg(x,a,b); F=np.abs(np.fft.rfft(s*np.hanning(len(s)),1<<16)); f=np.fft.rfftfreq(1<<16,1/sr); m=(f>lo)&(f<hi); F=F*m; out=[]
    for _ in range(n):
        i=F.argmax(); 
        if F[i]<=0: break
        out.append((name(f[i]),round(db(F[i]/len(s)*4))));
        F[(f>f[i]*.94)&(f<f[i]*1.06)]=0
    return out
def hf(x,a,b):
    s=seg(x,a,b); F=np.fft.rfft(s); f=np.fft.rfftfreq(len(s),1/sr); F[(f<2500)|(f>7000)]=0; return db(rms(np.fft.irfft(F)))
print('== loudness, length, peak ==  ref-noor-certain',lufs(NOW+'/ref-noor-certain.mp3'),'LUFS')
for v in VS:
    for fn in [f'mooring-piet-{v}.mp3',f'mooring-piet-remade-{v}.mp3',f'piece-so-far-4-{v}.mp3']:
        x=dec(K+'/'+fn); print(f'  {fn:28s} {len(x)/sr:6.1f} s  {lufs(K+"/"+fn):6.1f} LUFS  peak {np.abs(x).max():.2f}')
for fn in ['foot.mp3','rope.mp3','instrument-viola.mp3','instrument-viola-remade.mp3','instrument-chime-bars.mp3','instrument-pizz-cello.mp3','instrument-guitar.mp3']:
    x=dec(K+'/'+fn); print(f'  {fn:28s} {len(x)/sr:6.1f} s  {lufs(K+"/"+fn):6.1f} LUFS  peak {np.abs(x).max():.2f}')
V=json.load(open(K+'/../versions.json'))['versions']
for v in VS:
    x=dec(K+f'/mooring-piet-{v}.mp3').mean(1); print(f'== mooring-piet-{v} ==')
    L=[round(db(rms(seg(x,t,t+.5)))) for t in np.arange(0,81,.5)]
    pass
    for nm,t0 in [('alone',0),('together',20),('round 1',40),('round 2',54.4)]:
        f=[round(hf(x,t0+p*.4-.01,t0+p*.4+.06)) for p in (0,8,16,24,32)]; o=[round(hf(x,t0+p*.4-.01,t0+p*.4+.06)) for p in (4,12,20,28)]
        print(f'  {nm:9s} 2.5 to 7 kHz in the 70 ms at pulses 1 9 17 25 33: {f} | at pulses 5 13 21 29: {o}')
    for nm,t0 in [('alone',0),('together',20)]:
        allp=[hf(x,t0+p*.4-.01,t0+p*.4+.06) for p in range(36)]; feet=[allp[p] for p in (0,8,16,24,32)]; rest=[allp[p] for p in range(36) if p not in (0,8,16,24,32)]
        print(f'  {nm:9s} 2.5 to 7 kHz, 70 ms at each pulse: the five foot pulses {min(feet):.0f} to {max(feet):.0f} dB; the other 31 pulses {min(rest):.0f} to {max(rest):.0f}, median {np.median(rest):.0f}')
        print(f'  {nm:9s} level of each pulse, dB:',' '.join(str(round(db(rms(seg(x,t0+p*.4,t0+p*.4+.4))))) for p in range(36)))
    print('  together, pulses 25-26 (29.6 to 30.4 s):',peaks(x,29.62,30.38),'| alone, pulses 25-26:',peaks(x,9.62,10.38))
    print('  alone, last pulse 36 (14.0 to 14.4):',peaks(x,14.02,14.4,n=4),'| together, pulse 36:',peaks(x,34.02,34.4,n=4))
    print('  alone: pulse 11',round(db(rms(seg(x,4.0,4.4))),1),'pulse 12',round(db(rms(seg(x,4.4,4.8))),1),'pulse 13',round(db(rms(seg(x,4.8,5.2))),1),'| pulses 23-24',round(db(rms(seg(x,8.8,9.6))),1),'pulses 25-26',round(db(rms(seg(x,9.6,10.4))),1))
    print('  learning speed from 72 s: first second',peaks(x,72.0,73.0,n=3),'| his count 1 at 72+2.133:',peaks(x,74.15,75.15,n=3),'| full speed pulse 5-6 (1.6 to 2.4):',peaks(x,1.62,2.38,n=3))
    r=dec(K+f'/mooring-piet-remade-{v}.mp3').mean(1)
    on=[round(db(rms(seg(r,t,t+.12))),0) for t in (11.2,12.4,13.6,14.8,15.4)]
    print('  remade: level each half second:',' '.join(str(round(db(rms(seg(r,t,t+.5))))) for t in np.arange(0,19.5,.5)))
    print('  remade: pulse 29 at 11.2 s',peaks(r,11.25,12.35,n=3),'| pulse 36 at 15.4 s',peaks(r,15.45,16.0,n=3))
    p=dec(K+f'/piece-so-far-4-{v}.mp3'); ref=dec(NOW+'/ref-from-the-top-to-the-end-of-her-half.mp3'); n=int(66.8*sr); d=p[:n]-ref[:n]
    print(f'  piece so far: first 66.8 s against the reference: difference {db(rms(d)):.1f} dB RMS (reference {db(rms(ref[:n])):.1f}); Noor 47.7 to 66.9: {db(rms(p[int(47.7*sr):int(66.9*sr)])):.1f}; Piet 66.9 to 81.3: {db(rms(p[int(66.9*sr):int(81.3*sr)])):.1f}; first second of his: {peaks(p.mean(1),66.9,67.7,n=4)}')
