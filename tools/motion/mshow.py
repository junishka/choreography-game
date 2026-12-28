from common import *
box=np.load('box.npz')['box'];m=np.load('mask.npz')['m']
idx=list(range(905,960,9))+list(range(1090,1140,8))+list(range(2098,2112,2))+list(range(2183,2280,8))+list(range(2828,2933,8))+list(range(1310,2180,50))+list(range(2300,2800,50))+list(range(2950,3900,60)); F=frames(idx);c=[]
for i in idx:
    im=F[i].copy(); mk=cv2.resize(np.unpackbits(m[i])[:683*314].reshape(314,683),(1366,628),interpolation=0); im[mk>0]=im[mk>0]//2+np.uint8([0,110,0])
    cx,cy,h=box[i];s=170/h;c.append(cv2.warpAffine(im,np.float32([[s,0,85-cx*s],[0,s,85-cy*s]]),(170,170)));cv2.putText(c[-1],str(i),(3,14),0,.45,(255,255,255),1)
while len(c)%14:c.append(c[0]*0)
cv2.imwrite('masks.jpg',np.vstack([np.hstack(c[k:k+14]) for k in range(0,len(c),14)]))
