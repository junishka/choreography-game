# hz.py out json "[(frame,'l'|'r'),...]" cols : raw crop | same crop + exported palm (yellow=palm toward camera, blue=back) + normal arrow
from solid import *; from evid import P; from solve import SREF
def go(out,path,L_,cols,Z=170,ext=.36):
    A=np.load('camera.npz')['A'];nm,D=load(path);F=frames(sorted({i for i,_ in L_}));c=[];n_=lambda v:v/np.linalg.norm(v)
    for i,q in L_:
        s_=np.searchsorted(CUTS,i,'right')-1;pm=SREF[s_][0]/A[i,0,0];h='lr'.index(q);j=lambda k:D[i,nm.index(q+k)]; w=P[i,15+h]; mid=(j('Hand')-j('Wrist')); ce=w+mid[:2]*[1,-1]*pm*.8;s=Z/(ext*pm)
        im=cv2.warpAffine(F[i],np.float32([[s,0,Z/2-ce[0]*s],[0,s,Z/2-ce[1]*s]]),(Z,Z),flags=cv2.INTER_CUBIC);im=cv2.convertScaleAbs(im,alpha=1.15,beta=-10); b=im.copy()
        p=lambda v:tuple(int(x) for x in ((w-ce)*s+Z/2+(v-j('Wrist'))[:2]*[1,-1]*pm*s))
        I_,K_,W_,T_=j('Index'),j('Pinky'),j('Wrist'),j('Thumb'); n=n_(np.cross(I_-W_,K_-W_)*(1 if q=='r' else -1)); col=(0,230,255) if n[2]>0 else (255,90,40)
        o=b.copy(); cv2.fillConvexPoly(o,np.array([p(W_),p(I_),p(K_)]),col); b=cv2.addWeighted(o,.5,b,.5,0); cv2.line(b,p(W_),p(T_),(0,140,255),3); cv2.line(b,p(W_),p(K_),(255,60,60),2); m=(I_+K_+W_)/3; cv2.arrowedLine(b,p(m),p(m+n*.07),(255,0,255),2,tipLength=.3)
        cv2.putText(im,f'{i}{q}',(3,14),0,.45,(0,255,255),1); c.append(np.hstack([im,b,np.full((Z,3,3),255,np.uint8)]))
    while len(c)%cols:c.append(c[0]*0)
    cv2.imwrite(out,np.vstack([np.hstack(c[k:k+cols]) for k in range(0,len(c),cols)]),[1,90])
if __name__=='__main__': go(sys.argv[1],sys.argv[2],eval(sys.argv[3]),int(sys.argv[4]))
