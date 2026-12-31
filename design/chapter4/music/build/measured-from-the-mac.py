# The built cues of chapter four against version T as written (design/chapter4/music/versions.json). From the Mac.
#   python3 chkT.py <folder of renders made with new-jobs.json> <versions.json>
import json,sys,numpy as np
R,VJ=sys.argv[1].rstrip('/')+'/',sys.argv[2]; T=json.load(open(VJ))['versions']['T']['forms']
NM={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n): return NM[n[0]]+(1 if '#' in n else 0)+12*(int(n[-1])+1)
INST={'viola':'band-soloviola','pizz_cello':'band-cello','horn':'band-horn'}
def want(form,foot=None,rope=None,extra=()):
    F=T[form]; s=[(INST[n['instrument']],midi(n['note']),int(n['pulse'])) for n in F['notes']]
    s+=[('band-bare-foot',0,p) for p in (F.get('foot_pulses') or [] if foot is None else foot)]+[('band-rope',0,p) for p in (F.get('rope_pulses') or [] if rope is None else rope)]
    return sorted(s+list(extra))
def got(name,sel=lambda n:True,p0=0,mod=None):
    N=[n for n in json.load(open(R+name+'.json')) if sel(n)]; return N
def cmp(label,N,W,pulse=lambda n:n['pulse']+1):
    G=sorted((n['inst'],n['midi'],pulse(n)) for n in N); miss=[w for w in W if w not in G]; extra=[g for g in G if g not in W]
    late=max([abs(n['t0']-n['grid']) for n in N if n['inst'] in('band-bare-foot','band-rope')] or [0])
    print(f'{label:34s} written {len(W):3d} played {len(G):3d} missing {miss[:4]} extra {extra[:4]} | foot or rope off the grid by at most {late*1000:.2f} ms'); return N
print('== notes, pulse by pulse ==')
cmp('mooring-piet-certain (default)',got('certain_alone'),want('alone'))
cmp('mooring-piet-certain rope+wrist',got('six_mooring-piet-certain-remade-noor'),want('alone',rope=[1],extra=[('band-cello',50,36)]))
cmp('mooring-together',got('six_mooring-together'),want('together_wrist'))
cmp('mooring-together wrist:false',got('six_mooring-together-empty'),want('together_empty'))
N=cmp('mooring-piet-remade',got('six_mooring-piet-remade'),want('remade'))
g=sorted(set((n['pulse'],round(n['grid'],3)) for n in N)); d=[(a[0],round(b[1]-a[1],3)) for a,b in zip(g,g[1:]) if b[0]==a[0]+1]; print('   remade: seconds from one pulse to the next, pulses 26..35:',[x for x in d if x[0]>=25])
for nm,rate in (('six_learn-mooring-piet-full',1),('six_learn-mooring-piet-slow',.75)):
    N=got(nm); pd=.4/rate; r1=[n for n in N if n['grid']<.06+36*pd-.01]; r2=[n for n in N if n['grid']>=.06+36*pd-.01]
    cmp(nm+' round 1',r1,want('loop')); cmp(nm+' round 2',r2,want('loop'))
    print('   pulse length',sorted(set(round((b-a),4) for a,b in zip(sorted(set(round(n['grid'],4) for n in N)),sorted(set(round(n['grid'],4) for n in N))[1:])))[:3])
for f in (4,12,20,28):
    N=got(f'learn_from{f}_slow'); first=sorted(N,key=lambda n:n['grid'])[:3]; print(f'   learn from {f} at .75: first notes',[(n['inst'][5:],n['midi'],n['pulse'],round(n['grid'],3)) for n in first])
N=got('learn_from8_nofoot'); print('   post none: feet',sum(n['inst']=='band-bare-foot' for n in N),'notes',len(N))
N=got('learn_mem06'); a=[n for n in N if n['grid']<14.45]; print('   memory .6: viola',sum(n['inst']=='band-soloviola' for n in a),'of 20, cello',sum(n['inst']=='band-cello' for n in a),'of 36, feet',sum(n['inst']=='band-bare-foot' for n in a),'of 5')
cmp('mooring-foot',got('six_mooring-foot'),sorted(('band-bare-foot',0,p) for p in (1,9,17,25,33)))
print('== the run from the top ==')
A=got('top_nowait'); B=got('top_noor_now'); t0=min(n['grid'] for n in A if n['inst'] in('band-cello','band-soloviola','band-bare-foot')); print('his pulse 1 at',round(t0,4),'s')
key=lambda n:(n['inst'],n['midi'],round(n['grid'],4),round(n['t1']-n['t0'],3))
a=sorted(key(n) for n in A if n['grid']<t0-1e-6); b=sorted(key(n) for n in B if n['grid']<t0-1e-6); print('before his pulse 1: notes in top-mooring-piet',len(a),'in top-mooring-noor',len(b),'| only in the old',[x for x in b if x not in a][:6],'| only in the new',[x for x in a if x not in b][:6])
print('   top-mooring-noor after that time (its ending):',[(n['inst'][5:],n['midi'],round(n['grid'],2)) for n in B if n['grid']>=t0-1e-6][:8])
cmp('his half in the run',[n for n in A if n['grid']>=t0-1e-6],want('together_wrist'),pulse=lambda n:int(round((n['grid']-t0)/.4))+1)
ref=[key(n) for n in A]
N=got('top_early'); print('early cancel: same notes as no wait:',sorted(key(n) for n in N)==sorted(ref))
for c in (3,11,16):
    for m in (0,6):
        N=got(f'top_wait_c{c}_m{m}'); vamp=[n for n in N if n.get('vamp')]; rest=[n for n in N if not n.get('vamp') and n['grid']>=t0-1e-6]
        ts=sorted(set(round(n['grid'],3) for n in rest)); gaps=[(round(a,2),round(b-a,3)) for a,b in zip(ts,ts[1:]) if b-a>.45]
        if m==0: base=rest
        ret=gaps[0][0]+gaps[0][1] if gaps else None
        if ret:
            inret=lambda X:[(n['inst'],n['midi']) for n in X if ret-1e-3<=n['grid']<ret+.8-1e-3]; nxt=lambda X:[(n['inst'],n['midi']) for n in X if ret+.8-1e-3<=n['grid']<ret+1.6-1e-3]
            print(f'wait before his count {c}, memory .{m}: vamp notes {len(vamp)}, music stands still {gaps[0][1]:.2f} s, back at {ret:.2f} | notes on the return count {len(inret(rest))} (memory 0: {len(inret(base))}) | on the count after {len(nxt(rest))} (memory 0: {len(nxt(base))})')
        else: print(f'wait before his count {c}, memory .{m}: no gap found', len(vamp))
print('== levels ==')
def f32(n): x=np.fromfile(R+n+'.f32','<f4').reshape(-1,2).mean(1).astype(float); return x
def db(x): return 20*np.log10(np.sqrt((x**2).mean())+1e-12)
ref=f32('ref_noor'); print('mooring-noor-certain, its 19.2 s: %.1f dB'%db(ref[int(.06*44100):int(19.26*44100)]))
for n,d in (('certain_alone',14.4),('six_mooring-piet-certain-remade-noor',14.4),('six_mooring-together',14.4),('six_mooring-piet-remade',16),('six_learn-mooring-piet-full',28.8),('six_learn-mooring-piet-slow',38.4)):
    x=f32(n); print(f'  {n:38s} {db(x[int(.06*44100):int((.06+d)*44100)]):.1f} dB, peak {np.abs(x).max():.2f}')
x=f32('top_nowait'); print('  in the run: her half %.1f dB, his half %.1f dB'%(db(x[int(47.76*44100):int(t0*44100)]),db(x[int(t0*44100):int((t0+14.4)*44100)])))
import scipy.signal as sg
sos=sg.butter(4,[2500,7000],'bandpass',fs=44100,output='sos')
def hf(x,t): s=sg.sosfilt(sos,x)[int((t-.005)*44100):int((t+.07)*44100)]; return db(s)
for n in ('six_mooring-together','six_learn-mooring-piet-full'):
    x=f32(n); allp=[hf(x,.06+p*.4) for p in range(36)]; feet=[allp[p] for p in (0,8,16,24,32)]; rest=[allp[p] for p in range(36) if p%8]
    print(f'  {n}: 2.5 to 7 kHz in 75 ms at each pulse: the five feet {min(feet):.0f} to {max(feet):.0f} dB, the other pulses {min(rest):.0f} to {max(rest):.0f}, median {np.median(rest):.0f}')
x=f32('sounds'); print('  single sounds: bare-foot peak %.2f, level in 150 ms %.1f dB; rope peak %.2f, level in 0.8 s %.1f dB'%(np.abs(x[:int(2.5*44100)]).max(),db(x[int(.5*44100):int(.65*44100)]),np.abs(x[int(2.9*44100):]).max(),db(x[int(3*44100):int(3.8*44100)])))
