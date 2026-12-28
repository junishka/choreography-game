from common import *
import os
names=['raw','vf','vb','vff','vbf','im','imf','r1','r2','r3']
D=[np.load(S+'/work/pose_raw.npz')]+[np.load(f'p_{k}.npz') for k in names[1:]]
img=np.stack([d['img'][...,:2] for d in D],1).astype(float); zim=np.stack([d['img'][...,2] for d in D],1); wld=np.stack([d['wld'] for d in D],1).astype(float); vis=np.stack([d['vis'] for d in D],1)
n,K=img.shape[:2]
box=np.load('box.npz')['box']; M=np.load('mask.npz')['m']; SK=np.load('skin.npz')['s']; A=np.load('camera.npz')['A']
from numpy.lib.stride_tricks import sliding_window_view
def perm(ixs):
    p=np.arange(33)
    for a in ixs: p[a],p[a+1]=a+1,a
    return p
P=[np.arange(33),perm([25,27,29,31]),perm([13,15,17,19,21]),perm([1,4,7,9]) ,perm([7,9]+list(range(11,33,2)))]
P[3]=perm([7,9,11,13,15,17,19,21,23])
nv=len(P)
ANK=[(11,13,.0,1,'l'),(12,14,0,1,'l'),(13,15,0,.6,'l'),(14,16,0,.6,'l'),(15,19,0,1,'s'),(16,20,0,1,'s'),
 (23,25,.45,1,'s'),(24,26,.45,1,'s'),(23,25,0,.3,'l'),(24,26,0,.3,'l'),(25,27,0,1,'s'),(26,28,0,1,'s'),(27,31,0,1,'s'),(28,32,0,1,'s'),
 (11,23,0,1,'l'),(12,24,0,1,'l'),(11,12,.1,.9,'l'),(7,8,0,1,'n'),(0,7,0,1,'n')]
s=np.linspace(0,1,6)
CACHE=os.path.exists('unary.npz')
Un=np.full((n,K,nv),9.); 
for i in range(0 if CACHE else n):
    m=np.unpackbits(M[i])[:683*314].reshape(314,683); sk=np.unpackbits(SK[i])[:683*314].reshape(314,683)&m
    h=box[i,2]/1.35/2; 
    x0,x1=int(max(0,box[i,0]/2-h)),int(min(683,box[i,0]/2+h)); y0,y1=int(max(0,box[i,1]/2-h)),int(min(314,box[i,1]/2+h))
    dt=cv2.distanceTransform(1-m,cv2.DIST_L2,3)/h; dsk=cv2.distanceTransform(1-sk,cv2.DIST_L2,3)/h; dl=cv2.distanceTransform(1-(m&(1-sk)),cv2.DIST_L2,3)/h
    ys,xs=np.where(m); 
    if len(xs)<60: Un[i]=np.where(np.isfinite(img[i,:,0,0])[:,None],.5,9);continue
    sel=np.linspace(0,len(xs)-1,400).astype(int); px=np.c_[xs[sel],ys[sel]]
    for k in range(K):
        q=img[i,k]/2
        if not np.isfinite(q[0,0]): continue
        cost=0;W=0;pts=[]
        for a,b,u,v,c in ANK:
            t=(u+(v-u)*s)[:,None]; pp=q[a]*(1-t)+q[b]*t; pts.append(pp); xi=np.clip(pp[:,0],0,682).astype(int); yi=np.clip(pp[:,1],0,313).astype(int)
            e=np.minimum(dt[yi,xi]/.06,1).mean()
            if c=='s': e+=.5*np.minimum(dsk[yi,xi]/.08,1).mean()
            if c=='l': e+=.5*np.minimum(dl[yi,xi]/.08,1).mean()
            cost+=e;W+=1
        pts=np.vstack(pts); d=np.sqrt(((px[:,None]-pts[None])**2).sum(-1)).min(1)/h
        cov=np.clip((d-.05)/.08,0,1).mean()
        ext=(q[:,1].max()-q[:,1].min()+q[:,0].max()-q[:,0].min())/((ys.max()-ys.min())+(xs.max()-xs.min()))
        Un[i,k]=1.5*cost/W+1.5*cov+.25*(1-vis[i,k,11:33].mean())+max(0,.8-ext)
if CACHE:
    u=np.load('unary.npz')['Un'];Un=np.repeat(u[:,:,:1],nv,2)
else: Un[:,5:]+=.03
np.savez_compressed('unary.npz',Un=Un)
Un=Un.copy();Un[...,1:3]+=.04;Un[...,3:]+=.06
# transitions
use=[11,12,13,14,15,16,23,24,25,26,27,28,0,31,32]
nS=K*nv; stab=img*A[:,None,None,[0],[0]]+A[:,None,None,:2,2]
X=np.stack([stab[:,:,p] for p in P],2).reshape(n,nS,33,2)[:,:,use]; wv=[wld[:,:,p].copy() for p in P]
for w in wv[3:]:
    e=w[:,:,7:9,2].mean(2)[...,None]; w[:,:,:7,2]=2*e-w[:,:,:7,2]; w[:,:,9:11,2]=2*e-w[:,:,9:11,2]
Wd=np.stack(wv,2).reshape(n,nS,33,3)[:,:,use]
U=Un.reshape(n,nS); sel=np.zeros(n,int)
for a,b in zip(CUTS,CUTS[1:]):
    C=U[a].copy(); bk=np.zeros((b-a,nS),int)
    for i in range(a+1,b):
        h=box[i,2]/1.35*A[i,0,0]
        h=max(h,200*A[i,0,0])if (a not in(1165,2183,2828)) else max(h,80)
        d=np.linalg.norm(X[i][None]-X[i-1][:,None],axis=-1)/h; w=np.linalg.norm(Wd[i][None]-Wd[i-1][:,None],axis=-1)
        T=1.5*np.minimum(np.nan_to_num(d,nan=.4),.4).mean(-1)+1.0*np.minimum(np.nan_to_num(w,nan=.6),.6).mean(-1)
        Q=C[:,None]+T; bk[i-a]=Q.argmin(0); C=Q.min(0)+U[i]
    j=C.argmin()
    for i in range(b-1,a-1,-1): sel[i]=j; j=bk[i-a][j]
k,v=sel//nv,sel%nv
fi=np.zeros((n,33,3)); fw=np.zeros((n,33,3)); fv=np.zeros((n,33)); sp=np.zeros((n,33)); nag=np.zeros((n,33))
allI=np.stack([img[:,:,p] for p in P],2).reshape(n,nS,33,2); allW=np.stack(wv,2).reshape(n,nS,33,3); allV=np.stack([vis[:,:,p] for p in P],2).reshape(n,nS,33)
for i in range(n):
    h=box[i,2]/1.35; r=allI[i,sel[i]]; w0=allW[i,sel[i]]
    if not np.isfinite(r[0,0]): fi[i]=np.nan;fw[i]=np.nan;continue
    d=np.linalg.norm(allI[i]-r,axis=-1)/h; dw=np.linalg.norm(allW[i]-w0,axis=-1); d=np.nan_to_num(d,nan=9);dw=np.nan_to_num(dw,nan=9)
    g=np.exp(-(d/.025)**2-(dw/.12)**2)*(U[i][:,None]<U[i,sel[i]]+.25)
    ww=g/g.sum(0); I=np.nan_to_num(allI[i]);Wt=np.nan_to_num(allW[i])
    fi[i,:,:2]=(ww[...,None]*I).sum(0); fw[i]=(ww[...,None]*Wt).sum(0); fv[i]=(ww*allV[i]).sum(0)
    good=((d<.05)[::1]).reshape(K,nv,33).any(1); nag[i]=good.sum(0)/np.isfinite(img[i,:,0,0]).sum()
np.savez_compressed('fused.npz',img=fi,wld=fw,vis=fv,agree=nag,cost=U[np.arange(n),sel],k=k,v=v)
print('usage',np.bincount(k,minlength=K),names,np.bincount(v),'nan',np.isnan(fi[:,0,0]).sum())
c=U[np.arange(n),sel]
for a,b in zip(CUTS,CUTS[1:]): print(a,b,'raw cost',np.median(U[a:b,0]).round(3),np.percentile(U[a:b,0],95).round(3),'fused',np.median(c[a:b]).round(3),np.percentile(c[a:b],95).round(3))
