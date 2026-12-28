from xleg import *
V='/home/user/marking-prototype/motion/motion.v1.json'; I=list(range(1872,1882,1)); F=0
for out,I in(('s2.jpg',[1890,1946,1955,2003,2024,2098,2141,2176,2289,2375,2406,2422,2527,2530,2542,2544,2546,2627,2430,2989,3028,3189,1034,1642]),):
    c=[]
    F=frames(I); box=np.load('box.npz')['box'];n1,D1=load(V);n2,D2=load('v2test.json')
    for i in I:
        x,y,h=box[i];h*=.85;Z=230;s=Z/h;w=180;im=cv2.warpAffine(F[i],np.float32([[s,0,w/2-x*s],[0,s,Z/2-y*s]]),(w,Z));im=cv2.convertScaleAbs(im,alpha=1.4);cv2.putText(im,str(i),(3,14),0,.45,(255,255,255),1); ct=(D1[i,:,0].max()+D1[i,:,0].min())/2; sc=max(np.ptp(D1[i,:,1])*1.15,np.ptp(D1[i,:,0])*1.3)
        c.append(np.hstack([im]+[cv2.resize(fig(n,D[i],Z,ct,sc),(150,Z)) for n,D in((n1,D1),(n2,D2))]))
    cv2.imwrite(out,np.vstack([np.hstack(c[k:k+4]) for k in range(0,len(c),4)]))
