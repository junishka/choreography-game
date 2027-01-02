import json,sys,numpy as np
SR=44100
def load(f,t): 
    try: return np.fromfile(f'{f}-{t}.f32',dtype=np.float32).reshape(-1,2)
    except Exception: return np.zeros((0,2),np.float32)
def db(x): return -99.0 if len(x)==0 else round(20*np.log10(max(1e-9,float(np.sqrt(np.mean(x.astype(np.float64)**2))))),1)
for f in sys.argv[1:]:
    d=json.load(open(f+'-log.json')); t0=d['t0']['score']; off=(d['t0']['air']-t0)/1000
    sc=load(f,'score'); ai=load(f,'air'); L=[((e[0]-t0)/1000,e[1],e[2:]) for e in d['log']]
    S=lambda a,b: sc[int(max(0,a)*SR):int(max(0,b)*SR)]; A=lambda a,b: ai[int(max(0,a-off)*SR):int(max(0,b-off)*SR)]
    print('==',f,'| score track %.0f s, air track %.0f s beginning %.1f s in | peaks %.2f %.2f'%(len(sc)/SR,len(ai)/SR,off,np.abs(sc).max(),np.abs(ai).max() if len(ai) else 0))
    # sections: every stretch named by the 'at' lines where a round runs or a showing has its music
    ats=[(t,x[0]) for t,k,x in L if k=='at']+[(len(sc)/SR,'end')]
    for (t,a),(t2,_) in zip(ats,ats[1:]):
        bout,state,watch,music,place=a.split('|')
        if not (state=='run' or watch): continue
        cues=[x[0] for tt,k,x in L if k=='cue' and t-3<tt<t2 and x[0]!='off']
        P=[(tt,x[0],x[1]) for tt,k,x in L if k=='p' and t<=tt<t2 and x[0] is not None and x[1] and 'not yet' not in x[1] and ' w' not in x[1]+' ']
        dif=[p-float(m.split()[1]) for tt,p,m in P]
        print('%6.1f-%6.1f %-22s cue %-12s | music %6.1f dB  air %6.1f dB | air over music %5.1f dB | her place minus the music: %s'%(t,t2,bout or watch+('+music' if music else ''),','.join(cues) or '-',db(S(t,t2)),db(A(t,t2)),db(A(t,t2))-db(S(t,t2)) if cues else float('nan'),('median %.2f, from %.2f to %.2f (%d readings)'%(np.median(dif),min(dif),max(dif),len(dif))) if dif else '-'))
