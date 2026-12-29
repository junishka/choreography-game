"""python3 voices.py a.f32 ...   Loudness, jumps from one eleven (or round) to the next, and how clearly each instrument's notes come out of the rest."""
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from m import *
import re
for f in sys.argv[1:]:
    X=get(f);x=X.mean(1);J=json.load(open(f[:-3]+'json'));T0=J[0]['grid'];n=len(x)/sr
    o=subprocess.run(['ffmpeg','-nostats','-hide_banner','-f','f32le','-ar','44100','-ac','2','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr[-600:]
    print('==',f,'LUFS',re.findall(r'I: +(-?[\d.]+)',o)[-1],'peak %.2f'%abs(X).max(),'| by 8.8 s:',' '.join('%.1f'%db(np.sqrt((x[int((T0+i*8.8)*sr):int((T0+i*8.8+8.8)*sr)]**2).mean())+1e-9) for i in range(int((n-T0)/8.8))))
    by={}
    for k in J:
        if k['t0']>n-1.2 or not k['midi'] or k['inst'] in('rail','foot'):continue
        S,q=spec(x,k['t0']+.04,max(k['t0']+.25,min(k['t1'],k['t0']+.7)));own=lev(S,q,k['midi']);near=max(lev(S,q,m) for m in range(k['midi']-5,k['midi']+8) if abs(m-k['midi'])>1);by.setdefault((k['voice'],k['inst'],'TUNE' if k['tune'] else ''),[]).append((float(db(own/near)),float(db(own))))
    for key,v in sorted(by.items()):a=np.array(v);print('  ',*key,'%d/%d on top, median %+.1f, own level %.1f'%((a[:,0]>0).sum(),len(a),np.median(a[:,0]),np.median(a[:,1])))
