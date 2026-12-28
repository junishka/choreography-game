# sheet.py npz out.jpg start end step [cols] [cell]
from common import *
f,out,a,b,st=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:6]); cols=int(sys.argv[6]) if len(sys.argv)>6 else 10; cell=int(sys.argv[7]) if len(sys.argv)>7 else 220
d=np.load(f); img=d['img']; idx=list(range(a,b,st)); F=frames(idx); cells=[]
raw=np.load(S+'/motion/box.npz')['box'] if len(sys.argv)>8 else None
for i in idx:
    p=img[i]; im=F[i]
    if raw is not None: cx,cy,h=raw[i]
    elif np.isfinite(p[0,0]):
        lo,hi=p[:,:2].min(0),p[:,:2].max(0); cx,cy=(lo+hi)/2; h=max(hi-lo)*1.25
    else: cx,cy,h=683,314,628
    s=cell/h; M=np.float32([[s,0,cell/2-cx*s],[0,s,cell/2-cy*s]])
    c=cv2.warpAffine(im,M,(cell,cell)); draw(c,p,s,(cx-h/2,cy-h/2),1)
    cv2.putText(c,str(i),(3,14),0,.45,(255,255,255),1); cells.append(c)
while len(cells)%cols: cells.append(np.zeros((cell,cell,3),np.uint8))
cv2.imwrite(out,np.vstack([np.hstack(cells[k:k+cols]) for k in range(0,len(cells),cols)]),[1,85])
