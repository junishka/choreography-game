import json,re,numpy as np,subprocess,math,collections
SR=44100
V=json.load(open("../versions.json")); D=V["versions"]["D"]
NAMES={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    m=re.fullmatch(r'([A-G])([#b]?)(-?\d)',n); return 12*(int(m.group(3))+1)+NAMES[m.group(1)]+{'#':1,'b':-1,'':0}[m.group(2)]
line=[(s,l,midi(n)) for s,l,n in D["instruments"]["french_horn"]]; se=D["stage_ending"]
stage=[e for e in line if e[0]<se["replace_from_pulse"]]+[(s,l,midi(n)) for s,l,n in se["instruments"]["french_horn"]]
organ=sorted(set(e[0] for e in D["instruments"]["organ"]))
L=lambda n:json.load(open(f"new/{n}.json")); A=lambda n:np.fromfile(f"new/{n}.f32",dtype=np.float32).reshape(-1,2)
def db(x): return round(20*np.log10(max(float(np.sqrt(np.mean(x**2))),1e-9)),1)
def seg(a,t0,t1): return a[int(t0*SR):int(t1*SR)].mean(1)
def horn(X): return sorted([n for n in X if "horn" in n["inst"]],key=lambda n:n["grid"])
def cmpline(name,want,pd,rounds=1,tol=.02):
    X=L(name); z=min(n["grid"] for n in X); H=horn(X); got=[(round((n["grid"]-z)/pd,2),n["midi"],round((n["t1"]-n["t0"])/pd,2)) for n in H]
    exp=[(s+48*r,m,l) for r in range(rounds) for (s,l,m) in want]
    ok=len(got)>=len(exp) and all(abs(g[0]-e[0])<tol and g[1]==e[1] for g,e in zip(got,exp))
    lens=[round(g[2]-e[2],2) for g,e in zip(got,exp)]
    print(f" {name}: first note at {z:.3f} s; horn notes {len(got)} (expected {len(exp)}); starts and pitches as version D: {ok}; length minus written, min {min(lens)} max {max(lens)}; instruments {sorted(set(n['inst'] for n in X))}")
    if not ok: print("   got",got[:30],"\n   exp",exp[:30])
    on=collections.Counter(int(math.floor((n['grid']-z)/pd+1e-6))%48 for n in X); print("   onsets on pulse 14:",on.get(14,0),"| organ onsets at pulses",sorted(set(int(round((n['grid']-z)/pd))%48 for n in X if 'chord' in n['inst'] or 'organ' in n['inst'])),"want",organ)
    return X,z
print("version D horn line:",len(line),"notes; stage ending replaces from pulse",se["replace_from_pulse"])
X,z=cmpline("n_certain_now",stage,.4); a=A("n_certain_now")
print("   last onset",round(max(n["grid"] for n in X)-z,3),"| audio peak %.3f"%np.abs(a).max(),"rms",db(seg(a,z,z+19.2)),"| pulse 14:",db(seg(a,z+5.6+.08,z+6.0)),"against lean",db(seg(a,z+4.8,z+5.6)),"| after end:",[db(seg(a,z+19.2+t,z+19.7+t)) for t in (2,3,4,5,6)])
def peaks(x,lo=60,hi=1500,n=3):
    Xf=np.abs(np.fft.rfft(x*np.hanning(len(x)),1<<17)); f=np.fft.rfftfreq(1<<17,1/SR); Xf[(f<lo)|(f>hi)]=0; out=[]
    for _ in range(n):
        i=int(Xf.argmax()); m=round(69+12*math.log2(f[i]/440)); out.append("C C# D D# E F F# G G# A A# B".split()[m%12]+str(m//12-1)+"@%.0f"%f[i]); Xf[(f>f[i]*.94)&(f<f[i]*1.06)]=0
    return out
print("   heard: pulse 12 (A4)",peaks(seg(a,z+4.85,z+5.55)),"| pulse 40 (G2)",peaks(seg(a,z+16.05,z+16.75)),"| pulse 28 (D3)",peaks(seg(a,z+11.25,z+11.95)),"| pulse 46 (E4)",peaks(seg(a,z+18.45,z+19.1)))
cmpline("v2_noor-certain",stage,.4)
cmpline("n_learn1",line,.4,rounds=2); cmpline("n_learn75",line,.4/.75,rounds=2)
a=A("n_learn75"); Xl=L("n_learn75"); zl=min(n["grid"] for n in Xl); print("   at 0.75: heard pulse 12 (A4)",peaks(seg(a,zl+12*.5333+.05,zl+13.5*.5333)),"pulse 0 (A3)",peaks(seg(a,zl+.05,zl+1.0)),"peak %.3f"%np.abs(a).max())
Xn=L("n_learn_norate"); print(" learn with no rate passed (the game's line today), memory .55: horn notes in first round",len([n for n in horn(Xn) if n["grid"]-min(m["grid"] for m in Xn)<19.2]),"of 24; pulse length",round(np.median(np.diff(sorted(set(n['grid'] for n in Xn)))),3))
# remade
X=L("n_remade_now"); z=min(n["grid"] for n in X); H=horn(X)
def t_of(p):  # dance time of pulse p: counts 9-17 (pulses 16..34) at 2/3 speed
    return sum((.4 if (q<16 or q>=34) else .6) for q in range(int(p)))+(p-int(p))*(.4 if (p<16 or p>=34) else .6)
print(" n_remade_now: horn notes",len(H),"instruments",sorted(set(n['inst'] for n in X)))
print("   (pulse, midi, seconds, dance's seconds for that pulse):",[(n["pulse"],n["midi"],round(n["grid"]-z,2),round(t_of(n["pulse"]),2)) for n in H])
print("   worst difference to the dance's clock: %.3f s"%max(abs(n["grid"]-z-t_of(n["pulse"])) for n in X),"| organ onsets after pulse 14:",[n["pulse"] for n in X if ('chord' in n['inst'] or 'organ' in n['inst']) and n['pulse']>=14],"| end of dance 22.8, last onset",round(max(n["grid"] for n in X)-z,2))
a=A("n_remade_now"); print("   peak %.3f rms %s after end %s"%(np.abs(a).max(),db(seg(a,z,z+22.8)),[db(seg(a,z+22.8+t,z+23.3+t)) for t in (3,5,7)]))
pv=[(s,l,midi(n)) for s,l,n in V["piet_viola"]]
rem=[(n["pulse"],round((n["t1"]-n["t0"])/(.4 if (n["pulse"]<16 or n["pulse"]>=34) else .6),1),n["midi"]) for n in H]
cl=[(h/2,x,y) for h in range(96) for (s,l,x) in rem if s<=h/2<s+l for (s2,l2,y) in pv if s2<=h/2<s2+l2 and abs(x-y)%12 in {1,2,6,10,11}]
print("   remade line against Piet's: clashes",len(cl),cl[:4])
# tap
X=L("n_tap"); z=min(n["grid"] for n in X); on=[round((n["grid"]-z)/.4,2) for n in X]; print(" n_tap: instruments",sorted(set(n["inst"] for n in X)),"onsets first round",[int(o) for o in on if o<47.9],"\n   equal to the knuckles of D:",[int(round(o)) for o in on if o<47.9]==sorted(D["knuckles"]),"| peak %.3f rms %s"%(np.abs(A("n_tap")).max(),db(seg(A("n_tap"),z,z+19.2))))
# mooring-certain horn+viola
X=L("v2_mooring"); z=min(n["grid"] for n in X); print(" v2_mooring: instruments",sorted(set(n["inst"] for n in X)),"horn notes",len(horn(X)),"viola",len([n for n in X if 'viola' in n['inst']]),"first horn",[(round((n['grid']-z)/.4,1),n['midi']) for n in horn(X)[:6]])
X=L("v2_performance"); print(" v2_performance (90 s): instruments",sorted(set(n["inst"] for n in X)),"| bassclar notes",len([n for n in X if 'bassclar' in n['inst']]),"horn",len(horn(X)),"peak %.3f"%np.abs(A("v2_performance")).max())
X=L("n_piano"); print(" piano arrangement, mooring-noor-certain: instruments",sorted(set(n["inst"] for n in X)),"notes",len(X),"peak %.3f"%np.abs(A("n_piano")).max())
def lufs(a):
    open("/tmp/_x.f32","wb").write(a.astype(np.float32).tobytes()) if False else None
for n,ref in (("n_horn","horn.mp3"),("n_hum","hum.mp3")):
    a=A(n); raw=subprocess.run(["ffmpeg","-v","error","-i","../sketch/"+ref,"-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True).stdout; s=np.frombuffer(raw,dtype=np.float32).reshape(-1,2)
    print(f" {n}: engine peak {np.abs(a).max():.3f} rms {db(a.mean(1))} strongest {peaks(seg(a,.5,3.5),lo=50)} | sketch {ref} peak {np.abs(s).max():.3f} rms {db(s.mean(1))} strongest {peaks(seg(s,.5,3.5),lo=50)}")
