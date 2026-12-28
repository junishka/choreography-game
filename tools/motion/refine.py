# final.npz -> v2.npz : depth order fixes, C2 smoothing, palms, head roll, stable feet, fingers
from final import *
from palm import build as palms, anatomy, geo
from timing import tau,valid
from scipy.linalg import solveh_banded
CN2=CN+["lThumb","lIndex","lPinky","rThumb","rIndex","rPinky","lEar","rEar"]; c2={k:i for i,k in enumerate(CN2)}
KN=dict(Index=(.030,.079,0),Pinky=(-.030,.071,0),Thumb=(.045,.042,.016))   # x to thumb side, y to knuckles, n out of palm
def pen3(x,w,lam):
    """argmin sum w|y-x|^2 + lam|D3 y|^2 (lam may vary in time)"""
    T=len(x); s=x.shape; X=x.reshape(T,-1); w=np.broadcast_to(w,(T,)).astype(float); lam=np.broadcast_to(lam,(T,)).astype(float); l=lam[1:-2]
    k=np.array([-1,3,-3,1.]); ab=np.zeros((4,T)); ab[3]=w+1e-9
    for p in range(4):
        for q in range(p,4): ab[3-(q-p),q:q+T-3]+=l*k[p]*k[q]
    return solveh_banded(ab,w[:,None]*X).reshape(s)
LF,LS_=1.3,90.
def adapt(x,scale):
    """light smoothing in motion, strong when nearly still"""
    v=np.linalg.norm(np.gradient(G(x,1.5,axis=0),axis=0),axis=-1); v=maximum_filter1d(v,7); s=np.exp(-(G(v,2)/scale)**2)
    return np.exp(np.log(LF)*(1-s)+np.log(LS_)*s)
def spos(x,scale=.006):
    a=np.r_[0,np.linalg.norm(x[2:]-2*x[1:-1]+x[:-2],axis=1),0]; return pen3(x,1/(1+(a/.09)**2),adapt(x,scale))
def sdir(v,scale=.02):
    d=nz(v); a=np.r_[0,np.linalg.norm(d[2:]-2*d[1:-1]+d[:-2],axis=1),0]; return nz(pen3(d,1/(1+(a/.35)**2),adapt(d,scale)))
def rampm(T,runs_,a,k=6):
    m=np.zeros(T)
    for u,v in runs_:
        t=np.arange(a,a+T); r=np.clip(np.minimum(t-(u-k),(v+k)-t)/k,0,1); m=np.maximum(m,r*r*(3-2*r))
    return m
# image says: hand hidden behind the torso (checked by eye)
BEH={'l':[(1346,1357),(1486,1491),(2655,2669),(2700,2725),(2734,2750)],'r':[(1190,1197),(2638,2648)]}
FRONT={'l':[(2638,2649)],'r':[]}   # hand visible on her back
LEGSW=[(2630,2643)]   # left shin in front of right
def kneefix(Y):
    fr=nz(np.cross(Y[:,cx['lHip']]-Y[:,cx['rHip']],Y[:,cx['chest']]-Y[:,cx['pelvis']])); out={}
    for q in 'lr':
        h,k,a=[Y[:,cx[q+z]] for z in('Hip','Knee','Ankle')]; ax=nz(a-h); r=k-h; r=r-(r*ax).sum(1,keepdims=True)*ax; R=np.linalg.norm(r,axis=1); rn_=nz(r); fp=fr-(fr*ax).sum(1,keepdims=True)*ax; fm=np.linalg.norm(fp,axis=1); fp=nz(fp)
        c=np.clip((rn_*fp).sum(1),-1,1); an=np.arccos(c); lim=np.radians(95); need=np.maximum(0,an-lim)*np.clip((fm-.3)/.3,0,1)*np.clip((R-.05)/.05,0,1); need=G(maximum_filter1d(need,5),3); need=np.minimum(need,np.maximum(an-.05,0)) 
        s=np.sign((np.cross(rn_,fp)*ax).sum(1)); th=(need*s)[:,None]; k2=h+(k-h-r)+r*np.cos(th)+np.cross(ax,r)*np.sin(th); Y[:,cx[q+'Knee']]=k2; out[q]=need
    return out
def armback(Y,a):
    T=len(Y)
    for q,RN,sg in(('l',BEH['l'],1),('r',BEH['r'],1),('l',FRONT['l'],-1)):
        w=rampm(T,RN,a)[:,None]
        if w.max()==0: continue
        pe,ch=Y[:,cx['pelvis']],Y[:,cx['chest']]; lat=Y[:,cx['lShoulder']]-Y[:,cx['rShoulder']]
        S_,E_,W_,H_=[Y[:,cx[q+z]].copy() for z in('Shoulder','Elbow','Wrist','Hand')]
        U=ch-pe; M=np.stack([U[:,:2],lat[:,:2]],2); det=np.linalg.det(M); det=np.where(abs(det)<.02,.02*np.sign(det+1e-9),det); r=W_[:,:2]-pe[:,:2]; aa=np.clip((r[:,0]*M[:,1,1]-r[:,1]*M[:,0,1])/det,0,1); bb=np.clip((M[:,0,0]*r[:,1]-M[:,1,0]*r[:,0])/det,-.5,.5)
        zt=pe[:,2]+aa*U[:,2]+bb*lat[:,2]-.15*sg; W2=W_.copy(); W2[:,2]=np.minimum(W_[:,2]*sg,zt*sg)*sg; pole=E_-(S_+W_)/2; pole=nz(pole)*.6; pole[:,2]-=.5*sg; m,e=twobone(S_,W2,L['up'],L['fo'],pole); hd=(H_-W_).copy(); hd[:,2]=-sg*np.abs(hd[:,2])*.3; hd=nz(hd)*L['ha']
        # blend as directions so lengths hold
        f=lambda A_,B_,l:nz(nz(A_)*(1-w)+nz(B_)*w)*l
        e2=S_+f(E_-S_,m-S_,L['up']); w2=e2+f(W_-E_,e-m,L['fo']); Y[:,cx[q+'Elbow']]=e2;Y[:,cx[q+'Wrist']]=w2;Y[:,cx[q+'Hand']]=w2+f(H_-W_,hd,L['ha'])
def legx(Y,sgn=None):
    """per frame: closest crossing of leg segments in the picture, dz=left-right there"""
    T=len(Y); dz=np.full(T,np.nan)
    j=lambda k:Y[:,cx[k]]
    for a0,a1 in(('Hip','Knee'),('Knee','Ankle')):
        for b0,b1 in(('Hip','Knee'),('Knee','Ankle')):
            A,u=j('l'+a0),j('l'+a1)-j('l'+a0); B,v=j('r'+b0),j('r'+b1)-j('r'+b0); den=u[:,0]*v[:,1]-u[:,1]*v[:,0]; den=np.where(abs(den)<1e-3,np.nan,den); w=B-A; t=(w[:,0]*v[:,1]-w[:,1]*v[:,0])/den; s=(w[:,0]*u[:,1]-w[:,1]*u[:,0])/den
            ok=(t>.2)&(t<.98)&(s>.2)&(s<.98); d=(A+u*t[:,None]-B-v*s[:,None])[:,2]; dz=np.where(ok&~(np.abs(dz)<np.abs(d)),d,dz)
    return dz
def seg(a,b,Y0,con,M,W,cur):
    T=b-a; Y=Y0[a:b].copy(); con=con[a:b]; Z=np.zeros((T,32,3)); g=lambda k:Y[:,cx[k]]
    con_ft={q:(con[:,ix[q+'T']]|con[:,ix[q+'He']]) for q in 'lr'}
    armback(Y,a)
    # legs that cross in the picture must not run through each other
    ADD=np.zeros(T)
    for _ in range(3):
        dz=legx(Y); w_=np.clip((Y[:,0,1]-.35)/.15,0,1); sg=np.sign(np.nan_to_num(dz)); m=rampm(T,LEGSW,a,5); sg=np.where(m>.5,1,sg); need=np.where(np.isfinite(dz),np.maximum(0,.095-sg*np.nan_to_num(dz)),0)*sg*w_; need=np.clip(need,-.2,.2)
        pk=maximum_filter1d(need,19)+minimum_filter1d(need,19); add=G(pk,7); ADD=ADD+add
        for q,s in(('l',.5),('r',-.5)):
            at=g(q+'Ankle').copy(); at[:,2]+=add*s; act=np.abs(add)>1e-4; pole=g(q+'Knee')-(g(q+'Hip')+g(q+'Ankle'))/2; pole[:,2]+=0; pole=nz(pole)*.2; pole[:,2]+=add*s; mm,ee=twobone(g(q+'Hip'),at,L['th'],L['sh'],pole); sh=ee-g(q+'Ankle')
            Y[act,cx[q+'Knee']]=mm[act]; 
            for k in('Ankle','Heel','Toe'): Y[act,cx[q+k]]+=sh[act]
    # --- smoothing: root as position, trunk as directions
    pel=spos(g('pelvis')); Z[:,0]=pel
    hd=sdir(g('lHip')-g('rHip')); sd=sdir(g('lShoulder')-g('rShoulder')); hw=L['hw']/2;sw_=L['sw']/2
    sp_=pel+sdir(g('spine')-g('pelvis'))*LS; ch=sp_+sdir(g('chest')-g('spine'))*LS; nk=ch+sdir(g('neck')-g('chest'))*.14; hh=nk+sdir(g('head')-g('neck'))*.09
    P=lambda k,v:Z.__setitem__((slice(None),c2[k]),v)
    P('spine',sp_);P('chest',ch);P('neck',nk);P('head',hh); P('lHip',pel+hd*hw);P('rHip',pel-hd*hw);P('lShoulder',ch+sd*sw_);P('rShoulder',ch-sd*sw_)
    # head frame: nose direction + ear line
    WE=np.load('obs.npz'); E3=(WE['W'][a:b,7]-WE['W'][a:b,8])*[1,-1,-1]; lc=WE['lowc'][a:b]; nf=nz(g('nose')-g('head')); ear=nz(E3); up=nz(g('head')-g('neck')); el=nz(np.cross(up,nf)); wn=np.linalg.norm(np.cross(up,nf),axis=1); trust=(np.linalg.norm(E3,axis=1)>.09)*(1-lc); 
    ag=(ear*el).sum(1); mix=np.where((ag>.2)|(wn<.35),1.,.0)*trust; lt=nz(ear*mix[:,None]+el*(1.02-mix[:,None])*.6); lt=nz(lt-(lt*nf).sum(1,keepdims=True)*nf); R=np.concatenate([nf,lt],1); a2=np.r_[0,np.linalg.norm(R[2:]-2*R[1:-1]+R[:-2],axis=1),0]; R=pen3(R,1/(1+(a2/.3)**2),adapt(R,.03)*1.6); nf=nz(R[:,:3]); lt=R[:,3:]; lt=nz(lt-(lt*nf).sum(1,keepdims=True)*nf)
    P('nose',hh+nf*L['hn']); P('lEar',hh+lt*.074); P('rEar',hh-lt*.074)
    info={'add':ADD}
    for si,q in enumerate('lr'):
        # legs: ankle position (planted stays planted), knee by IK with a smoothed swivel, rigid foot frame
        h=Z[:,c2[q+'Hip']]; an=g(q+'Ankle'); t=nz(g(q+'Toe')-g(q+'Heel')); c0=g(q+'Heel')+t*FA; n=nz(an-c0); 
        kv=g(q+'Knee')-(g(q+'Hip')+an)/2; bend=np.linalg.norm(kv-(kv*nz(an-g(q+'Hip'))).sum(1,keepdims=True)*nz(an-g(q+'Hip')),axis=1)
        kc=con[:,ix[q+'K']].astype(float)
        # knee: keep its place in the picture; if it bends the wrong way in depth, change only its depth. straight legs follow the toes
        axl=nz(an-g(q+'Hip')); fr0=nz(np.cross(g('lHip')-g('rHip'),g('spine')-g('pelvis'))); fr0=sdir(nz(fr0+.5*nz(np.cross(g('lShoulder')-g('rShoulder'),g('chest')-g('pelvis')))),.03)
        k0=kv-(kv*axl).sum(1,keepdims=True)*axl; de=np.minimum(0,(k0*fr0).sum(1)); dz=-de*fr0[:,2]/(fr0[:,2]**2+.12); lim=2*np.abs(k0[:,2]); dz=np.where(dz*k0[:,2]<0,np.clip(dz,-lim,lim),0); k0=k0.copy(); k0[:,2]+=G(dz,1.5); k0=k0-(k0*axl).sum(1,keepdims=True)*axl
        tp=t-(t*axl).sum(1,keepdims=True)*axl; tp=tp-np.minimum(0,(tp*fr0).sum(1,keepdims=True))*fr0; bw=np.clip((bend-.025)/.05,0,1)**2
        pt=nz(k0)*bw[:,None]+tp*(1-bw[:,None])*.35; pw_=.03+bw*(1+20*kc); po=nz(k0+1e-7)*bw[:,None]+nz(tp+1e-6)*(1-bw[:,None]); 
        po=pen3(po,pw_,adapt(kv*2,.012)*1.2)
        for _ in range(3):
            po=nz(po); a2=np.r_[0,np.linalg.norm(po[2:]-2*po[1:-1]+po[:-2],axis=1),0]; hot=G(maximum_filter1d(np.clip((a2-.35)/.4,0,1),5),1.5); po=pen3(po,1.,.05+12*hot)
        def polef(ax_): return po
        F_=np.concatenate([t,n],1); a2=np.r_[0,np.linalg.norm(F_[2:]-2*F_[1:-1]+F_[:-2],axis=1),0]; F_=pen3(F_,1/(1+(a2/.25)**2),adapt(F_,.03)*2.2); t2=nz(F_[:,:3]); n2=F_[:,3:]; n2=nz(n2-(n2*t2).sum(1,keepdims=True)*t2)
        ftc=con_ft[q]; ct=con[:,ix[q+'T']]&~con[:,ix[q+'He']]
        toe=spos(g(q+'Toe')); anS=spos(an); wt=G(maximum_filter1d(con[:,ix[q+'T']].astype(float),3),2)[:,None]; tgt=(toe-t2*(L['ht']-FA)+n2*FH)*wt+anS*(1-wt)
        tc,hc_=con[:,ix[q+'T']],con[:,ix[q+'He']]
        def anchor(tgt):
            dt=g(q+'Toe')-(tgt+t2*(L['ht']-FA)-n2*FH); dh=g(q+'Heel')-(tgt-t2*FA-n2*FH); d=np.where(tc[:,None],dt,np.where(hc_[:,None],dh,0)); return tgt+pen3(d,np.where(tc|hc_,3000.,.02),1.)
        tgt=anchor(tgt)
        for _ in range(2): lo=np.maximum(.015-(tgt-t2*FA-n2*FH)[:,1],.010-(tgt+t2*(L['ht']-FA)-n2*FH)[:,1]); tgt[:,1]+=np.maximum(0,G(np.maximum(0,maximum_filter1d(lo,3)),1)) if lo.max()>0 else 0
        info[q+'tgt']=tgt; mk,ek=twobone(h,tgt,L['th'],L['sh'],polef(nz(tgt-h))); 
        lo=np.maximum(np.maximum(.004-(ek-t2*FA-n2*FH)[:,1],.004-(ek+t2*(L['ht']-FA)-n2*FH)[:,1]),0); info[q+'lift']=lo
        P(q+'Knee',mk);P(q+'Ankle',ek);P(q+'Heel',ek-t2*FA-n2*FH);P(q+'Toe',ek+t2*(L['ht']-FA)-n2*FH)
        # arms
        s=Z[:,c2[q+'Shoulder']]; e=s+sdir(g(q+'Elbow')-g(q+'Shoulder'))*L['up']; w=e+sdir(g(q+'Wrist')-g(q+'Elbow'))*L['fo']
        hc=con[:,ix[q+'Ha']]; wh=G(maximum_filter1d(hc.astype(float),3),1.5)
        wt_=g(q+'Wrist'); wt_=np.where(hc[:,None],wt_,spos(wt_)); m1,e1=twobone(s,wt_*wh[:,None]+w*(1-wh[:,None]),L['up'],L['fo'],e-(s+w)/2); w1=wh[:,None]; e=s+nz(nz(e-s)*(1-w1)+nz(m1-s)*w1)*L['up']; w=e+nz(nz(w-e)*(1-w1)+nz(e1-m1)*w1)*L['fo']
        # palm
        Mh=M[a:b,si].copy(); ww=W[a:b,si].copy(); hy=nz(g(q+'Hand')-g(q+'Wrist'))
        be=rampm(T,BEH[q],a,3); ww=ww*(1-be)
        for r in range(3):        # hand on the floor: flat palm facing down, fingers along the tracked hand
            pass
        yy=nz(hy*[1,.12,1]); dn=np.array([0,-1.,0])-0; nn=nz(dn-(yy*dn).sum(1,keepdims=True)*yy); sgx=np.sign(np.linalg.det(Mh)); xx=np.cross(yy,nn)*np.median(sgx); Mf=np.stack([xx,yy,nn],-1); fdn=nz(w-e)[:,1]; st=(Y[:,0,1]>.26)&(w[:,1]<.17)&(g(q+'Hand')[:,1]<.09)&(fdn<-.55)&(np.linalg.norm(np.gradient(G(g(q+'Wrist'),1,axis=0),axis=0),axis=1)<.03); st=median_filter(st.astype(float),5); info[q+'sup']=st>0
        fw=np.maximum(np.clip(wh,0,1)*np.clip((.13-w[:,1])/.05,0,1)*np.clip((-fdn-.2)/.2,0,1),G(maximum_filter1d(st,3),1.5)); Mh=Mh*(1-fw[:,None,None])+Mf*fw[:,None,None]; ww=np.maximum(ww,fw)
        Mh[...,1]=nz(Mh[...,1]); 
        Ms=Mh.reshape(T,9); x_=pen3(Ms,np.clip(ww,.004,1),6.); 
        def orth(v):
            v=v.reshape(-1,3,3); y=nz(v[...,1]); n_=v[...,2]+0; sx=np.cross(y,v[...,0])*np.median(sgx)*-1; n_=nz(nz(n_)+.6*np.where((sx*n_).sum(1,keepdims=True)>0,1,-1)*nz(sx)); n_=nz(n_-(n_*y).sum(1,keepdims=True)*y); return np.stack([np.cross(y,n_)*np.median(sgx),y,n_],-1)
        Mo=orth(x_)
        # anatomy: wrist cone about the forearm, roll limits; then a second light pass
        u_=nz(e-s);f_=nz(w-e)
        for _ in range(3):
            y=Mo[...,1]; an_=np.arccos(np.clip((y*f_).sum(1),-1,1)); lim=np.radians(72); k_=np.where(an_>lim,(an_-lim)/np.maximum(an_,1e-3),0)[:,None]; ax=nz(np.cross(y,f_)); th=an_[:,None]*k_
            rot=lambda v:v*np.cos(th)+np.cross(ax,v)*np.sin(th)+ax*(ax*v).sum(1,keepdims=True)*(1-np.cos(th)); Mo=np.stack([rot(Mo[...,c]) for c in range(3)],-1)
            Mo=orth(pen3(Mo.reshape(T,9),1.,adapt(Mo.reshape(T,9),.04)*1.5))
        for _ in range(6):     # spread any remaining sudden palm flip over several frames, turning about the hand axis
            y=Mo[...,1]; an=geo(Mo[1:]*np.median(sgx),Mo[:-1]*np.median(sgx)); an=np.r_[0,an]; bad=np.where(an>38)[0]
            if len(bad)==0: break
            for i in bad:
                k=5; i0,i1=max(0,i-1-k),min(T-1,i+k); from scipy.spatial.transform import Rotation as Rn, Slerp
                sg_=np.array([np.sign(np.linalg.det(Mo[i0])),1,1]); r=Rn.from_matrix(np.stack([Mo[i0]*sg_,Mo[i1]*sg_])); u=np.linspace(0,1,i1-i0+1); Mo[i0:i1+1]=Slerp([0,1],r)(u*u*(3-2*u)).as_matrix()*sg_
        # honesty: evidence weight times how closely the exported palm follows the observation
        dn_=np.degrees(np.arccos(np.clip((nz(Mh[...,2])*Mo[...,2]).sum(1),-1,1))); info[q+'hc']=np.clip(ww,0,1)*np.clip(1-(dn_-20)/60,.15,1)
        _,ph=anatomy(Mo,u_,f_,si); info[q+'ph']=ph
        P(q+'Elbow',e);P(q+'Wrist',w)
        for rr in range(2):
            pts={k:w+Mo[...,0]*v[0]+Mo[...,1]*v[1]+Mo[...,2]*v[2] for k,v in KN.items()}; low=np.maximum(0,.010-np.min([p[:,1] for p in pts.values()],0)); 
            if low.max()<1e-4 or rr: break
            low=G(maximum_filter1d(low,5),1.5); w2=w+np.c_[low*0,low,low*0]; m1,e1=twobone(s,w2,L['up'],L['fo'],e-(s+w)/2); act=low>1e-5; e[act]=m1[act]; w[act]=e1[act]; P(q+'Elbow',e);P(q+'Wrist',w)
        for k,p in pts.items(): P(q+k,p)
        P(q+'Hand',(pts['Index']+pts['Pinky'])/2)
    # whole-body lift if anything is still below the floor
    lo=np.maximum(0,.003-Z[...,1].min(1)); Z[...,1]+=G(maximum_filter1d(lo,7),2)[:,None]
    # fingers
    fg=np.full((T,4),255,np.uint8); gg=np.where(valid[a:b])[0]
    for si in(0,1):
        c=cur[a:b,si][gg]; t0=tau[a:b][gg]-a; ok=np.isfinite(c[:,0]); 
        for r0,r1 in runs(ok|False):
            pass
        idx=np.where(ok)[0]
        info['cur%d'%si]=(t0[idx],c[idx])
        if len(idx)<4: continue
        v=np.c_[np.clip((c[idx,0]-30)/170,0,1),np.clip((c[idx,1]-4)/50,0,1)]; med=np.stack([median_filter(v[:,z],5) for z in(0,1)],1); tt=np.arange(T); val=np.stack([np.interp(tt,t0[idx],med[:,z]) for z in(0,1)],1); val=np.clip(pen3(val,1.,25.),0,1)
        near=np.abs(tt[:,None]-t0[idx][None]).min(1) if True else 0; k_=near<=2.5; k_&=np.convolve(k_,np.ones(7),'same')>=5; fg[k_,2*si]=np.round(val[k_,0]*254); fg[k_,2*si+1]=np.round(val[k_,1]*254)
    return Z,fg,info
def main():
    F_=np.load('final.npz'); Y0,con=F_['Y'],F_['con']; M,W,cur,stat=palms(Y0); Z=np.zeros((N,32,3)); fg=np.zeros((N,4),np.uint8); inf=[]
    for a,b in zip(CUTS,CUTS[1:]): Z[a:b],fg[a:b],i_=seg(a,b,Y0,con,M,W,cur); inf.append(i_)
    np.savez_compressed('v2.npz',Z=Z,fg=fg,W=W); return Z,fg,inf,W
def acc(Z):
    a=np.linalg.norm(np.diff(Z,2,axis=0),axis=2)
    for c in CUTS[1:-1]: a[c-2:c]=0
    return a
def dump(p,Z,fg=None,cf=None,names=CN2):
    out=dict(version=2,fps=30,unit='mm',joints=names,frameCount=N,segments=[dict(start=a,end=b) for a,b in zip(CUTS,CUTS[1:])],confidence=base64.b64encode(cf.tobytes()).decode() if cf is not None else '')
    if fg is not None: out['fingers']=base64.b64encode(fg.tobytes()).decode()
    out['data']=base64.b64encode(np.round(Z*1000).astype('<i2').tobytes()).decode(); json.dump(out,open(p,'w'))
if __name__=='__main__':
    Z,fg,inf,W=main(); dump('v2test.json',Z,fg); Y=np.load('final.npz')['Y']; aY,aZ=acc(Y),acc(Z)
    for k in('lWrist','rWrist','lHand','rHand','lToe','rToe','head','lKnee','rKnee'): u,v=aY[:,cx[k]],aZ[:,c2[k]]; print(k,'acc p99/max cm/f2: before',(np.percentile(u,99)*100).round(1),(u.max()*100).round(1),'after',(np.percentile(v,99)*100).round(1),(v.max()*100).round(1))
    print('top after',[(int(i)+1,CN2[aZ[i].argmax()],aZ[i].max().round(2)) for i in np.argsort(-aZ.max(1))[:14]])
    df=np.linalg.norm(Z[:,:24]-Y,axis=2); print('moved cm mean',(df.mean(0)*100).round(1).tolist()); print('min y',Z[...,1].min(1).min(), 'pct',np.percentile(Z[...,1].min(1),[1,50,99]).round(3)); print('fingers known',(fg!=255).mean(0).round(2))
    for a,k in(('lWrist','lHand'),('lWrist','lThumb'),('rKnee','rAnkle'),('head','lEar'),('rShoulder','rElbow'),('rHip','rKnee')): d_=np.linalg.norm(Z[:,c2[a]]-Z[:,c2[k]],axis=1); print(a,k,d_.min().round(4),d_.max().round(4))
