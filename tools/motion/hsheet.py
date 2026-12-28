from common import *
from solve import SREF
A=np.load('camera.npz')['A'];P=np.load('fused.npz')['img'][...,:2]
HC=[(0,1),(1,2),(2,3),(3,4),(0,5),(5,6),(6,7),(7,8),(5,9),(9,10),(10,11),(11,12),(9,13),(13,14),(14,15),(15,16),(13,17),(17,18),(18,19),(19,20),(0,17)]
def ppm(i): s=np.searchsorted(CUTS,i,'right')-1; return SREF[s][0]/A[i,0,0]
def sheet(out,items,D,cols=12,Z=190,src=None):
    F=frames([i for i,_ in items]);c=[]
    for i,h in items:
        wr=P[i,15+h];el=P[i,13+h];d=(wr-el)/max(np.linalg.norm(wr-el),1);ce=wr+d*.08*ppm(i);H=.42*ppm(i);s=Z/H
        w=cv2.warpAffine(F[i],np.float32([[s,0,Z/2-ce[0]*s],[0,s,Z/2-ce[1]*s]]),(Z,Z),flags=cv2.INTER_CUBIC);w=cv2.convertScaleAbs(w,alpha=1.4,beta=15); r=w.copy()
        q=D['img'][i,h]
        if np.isfinite(q[0,0]):
            t=((q-ce)*s+Z/2).astype(int)
            for a,b in HC: cv2.line(w,tuple(t[a]),tuple(t[b]),(0,140,255) if b<5 else (255,200,0) if b>17 or a==17 or b==17 else (80,255,80),1,cv2.LINE_AA)
        cv2.putText(w,f"{i}{'LR'[h]} {D['left'][i,h]:.1f}",(3,12),0,.42,(255,255,255),1); c.append(np.vstack([r,w]))
    while len(c)%cols:c.append(c[0]*0)
    cv2.imwrite(out,np.vstack([np.hstack(c[k:k+cols]) for k in range(0,len(c),cols)]),[1,88])
if __name__=='__main__':
    D=np.load(sys.argv[2]); sheet(sys.argv[1],eval(sys.argv[3]),D)
