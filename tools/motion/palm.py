# palm orientation per hand: candidates -> Viterbi -> palm.npz (M: N,2,3,3 columns x(to thumb side) y(wrist->knuckles) n(out of palm); w evidence weight; curl/spread)
from timing import *
from final import cx,nz,G,CN
from solve import SREF
def frame(w,i_,p_,side):
    y=nz((i_+p_)/2-w); n=np.cross(i_-w,p_-w)*(1 if side else -1); n=nz(n-(n*y).sum(-1,keepdims=True)*y); x=np.cross(y,n)*1.; 
    s=np.sign(((i_-p_)*x).sum(-1,keepdims=True)); x=x*np.where(s==0,1,s); return np.stack([x,y,n],-1)
def geo(A,B): return np.degrees(np.arccos(np.clip((np.einsum('...ij,...ij->...',A,B)-1)/2,-1,1)))
def anatomy(M,u,f,side):
    """soft cost (deg-based) of palm frame(s) M given upper arm u and forearm f"""
    y,x,n=M[...,1],M[...,0],M[...,2]; fl=np.degrees(np.arctan2(np.abs((y*n*0).sum(-1))+np.linalg.norm(np.cross(y,f),axis=-1),(y*f).sum(-1)))
    dev=np.degrees(np.arcsin(np.clip((f*x).sum(-1),-1,1))); c=np.maximum(0,fl-55)/25+np.maximum(0,np.abs(dev)-22)/15
    sb=np.linalg.norm(np.cross(u,f),axis=-1); s=nz(-(u-(u*f).sum(-1,keepdims=True)*f)); m=np.cross(u,f)*(-1 if side else 1); m=nz(m); nn=nz(n-(n*f).sum(-1,keepdims=True)*f)
    ph=np.degrees(np.arctan2((nn*m).sum(-1),(nn*s).sum(-1))); lo,hi=-20,180; ex=np.where((ph>=lo),0,np.minimum(lo-ph,360-hi+ph)); return c+ex/30*np.clip((sb-.2)/.4,0,1),ph
def build(Y):
    P=np.load('fused.npz'); PI,PW=P['img'][...,:2].copy(),P['wld'].copy(); pv=P['vis']; A=np.load('camera.npz')['A']
    sw=np.arange(1571,1593); 
    ppm=np.zeros(n); 
    for s,(a,b) in enumerate(zip(CUTS,CUTS[1:])): ppm[a:b]=SREF[s][0]/A[a:b,0,0]
    H=[np.load(f'h_{k}.npz') for k in 'abc']; HI=np.stack([h['img'] for h in H],2); HW=np.stack([h['wld'] for h in H],2); HL=np.stack([h['left'] for h in H],2); HS=np.stack([h['score'] for h in H],2)   # n,2,3,...
    HI[sw]=HI[sw][:,::-1];HW[sw]=HW[sw][:,::-1];HL[sw]=HL[sw][:,::-1];HS[sw]=HS[sw][:,::-1]
    for a in(11,13,15,17,19,21): PI[np.ix_(sw,[a,a+1])]=PI[np.ix_(sw,[a+1,a])];PW[np.ix_(sw,[a,a+1])]=PW[np.ix_(sw,[a+1,a])]
    F3=np.array([1,-1,-1.]); ti=np.clip(np.round(tau).astype(int),0,n-1)
    for a,b in zip(CUTS,CUTS[1:]): ti[a:b]=np.clip(ti[a:b],a,b-1)
    Mo=np.zeros((n,2,3,3)); Wo=np.zeros((n,2)); cur=np.full((n,2,3),np.nan); stat=np.zeros((n,2),int); DB={}
    for side in(0,1):
        q='lr'[side]; j=lambda k:Y[ti][:,cx[q+k]]; u=nz(j('Elbow')-j('Shoulder')); f=nz(j('Wrist')-j('Elbow')); hd=nz(j('Hand')-j('Wrist'))
        own=PI[:,15+side]; oth=PI[:,16-side]; hi=HI[:,side]; wr=hi[:,:,0]
        okp=np.isfinite(wr[...,0]); e=np.linalg.norm(np.nan_to_num(wr)-own[:,None],axis=-1)/ppm[:,None]; e2=np.linalg.norm(np.nan_to_num(wr)-oth[:,None],axis=-1)/ppm[:,None]
        sz=np.linalg.norm(hi[:,:,[5,17]].mean(2)-hi[:,:,0],axis=-1)/ppm[:,None]; okp&=(e<.10)&(e<e2+.02)&(np.nan_to_num(sz)<.13)
        # other side found the same hand? keep only where nearer
        ho=HI[:,1-side]; same=np.linalg.norm(np.nan_to_num(ho[:,:,:].mean(2),nan=1e6)-np.nan_to_num(hi.mean(2),nan=-1e6),axis=-1)/ppm[:,None]<.05; eo=np.linalg.norm(np.nan_to_num(ho[:,:,0],nan=1e6)-oth[:,None],axis=-1)/ppm[:,None]; okp&=~(same&(eo<e))
        C=[];U=[]
        ctr=hi[:,:,[0,5,17]]; 
        for k in range(3):
            w3=HW[:,side,k]*F3; ag=np.zeros(n)
            for k2 in range(3):
                if k2!=k: ag+=(okp[:,k2]&(np.nan_to_num(np.linalg.norm(ctr[:,k]-ctr[:,k2],axis=-1).mean(1),nan=99)<.022*ppm+1.0))
            hand_p=HL[:,side,k] if side==0 else 1-HL[:,side,k]; bad=~okp[:,k]
            base=.9-.35*ag+.6*e[:,k]/.1*.5+np.where(bad,50,0)
            w3=np.nan_to_num(w3); w3m=w3*[1,1,-1]; M=frame(w3[:,0],w3[:,5],w3[:,17],side); Mm=frame(w3m[:,0],w3m[:,5],w3m[:,17],side)
            C+=[M,Mm,M*[-1,1,-1],Mm*[-1,1,-1]]; U+=[base+.5*(1-hand_p),base+.5*hand_p+.35,base+1.1,base+1.4]
        w3=PW*F3; M=frame(w3[:,15+side],w3[:,19+side],w3[:,17+side],side); pc=2.1+.8*(1-pv[:,15+side]); C+=[M,M*[-1,1,-1]];U+=[pc,pc+.9]
        # rest pose from anatomy only: hand in line, half pronated
        m=nz(np.cross(u,f)*(-1 if side else 1)); y=nz(f+.4*hd); nn=nz(m-(m*y).sum(1,keepdims=True)*y); x=np.cross(y,nn)*(1 if side else -1); s0=M; 
        ref=M; sg=np.sign(np.linalg.det(M))[:,None]; x=np.cross(y,nn)*sg; C.append(np.stack([x,y,nn],-1)); U.append(np.full(n,3.2))
        C=np.stack(C,1); U=np.stack(U,1); K=C.shape[1]; an,_=anatomy(C,u[:,None],f[:,None],side)
        # hand direction in the picture should follow the tracked knuckles
        d2=nz(PI[:,[17+side,19+side]].mean(1)-own)*[1,-1]; c2=nz(C[...,:2,1]); un=U+1.0*np.minimum(an,4)+.35*(1-(c2*d2[:,None]).sum(-1))
        for a,b in zip(CUTS,CUTS[1:]):
            g=np.where(valid[a:b])[0]+a; D=un[g[0]].copy(); B=np.zeros((len(g),K),int)
            for t in range(1,len(g)):
                tr=geo(C[g[t-1]][:,None],C[g[t]][None]); tr=np.minimum(tr/40,3.2)*1.0/max(1,(g[t]-g[t-1])*.7); T_=D[:,None]+tr; B[t]=T_.argmin(0); D=T_.min(0)+un[g[t]]
            k=D.argmin(); ks=np.zeros(len(g),int)
            for t in range(len(g)-1,-1,-1): ks[t]=k; k=B[t,k]
            Mg=C[g,ks]; ug=un[g,ks]; wg=np.exp(-np.clip(ug-.3,0,5)*.9); wg=np.where(ks>=14,.03,wg); stat[g,side]=ks
            nb=[i for i in range(len(g))]; 
            # isolated outliers vs local mean rotation
            for _ in range(2):
                S_=G((Mg*wg[:,None,None]),1.6,axis=0); uu,ss,vv=np.linalg.svd(S_); sg=np.linalg.det(Mg); R=uu@vv; dg=geo(np.sign(sg)[:,None,None]*R,Mg*np.sign(sg)[:,None,None]); wg=wg*np.where(dg>60,.15,np.where(dg>35,.5,1))
            tt=np.clip(np.arange(a,b),tau[g][0],tau[g][-1]); 
            Mo[a:b,side]=np.stack([np.interp(tt,tau[g],Mg.reshape(-1,9)[:,z]) for z in range(9)],1).reshape(-1,3,3); Wo[a:b,side]=np.interp(tt,tau[g],wg)
            # fingers: median over passes that agree with each other on all 21 points
            cs=np.full((len(g),3),np.nan)
            for ii,i in enumerate(g):
                ps=[k for k in range(3) if okp[i,k]]; 
                if len(ps)<2: continue
                pd=[(np.linalg.norm(hi[i,p1]-hi[i,p2],axis=1).mean()/ppm[i],p1,p2) for x1,p1 in enumerate(ps) for p2 in ps[x1+1:]]; dm,p1,p2=min(pd)
                if dm>.014 or ks[ii]>=12: continue
                rs=[]
                for p in(p1,p2):
                    w=HW[i,side,p]; fl=[]; 
                    for m0 in(5,9,13,17): pr=w[m0]-w[0]; d1=w[m0+1]-w[m0]; dt=w[m0+3]-w[m0+1]; an_=lambda a_,b_:np.degrees(np.arccos(np.clip(nz(a_)@nz(b_),-1,1))); fl.append(an_(pr,d1)+an_(d1,dt))
                    rs.append((np.mean(fl),an_(w[8]-w[5],w[20]-w[17]),np.clip((np.mean(fl[1:])-fl[0]-25)/60,0,1)*np.clip((95-fl[0])/35,0,1)))
                rs=np.array(rs)
                if abs(rs[0,0]-rs[1,0])<30: cs[ii]=rs.mean(0)
            cur[g,side]=cs
    # held poses read off the picture by eye: (side, first, last, palm normal)
    for side,a,b,nv in [(1,314,401,(.05,.95,.3)),(0,286,320,(.1,-.95,.1)),(0,321,345,(.45,-.8,-.25)),(0,346,398,(.1,-.45,-.88)),(0,3440,3667,(0,-.75,-.65))]:
        q='lr'[side]; yh=nz(G(nz(Y[a:b+1,cx[q+'Hand']]-Y[a:b+1,cx[q+'Wrist']]),3,axis=0)); nn=np.array(nv)[None]; nn=nz(nn-(yh*nn).sum(1,keepdims=True)*yh); sg=np.sign(np.median(np.linalg.det(Mo[CUTS[0]:CUTS[1],side]))); Mo[a:b+1,side]=np.stack([np.cross(yh,nn)*sg,yh,nn],-1); Wo[a:b+1,side]=.6
    np.savez_compressed('palm.npz',M=Mo,W=Wo,cur=cur,stat=stat,valid=valid,tau=tau); return Mo,Wo,cur,stat
if __name__=='__main__':
    Y=np.load('final.npz')['Y']; M,W,c,s=build(Y); print('source share (h asis/mirror/swap*, pose, poseswap, rest)'); 
    for h in(0,1): v=s[valid,h]; print('LR'[h],[(np.isin(v,x)).mean().round(3) for x in([0,4,8],[1,5,9],[2,6,10,3,7,11],[12],[13],[14])],'w<.1',(W[:,h]<.1).mean().round(3),'finger',np.isfinite(c[valid,h,0]).mean().round(3),np.nanpercentile(c[:,h],[5,25,50,75,95],axis=0).round(0).tolist())
