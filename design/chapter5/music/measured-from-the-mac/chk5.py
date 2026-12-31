# Checks of chapter five's music (Ebb, round one) from the Mac, written apart from Gemini's check5.py.  python3 chk5.py <folder with versions5.json>
import json,sys,itertools
D=sys.argv[1]; V=json.load(open(D+'/versions5.json'))
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    p=PC[n[0]]; r=n[1:]
    if r[0]=='#': p+=1; r=r[1:]
    elif r[0]=='b': p-=1; r=r[1:]
    return 12*(int(r)+1)+p
CH={'Am9':'A C E G B','Fmaj7':'F A C E','D6/9':'D F# A B E','G6/9':'G B D E A'}  # score/README.md
CH={k:{midi(x+'4')%12 for x in v.split()} for k,v in CH.items()}
BAD={1,2,6,10,11}
for v,X in V['versions'].items():
    ch=X['chords_by_pulse']; print(f'== {v}: {X["name"]} | chords {[(c,ch.count(c)) for c in dict.fromkeys(ch)]} ({len(ch)})')
    lead={}
    for f,F in X['forms'].items():
        N=F['notes']; P=F['pulses']; by={}; err=[]
        for n in N: by.setdefault(n['instrument'],[]).append(n)
        sound={}; starts=set()
        for i,L in by.items():
            s={}
            for n in sorted(L,key=lambda n:n['pulse']):
                a,b=n['pulse'],n['pulse']+n['length']
                if a<1 or b-1>P or a!=int(a) or b!=int(b): err.append(('outside',i,a,n['length']))
                starts.add(int(a))
                for p in range(int(a),int(b)):
                    if p in s: err.append(('overlap',i,p))
                    s[p]=midi(n['note'])
                    c=ch[(p-1)%len(ch)]
                    if s[p]%12 not in CH[c]: err.append(('not in chord',i,p,n['note'],c))
            sound[i]=s
        voices=[i for i in sound if i.startswith('voice')]
        clash=[(p,i,j,sound[i][p],sound[j][p]) for i,j in itertools.combinations(sound,2) for p in range(1,P+1) if p in sound[i] and p in sound[j] and (i in voices or j in voices) and abs(sound[i][p]-sound[j][p])%12 in BAD]
        anyp=[(p,i,j) for i,j in itertools.combinations(sound,2) for p in range(1,P+1) if p in sound[i] and p in sound[j] and abs(sound[i][p]-sound[j][p])%12 in BAD]
        vs=sorted({p for i in voices for p in sound[i]})
        vstart=sorted(int(n['pulse']) for i in voices for n in by[i])
        rng=[x for i in voices for x in sound[i].values()]
        print(f' {f:8s} P={P} insts {dict((i,len(by[i])) for i in sorted(by))} new note on {len(starts)}/{P} pulses | voice sounds on {len(vs)} pulses, range {min(rng)}..{max(rng)}, starts {vstart}')
        if f in('certain','loop'):
            out=[p for p in (1,10,19,28) if not any(p in sound[i] for i in voices)]; late=[p for p in vs if (p-1)%9>=5 or p>36]
            print(f'          voice missing on a first pulse {out}; voice sounding in a breath in or in nine five {late}')
        print(f'          faults {err[:6]} ({len(err)}) | voice against others: {clash[:5]} ({len(clash)}) | any pair {len(anyp)} {anyp[:4]} | tempo {F.get("tempo_map")}')
        lead[f]={i:sound[i] for i in voices}
    c=lead['certain'].get('voice',{}); r=lead['remade']
    for i,s in r.items(): print(f'  remade {i}: same pitch as the plain voice on {sum(1 for p in s if c.get(p)==s[p])} of {len(s)} sounding pulses; distinct pitches {len(set(s.values()))} (plain {len(set(c.values()))})')
    if len(r)==2:
        a,b=[r[k] for k in sorted(r)]; print('  remade: second voice equals the first one pulse later on', sum(1 for p in b if a.get(p-1)==b[p]),'of',len(b),'| starts', sorted({min(x) for x in (a,b)}))
    print('  certain == loop notes:', sorted((n['instrument'],n['pulse'],n['length'],n['note']) for n in X['forms']['certain']['notes'])==sorted((n['instrument'],n['pulse'],n['length'],n['note']) for n in X['forms']['loop']['notes']))
