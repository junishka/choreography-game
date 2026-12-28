from solid import *; from evid import P; from solve import SREF
def xs(out,idx,js,cols,Z,ext,path,gain=1.3):
    A=np.load('camera.npz')['A'];nm,D=load(path);F=frames(idx);c=[]
    for i in idx:
        s_=np.searchsorted(CUTS,i,'right')-1;pm=SREF[s_][0]/A[i,0,0];ce=P[i,js].mean(0);H=ext*pm;s=Z/H
        im=cv2.warpAffine(F[i],np.float32([[s,0,Z/2-ce[0]*s],[0,s,Z/2-ce[1]*s]]),(Z,Z),flags=cv2.INTER_CUBIC); im=cv2.convertScaleAbs(im,alpha=gain,beta=0)
        for k in js:
            if k in(23,24): continue
            x,y=((P[i,k]-ce)*s+Z/2).astype(int); cv2.circle(im,(x,y),3,LC['l' if k%2 else 'r'],-1); cv2.circle(im,(x,y),3,(0,0,0),1)
        cv2.putText(im,str(i),(3,14),0,.45,(255,255,255),1)
        nmj={11:'lShoulder',12:'rShoulder',13:'lElbow',14:'rElbow',15:'lWrist',16:'rWrist',23:'lHip',24:'rHip',25:'lKnee',26:'rKnee',27:'lAnkle',28:'rAnkle',7:'lEar' if 'lEar' in nm else 'head',8:'head'}
        Y=D[i].copy(); m=Y[[nm.index(nmj[k]) for k in js]].mean(0); Y[:,1]+=ext/2*1.0-m[1]; f=fig(nm,Y,Z,m[0],ext*1.02); c.append(np.hstack([im,f,np.full((Z,3,3),255,np.uint8)]))
    while len(c)%cols:c.append(c[0]*0)
    cv2.imwrite(out,np.vstack([np.hstack(c[k:k+cols]) for k in range(0,len(c),cols)]),[1,90])
