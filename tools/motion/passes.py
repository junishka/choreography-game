# passes.py name mode(video|image) dir(1|-1) flip rot90k scale
from common import *
import mediapipe as mp
from mediapipe.tasks import python as mpp
from mediapipe.tasks.python import vision
name,mode,dr,fl,rot,sc=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),float(sys.argv[6])
RM=vision.RunningMode
def make(): return vision.PoseLandmarker.create_from_options(vision.PoseLandmarkerOptions(base_options=mpp.BaseOptions(model_asset_path=S+'/models/pose_heavy.task'),running_mode=RM.VIDEO if mode=='video' else RM.IMAGE,num_poses=1,min_pose_detection_confidence=.2,min_pose_presence_confidence=.2,min_tracking_confidence=.35))
box=np.load('box.npz')['box']; n=len(box); Z=640
SW=list(range(33))
for a in range(1,33):
    pass
SW=[0,4,5,6,1,2,3,8,7,10,9]+[x for k in range(11,33,2) for x in (k+1,k)]
img=np.full((n,33,3),np.nan,np.float32);wld=img.copy();vis=np.zeros((n,33),np.float32)
def crop(im,i):
    cx,cy,h=box[i];h*=sc; s=Z/h; c=cv2.warpAffine(im,np.float32([[s,0,Z/2-cx*s],[0,s,Z/2-cy*s]]),(Z,Z),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    if fl: c=c[:,::-1]
    return np.ascontiguousarray(cv2.cvtColor(np.rot90(c,rot),cv2.COLOR_BGR2RGB)),h
def run(lm,im,i,ts):
    c,h=crop(im,i); mi=mp.Image(image_format=mp.ImageFormat.SRGB,data=c)
    r=lm.detect_for_video(mi,ts) if mode=='video' else lm.detect(mi)
    if not r.pose_landmarks: return
    p=np.array([(a.x-.5,a.y-.5,a.z) for a in r.pose_landmarks[0]]);w=np.array([(a.x,a.y,a.z) for a in r.pose_world_landmarks[0]]);v=np.array([a.visibility for a in r.pose_landmarks[0]])
    for q in (p,w):
        for _ in range(rot%4): q[:,0],q[:,1]=-q[:,1].copy(),q[:,0].copy()   # undo ccw rot
        if fl: q[:,0]*=-1
    if fl: p,w,v=p[SW],w[SW],v[SW]
    img[i]=p*h+[box[i,0],box[i,1],0]; wld[i]=w; vis[i]=v
cap=cv2.VideoCapture(VID); lm=make(); ts=0
if dr==1:
    for i in range(n):
        im=cap.read()[1]
        if mode=='video' and i in CUTS: lm.close();lm=make()
        run(lm,im,i,ts);ts+=33
else:
    # decode in chunks, chunk list reversed
    CH=150
    for e in range(n,0,-CH):
        s=max(0,e-CH); cap.set(cv2.CAP_PROP_POS_FRAMES,s); fr=[cap.read()[1] for _ in range(s,e)]
        for i in range(e-1,s-1,-1):
            run(lm,fr[i-s],i,ts);ts+=33
            if i in CUTS: lm.close();lm=make()
np.savez_compressed(f'p_{name}.npz',img=img,wld=wld,vis=vis); print(name,np.isfinite(img[:,0,0]).mean())
