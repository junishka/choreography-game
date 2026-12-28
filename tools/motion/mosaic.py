from common import *
A=np.load('camera.npz')['A']; inl=np.load('camera.npz')['inl']; print(np.where((inl<60))[0])
rows=[]
for idx in ([0,300,700,900,1000,1164],[1302,1440,1600,1800,2000,2110,2182],[2280,2400,2480,2600,2827],[2933,3100,3250,3400,3904]):
    F=frames(idx); s=.5; W=2000;can=np.zeros((420,W,3),np.uint8); x0=min(A[i][0,2] for i in idx)
    for i in idx:
        T=np.float32([[s*A[i][0,0],0,s*(A[i][0,2]-x0)],[0,s*A[i][1,1],s*A[i][1,2]+20]]); w=cv2.warpAffine(F[i],T,(W,420)); m=cv2.warpAffine(np.full((628,1366),255,np.uint8),T,(W,420))>0
        c=can.max(2)>0; can=np.where((m&c)[...,None],can//2+w//2,np.where(m[...,None],w,can))
    rows.append(can)
cv2.imwrite('mosaic.jpg',np.vstack(rows))
