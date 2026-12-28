# background similarity per consecutive frame -> camera.npz A[i]: maps frame i px -> shot-start px; also skin masks
from common import *
M=np.load('mask.npz')['m']; cap=cv2.VideoCapture(VID); n=len(M)
A=np.tile(np.eye(3),(n,1,1)); inl=np.zeros(n); skin=[]
pg=None
def bg(i,g):
    mk=cv2.resize(np.unpackbits(M[i])[:683*314].reshape(314,683),(1366,628),interpolation=0)
    mk=cv2.dilate(mk,np.ones((25,25),np.uint8)); m=(mk==0).astype(np.uint8)*255
    return m
cl=cv2.createCLAHE(4,(8,8))
for i in range(n):
    im=cap.read()[1]; b,g_,r=[im[...,c].astype(int) for c in range(3)]
    skin.append(np.packbits(cv2.resize(((r-b>24)&(im.max(2)>75)).astype(np.uint8)*255,(683,314),interpolation=cv2.INTER_AREA)>127))
    g=cl.apply(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)); mk=bg(i,g)
    if i in CUTS: A[i]=np.eye(3)
    else:
        p=cv2.goodFeaturesToTrack(pg,500,.004,9,mask=pm)
        q,st,_=cv2.calcOpticalFlowPyrLK(pg,g,p,None,winSize=(25,25),maxLevel=3)
        p2,st2,_=cv2.calcOpticalFlowPyrLK(g,pg,q,None,winSize=(25,25),maxLevel=3)
        ok=(st[:,0]>0)&(st2[:,0]>0)&(np.abs(p2-p).max((1,2))<.6)
        T,ins=cv2.estimateAffinePartial2D(q[ok],p[ok],ransacReprojThreshold=.8,maxIters=3000) if ok.sum()>8 else (None,None)
        if T is None: T=np.eye(3)[:2];print('fail',i)
        else: inl[i]=ins.sum()
        T3=np.eye(3);
        # no roll: keep scale + translation
        s=np.hypot(T[0,0],T[1,0]); qq=q[ok][ins[:,0]>0][:,0] if inl[i] else None
        if qq is not None and len(qq)>10:
            pp=p[ok][ins[:,0]>0][:,0]; qc,pc=qq.mean(0),pp.mean(0); s=((qq-qc)*(pp-pc)).sum()/((qq-qc)**2).sum()
            T3=np.array([[s,0,pc[0]-s*qc[0]],[0,s,pc[1]-s*qc[1]],[0,0,1]])
        A[i]=A[i-1]@T3
    pg,pm=g,mk
np.savez_compressed('camera.npz',A=A,inl=inl); np.savez_compressed('skin.npz',s=np.array(skin))
for a,b in zip(CUTS,CUTS[1:]): print(a,b,'inl min/med',inl[a+1:b].min(),np.median(inl[a+1:b]),'scale rng',A[a:b,0,0].min().round(3),A[a:b,0,0].max().round(3),'x rng',A[a:b,0,2].min().round(),A[a:b,0,2].max().round(),'y',A[a:b,1,2].min().round(),A[a:b,1,2].max().round())
