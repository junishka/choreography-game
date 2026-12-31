# Checks of chapter four's music from the Mac, written apart from Gemini's check.py.  python3 chk4.py <folder with versions.json and sketch/> [ref-noor-certain.f32 ref-from-the-top.f32]
import json,sys,os,subprocess,itertools,numpy as np
D=sys.argv[1]; V=json.load(open(D+'/versions.json'))
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    p=PC[n[0]]; r=n[1:]
    if r[0]=='#': p+=1; r=r[1:]
    elif r[0]=='b': p-=1; r=r[1:]
    return 12*(int(r)+1)+p
CH={'Am9':'A C E G B','Fmaj7':'F A C E','D6/9':'D F# A B E','G6/9':'G B D E A'}  # from score/README.md, "The tune and the chords"
CH={k:{midi(x+'4')%12 for x in v.split()} for k,v in CH.items()}
BAD={1,2,6,10,11}
print('== the notes ==')
for v,X in V['versions'].items():
    ch=X['chords_by_pulse']; assert len(ch)==36
    lead=X['lead_instrument']; tunes={}
    for f,F in X['forms'].items():
        N=F['notes']; by={}; err=[]
        for n in N: by.setdefault(n['instrument'],[]).append(n)
        sound={}  # instrument -> pulse -> midi
        for i,L in by.items():
            L.sort(key=lambda n:n['pulse']); s={}
            for n in L:
                if n['pulse']<1 or n['pulse']+n['length']-1>36 or n['pulse']!=int(n['pulse']): err.append(('outside',i,n['pulse']))
                for p in range(int(n['pulse']),int(n['pulse']+n['length'])):
                    if p in s: err.append(('overlap',i,p))
                    s[p]=midi(n['note'])
                    if s[p]%12 not in CH[ch[p-1]]: err.append(('not in chord',i,p,n['note'],ch[p-1]))
            sound[i]=s
        lh=[(p,a,b) for p in range(1,37) for a,b in [(sound.get(lead,{}).get(p),sound.get('horn',{}).get(p))] if a and b and abs(a-b)%12 in BAD]
        allp=[(p,i,j) for i,j in itertools.combinations(sound,2) for p in range(1,37) if p in sound[i] and p in sound[j] and abs(sound[i][p]-sound[j][p])%12 in BAD]
        tunes[f]=sound.get(lead,{})
        first=min(sound[lead]) if lead in sound else None
        print(f'{v}.{f:15s} instruments {sorted(by)} notes {len(N)} lead enters pulse {first} lead sounds {len(sound.get(lead,{}))}/36 | faults {err} | lead against horn {lh} | any pair {len(allp)} {allp[:4]} | foot {F.get("foot_pulses")} rope {F.get("rope_pulses")}')
    a,r=tunes['alone'],tunes['remade']; same=sum(1 for p in a if r.get(p)==a[p]); print(f'  {v}: remade tune has the same pitch as the plain one on {same} of {len(a)} sounding pulses; alone==loop lead: {tunes["alone"]==tunes["loop"]}; alone==together lead: {tunes["alone"]==tunes["together_wrist"]}')
    rng=[x for t in tunes.values() for x in t.values()]; print(f'  {v}: lead range {min(rng)}..{max(rng)}; chords {[ (c,ch.count(c)) for c in dict.fromkeys(ch)]}')
