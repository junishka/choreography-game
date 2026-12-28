# evidence of depth order from the image. writes evid.npz ; evid.py measure <json>
from common import *
P=np.load('fused.npz')['img'][...,:2].copy()
_p=np.arange(1571,1593); 
for a in (11,13,15,17,19,21): P[np.ix_(_p,[a,a+1])]=P[np.ix_(_p,[a+1,a])]
n=len(P)
def bilin(im,p): x=np.clip(p[...,0],0,im.shape[1]-1).astype(int);y=np.clip(p[...,1],0,im.shape[0]-1).astype(int);return im[y,x]
def torso_poly(p):
    c=p[[11,12,24,23]].mean(0); q=c+(p[[11,12,24,23]]-c)*[[.92,.95]]; return q.astype(np.float32)
def build():
    from solve import SREF
    A=np.load('camera.npz')['A']; cap=cv2.VideoCapture(VID); arm=np.full((n,2,2),np.nan); leg=np.full((n,3),np.nan); face=np.zeros(n)
    for i in range(n):
        im=cap.read()[1]; b,g,r=[im[...,k].astype(int) for k in range(3)]; skin=((r-b>24)&(im.max(2)>85)); dark=(im.max(2)<72)&(b-r<9); p=P[i]
        s=np.searchsorted(CUTS,i,'right')-1; pm=SREF[s][0]/A[i,0,0]; poly=torso_poly(p); area=abs(cv2.contourArea(poly))/pm**2
        for h in (0,1):
            el,wr,ha=p[13+h],p[15+h],p[[17+h,19+h]].mean(0); t=np.linspace(.68,1,8)[:,None]; q=np.r_[el*(1-t)+wr*t, wr+(ha-wr)*np.linspace(.2,1.1,6)[:,None]]
            ins=np.array([cv2.pointPolygonTest(poly,(float(x),float(y)),True) for x,y in q])/pm; k=ins>.035
            if k.sum()>=4 and area>.045:
                sk=bilin(skin.astype(float),q[k]).mean(); dk=bilin(dark.astype(float),q[k]).mean(); arm[i,h]=[sk,k.sum()]
        hd=p[[7,8]].mean(0); rr=int(.085*pm); y0,x0=int(max(0,hd[1]-rr)),int(max(0,hd[0]-rr)); face[i]=skin[y0:int(hd[1]+rr),x0:int(hd[0]+rr)].mean() if hd[1]+rr>1 else 0
        # leg over leg: contour continuity at the crossing
        G_=cv2.GaussianBlur(im,(0,0),1).astype(float); best=None
        for (a0,a1) in ((23,25),(25,27)):
            for (b0,b1) in ((24,26),(26,28)):
                A0,A1,B0,B1=p[a0],p[a1],p[b0],p[b1]; u=A1-A0; v=B1-B0; den=u[0]*v[1]-u[1]*v[0]; lu,lv=np.linalg.norm(u),np.linalg.norm(v)
                if lu<20*pm/290 or lv<20*pm/290 or abs(den)/(lu*lv)<.25: continue
                w=B0-A0; t=(w[0]*v[1]-w[1]*v[0])/den; q=(w[0]*u[1]-w[1]*u[0])/den
                if not(.12<t<.95 and .12<q<.95): continue
                X=A0+u*t
                def sc(d,L,rad,other):
                    d=d/L; nn=np.array([-d[1],d[0]]); tt=np.linspace(-1,1,9)[:,None]*other*.8; tot=[]
                    for sg in(1,-1):
                        vals=[]
                        for o in np.linspace(.65,1.35,7):
                            pts=X+d*tt+nn*sg*rad*o; g_=np.linalg.norm(bilin(G_,pts+nn*2)-bilin(G_,pts-nn*2),axis=1); vals.append(g_.mean())
                        tot.append(max(vals))
                    return sum(tot)
                rA=(.062 if a0==23 else .042)*pm; rB=(.062 if b0==24 else .042)*pm; best=(sc(u,lu,rA,rB),sc(v,lv,rB,rA),(a0==25)*2+(b0==26))
        if best: leg[i]=best
    np.savez('evid.npz',arm=arm,leg=leg,face=face)
def armz(names,D):
    j=lambda k:D[:,names.index(k)]; out=np.zeros((n,2))
    for h,q in enumerate('lr'):
        S0,S1,H0,H1=j('lShoulder'),j('rShoulder'),j('lHip'),j('rHip'); o=(S0+S1+H0+H1)/4; U=(S0+S1)/2-(H0+H1)/2; V=(S0-S1)*.5+(H0-H1)*.5
        pt=(j(q+'Wrist')+j(q+'Hand'))/2; M=np.stack([U[:,:2],V[:,:2]],2); r=pt[:,:2]-o[:,:2]; det=np.linalg.det(M); det=np.where(np.abs(det)<1e-3,1e-3,det)
        a=(r[:,0]*M[:,1,1]-r[:,1]*M[:,0,1])/det; b=(M[:,0,0]*r[:,1]-M[:,1,0]*r[:,0])/det; out[:,h]=pt[:,2]-(o[:,2]+np.clip(a,-1,1)*U[:,2]+np.clip(b,-1,1)*V[:,2])
    return out
def armev(E):
    a=E['arm'][...,0]; return np.where(a>.6,1,np.where(a<.12,-1,0))
if __name__=='__main__':
    if sys.argv[1]=='build': build()
    from solid import load
    E=np.load('evid.npz'); nm,D=load(sys.argv[2]); z=armz(nm,D); e=armev(E); lowc=np.zeros(n,bool);lowc[911:942]=True
    for h in(0,1):
        m=(e[:,h]!=0)&~lowc; w=m&(np.sign(z[:,h])!=e[:,h]); print('LR'[h],'evid frames',m.sum(),'front',(e[:,h]==1).sum(),'behind',(e[:,h]==-1).sum(),'wrong',w.sum(),(w.sum()/m.sum()).round(3)); x=np.where(w)[0]; print([(int(g[0]),int(g[-1]),int(e[g[0],h])) for g in np.split(x,np.where(np.diff(x)>3)[0]+1)] if len(x) else '')
    lS,rS,lH,rH,ch,pe=[D[:,nm.index(k)] for k in('lShoulder','rShoulder','lHip','rHip','chest','pelvis')]; fr=np.cross((lS-rS)+(lH-rH),ch-pe); fr/=np.linalg.norm(fr,axis=1)[:,None]
    no=D[:,nm.index('nose')]-D[:,nm.index('head')]; f=E['face']
    for nme,bad in(('front torso, no face',(fr[:,2]>.5)&(f<.12)),('back torso, face',(fr[:,2]<-.5)&(f>.4)),('nose to cam, no face',(no[:,2]>.06)&(f<.12)),('nose away, face',(no[:,2]<-.05)&(f>.4))):
        x=np.where(bad&~lowc)[0]; print(nme,len(x),[(int(g[0]),int(g[-1])) for g in np.split(x,np.where(np.diff(x)>5)[0]+1)] if len(x) else '')
