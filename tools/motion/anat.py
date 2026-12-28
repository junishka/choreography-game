import numpy as np,sys
from solid import load
from common import CUTS
nz=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def rn(x,g=3): return [(int(a[0]),int(a[-1])) for a in np.split(x,np.where(np.diff(x)>g)[0]+1)] if len(x) else []
def anat(nm,D):
    j=lambda k:D[:,nm.index(k)]
    pf=nz(np.cross(j('lHip')-j('rHip'),j('chest')-j('pelvis')));cf=nz(np.cross(j('lShoulder')-j('rShoulder'),j('chest')-j('pelvis')))
    for q in 'lr':
        h,k,a=j(q+'Hip'),j(q+'Knee'),j(q+'Ankle'); th,sh=nz(k-h),nz(a-k); bend=np.degrees(np.arccos(np.clip((th*sh).sum(1),-1,1))); off=nz(k-(h+a)/2); d=(off*pf).sum(1)
        hx=nz(np.cross(th,sh))   # hinge axis: for forward-bending knee = +(l-r) dir roughly
        lat=nz(j('lHip')-j('rHip')); 
        bad=(bend>30)&(d<-.35); print(q,'knee bent backwards',bad.sum(),rn(np.where(bad)[0]))
        t=nz(j(q+'Toe')-j(q+'Heel')); ff=nz(off-(off*sh).sum(1,keepdims=True)*sh); tp=nz(t-(t*sh).sum(1,keepdims=True)*sh); c=(ff*tp).sum(1); b2=(bend>35)&(c<0); print(q,'toes opposite knee',b2.sum(),rn(np.where(b2)[0]))
        s,e,w=j(q+'Shoulder'),j(q+'Elbow'),j(q+'Wrist'); u=nz(e-s); b3=(u*cf).sum(1)<-.8; print(q,'upper arm far behind',b3.sum(),rn(np.where(b3)[0]))
if __name__=='__main__':
    anat(*load(sys.argv[1]))
