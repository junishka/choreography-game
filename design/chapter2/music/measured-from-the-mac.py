import json,numpy as np,subprocess,collections
SR=44100
L=lambda n:json.load(open(f"new/{n}.json"))
A=lambda n:np.fromfile(f"new/{n}.f32",dtype=np.float32).reshape(-1,2)
def db(x): return round(20*np.log10(max(float(np.sqrt(np.mean(x**2))),1e-9)),1)
def seg(a,t0,t1): return a[int(t0*SR):int(t1*SR)].mean(1)
T=L("top_herring"); t0=min(n["grid"] for n in T)
print("top-herring: notes",len(T),"first grid",t0,"keys",sorted(T[0]))
by=collections.defaultdict(list)
for n in T: by[n["stretch"]].append(n)
for s,ns in by.items(): print(f"  {s:11} notes {len(ns):3} first grid {min(n['grid'] for n in ns)-t0:8.4f} last onset {max(n['grid'] for n in ns)-t0:8.4f} pulses {min(n['pulse'] for n in ns)}..{max(n['pulse'] for n in ns)} insts {sorted(set(n['inst'] for n in ns))}")
print("  targets: rise 27.3333, herring 33.4667, end 47.6333")
# Laying Out against laying-out-certain as it is today
C=json.load(open("base/b_certain.json")); c0=min(n["grid"] for n in C)
key=lambda n,z:(round(n["grid"]-z,4),n["midi"],n["inst"],round(n["vel"],4),round(n["t1"]-n["t0"],3),n["tune"])
lo=sorted(key(n,t0) for n in T if n["grid"]-t0<26.4-1e-6); ce=sorted(key(n,c0) for n in C if n["grid"]-c0<26.4-1e-6)
print("  Laying Out, first 26.4 s (33 counts): top-herring notes",len(lo),"laying-out-certain notes",len(ce),"identical (time, pitch, instrument, loudness, length):",lo==ce)
if lo!=ce:
    a,b=set(lo),set(ce); print("   only in top:",sorted(a-b)[:6],"\n   only in certain:",sorted(b-a)[:6])
    k2=lambda k:(k[0],k[1],k[2]); print("   same time/pitch/instrument:",sorted(map(k2,lo))==sorted(map(k2,ce)))
print("  the join, 26.4 to 27.34:",[(round(n["grid"]-t0,3),n["midi"],n["inst"].replace("band-",""),round(n["t1"]-n["t0"],2)) for n in sorted(T,key=lambda n:n["grid"]) if 26.4-1e-6<=n["grid"]-t0<27.33])
print("  rise:",[(round((n["grid"]-t0-27.3333)/(1.2267/3),2),n["midi"],n["inst"].replace("band-","")) for n in sorted(by["rise"],key=lambda n:(n["grid"],n["inst"])) if n["tune"] or n["inst"]=="band-clarinet"])
H=sorted(by["herring"],key=lambda n:n["grid"]); h0=33.4667+t0; pd=.4/1.101
on=collections.Counter(int(round((n["grid"]-h0)/pd)) for n in H)
print("  herring: onsets per pulse",[on.get(p,0) for p in range(41)])
print("  herring tune:",[(int(round((n["grid"]-h0)/pd)),n["midi"],round((n["t1"]-n["t0"])/pd,1)) for n in H if n["inst"]=="band-clarinet"])
a=A("top_herring"); print("  audio: peak %.3f"%np.abs(a).max(),"| rms laying-out",db(seg(a,t0,t0+27.33)),"rise",db(seg(a,t0+27.33,t0+33.47)),"herring",db(seg(a,t0+33.47,t0+47.63)),"| join breath 27.20-27.33",db(seg(a,t0+27.22,t0+27.33)),"| rise last pulse",db(seg(a,t0+33.47-.409+.05,t0+33.47)))
for b in range(3):
    s=h0+(b*13+12)*pd; print(f"  13th pulse of bar {b+1}: {db(seg(a,s+.04,s+pd))} dB against the bar's {db(seg(a,h0+b*13*pd,s))}")
for t in (49,50,51,52,53,53.5): print(f"  after the end, {t}-{t+.5} s: {db(seg(a,t,t+.5))}",end=";")
print()
def stretch_starts(n):
    X=L(n); z=min(m["grid"] for m in X); d={}
    for m in X:
        if m.get("vamp"): continue
        k=(m["stretch"],m["pulse"]); d[k]=min(d.get(k,1e9),m["grid"]-z)
    return d,X,z
d0,_,_=stretch_starts("top_herring")
for name in ("top_herring-waits","w_mine","w_long"):
    d1,X,z=stretch_starts(name); ks=sorted(set(d0)&set(d1),key=lambda k:d0[k]); sh=[round(d1[k]-d0[k],4) for k in ks]
    steps=[(ks[i],sh[i]) for i in range(len(sh)) if i==0 or abs(sh[i]-sh[i-1])>1e-3]
    vamp=[m for m in X if m.get("vamp")]
    print(f" {name}: pulses in both {len(ks)} of {len(d0)}; the shift changes at (stretch, pulse) -> seconds late:",[(k[0][:4],k[1],s) for k,s in steps],"| vamp notes",len(vamp),"missing pulses",sorted(set(d0)-set(d1))[:5])
    a=A(name)
    if vamp:
        vs=sorted(set(round(m["grid"]-z,2) for m in vamp)); print("   vamp from",vs[0],"to",vs[-1],"instruments",sorted(set(m["inst"] for m in vamp)),"tune notes in vamp:",sum(1 for m in vamp if m["tune"]))
    print("   peak %.3f"%np.abs(a).max(), "max sample jump %.3f"%np.abs(np.diff(a.mean(1))).max())
print(" keys of a vamp note:",sorted(next((m for m in L("w_long") if m.get("vamp")),{})))
for n,dur in (("six_herring-certain",14.169),("six_herring-remade",21.253)):
    X=L(n); z=min(m["grid"] for m in X); a=A(n); rate=39*.4/dur; pd=dur/39
    on=collections.Counter(int(round((m["grid"]-z)/pd)) for m in X)
    print(f" {n}: first note at {z:.3f} s, notes {len(X)}, last onset {max(m['grid'] for m in X)-z:.3f} (dance {dur}), 13th pulses onsets {[on.get(p,0) for p in (12,25,38)]}, final chord at pulse 39: {sorted((m['midi'],m['inst'].replace('band-','')) for m in X if int(round((m['grid']-z)/pd))==39)}")
    print(f"   insts {sorted(set(m['inst'] for m in X))} peak {np.abs(a).max():.3f} rms dance {db(seg(a,z,z+dur))}; 13th pulses {[db(seg(a,z+(b*13+12)*pd+.04,z+(b*13+13)*pd)) for b in range(3)]}; silence at end: {[db(seg(a,t,t+.5)) for t in (z+dur+4,z+dur+5,z+dur+6,len(a)/SR-1)]}")
P=L("t_piano"); print(" piano arrangement: notes",len(P),"instruments",sorted(set(m["inst"] for m in P)),"peak %.3f"%np.abs(A("t_piano")).max())
F=L("t_follow"); f0=min(m["grid"] for m in F); print(" memory follow: notes before 20 s",sum(1 for m in F if m["grid"]-f0<20),"against",sum(1 for m in T if m["grid"]-t0<20),"| after 22 s",sum(1 for m in F if m["grid"]-f0>=22),"against",sum(1 for m in T if m["grid"]-t0>=22))
