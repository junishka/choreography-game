from common import *
import scipy.sparse as sp, json, base64, os
from scipy.sparse.linalg import splu
from scipy.ndimage import gaussian_filter1d as G, maximum_filter1d, minimum_filter1d, median_filter
d=np.load('obs.npz'); O,W,conf,lowc,cost=[d[k].copy() for k in('O','W','conf','lowc','cost')]
N=len(O)
# reduced joints
NM=['nose','head','lS','lE','lW','lHa','rS','rE','rW','rHa','lH','lK','lA','lHe','lT','rH','rK','rA','rHe','rT']; ix={k:i for i,k in enumerate(NM)}; J=20
src=[[0],[7,8],[11],[13],[15],[17,19],[12],[14],[16],[18,20],[23],[25],[27],[29],[31],[24],[26],[28],[30],[32]]
o=np.stack([O[:,s].mean(1) for s in src],1); w=np.stack([W[:,s].mean(1) for s in src],1); c=np.stack([conf[:,s].mean(1) for s in src],1)
L=dict(up=.265,fo=.245,ha=.075,th=.402,sh=.392,ah=.055,at=.165,ht=.20,hw=.185,sw=.30,hn=.115)
BN=[]
for q in 'lr':
    f=lambda a:ix[q+a]
    BN+=[(f('S'),f('E'),L['up']),(f('E'),f('W'),L['fo']),(f('W'),f('Ha'),L['ha']),(f('H'),f('K'),L['th']),(f('K'),f('A'),L['sh']),(f('A'),f('He'),L['ah']),(f('A'),f('T'),L['at']),(f('He'),f('T'),L['ht'])]
BN+=[(ix['lH'],ix['rH'],L['hw']),(ix['lS'],ix['rS'],L['sw']),(ix['head'],ix['nose'],L['hn'])]
RAD=np.array([.1,.12,.07,.04,.03,.015,.07,.04,.03,.015,.10,.055,.06,.02,.015,.10,.055,.06,.02,.015])
SREF={0:(297,605),1:(111,556),2:(303,612),3:(99,556),4:(276,580),5:(106,545),6:(278,600)}
JUMPS=[(1518,1531),(1676,1688),(2408,2420),(2889,2908)]
PITCH=np.radians(1)
def fold_prior(X,Wz,a):  # frames 911..941: folded away from camera, seen from behind
    for i in range(909-a,944-a):
        u=min(1,(i+a-908)/7,(944-(i+a))/7); u=u*u*(3-2*u)
        hip=X[i,[ix['lH'],ix['rH']]].mean(0); sh=X[i,[ix['lS'],ix['rS']]].mean(0); hh=np.clip(np.linalg.norm(sh-hip),0,.44); z=-np.sqrt(.45**2-hh**2)
        for q,sg in(('l',-1),('r',1)):
            S0=np.array([sh[0]+sg*.15,sh[1]]); 
            hy=hip[1]-.03; P={'S':(S0,z),'E':(np.array([S0[0]+sg*.08,max(S0[1]-.17,hy+.08)]),z-.14),'W':(np.array([S0[0]-sg*.03,max(S0[1]-.30,hy)]),z-.32),'Ha':(np.array([S0[0]-sg*.05,max(S0[1]-.33,hy-.02)]),z-.39)}
            for k,(xy,zz) in P.items():
                j=ix[q+k]; X[i,j]=(1-u)*X[i,j]+u*xy; Wz[i,j]=(1-u)*Wz[i,j]+u*zz
        for k,xy,zz in(('head',[0,-.10],-.2),('nose',[0,-.19],-.25)):
            j=ix[k]; X[i,j]=(1-u)*X[i,j]+u*(sh+xy); Wz[i,j]=(1-u)*Wz[i,j]+u*(z+zz)
def solve(X0,obsxy,wxy,zrel,wz,lam,iters=60,anch=None,ztr=None,yobs=None):
    """projective least squares. X (T,J,3)."""
    T=len(X0); X=X0.copy(); nv=T*J; idx=lambda t,j:t*J+j
    tt=np.arange(T)
    D2=sp.diags([1.,-2.,1.],[0,1,2],shape=(T-2,T)); S2=(D2.T@D2)
    base=sp.kron(S2,sp.diags(lam[0])); basez=sp.kron(S2,sp.diags(lam[1]))
    a=np.array([b[0] for b in BN]);b=np.array([b[1] for b in BN]);l=np.array([b[2] for b in BN]); E=sp.csr_matrix((np.r_[np.ones(len(a)),-np.ones(len(a))],(np.r_[range(len(a)),range(len(a))],np.r_[a,b])),shape=(len(a),J))
    WB=8.
    H=sp.kron(sp.eye(T),WB*(E.T@E))
    Et=sp.kron(sp.eye(T),E.T).tocsr()
    # z prior on bone vectors + torso/neck links
    links=[(x,y) for x,y,_ in BN]+[(ix['lH'],ix['lS']),(ix['rH'],ix['rS']),(ix['lS'],ix['head']),(ix['rS'],ix['head'])]
    la=np.array([x for x,_ in links]);lb=np.array([y for _,y in links]); F=sp.csr_matrix((np.r_[np.ones(len(la)),-np.ones(len(la))],(np.r_[range(len(la)),range(len(la))],np.r_[la,lb])),shape=(len(la),J)); Ft=sp.kron(sp.eye(T),F.T).tocsr()
    dz=zrel[:,la]-zrel[:,lb]; wl=np.minimum(wz[:,la],wz[:,lb]); FF=sp.kron(sp.eye(T),F); Hz=FF.T@sp.diags(wl.ravel())@FF
    rz=Ft@(wl*dz).ravel()
    pw=1e-2*np.ones(nv); pz=sp.diags(pw)   # weak anchor of z to root track
    zr=(zrel+(0 if ztr is None else ztr[:,None])).ravel()
    AW=np.zeros((T,J)) if anch is None else anch[0]; AT=np.zeros((T,J,3)) if anch is None else anch[1]
    Hx=(H+base+sp.diags(wxy.ravel()+AW.ravel())).tocsc(); Hzz=(H+basez+Hz+pz+sp.diags(AW.ravel())).tocsc()
    fx,fz=splu(Hx),splu(Hzz)
    for it in range(iters):
        V=X[:,a]-X[:,b]; V*= (l/np.maximum(np.linalg.norm(V,axis=2),1e-6))[...,None]
        for k in range(3):
            r=Et@(WB*V[...,k]).ravel()+(AW*AT[...,k]).ravel()
            if k<2: r+=(wxy*obsxy[...,k]).ravel(); X[...,k]=fx.solve(r).reshape(T,J)
            else: r+=rz+pw*zr; X[...,k]=fz.solve(r).reshape(T,J)
    return X
def rot(X,ph):
    Y=X.copy(); Y[...,1]=X[...,1]*np.cos(ph)-X[...,2]*np.sin(ph)*-1*-1 if False else X[...,1]*np.cos(ph)+X[...,2]*np.sin(ph); Y[...,2]=-X[...,1]*np.sin(ph)+X[...,2]*np.cos(ph); return Y
def runs(m):
    e=np.flatnonzero(np.diff(np.r_[0,m.astype(int),0])); return list(zip(e[::2],e[1::2]))
if __name__=='__main__':
    out=np.zeros((N,J,3)); cons=np.zeros((N,J),bool); info={}
    for s,(a,b) in enumerate(zip(CUTS,CUTS[1:])):
        T=b-a; wide=s in(1,3,5); s0,y0=SREF[s]
        low=np.max(o[a:b,:,1],axis=1); fl=G(median_filter(minimum_filter1d(maximum_filter1d(low,21),21),25),12)
        sc=s0*(1+(0 if wide else .0016)*(fl-y0)); sc=G(sc,10)
        xm=683 if wide else np.median(o[a:b,10,0])
        P=np.stack([(o[a:b,:,0]-xm)/sc[:,None],-(o[a:b,:,1]-fl[:,None])/sc[:,None]],2)
        # z (toward camera +) with bone vectors rescaled to true length, chained from pelvis
        w3=w[a:b].copy(); w3[...,1:]*=-1
        z=np.zeros((T,J)); Wd=w3
        def ch(p,q,l):
            v=Wd[:,ix[q]]-Wd[:,ix[p]]; return v[:,2]*np.clip(l/np.maximum(np.linalg.norm(v,axis=1),.03),.6,1.6)
        pel=(Wd[:,ix['lH']]+Wd[:,ix['rH']])/2; che=(Wd[:,ix['lS']]+Wd[:,ix['rS']])/2
        for q in 'lr':
            z[:,ix[q+'H']]=(Wd[:,ix[q+'H']]-pel)[:,2]*1.05; zc=(che-pel)[:,2]; z[:,ix[q+'S']]=zc+(Wd[:,ix[q+'S']]-che)[:,2]*1.05
            for p,r,l in(('S','E',L['up']),('E','W',L['fo']),('W','Ha',L['ha']),('H','K',L['th']),('K','A',L['sh']),('A','He',L['ah']),('A','T',L['at'])): z[:,ix[q+r]]=z[:,ix[q+p]]+ch(q+p,q+r,l)
        z[:,1]=zc+(Wd[:,1]-che)[:,2]; z[:,0]=z[:,1]+ch('head','nose',L['hn'])
        if s==0: fold_prior(P,z,0)
        cc=np.clip(c[a:b],.03,1)
        if s==0:
            cc[911:942]=np.maximum(cc[911:942],.0); cc[911:942,:]=.12; cc[911:942,[ix[k] for k in('lS','rS','lH','rH','lK','rK','lA','rA','lHe','rHe','lT','rT')]]=.6
        # softer 2D trust where frame cost is high
        cc=cc*np.exp(-np.clip(G(cost[a:b],1)-.15,0,.6)*2)[:,None]
        lam=np.full(J,.05); lam[[ix[k] for k in('lH','rH','lS','rS')]]=.15; lam[[ix[k] for k in('lHa','rHa')]]=.05; lam[[ix[k] for k in('lHe','rHe','lT','rT','lA','rA')]]=.1; lam[:2]=.08
        lm=lam*(6 if wide else 1)
        zz=G(z,1.0,axis=0)
        lamz=np.full(J,.35)
        X=solve(np.dstack([P,zz]),P,cc,zz,.25*np.clip(cc,.3,1),(lm,lamz),30)
        Y=rot(X,PITCH)
        # pelvis-relative -> floor
        lowy=(Y[...,1]-RAD).min(1); env=G(lowy,1.5); jm=np.zeros(T)
        for u,v in JUMPS:           # each one confirmed by eye against the floor
            if a<=u<b:
                u-=a;v-=a; ln=np.interp(np.arange(T),[u,v],[lowy[u-2:u+1].mean(),lowy[v:v+3].mean()]); jm[u:v]=np.maximum(0,G(lowy,.6)-ln)[u:v]; env[u:v]=ln[u:v]
        jm=G(jm,.8); jm[jm<.004]=0
        corr=-G(env,1.2); Y[...,1]+=corr[:,None]
        info[s]=dict(jm=jm,lowy=lowy)
        zt=np.clip(G((fl-y0)/ (s0*.15)*.6,15),-.9,.9)*(0 if wide else 1); 
        # travel compression
        px=G(Y[:,[ix['lH'],ix['rH']],0].mean(1),8); mid=(px.max()+px.min())/2; rng=np.ptp(px); k=min(1,5.0/rng); Dx=(k-1)*(px-mid)-mid
        if rng<4: Dx=np.full(T,-mid)
        print('shot',s,'xrange %.2f'%rng,'comp %.2f'%k,'z %.2f..%.2f'%(zt.min(),zt.max()),'jumps',[(int(u+a),int(v+a),round(float(jm[u:v].max()),3)) for u,v in runs(jm>.03)])
        # contacts before compression
        AWt=np.zeros((T,J)); AT=np.zeros((T,J,3)); spd=np.abs(np.gradient(G(Y[...,0],1,axis=0),axis=0))*30; spy=np.abs(np.gradient(G(Y[...,1],1,axis=0),axis=0))*30
        seat=(Y[:,[ix['lH'],ix['rH']],1].mean(1)<.24)
        cand=[ix[k] for k in('lT','rT','lHe','rHe','lK','rK','lH','rH','lHa','rHa')]
        Yx=Y.copy(); Yx[...,0]+=Dx[:,None]; Yx[...,2]+=zt[:,None]
        for j in cand:
            nm=NM[j][1:]; hh=Y[:,j,1]-RAD[j]; th=.055 if nm in('T','He') else .07 if nm=='K' else .05
            vmax=.45 if nm in('T','He') else .35
            if nm=='H': m=seat&(spd[:,j]<.6)
            else:
                on=(hh<th)&(spd[:,j]<vmax)&(spy[:,j]<.5); keep=(hh<th*1.5)&(spd[:,j]<vmax*1.7); m=np.zeros(T,bool)
                for u,v in runs(keep):
                    if on[u:v].sum()>=4: q=np.flatnonzero(on[u:v]); m[u+q[0]:u+q[-1]+1]=True
            if j in(ix['lHa'],ix['rHa']): m&=(Y[:,ix['lS'],1]+Y[:,ix['rS'],1]<1.5)
            m&=jm<.02
            for u,v in runs(m):
                if v-u<4: continue
                # split if anchor drifts >9cm: allow pivot/creep as new contact
                cuts=[u]; ref=np.median(Y[u:min(u+6,v),j,0])
                for t in range(u,v):
                    if abs(Y[t,j,0]-ref)>.09 and t-cuts[-1]>=5 and v-t>=5: cuts.append(t); ref=np.median(Y[t:min(t+6,v),j,0])
                cuts.append(v)
                for u2,v2 in zip(cuts,cuts[1:]):
                    if len(cuts)>2 and v2<v: v2-=2
                    if v2-u2<3: continue
                    AT[u2:v2,j]=np.median(Yx[u2:v2,j],axis=0); AT[u2:v2,j,1]=RAD[j]; AWt[u2:v2,j]=2.
                    if nm=='H': AT[u2:v2,j,1]=np.median(Y[u2:v2,j,1]); AWt[u2:v2,j]=1.
        # second solve in world space
        ob=Yx[...,:2]; zrel=Yx[...,2]
        X2=solve(Yx,ob,np.clip(cc,.25,1),zrel,np.full((T,J),.3),(lm*.4,lamz*.5),40,anch=(AWt,AT),ztr=None)
        out[a:b]=X2; cons[a:b]=AWt>0; info[s]['AT']=AT
    np.savez_compressed('solved.npz',X=out,contact=cons,AT=np.concatenate([info[s]['AT'] for s in range(7)]),jm=np.concatenate([info[s]['jm'] for s in range(7)]))
    print('contact frac any',cons.any(1).mean())
