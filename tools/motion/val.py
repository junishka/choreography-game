# val.py out frames-expr cols cell [json]  : source | front | side
from common import *
from final import CN,cx,PAR
Y=np.load('final.npz')['Y']; box=np.load('box.npz')['box']
COL={'l':(60,60,255),'r':(80,220,80)}
def view(Y3,ax,cell,ctr):
    im=np.full((cell,int(cell*.8),3),38,np.uint8); s=cell/2.35; W=im.shape[1]; oy=int(cell*.93)
    cv2.line(im,(0,oy),(W,oy),(120,120,120),1)
    P=np.c_[(Y3[:,ax]-ctr)*s+W/2, oy-Y3[:,1]*s]; P=P.astype(int)
    for k,p in sorted(PAR.items(),key=lambda kp:Y3[cx[kp[0]],2] if ax==0 else -Y3[cx[kp[0]],0]):
        c=COL.get(k[0],(0,220,255)) if k[1:2].isupper() else (0,220,255); cv2.line(im,tuple(P[cx[p]]),tuple(P[cx[k]]),c,3 if 'Hand' not in k else 2,cv2.LINE_AA)
    for q in 'lr': cv2.line(im,tuple(P[cx[q+'Heel']]),tuple(P[cx[q+'Toe']]),COL[q],2,cv2.LINE_AA)
    cv2.circle(im,tuple(P[cx['head']]),int(.1*s),(200,200,200),1,cv2.LINE_AA); return im
if __name__=='__main__':
    idx=list(eval(sys.argv[2]));cols,cell=int(sys.argv[3]),int(sys.argv[4]);F=frames(idx);c=[]
    for i in idx:
        cx0,cy,h=box[i]; h*=.85; s=cell/h; w=int(cell*.8); im=cv2.warpAffine(F[i],np.float32([[s,0,w/2-cx0*s],[0,s,cell/2-cy*s]]),(w,cell)); cv2.putText(im,str(i),(3,14),0,.45,(255,255,255),1)
        c.append(np.hstack([im,view(Y[i],0,cell,Y[i,0,0]),view(Y[i],2,cell,Y[i,0,2]),np.zeros((cell,4,3),np.uint8)+255]))
    while len(c)%cols:c.append(c[0]*0)
    cv2.imwrite(sys.argv[1],np.vstack([np.hstack(c[k:k+cols]) for k in range(0,len(c),cols)]),[1,88])
