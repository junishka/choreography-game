# The built cues of chapter five against version V in versions5.json, from the Mac.  python3 chkV.py <folder of renders> <versions5.json>
import json,sys,collections
R,VJ=sys.argv[1],sys.argv[2]; V=json.load(open(VJ))['versions']['V']['forms']
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    p=PC[n[0]]; r=n[1:]
    if r[0]=='#': p+=1; r=r[1:]
    return 12*(int(r)+1)+p
INST={'band-hum':'voice','band-humlow':'voice','band-humfar':'voice','band-hum2':'voice2','band-ebbmarimba':'marimba','band-altoflute':'alto_flute'}
def want(form,remade=False):
    s=collections.Counter()
    for n in V[form]['notes']:
        i=n['instrument']; i={'voice1':'voice'}.get(i,i); s[(i,int(n['pulse']),midi(n['note']))]+=1
    return s
def got(job,first=0,per=45,only=None,wrap=True):
    d=json.load(open(f'{R}/{job}.json')); N=d if isinstance(d,list) else d['notes']; s=collections.Counter(); rounds=collections.Counter(); other=collections.Counter()
    for n in N:
        if only and n.get('cue')!=only and not n['inst'].startswith(('band-hum','band-ebb','band-alto')): continue
        if n['inst'] not in INST: other[n['inst']]+=1; continue
        if n.get('tie'): continue
        p=n['pulse']-first
        if p<0: other['before']+=1; continue
        rounds[p//per]+=1; s[(INST[n['inst']],p%per+1 if wrap else p+1,n['midi'])]+=1
    return s,rounds,other
def cmp(name,job,form,times=1,**k):
    g,rounds,other=got(job,**k); w=want(form); w=collections.Counter({a:b*times for a,b in w.items()}) if times!=None else w
    miss=w-g; extra=g-w
    print(f'{name:34s} {sum(g.values()):4d} notes, wanted {sum(w.values()):4d} | missing {sum(miss.values())} {sorted(miss)[:4]} | extra {sum(extra.values())} {sorted(extra)[:4]} | rounds {dict(rounds)} | other sounds {dict(other)}')
cmp('ebb-certain','six_ebb-certain-v','certain'); cmp('ebb-certain hold42','six_ebb-certain-hold42','certain'); cmp('ebb-remade','six_ebb-remade-v','remade'); cmp('heart-ebb','heart_ebb','certain')
cmp('learn-ebb rate 1, twice','six_learn-ebb-full','loop',2); cmp('learn-ebb rate .75, twice','six_learn-ebb-slow','loop',2)
d=json.load(open(f'{R}/top_ebb.json')); N=d if isinstance(d,list) else d['notes']; e=[n for n in N if n['inst'].startswith(('band-hum','band-ebb','band-alto'))]; f=min(n['pulse'] for n in e); t=min(n['t0'] for n in e)
print(f'top-ebb: Ebb\'s first note at {t:.4f} s, pulse field {f}; notes before it {sum(1 for n in N if n["t0"]<t-.01)}')
cmp('top-ebb, the Ebb part','top_ebb','certain',first=f)
# the waits: no note struck twice, and the silence
for j in ['ebb_wait-full-1','ebb_wait-empty5-1','ebb_wait-empty9-1','ebb_wait-full-075','ebb_wait-empty5-075','ebb_wait-empty9-075','mine_wait-midhum-075','mine_two-waits','top_ebb_wait_late','top_ebb_wait_midhum']:
    d=json.load(open(f'{R}/{j}.json')); N=sorted(d if isinstance(d,list) else d['notes'],key=lambda n:n['t0']); N=[n for n in N if n['inst'] in INST]
    twice=[k for k,c in collections.Counter((n['inst'],n['pulse'],n['midi']) for n in N if not n.get('tie')).items() if c>1 and 'wait' in j and 'two' not in j and not j.startswith('ebb_wait') ]  # loops repeat pulses; see gaps below
    st=sorted(set(round(n['t0'],3) for n in N if not n.get('tie'))); gaps=[(round(a,2),round(b-a,2)) for a,b in zip(st,st[1:]) if b-a>1.0]
    ties=[(n['inst'],n['pulse'],round(n['t0'],2),round(n['t1']-n['t0'],2)) for n in N if n.get('tie')]
    pulses=[n['pulse'] for n in N if n['inst']=='band-ebbmarimba']; jumps=[(a,b) for a,b in zip(pulses,pulses[1:]) if (b-a)%45 not in (1,)]
    print(f'{j:24s} silences over 1 s (start, length) {gaps} | notes taken up again {ties} | marimba pulses not one after another {jumps[:4]}')
