from solve import *
CN=["pelvis","spine","chest","neck","head","nose","lShoulder","lElbow","lWrist","lHand","rShoulder","rElbow","rWrist","rHand","lHip","lKnee","lAnkle","lHeel","lToe","rHip","rKnee","rAnkle","rHeel","rToe"]; cx={k:i for i,k in enumerate(CN)}
PAR={'spine':'pelvis','chest':'spine','neck':'chest','head':'neck','nose':'head'}
for q in 'lr': PAR.update({q+'Shoulder':'chest',q+'Elbow':q+'Shoulder',q+'Wrist':q+'Elbow',q+'Hand':q+'Wrist',q+'Hip':'pelvis',q+'Knee':q+'Hip',q+'Ankle':q+'Knee',q+'Heel':q+'Ankle',q+'Toe':q+'Ankle'})
R3=np.array([0]*24,float)
for k,v in dict(pelvis=.1,spine=.08,chest=.1,neck=.05,head=.1,nose=.01,Shoulder=.06,Elbow=.035,Wrist=.025,Hand=.012,Hip=.09,Knee=.05,Ankle=.05,Heel=.015,Toe=.01).items():
    for i,c_ in enumerate(CN):
        if c_==k or c_[1:]==k: R3[i]=v
nz=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-6)
def twobone(p,q,l1,l2,pole):
    """mid joint and reachable end for chain p->m->q"""
    v=q-p; dd=np.linalg.norm(v,axis=-1,keepdims=True); u=v/np.maximum(dd,1e-6); dc=np.clip(dd,abs(l1-l2)+.02,(l1+l2)*.9995)
    a=(l1**2-l2**2+dc**2)/(2*dc); h=np.sqrt(np.maximum(l1**2-a**2,0)); n=pole-(pole*u).sum(-1,keepdims=True)*u; n=nz(n)
    return p+a*u+h*n, p+dc*u
LS=.23
def dirs(v,sg=0.):
    d=nz(v)
    if sg: d=nz(G(d,sg,axis=0))
    v_=G(np.r_[0,np.linalg.norm(np.diff(d,axis=0),axis=1)],2); w=np.exp(-(v_/.012)**2)[:,None]; d=nz(d*(1-w)+w*nz(G(d,3,axis=0)))
    for _ in range(2):   # tame only physically implausible direction jerks, leave fast gestures alone
        a=np.zeros(len(d)); a[1:-1]=np.linalg.norm(d[2:]-2*d[1:-1]+d[:-2],axis=1); w=np.clip((maximum_filter1d(a,3)-.45)/.35,0,1); w=G(maximum_filter1d(w,3),1)[:,None]
        d=nz(d*(1-w)+w*nz(G(d,1.8,axis=0)))
    return d
def build(X,sgn=None):
    T=len(X); g=lambda k:X[:,ix[k]]; Y=np.zeros((T,24,3)); S=lambda k,v:Y.__setitem__((slice(None),cx[k]),v)
    pel=(g('lH')+g('rH'))/2; hd=nz(g('lH')-g('rH')); che=(g('lS')+g('rS'))/2; sd=nz(g('lS')-g('rS'))
    up=nz(che-pel); lat=nz(hd+sd); fr=nz(np.cross(lat,up))      # dancer's front
    # flexion sign from head direction and thigh/torso angle: head forward -> back rounds
    h=g('head')-che; f=(nz(h)*fr).sum(1); thr=-.35
    s_=np.where(f>thr,1.,-1.); s_=G(median_filter(s_,15),3); 
    pole=-fr*s_[:,None]+lat*(1-np.abs(s_))[:,None]*.6
    d_=np.linalg.norm(che-pel,axis=1); d2=np.clip(d_,.40,.457); che2=pel+up*d2[:,None]
    sp_,che2=twobone(pel,che2,LS,LS,pole)
    S('pelvis',pel);S('spine',sp_);S('chest',che2);S('lHip',pel+hd*L['hw']/2);S('rHip',pel-hd*L['hw']/2);S('lShoulder',che2+sd*L['sw']/2);S('rShoulder',che2-sd*L['sw']/2)
    # head
    hh=g('head')-che+che2; nf=nz(g('nose')-g('head')); el=nz(np.cross(nz(hh-che2),nf)); 
    hu=nz(np.cross(nf,el)); hu=nz(hu*1.0+nz(hh-che2)*.6)
    nk=hh-.075*hu-.02*nf; nf=dirs(nf,.7); nk=che2+dirs(nk-che2,.7)*.14; H=nk+dirs(hh-nk,.7)*.09; S('neck',nk);S('head',H);S('nose',H+nf*L['hn'])
    for q in 'lr':
        p=Y[:,cx[q+'Shoulder']]
        for k,r0,r1,l in(('Elbow','S','E',L['up']),('Wrist','E','W',L['fo']),('Hand','W','Ha',L['ha'])): p=p+dirs(g(q+r1)-g(q+r0))*l; S(q+k,p)
        p=Y[:,cx[q+'Hip']]
        for k,r0,r1,l in(('Knee','H','K',L['th']),('Ankle','K','A',L['sh'])): p=p+dirs(g(q+r1)-g(q+r0))*l; S(q+k,p)
        # rigid foot triangle from ankle, heel, toe
        t=dirs(g(q+'T')-g(q+'He'),1.2); a_=g(q+'A')-(g(q+'He')*.7+g(q+'T')*.3); n=dirs(a_-(a_*t).sum(1,keepdims=True)*t,1.2); n=nz(n-(n*t).sum(1,keepdims=True)*t)
        S(q+'Heel',p-t*FA-n*FH); S(q+'Toe',p+t*(L['ht']-FA)-n*FH)
    return Y
FA,FH=.045,.055   # ankle sits 4.5 cm ahead of heel point, 5.5 cm above sole
CJ=dict(lT='lToe',rT='rToe',lHe='lHeel',rHe='rHeel',lK='lKnee',rK='rKnee',lH='lHip',rH='rHip',lHa='lHand',rHa='rHand')
def ramp(m,k):
    """1 inside mask, smooth falloff k frames outside"""
    T=len(m); 
    if not m.any(): return np.zeros(T),np.zeros(T,int)
    f=np.flatnonzero(m); i=np.arange(T); p=np.clip(np.searchsorted(f,i),0,len(f)-1); q=np.clip(p-1,0,len(f)-1)
    near=np.where(np.abs(f[p]-i)<np.abs(f[q]-i),f[p],f[q]); dd=np.abs(near-i); x=np.clip(1-dd/(k+1),0,1); return x*x*(3-2*x),near
def limb(Y,q,arm,end_target,wgt):
    a,m,e=(q+'Shoulder',q+'Elbow',q+'Wrist') if arm else(q+'Hip',q+'Knee',q+'Ankle'); a,m,e=cx[a],cx[m],cx[e]; l1,l2=(L['up'],L['fo']) if arm else (L['th'],L['sh'])
    g=wgt>0
    if not g.any(): return
    pole=Y[g,m]-(Y[g,a]+Y[g,e])/2
    M,E=twobone(Y[g,a],end_target[g],l1,l2,pole); sh=E-Y[g,e]; Y[g,m]=M; Y[g,e]=E
    for k in ([q+'Hand'] if arm else [q+'Heel',q+'Toe']): Y[g,cx[k]]+=sh
def process(a,b,Z):
    X=Z['X'][a:b]; con=Z['contact'][a:b].copy(); AT=Z['AT'][a:b].copy(); jm=Z['jm'][a:b]; T=b-a
    Y=build(X); W0=np.zeros((T,1)); D=np.zeros((T,3)); tw=np.zeros(T)
    for k,c_ in CJ.items():
        if k in('lH','rH'): AT[con[:,ix[k]],ix[k],1]=0
    # floor heights for the final joint set
    for k,c_ in CJ.items():
        j=ix[k]
        if k[1:]!='H': AT[con[:,j],j,1]=R3[cx[c_]]
    for q in 'lr':
        jt,jh=ix[q+'T'],ix[q+'He']; bth=con[:,jt]&con[:,jh]; bad=bth&(np.abs(np.linalg.norm((AT[:,jt]-AT[:,jh])[:,[0,2]],axis=1)-L['ht'])>.05)
        for u,v in runs(con[:,jh]):
            if bad[u:v].any(): con[u:v,jh]=False
    seat0=con[:,ix['lH']]|con[:,ix['rH']]; 
    for k in('lK','rK','lT','rT','lHe','rHe','lHa','rHa'): con[seat0,ix[k]]=False   # seat carries the weight; limbs follow the solver
    sw=G(maximum_filter1d(seat0.astype(float),5),2)
    for it in range(4):
        num=np.zeros((T,3));den=np.full((T,3),1e-3)
        seat=con[:,ix['lH']]|con[:,ix['rH']]
        if it==0:
            SA=np.zeros((T,3)); 
            for u,v in runs(seat):
                pv=G(Y[u:v,0],2,axis=0); k0=u; 
                for t in range(u,v+1):     # new resting place only after a real shuffle (>12 cm)
                    if t==v or (np.linalg.norm(pv[t-u,[0,2]]-np.median(pv[k0-u:min(k0-u+12,v-u)],axis=0)[[0,2]])>.12 and t-k0>12 and v-t>12): SA[k0:t]=np.median(pv[k0-u:t-u],axis=0); k0=t
            SA[:,1]=np.nan
        w_,near=ramp(seat,6); r=np.where(seat[near][:,None],SA[near]-Y[near,0],0); g=w_[:,None]*60*np.isfinite(r); num+=g*np.nan_to_num(r); den+=g
        for k,c_ in CJ.items():
            if k[1:]=='H': continue
            j=ix[k]; w_,near=ramp(con[:,j],5); r=AT[near,j]-Y[near,cx[c_]]; r=np.where(con[near,j][:,None],r,0); g=w_[:,None]*(8. if k[1:]=='K' else 1. if k[1:]in('T','He') else .15)*np.where(np.isfinite(r),1,0)
            num+=g*np.nan_to_num(r);den+=g
        D=num/den; D=G(D,1.5,axis=0); D[:,1]*=1
        # nothing below ground
        Y+=D[:,None]
        lo=(Y[...,1]-R3)[:, [i for i in range(24) if CN[i][1:] not in('Toe','Heel','Hand','Ankle','Wrist')]].min(1); lift=np.maximum(0,-lo); lift=G(maximum_filter1d(lift,5),1.5); Y[...,1]+=lift[:,None]
        # when nothing touches and it is not a jump: drop to floor
        gap=(Y[...,1]-R3).min(1)-jm; dn=G(np.where(gap>0,gap,0),1.2); Y[...,1]-=dn[:,None]
        # feet
        for q in 'lr':
            jt,jh=ix[q+'T'],ix[q+'He']; wt,nt=ramp(con[:,jt],6); wh,nh=ramp(con[:,jh],6); toe,heel,ank=[Y[:,cx[q+k]].copy() for k in('Toe','Heel','Ankle')]
            tt=toe+wt[:,None]*np.where(con[nt,jt][:,None],AT[nt,jt]-Y[nt,cx[q+'Toe']],0); th=heel+wh[:,None]*np.where(con[nh,jh][:,None],AT[nh,jh]-Y[nh,cx[q+'Heel']],0)
            sm=lambda h_,r_: r_+(h_-r_)*(1-sw*(lambda x:x*x*(3-2*x))(np.clip((.24-h_)/.12,0,1)))   # seated: resting shins/feet lie on the floor
            tt[:,1]=np.where(sw>0,sm(tt[:,1],R3[cx[q+'Toe']]),tt[:,1]); th[:,1]=np.where(sw>0,sm(th[:,1],R3[cx[q+'Heel']]),th[:,1])
            tt[:,1]=np.maximum(tt[:,1],R3[cx[q+'Toe']]); th[:,1]=np.maximum(th[:,1],R3[cx[q+'Heel']])
            dirn=nz(tt-th); bl=(wt/(wt+wh+1e-6))[:,None]; bl=np.where(wt[:,None]>=.999,1,np.where((wt+wh)[:,None]<1e-6,1,bl)); rh_,rt_=R3[cx[q+'Heel']],R3[cx[q+'Toe']]
            hi=np.clip((tt[:,1]-rh_)/L['ht'],-1,1); lo_=np.clip((rt_-th[:,1])/L['ht'],-1,1); dy=np.where(bl[:,0]>.5,np.minimum(dirn[:,1],hi),np.maximum(dirn[:,1],lo_)); hz=dirn[:,[0,2]]; hz=hz/np.maximum(np.linalg.norm(hz,axis=1,keepdims=True),1e-6)*np.sqrt(np.maximum(1-dy**2,0))[:,None]; dirn=np.c_[hz[:,0],dy,hz[:,1]]
            n0=ank-(heel*.775+toe*.225); n0=n0*1.0; 
            flat=np.minimum(wt,wh)[:,None]; n0=nz(n0)*(1-flat)+np.array([0,1.,0])*flat
            n=nz(n0-(n0*dirn).sum(1,keepdims=True)*dirn)
            tw_=np.where((wt>=wh)[:,None],1.,0.); 
            base=bl*tt+(1-bl)*(th+dirn*L['ht'])
            base=np.where((wt+wh)[:,None]<1e-6,tt,base)
            nh_=base-dirn*L['ht']; at=nh_+dirn*FA+n*FH; df=np.maximum.reduce([np.zeros(T),.03-at[:,1],rh_-nh_[:,1],rt_-base[:,1]]); at[:,1]+=df; nh_[:,1]+=df; base=base.copy(); base[:,1]+=df; act=((wt+wh)>0)|(sw>1e-3)|(toe[:,1]<R3[cx[q+'Toe']])|(heel[:,1]<R3[cx[q+'Heel']])
            Y[:,cx[q+'Toe']][act]=0
            hipj=Y[:,cx[q+'Hip']]; pole=Y[:,cx[q+'Knee']]-(hipj+ank)/2; M_,E_=twobone(hipj,at,L['th'],L['sh'],pole); sh_=E_-at
            for k,v in(('Knee',M_),('Ankle',E_),('Heel',nh_+sh_),('Toe',base+sh_)):
                old=dict(Knee=Y[:,cx[q+'Knee']],Ankle=ank,Heel=heel,Toe=toe)[k]; Y[:,cx[q+k]]=np.where(act[:,None],v,old)
            # hands
            jh=ix[q+'Ha']; w_,ne=ramp(con[:,jh],5); hnd=Y[:,cx[q+'Hand']]; tgt=hnd+w_[:,None]*np.where(con[ne,jh][:,None],AT[ne,jh]-hnd[ne],0); tgt[:,1]=np.maximum(tgt[:,1],R3[cx[q+'Hand']]); 
            wr=Y[:,cx[q+'Wrist']]+(tgt-hnd); fix=np.maximum(0,R3[cx[q+'Wrist']]-wr[:,1]); wr[:,1]+=fix
            limb(Y,q,True,wr,((w_>0)|(np.abs(tgt-hnd).max(1)>1e-5)|(fix>0)).astype(float))
    AT[:,ix['lH']]=np.nan_to_num(SA); AT[:,ix['rH']]=AT[:,ix['lH']]; con[:,ix['lH']]=con[:,ix['rH']]=seat; return Y,con,AT
def main():
    Z=np.load('solved.npz'); o_=np.zeros((N,24,3)); C=np.zeros((N,J),bool); A_=np.zeros((N,J,3))
    for a,b in zip(CUTS,CUTS[1:]): o_[a:b],C[a:b],A_[a:b]=process(a,b,Z)
    np.savez_compressed('final.npz',Y=o_,con=C,AT=A_,jm=Z['jm']); return o_,C,A_
if __name__=='__main__':
    Y,C,A_=main()
    bl={k:np.linalg.norm(Y[:,cx[k]]-Y[:,cx[p]],axis=1) for k,p in PAR.items()}
    print('bone spread mm',{k:round(float(np.ptp(v)*1000),2) for k,v in bl.items() if np.ptp(v)>1e-3})
    print('min y',Y[...,1].min(),'argmin',np.unravel_index(Y[...,1].argmin(),Y.shape[:2]),'frames<0',(Y[...,1].min(1)<0).sum())
    lo=(Y[...,1]-R3).min(1); print('gap pct',np.percentile(lo[Z:=np.load('solved.npz')['jm']==0],[0,1,5,50,95,99,100]).round(3))
    for k,c_ in CJ.items():
        m=C[:,ix[k]]; mm=m[1:]&m[:-1]; same=np.abs(A_[1:,ix[k],0]-A_[:-1,ix[k],0])<1e-9; mm&=same; v=np.linalg.norm(np.diff(Y[:,cx[c_]][:,[0,2]],axis=0),axis=1)*30; print(k,int(m.sum()),'speed m/s mean/p95/max',v[mm].mean().round(4),np.percentile(v[mm],95).round(3),v[mm].max().round(3))
    ac=np.linalg.norm(np.diff(Y,2,axis=0),axis=2); 
    for q in CUTS[1:-1]: ac[q-2:q]=0
    print('acc top (m/frame2)',[(int(i),CN[ac[i].argmax()],round(float(ac[i].max()),2)) for i in np.argsort(-ac.max(1))[:25]])
    bad=np.argwhere(Y[...,1]<-.001); import collections; print('below',collections.Counter(CN[j] for _,j in bad)); f=np.unique(bad[:,0]); print([(int(g[0]),int(g[-1])) for g in np.split(f,np.where(np.diff(f)>1)[0]+1)] if len(f) else '')
