# solid.py out json frames-expr cols cell : source | occluding capsule figure (front). torso front=cyan back=brown, palm=yellow back-of-hand=blue
from common import *
import json,base64
def load(p):
    J=json.load(open(p)); n=len(J['joints']); D=np.frombuffer(base64.b64decode(J['data']),'<i2').reshape(-1,n,3)/1000.; return J['joints'],D
LC={'l':(70,70,255),'r':(80,210,80)}
def capz(img,zb,p,q,r0,r1,col,s,W,H,ox,oy,shade=True):
    n=max(2,int(np.hypot(*(q-p)[:2])*s/1.5)); 
    for t in np.linspace(0,1,n):
        c=p*(1-t)+q*t; r=r0*(1-t)+r1*t; x,y=ox+c[0]*s,oy-c[1]*s; R=r*s; x0,x1,y0,y1=int(max(0,x-R)),int(min(W-1,x+R+1)),int(max(0,y-R)),int(min(H-1,y+R+1))
        if x1<=x0 or y1<=y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); d2=((X-x)**2+(Y-y)**2)/(R*R); m=d2<1; zz=c[2]+r*np.sqrt(np.maximum(0,1-d2)); sub=zb[y0:y1,x0:x1]; m&=zz>sub; sub[m]=zz[m]; sh=.45+.55*np.sqrt(np.maximum(0,1-d2)); img[y0:y1,x0:x1][m]=(np.array(col)[None]*sh[m][:,None])
def tri(img,zb,P,col,s,W,H,ox,oy,bias=0):
    a=np.array([[ox+p[0]*s,oy-p[1]*s] for p in P]); lo=np.maximum(np.floor(a.min(0)),0).astype(int); hi=np.minimum(np.ceil(a.max(0))+1,[W,H]).astype(int)
    if (hi<=lo).any(): return
    X,Y=np.meshgrid(np.arange(lo[0],hi[0]),np.arange(lo[1],hi[1])); T=np.linalg.det(np.c_[a[1]-a[0],a[2]-a[0]]); 
    if abs(T)<1e-6: return
    u=((X-a[0,0])*(a[2,1]-a[0,1])-(Y-a[0,1])*(a[2,0]-a[0,0]))/T; v=((a[1,0]-a[0,0])*(Y-a[0,1])-(a[1,1]-a[0,1])*(X-a[0,0]))/T; m=(u>=-.02)&(v>=-.02)&(u+v<=1.02)
    zz=P[0][2]*(1-u-v)+P[1][2]*u+P[2][2]*v+bias; sub=zb[lo[1]:hi[1],lo[0]:hi[0]]; m&=zz>sub; sub[m]=zz[m]; img[lo[1]:hi[1],lo[0]:hi[0]][m]=col
def fig(names,Q,cell,ctr,scale=2.1):
    W,H=int(cell*.85),cell; im=np.full((H,W,3),30.); zb=np.full((H,W),-9.); s=cell/scale; ox=W/2-ctr*s; oy=H*.95; j=lambda k:Q[names.index(k)]
    arg=(s,W,H,ox,oy); cv2.line(im,(0,int(oy)),(W,int(oy)),(110,110,110),1)
    lS,rS,lH,rH,ch,pe=map(j,('lShoulder','rShoulder','lHip','rHip','chest','pelvis')); up=ch-pe; lat=(lS-rS)+(lH-rH); fr=np.cross(lat,up); fr/=np.linalg.norm(fr)+1e-9   # dancer front
    sp=j('spine')
    for sgn,col in((1,(230,200,60)),(-1,(40,90,150))):
        o=fr*sgn*.085; sm=sp+o; hl=(lH-rH)*.5*1.5
        A,B,C_,D_=lS*1+o*.8,rS*1+o*.8,pe+hl*.95+o,pe-hl*.95+o; m1,m2=sp+hl*.75+o,sp-hl*.75+o
        for t in((A,B,m1),(B,m2,m1),(m1,m2,C_),(m2,D_,C_)): tri(im,zb,t,col,*arg)
    capz(im,zb,lS,rS,.05,.05,(120,120,120),*arg); capz(im,zb,lH,rH,.08,.08,(120,120,120),*arg); capz(im,zb,ch,j('neck'),.045,.04,(150,170,200),*arg)
    hd,no=j('head'),j('nose'); capz(im,zb,hd,hd+1e-3,.095,.095,(60,80,110),*arg); f=(no-hd)/np.linalg.norm(no-hd); fc=hd+f*.045; capz(im,zb,fc,fc+1e-3,.075,.075,(190,215,255),*arg); capz(im,zb,no,no+f*.01,.02,.015,(0,0,255),*arg)
    for q in 'lr':
        c=np.array(LC[q],float)
        for a,b,r0,r1,m in(('Shoulder','Elbow',.045,.037,.75),('Elbow','Wrist',.036,.025,1),('Hip','Knee',.07,.048,.75),('Knee','Ankle',.046,.03,1),('Ankle','Heel',.03,.022,1),('Heel','Toe',.02,.02,1),('Ankle','Toe',.028,.018,1)): capz(im,zb,j(q+a),j(q+b),r0,r1,c*m,*arg)
        if q+'Index' in names:
            w,i_,p_,t_=map(j,(q+'Wrist',q+'Index',q+'Pinky',q+'Thumb')); n=np.cross(i_-w,p_-w)*(1 if q=='r' else -1); n/=np.linalg.norm(n)+1e-9; yh=(i_+p_)/2-w; tip=yh/np.linalg.norm(yh)*.075
            for sg,col in((1,(0,230,255)),(-1,(255,90,40))):
                o=n*.012*sg; 
                for t in((w+o,i_+o,p_+o),(i_+o,i_+tip+o,p_+o),(p_+o,i_+tip+o,p_+tip*.8+o)): tri(im,zb,t,col,*arg,bias=.004)
            capz(im,zb,w,t_,.013,.011,c,*arg); capz(im,zb,t_,t_+(t_-w)*.7,.011,.008,c,*arg)
        else: capz(im,zb,j(q+'Wrist'),j(q+'Hand')+ (j(q+'Hand')-j(q+'Wrist'))*.8,.025,.015,c,*arg)
    return im.astype(np.uint8)
def sheet(out,path,idx,cols,cell):
    names,D=load(path); box=np.load('box.npz')['box']; F=frames(idx); c=[]
    for i in idx:
        x,y,h=box[i]; h*=.8; s=cell/h; w=int(cell*.85); im=cv2.warpAffine(F[i],np.float32([[s,0,w/2-x*s],[0,s,cell/2-y*s]]),(w,cell),flags=cv2.INTER_CUBIC); im=cv2.convertScaleAbs(im,alpha=1.5,beta=10); cv2.putText(im,str(i),(3,14),0,.45,(255,255,255),1)
        Y=D[i]; e=Y.max(0)-Y.min(0); sc=max(e[1]*1.15,e[0]*1.3,.8); ctr=(Y[:,0].max()+Y[:,0].min())/2; Y=Y.copy(); Y[:,1]-=max(0,Y[:,1].min()-.02)
        c.append(np.hstack([im,fig(names,Y,cell,ctr,sc),np.full((cell,4,3),255,np.uint8)]))
    while len(c)%cols:c.append(c[0]*0)
    cv2.imwrite(out,np.vstack([np.hstack(c[k:k+cols]) for k in range(0,len(c),cols)]),[1,88])
if __name__=='__main__': sheet(sys.argv[1],sys.argv[2],list(eval(sys.argv[3])),int(sys.argv[4]),int(sys.argv[5]))
