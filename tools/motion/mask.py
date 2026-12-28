# colour silhouette per frame -> box.npz (cx,cy,h) and packed masks (half res)
from common import *
from scipy.ndimage import median_filter, gaussian_filter1d
raw=np.load(S+'/work/pose_raw.npz')['img']
cap=cv2.VideoCapture(VID); n=len(raw); bx=np.full((n,4),np.nan); masks=[]
k=np.ones((3,3),np.uint8); prev=None
for i in range(n):
    im=cap.read()[1]
    if i in CUTS: prev=None
    b,g,r=[im[...,c].astype(int) for c in range(3)]
    v=im.max(2).astype(int)
    m=(((v<75)&(b-r<7))|(r-b>24)).astype(np.uint8)
    # remove huge dark curtains / pit: components touching borders with large size
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,k); m2=cv2.dilate(m,np.ones((9,9),np.uint8))
    nc,lab,st,ce=cv2.connectedComponentsWithStats(m2)
    p=raw[i]; ok=np.isfinite(p[0,0]); best=None;bs=-1
    ref=np.array([p[:,0].mean(),p[:,1].mean()]) if ok else prev
    for c in range(1,nc):
        x,y,w,h,a=st[c]
        if w>1000 or (x<=1 or x+w>=1364) and h>250 or a<250: continue
        if y+h>=626 and a<1500: continue
        if h<14: continue
        d=0 if ref is None else np.hypot(*(ce[c]-ref))
        s=a*np.exp(-(d/150)**2)
        if s>bs: bs=s;best=c
    mm=np.zeros_like(m)
    if best is not None:
        mm=m*(lab==best); prev=ce[best]; ys,xs=np.where(mm); 
        if len(xs)>50: bx[i]=[xs.min(),ys.min(),xs.max(),ys.max()]
    masks.append(np.packbits(cv2.resize(mm*255,(683,314),interpolation=cv2.INTER_AREA)>127))
np.savez_compressed('mask.npz',m=np.array(masks),bx=bx)
# union with raw extents, robust smooth
box=np.zeros((n,3))
for a,b in zip(CUTS,CUTS[1:]):
    q=bx[a:b].copy(); t=np.arange(b-a)
    for c in range(4):
        g=np.isfinite(q[:,c]); q[:,c]=np.interp(t,t[g],q[g,c]); q[:,c]=median_filter(q[:,c],9)
    cx=(q[:,0]+q[:,2])/2; cy=(q[:,1]+q[:,3])/2; h=np.maximum(q[:,2]-q[:,0],q[:,3]-q[:,1])
    from scipy.ndimage import maximum_filter1d
    h=gaussian_filter1d(maximum_filter1d(h,15),5)*1.35
    box[a:b]=np.c_[gaussian_filter1d(cx,3),gaussian_filter1d(cy,3),h]
np.savez('box.npz',box=box); print(np.isfinite(bx[:,0]).mean())
