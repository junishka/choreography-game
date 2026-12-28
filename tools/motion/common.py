import numpy as np, cv2, sys
S='/tmp/claude-0/s/487787979640/scratchpad'; VID=S+'/work/cfr30.mp4'
CUTS=[0,1165,1302,2183,2280,2828,2933,3905]
LR=[(11,13,15,19),(23,25,27,31)]; 
def frames(idx):
    idx=sorted(set(int(i) for i in idx)); out={}; cap=cv2.VideoCapture(VID); i=0; want=set(idx)
    while i<=idx[-1]:
        ok=cap.grab()
        if not ok: break
        if i in want: out[i]=cap.retrieve()[1]
        i+=1
    return out
L=(60,60,255); R=(80,255,80); C=(0,255,255)
def draw(im,p,s=1,off=(0,0),th=2):
    if not np.isfinite(p[0,0]): return
    q=((p[:,:2]-off)*s).astype(int)
    def l(a,b,c): cv2.line(im,tuple(q[a]),tuple(q[b]),c,th,cv2.LINE_AA)
    l(11,12,C);l(23,24,C);
    for d,c in ((0,L),(1,R)):
        l(11+d,23+d,C)
        for a,b in ((11,13),(13,15),(15,19),(23,25),(25,27),(27,29),(29,31),(27,31)): l(a+d,b+d,c)
        cv2.circle(im,tuple(q[7+d]),3,c,-1)
    cv2.circle(im,tuple(q[0]),4,(255,0,255),-1)
