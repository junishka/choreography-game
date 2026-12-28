# patches + de-duplication timing + stabilised 30fps observations -> obs.npz
from common import *
from scipy.interpolate import Akima1DInterpolator, make_interp_spline
d=np.load('fused.npz'); A=np.load('camera.npz')['A']; dd=np.load('dupdiff.npy'); n=len(dd)
img=d['img'][...,:2].copy(); w=d['wld'].copy(); vis=d['vis']; agree=d['agree']; cost=d['cost']
ok=np.ones((n,33),bool); lowc=np.zeros(n)
def swap(fr,pairs):
    p=np.arange(33)
    for a in pairs:p[a],p[a+1]=a+1,a
    img[fr]=img[fr][:,p]; w[fr]=w[fr][:,p]
UP=[11,13,15,17,19,21]
swap(np.arange(1571,1593),UP)            # near/far arm confusion, checked by eye
ok[1571:1577,[14,16,18,20,22]]=False; ok[1571:1577,[13]]=True
# 911..941 folded away from camera: tracker lost head/arms/hips. keep knees/feet + shoulder outline only
ok[911:942]=False; ok[913:940,11]=True;ok[913:940,12]=True
# facing in that range: seen from the back => left shoulder is image-left
for i in range(911,942):
    for a in (11,25):
        if img[i,a,0]>img[i,a+1,0]: img[i,[a,a+1]]=img[i,[a+1,a]]
lowc[911:942]=1
st=img*A[:,None,[0],[0]]+A[:,None,:2,2]
bx=np.load('mask.npz')['bx']   # shoulder height in the hidden fold comes from the silhouette top
for i in range(913,941):
    top=bx[i,1]*A[i,0,0]+A[i,1,2]; xc=896; st[i,11]=[xc-43,top+27]; st[i,12]=[xc+43,top+27]
# isolated spikes in single joints: compare with neighbours' median
h=np.load('box.npz')['box'][:,2]/1.35*A[:,0,0]
dup=dd<.35; tau=np.arange(n,float) if False else np.arange(n).astype(float); valid=np.ones(n,bool)
for a,b in zip(CUTS,CUTS[1:]):
    dup[a]=False
    for i in range(a,b):
        lo,hi=max(a,i-45),min(b,i+46); c=np.bincount(np.arange(lo,hi)[dup[lo:hi]]%6,minlength=6)
        if c.max()<4: continue      # static or no pattern: leave timing
        p=c.argmax(); j=(i-p-1)%6
        if j==5 or dup[i]: valid[i]=False
        else: tau[i]=(i-j)+1.2*j
    valid[a]=True; tau[a]=a
print('dups',(~valid).sum())
O=np.full((n,33,2),np.nan);WO=np.full((n,33,3),np.nan);conf=np.zeros((n,33));
for a,b in zip(CUTS,CUTS[1:]):
    t=np.arange(a,b)
    for j in range(33):
        g=np.where(valid[a:b]&ok[a:b,j])[0]+a
        # spike rejection
        for _ in range(2):
            X=np.c_[st[g,j]/h[g,None],w[g,j]*.4]; pred=(X[:-2]+X[2:])/2; e=np.linalg.norm(X[1:-1]-pred,axis=1); base=np.linalg.norm(X[2:]-X[:-2],axis=1)
            bad=np.where((e>.06)&(e>1.5*base))[0]+1
            if len(bad)==0: break
            g=np.delete(g,bad)
        ta=tau[g]; ta,u=np.unique(ta,return_index=True); g=g[u]
        tt=np.clip(t,ta[0],ta[-1])
        O[a:b,j]=Akima1DInterpolator(ta,st[g,j],method='makima')(tt); WO[a:b,j]=Akima1DInterpolator(ta,w[g,j],method='makima')(tt)
        dist=np.abs(ta[np.clip(np.searchsorted(ta,tt),0,len(ta)-1)]-tt); dist=np.minimum(dist,np.abs(ta[np.clip(np.searchsorted(ta,tt)-1,0,len(ta)-1)]-tt))
        c=np.interp(tt,ta,np.clip(agree[g,j],.05,1)*np.clip(vis[g,j],.15,1)); conf[a:b,j]=c*np.exp(-np.maximum(dist-1.2,0)/2)
np.savez_compressed('obs.npz',O=O,W=WO,conf=conf,lowc=lowc,cost=cost,h=h)
