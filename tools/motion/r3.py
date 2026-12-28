from xleg import *
V='/home/user/marking-prototype/motion/motion.v1.json'
A=np.load('camera.npz')['A']; I=[]
def segd(p,a,b): t=np.clip(((p-a)@(b-a))/max((b-a)@(b-a),1),0,1); return np.linalg.norm(p-a-(b-a)*t)
fl=np.zeros((len(P),2,3),bool)
for i in range(len(P)):
    p=P[i];s_=np.searchsorted(CUTS,i,'right')-1;pm=SREF[s_][0]/A[i,0,0];hd=p[[7,8]].mean(0); poly=torso=None
    from evid import torso_poly
    poly=torso_poly(p)
    for h in(0,1):
        e,w,k=p[13+h],p[15+h],p[[17+h,19+h]].mean(0); q=[w,k,(e+w)/2]
        fl[i,h,0]=any(cv2.pointPolygonTest(poly,(float(x),float(y)),True)>.03*pm for x,y in q[:2]); fl[i,h,1]=min(np.linalg.norm(x-hd) for x in q)<.12*pm
        o=1-h; fl[i,h,2]=min(min(segd(x,p[11+o],p[13+o]),segd(x,p[13+o],p[15+o]),segd(x,p[15+o],p[[17+o,19+o]].mean(0))) for x in q)<.045*pm
np.save('ovl.npy',fl)
from anat import rn
print('frames with any arm overlap',fl.any((1,2)).sum())
if __name__=='__main__':
    r=[]
    for h in (0,1):
        for c in range(3): r+=[(a+b)//2 for a,b in rn(np.where(fl[:,h,c])[0],4) if b-a>=3]
    r=sorted(set(r)); o=[r[0]]
    for x in r[1:]:
        if x-o[-1]>7:o.append(x)
    print(len(o),o); json.dump(o,open('armidx.json','w'))
    for k in range(3): xs(f's{k+1}.jpg',o[k::3][:40],[11,12,13,14,15,16,7,8],8,190,1.15,V,1.6)
