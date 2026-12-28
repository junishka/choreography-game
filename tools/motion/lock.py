# last stage: re-plant every support after refinement. v2.npz (from refine) -> v21.npz
from refine import *
from anat import rn
def spd(Q,j): return np.r_[0,np.linalg.norm(np.diff(Q[:,j][:,[0,2]],axis=0),axis=1)*3000]
def grp(m,key=None,brk=None):
    """runs of m, split where key changes"""
    o=[]
    for u,v in runs(m):
        k=[u]+([t for t in range(u+1,v) if abs(key[t]-key[t-1])>1e-9] if key is not None else [])+[v]; o+=list(zip(k,k[1:]))
    return o
def fill(D,m,lam=1.,out=.02):
    if not m.any(): return np.zeros_like(D)
    return pen3(np.where(m[:,None],D,0),np.where(m,1e5,out),lam)
REACH=float(os.environ.get('REACH','.56'))
HOFF={k:np.array(v) for k,v in KN.items()}
RFOOT=(2675,2719)          # right foot points image-left here; the tracker had its toe on the other foot
RP=([2675,2680,2685,2688,2704,2708,2714,2719],[-.55,-.32,-.25,0,0,-.38,-.6,-.75])
def seg_lock(a,b,Z0,con,AT,Y1,info,cache,E):
    T=b-a; Z=Z0[a:b].copy()+E[:,None]; con=con[a:b]; AT=AT[a:b]; Y1=Y1[a:b]; g=lambda k:Z[:,c2[k]]; seat=con[:,ix['lH']]|con[:,ix['rH']]; rep={}
    rg=rampm(T,[(RFOOT[0],RFOOT[1])],a,4) if a<=RFOOT[0]<b else np.zeros(T)
    # --- root: seat and knees
    shift=np.zeros((T,3)); 
    sg=grp(seat,AT[:,ix['lH'],0])
    D=np.zeros((T,3))
    for u,v in sg:
        w=[t for t in range(u,v)]; D[u:v]=np.median(Z[u:v,0],axis=0)-Z[u:v,0]; D[u:v,1]=0
    if seat.any(): Z+=fill(D,seat,4.)[:,None]
    kt={}
    for q in 'lr':
        m=con[:,ix[q+'K']]&~seat; m&=~((np.arange(a,b)>=1098)&(np.arange(a,b)<=1103)&(q=='l'));   # knee is travelling there, not bearing weight
        tg=np.zeros((T,3))
        for u,v in grp(m,AT[:,ix[q+'K'],0]): tg[u:v]=np.median(Z[u:v,c2[q+'Knee']],axis=0); tg[u:v,1]=.05
        kt[q]=(m,tg)
    anyk=kt['l'][0]|kt['r'][0]
    if anyk.any():
        for _ in range(25):
            D=np.zeros((T,3)); c=np.zeros(T)
            for q in 'lr':
                m,tg=kt[q]; v=tg-g(q+'Hip'); r=v-nz(v)*L['th']; D[m]+=r[m]; c+=m
            D/=np.maximum(c,1)[:,None]; Z+=fill(D,anyk,2.)[:,None]
    # --- legs
    for q in 'lr':
        tc=con[:,ix[q+'T']]&~seat; hc=con[:,ix[q+'He']]&~seat; h=g(q+'Hip'); an=g(q+'Ankle').copy(); toe=g(q+'Toe').copy(); hl=g(q+'Heel').copy(); t2=nz(toe-hl); n2=nz(an-(hl+t2*FA)); kn=g(q+'Knee').copy()
        y1=lambda k:Y1[:,cx[q+k]]; t1=nz(y1('Toe')-y1('Heel')); both=tc&hc
        T_toe,T_heel=y1('Toe').copy(),y1('Heel').copy()
        if q=='r' and rg.max()>0:
            i=np.arange(a,b); ty=np.interp(i,*RP); hd=np.array([-.97,0,.24]); tn=np.stack([hd[0]*np.sqrt(1-ty**2),ty,hd[2]*np.sqrt(1-ty**2)],1); w=rg[:,None]
            # turn through the front (toes sweep toward the audience), not through the ankle
            az0=np.unwrap(np.arctan2(t2[:,2],t2[:,0])); az1=np.arctan2(hd[2],hd[0]); az0=az0+2*np.pi*np.round((az1-az0)/2/np.pi*0); e0=np.arcsin(np.clip(t2[:,1],-1,1)); az=az0+rg*((az1-az0+np.pi)%(2*np.pi)-np.pi); e=e0*(1-rg)+np.arcsin(ty)*rg; az=G(az,1.); e=G(e,1.)
            t2=np.stack([np.cos(e)*np.cos(az),np.sin(e),np.cos(e)*np.sin(az)],1); n2=nz(np.array([0,1.,0])-t2*t2[:,1:2]) *rg[:,None]+n2*(1-rg[:,None]); n2=nz(n2-(n2*t2).sum(1,keepdims=True)*t2)
            inn=rg>0; tc=tc&~inn; hc=hc&~inn; u,v=2677-a,2718-a; pt=np.median((an+t2*(L['ht']-FA)-n2*FH)[u+8:v-12],axis=0); pt[1]=.012; tc[u:v+1]=True; T_toe[u:v+1]=pt; both=tc&hc
        run=tc|hc
        # foot direction: exactly the planted one while the whole sole is down
        bt=both.copy(); rs=runs(bt)
        for (u0,v0),(u1,v1_) in zip(rs,rs[1:]):   # a pivot on the ball of the foot needs time: free the heel longer when the two sole directions differ
            an_=np.degrees(np.arccos(np.clip(t1[v0-1]@t1[u1],-1,1))); need=int(np.clip(an_/6,0,12)); gap=u1-v0
            if need>gap: k=(need-gap+1)//2; bt[max(u0+1,v0-k):v0]=False; bt[u1:min(v1_-1,u1+k)]=False
        w,_=ramp(bt,8); t2=nz(t2+fill(t1-t2,bt)); up=np.array([0,1.,0])[None]; n2=nz(n2*(1-w[:,None])+up*w[:,None]); n2=nz(n2-(n2*t2).sum(1,keepdims=True)*t2)
        cur_t=an+t2*(L['ht']-FA)-n2*FH; cur_h=an-t2*FA-n2*FH; off=np.zeros((T,3)); add=np.abs(info['add'])
        for u,v in runs(run):
            hot=1; d=np.where(tc[u:v,None],cur_t[u:v]-T_toe[u:v],cur_h[u:v]-T_heel[u:v]); s=slice(u,v); wt=np.maximum(add[u:v],.003); od=np.argsort(d[:,2]); cw=np.cumsum(wt[od]); zz=d[od[np.searchsorted(cw,cw[-1]/2)],2]; off[s]=[np.median(d[:,0]),0,zz]
        Tt=np.where(tc[:,None],T_toe-t2*(L['ht']-FA)+n2*FH,T_heel+t2*FA+n2*FH)+off
        Tt=cache.setdefault(q+'Tt',Tt); tgt=an+fill(Tt-an,run)
        for _ in range(3):
            lo=np.maximum(.010-(tgt-t2*FA-n2*FH)[:,1],.010-(tgt+t2*(L['ht']-FA)-n2*FH)[:,1]); lo=np.where(run,0,np.maximum(lo,0)); 
            if lo.max()<1e-4: break
            tgt[:,1]+=np.where(run,0,np.maximum(lo,G(maximum_filter1d(lo,3),1)))
        km,ktg=kt[q]; mk,ek=twobone(h,tgt,L['th'],L['sh'],kn-(h+an)/2)
        if km.any():
            w,ne=ramp(km,5); w=w[:,None]; k1=h+nz(ktg[ne]-h)*L['th']; mk=h+nz(nz(mk-h)*(1-w)+nz(k1-h)*w)*L['th']; ek=mk+nz(tgt-mk)*L['sh']
        for _ in range(4):
            lo=np.maximum(.006-(ek-t2*FA-n2*FH)[:,1],.006-(ek+t2*(L['ht']-FA)-n2*FH)[:,1]); lo=np.where(run|km,0,np.maximum(lo,0))
            if lo.max()<1e-4: break
            lo=np.where(run|km,0,np.maximum(lo,G(maximum_filter1d(lo,3),1))); m2,e2=twobone(h,ek+np.c_[lo*0,lo,lo*0],L['th'],L['sh'],mk-(h+ek)/2); ac=(lo>1e-5)[:,None]; mk=np.where(ac,m2,mk); ek=np.where(ac,e2,ek)
        ty=t2[:,1].copy(); hy=(ek-t2*FA-n2*FH)[:,1]; toy=(ek+t2*(L['ht']-FA)-n2*FH)[:,1]; ho=run&(toy<.006)&~tc; to=run&(hy<.006)&tc
        if (ho|to).any():   # one end of the sole is planted: level the other end instead of pushing it through the floor
            w=G(maximum_filter1d((ho|to).astype(float),5),1.)[:,None]; w=np.where((ho|to)[:,None],1,w); pt=np.where(tc[:,None],ek+t2*(L['ht']-FA)-n2*FH,ek-t2*FA-n2*FH); tl=nz(t2*[1,0,1]); t2=nz(t2*(1-w)+tl*w); n2=nz(n2*(1-w)+up*w); n2=nz(n2-(n2*t2).sum(1,keepdims=True)*t2)
            e3=np.where(tc[:,None],pt-t2*(L['ht']-FA)+n2*FH,pt+t2*FA+n2*FH); m3,e3=twobone(h,e3,L['th'],L['sh'],mk-(h+ek)/2); ac=w>1e-4; mk=np.where(ac,m3,mk); ek=np.where(ac,e3,ek)
        # rigid foot carried by the reached ankle
        rep[q+'miss']=np.linalg.norm(ek-tgt,axis=1)*run; rep[q+'fres']=(tgt-ek)*run[:,None]
        for k,p in(('Knee',mk),('Ankle',ek),('Heel',ek-t2*FA-n2*FH),('Toe',ek+t2*(L['ht']-FA)-n2*FH)): Z[:,c2[q+k]]=p
        rep[q+'foot']=run
    # --- hands
    for q in 'lr':
        m=(con[:,ix[q+'Ha']]|info[q+'sup'])&~seat; 
        for u,v in runs(~m):       # tiny gaps
            if 0<u and v<T and v-u<=2: m[u:v]=True
        for u,v in runs(m):
            if v-u<4: m[u:v]=False
        w0=g(q+'Wrist').copy(); y=nz(g(q+'Hand')-w0); x=nz(g(q+'Index')-g(q+'Pinky')); x=nz(x-(x*y).sum(1,keepdims=True)*y); n=np.cross(x,y); sg=np.sign(((g(q+'Thumb')-w0)*n).sum(1).mean()); 
        s,e=g(q+'Shoulder'),g(q+'Elbow').copy(); wt=w0.copy(); yy,xx=y.copy(),x.copy(); rep[q+'hand']=m
        if m.any():
            YF=np.zeros((T,3));XF=np.zeros((T,3));W_=np.zeros((T,3)); mm=np.zeros(T,bool)
            for u,v in runs(m):
                c=slice(u,v); cut=[u,v]
                hy=np.median(y[c],axis=0)*[1,0,1]; hy=nz(hy)*[1,1,1]+[0,-.10,0]; hy=nz(hy); nn=np.array([0,-1.,0]); nn=nz(nn-(nn@hy)*hy); xf=np.cross(hy,nn)*sg; xf=xf*np.sign((np.median(x[c],axis=0)*xf).sum()+1e-9)
                # choose the plant so the arm can reach it in every frame
                hp=np.median(g(q+'Hand')[c],axis=0); hp[1]=.024; wp=hp-hy*L['ha']
                for _ in range(200):
                    d=wp-s[c]; r=np.linalg.norm(d,axis=1); i=r.argmax()
                    if r[i]<REACH: break
                    wp=wp-nz(d[i]*[1,0,1])*.004
                W_[c]=wp;YF[c]=hy;XF[c]=xf
            W_,YF,XF=cache.setdefault(q+'W',(W_,YF,XF)); w,ne=ramp(m,6); w=w[:,None]; yy=nz(y*(1-w)+YF[ne]*w); xx=nz(x*(1-w)+XF[ne]*w); xx=nz(xx-(xx*yy).sum(1,keepdims=True)*yy); wt=w0+fill(W_-w0,m,1.)
            mk,ek=twobone(s,wt,L['up'],L['fo'],e-(s+w0)/2); act=(w[:,0]>0)|(np.linalg.norm(wt-w0,axis=1)>2e-4); e=np.where(act[:,None],mk,e); wt=np.where(act[:,None],ek,w0); rep[q+'hmiss']=np.linalg.norm(ek-W_,axis=1)*m; rep[q+'hres']=(W_-ek)*m[:,None]
        nnn=np.cross(xx,yy)*np.sign((np.cross(x,y)*(g(q+'Thumb')-w0)).sum(1).mean())
        P_=lambda k:wt+xx*KN[k][0]+yy*KN[k][1]+nnn*KN[k][2]
        low=np.where(m,0,np.maximum(0,.008-np.min([P_(k)[:,1] for k in KN],axis=0)))
        if low.max()>1e-4: 
            lw=np.where(m,0,np.maximum(low,G(maximum_filter1d(low,3),1))); w3=wt.copy(); w3[:,1]+=lw; mk,ek=twobone(s,w3,L['up'],L['fo'],e-(s+wt)/2); ac=lw>1e-5; e=np.where(ac[:,None],mk,e); wt=np.where(ac[:,None],ek,wt)
        Z[:,c2[q+'Elbow']]=e; Z[:,c2[q+'Wrist']]=wt
        for k in KN: Z[:,c2[q+k]]=P_(k)
        Z[:,c2[q+'Hand']]=(Z[:,c2[q+'Index']]+Z[:,c2[q+'Pinky']])/2
    lo=np.maximum(0,.002-Z[...,1].min(1)); Z[...,1]+=np.maximum(lo,G(maximum_filter1d(lo,5),2))[:,None]
    return Z,rep
def table(Qs,con,AT,sup):
    """contact speed cm/s on v1's own contact frames (same anchor in both frames)"""
    seat=con[:,ix['lH']]|con[:,ix['rH']]; out={}
    for nm,Q in Qs.items():
        r={}
        for lab,js in(('feet',[(q+'T',q+'Toe') for q in 'lr']+[(q+'He',q+'Heel') for q in 'lr']),('knees',[(q+'K',q+'Knee') for q in 'lr']),('seat',[('lH','pelvis')]),('hands',[(q+'Ha',q+'Hand') for q in 'lr'])):
            v=[]
            for k,c in js:
                j=ix[k]; m=con[:,j].copy(); m&=np.r_[False,m[:-1]]; m&=np.r_[False,np.abs(np.diff(AT[:,j,0]))<1e-9]; m[CUTS[1:-1]]=False
                if lab!='seat': m&=~seat
                if k in('rT','rHe'): m[2670:2726]=False      # wrong foot contact in v1, judged separately
                v.append(spd(Q,(cx if Q.shape[1]==24 else c2)[c])[m])
            v=np.concatenate(v); r[lab]=(len(v),v.mean().round(2),np.percentile(v,95).round(1),v.max().round(0),round(float((v>20).mean()*100),1))
        v=np.concatenate([spd(Q,(cx if Q.shape[1]==24 else c2)[q+'Hand'])[sup[q]&np.r_[False,sup[q][:-1]]] for q in 'lr']); r['hands+sup']=(len(v),v.mean().round(2),np.percentile(v,95).round(1),v.max().round(0),round(float((v>20).mean()*100),1)); out[nm]=r
    for g_ in out['v1']: print(g_.ljust(10),{n:out[n][g_] for n in out})
def main_lock():
    Z2,fg,inf,W=main(); F=np.load('final.npz'); con,AT,Y1=F['con'],F['AT'],F['Y']; Z=np.zeros_like(Z2); R=[]
    for s,(a,b) in enumerate(zip(CUTS,CUTS[1:])): 
        cache={}; E=np.zeros((b-a,3))
        for it in range(14):     # let the body give way a little where a planted limb cannot reach its anchor
            Z[a:b],r=seg_lock(a,b,Z2,con,AT,Y1,inf[s],cache,E); res=[r[k] for k in r if k.endswith('res')]; n_=sum((np.linalg.norm(x,axis=1)>5e-4).astype(float) for x in res); 
            if n_.max()==0: break
            d=sum(res)/np.maximum(n_,1)[:,None]; E+=pen3(d,np.where(n_>0,3.,.15),2.); mg=np.linalg.norm(E,axis=1,keepdims=True); E*=np.minimum(1,.07/np.maximum(mg,1e-6))
        r['E']=E; R.append(r)
    np.savez_compressed('v21.npz',Z=Z,fg=fg,W=W); return Z,Z2,Y1,con,AT,R,inf
if __name__=='__main__':
    Z,Z2,Y1,con,AT,R,inf=main_lock(); sup={q:np.concatenate([r[q+'hand'] for r in R]) for q in 'lr'}; table(dict(v1=Y1,v2=Z2,v21=Z),con,AT,sup)
    for k in('lmiss','rmiss'): v=np.concatenate([r[k] for r in R]); print(k,'>1cm',rn(np.where(v>.01)[0]),v.max().round(3))
    for q in 'lr': print(q,'hand supports',rn(np.where(sup[q])[0],1),'max miss',max(float(r.get(q+'hmiss',np.zeros(1)).max()) for r in R).__round__(3))
    e=np.linalg.norm(np.concatenate([r['E'] for r in R]),axis=1); print('body give cm mean',(e.mean()*100).round(2),'p99/max',(np.percentile(e,[99,100])*100).round(1)); i,j=np.unravel_index(Z[...,1].argmin(),Z.shape[:2]); print('give>4cm',[(x,y,round(float(e[x:y+1].max()),2)) for x,y in rn(np.where(e>.04)[0])]); print('lowest',i,CN2[j],'frames<0',(Z[...,1].min(1)<0).sum())
    print('min y',Z[...,1].min().round(4)); df=np.linalg.norm(Z-Z2,axis=2); print('moved from v2 mean cm',{CN2[i]:(df[:,i].mean()*100).round(2) for i in range(32) if df[:,i].mean()>.001},'max',[(CN2[i],int(df[:,i].argmax()),df[:,i].max().round(2)) for i in np.argsort(-df.max(0))[:8]])
    chg=np.zeros(N,bool)
    for k in CJ: c=con[:,ix[k]]; chg[1:]|=c[1:]!=c[:-1]
    nb=maximum_filter1d(chg.astype(float),7)>0
    for n_,Q in(('v1',Y1),('v2',Z2),('v2.1',Z)):
        A=acc(Q)*100; idx=[(cx if Q.shape[1]==24 else c2)[k] for k in('lToe','rToe','lHeel','rHeel','lKnee','rKnee','lHand','rHand')]; m=nb[1:-1]; print(n_,'acc near support changes p99/max',np.percentile(A[m][:,idx].max(1),99).round(1),A[m][:,idx].max().round(1),'all: hand',np.percentile(A[:,idx[6:]].max(1),[99,100]).round(1),'toe',np.percentile(A[:,idx[:2]].max(1),[99,100]).round(1),'knee',np.percentile(A[:,idx[4:6]].max(1),[99,100]).round(1),'pelvis',A[:,0].max().round(1)); t=np.argsort(-A[:,idx].max(1))[:8]; print('   top',[(int(i)+1,CN2[c2[['lToe','rToe','lHeel','rHeel','lKnee','rKnee','lHand','rHand'][A[i,idx].argmax()]]],A[i,idx].max().round(0)) for i in t])
