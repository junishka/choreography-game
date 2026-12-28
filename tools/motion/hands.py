# hands.py name scale flip : hand landmarks on wrist crops, all frames, both sides
from common import *
import mediapipe as mp
from mediapipe.tasks import python as mpp
from mediapipe.tasks.python import vision
name,sc,fl=sys.argv[1],float(sys.argv[2]),int(sys.argv[3])
lm=vision.HandLandmarker.create_from_options(vision.HandLandmarkerOptions(base_options=mpp.BaseOptions(model_asset_path=S+'/models/hand_landmarker.task'),running_mode=vision.RunningMode.IMAGE,num_hands=2,min_hand_detection_confidence=.2,min_hand_presence_confidence=.3))
P=np.load('fused.npz')['img'][...,:2]; n=len(P); Zz=384
A=np.load('camera.npz')['A']; from solve import SREF
ppm=np.zeros(n)
for s,(a,b) in enumerate(zip(CUTS,CUTS[1:])): ppm[a:b]=SREF[s][0]/A[a:b,0,0]
img=np.full((n,2,21,2),np.nan,np.float32); wld=np.full((n,2,21,3),np.nan,np.float32); score=np.zeros((n,2)); left=np.zeros((n,2))
cap=cv2.VideoCapture(VID)
for i in range(n):
    im=cap.read()[1]
    for h in (0,1):
        wr,kn=P[i,15+h],P[i,[17+h,19+h]].mean(0); el=P[i,13+h]; d=wr-el; d=d/max(np.linalg.norm(d),1)
        c=wr+d*.08*ppm[i]; H=.42*ppm[i]*sc; s=Zz/H
        cr=cv2.warpAffine(im,np.float32([[s,0,Zz/2-c[0]*s],[0,s,Zz/2-c[1]*s]]),(Zz,Zz),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        if fl: cr=np.ascontiguousarray(cr[:,::-1])
        r=lm.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(cr,cv2.COLOR_BGR2RGB)))
        best=None
        for q,w,hd in zip(r.hand_landmarks,r.hand_world_landmarks,r.handedness):
            q=np.array([(a.x-.5,a.y-.5) for a in q]);w=np.array([(a.x,a.y,a.z) for a in w])
            isL=hd[0].score if hd[0].category_name=='Left' else 1-hd[0].score
            if fl: q[:,0]*=-1;w[:,0]*=-1;isL=1-isL
            q=q*H+c; e=np.linalg.norm(q[0]-wr)/ppm[i]
            if best is None or e<best[0]: best=(e,q,w,hd[0].score,isL)
        if best and best[0]<.12: img[i,h],wld[i,h],score[i,h],left[i,h]=best[1:]
np.savez_compressed(f'h_{name}.npz',img=img,wld=wld,score=score,left=left); print(name,[np.isfinite(img[a:b,:,0,0]).mean().round(3) for a,b in zip(CUTS,CUTS[1:])])
