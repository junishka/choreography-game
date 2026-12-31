import json,sys,os,numpy as np,collections
S='/private/tmp/claude-501/s/678653877074/scratchpad/check17/'
J=json.load(open(S+'jobs.json'))
UNIT={'laying-out':2,'rise':3,'herring':3,'mooring-noor':2}
def load(d,k): return json.load(open(S+d+'/'+k+'.json'))
def key(x): return (x['inst'],x['midi'],x['step'])
def an(d,verbose=0):
    ref=load(d,'f_ref'); res=[]
    for k in J:
        if not k.startswith('f6_'): continue
        tg=J[k]['events'][3][0]; N=load(d,k); N0=load(d,'f0_'+k[3:])
        # the step the music resumes on: smallest step among notes that begin at or after go
        after=[x for x in N0 if x['t0']>=tg-.03]
        if not after: continue
        s0=min(x['step'] for x in after); st=[x for x in after if x['step']==s0][0].get('stretch')
        u=UNIT.get(st,2)*2  # steps are half pulses
        rng=range(s0,s0+u)
        want=collections.Counter(key(x) for x in ref if x['step'] in rng and not x.get('tie'))
        got6=collections.Counter(key(x) for x in N if x['step'] in rng and not x.get('tie'))
        got0=collections.Counter(key(x) for x in N0 if x['step'] in rng and not x.get('tie'))
        miss6=want-got6; miss0=want-got0; extra6=got6-want
        nxt=range(s0+u,s0+2*u)
        wn=collections.Counter(key(x) for x in ref if x['step'] in nxt and not x.get('tie')); gn=collections.Counter(key(x) for x in N if x['step'] in nxt and not x.get('tie'))
        res.append((k,st,s0,sum(want.values()),sum(miss6.values()),sum(miss0.values()),sum(extra6.values()),sum((wn-gn).values()),dict(miss6)))
    return res
if __name__=='__main__':
    d=sys.argv[1]; R=an(d)
    print(d,'returns',len(R),'with a written note lost at memory .6 on the return count:',sum(1 for r in R if r[4]),'notes lost:',sum(r[4] for r in R),'| at memory 0:',sum(1 for r in R if r[5]),'| extra',sum(r[6] for r in R),'| next count: returns that lose a note',sum(1 for r in R if r[7]))
    for r in R:
        if r[4] or '-v' in sys.argv: print(' ',r)
