from xleg import *
def zoom(out,idx,cols=8,Z=310,ext=.75,js=(25,26,27,28),lift=.1,dots=True):
    A=np.load('camera.npz')['A'];F=frames(idx);c=[]
    for i in idx:
        s_=np.searchsorted(CUTS,i,'right')-1;pm=SREF[s_][0]/A[i,0,0];ce=P[i,list(js)].mean(0)-[0,lift*pm];H=ext*pm;s=Z/H
        im=cv2.warpAffine(F[i],np.float32([[s,0,Z/2-ce[0]*s],[0,s,Z/2-ce[1]*s]]),(Z,Z),flags=cv2.INTER_CUBIC); g=im.astype(float); g=np.clip((g-95)*1.75,0,255).astype(np.uint8)
        if dots:
            for k in js: x,y=((P[i,k]-ce)*s+Z/2).astype(int); cv2.circle(g,(x,y),4,LC['l' if k%2 else 'r'],-1)
        cv2.putText(g,str(i),(3,16),0,.55,(255,255,255),1); c.append(g)
    while len(c)%cols:c.append(c[0]*0)
    cv2.imwrite(out,np.vstack([np.hstack(c[k:k+cols]) for k in range(0,len(c),cols)]),[1,90])
if __name__=='__main__':
    zoom('s1.jpg',[116,128,170,200,222,270,290,315,819,873,890,1055,1137,1230,1356,1453,1502,1609,1635,1667,1701,1858,1866,1923])
    zoom('s2.jpg',[2040,2072,2121,2170,2184,2358,2427,2452,2497,2598,2628,2636,2653,2793,2836,2843,2861,2880,2980,2990,3000,3013,3032,3141,3156,3165,3172,3273,3291,3418,3425,3432])
