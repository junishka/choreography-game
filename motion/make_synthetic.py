"""Hand-keyed test motion in the Marking data contract. Usage: python3 make_synthetic.py [out.json]"""
import numpy as np, json, base64, sys, os
FPS=30
J=["pelvis","spine","chest","neck","head","nose","lShoulder","lElbow","lWrist","lHand","rShoulder","rElbow","rWrist","rHand",
"lHip","lKnee","lAnkle","lHeel","lToe","rHip","rKnee","rAnkle","rHeel","rToe"]
nz=lambda v:v/(np.linalg.norm(v)+1e-9)
def R(ax,deg):
    a=np.radians(deg);c,s=np.cos(a),np.sin(a)
    return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
# channel defaults. Feet & knees poles in the pelvis-yaw frame relative to the ground point under root; hands in chest frame.
D=dict(root=[0,.895,0],yaw=0,ptilt=0,proll=0,bend=0,side=0,twist=0,hyaw=0,hpitch=0,hroll=0,
 lh=[.24,-.52,.06],rh=[-.24,-.52,.06],le=[.5,-.3,-1],re=[-.5,-.3,-1],
 lf=[.1,.08,0],rf=[-.1,.08,0],lk=[.4,0,1],rk=[-.4,0,1],lt=[.35,0,1],rt=[-.35,0,1],lp=0,rp=0)
K=[]
cur=dict(D)
def k(t,reset=False,**kw):
    global cur
    cur=dict(D) if reset else dict(cur); cur.update(kw); K.append((t,dict(cur)))
k(0);k(1.5)
k(3.2,lh=[.12,.62,.12],le=[1,0,-.2],hpitch=-14,side=6,hyaw=12)                      # reach
k(4.6,rh=[-.62,.12,.15],re=[-.3,-1,-.3],side=16,hroll=8,lh=[-.12,.6,.1])
k(6,lh=[.6,.06,.2],rh=[-.6,.06,.2],le=[.2,-1,-.4],re=[-.2,-1,-.4],side=0,hpitch=0,hroll=0,hyaw=0,lf=[.34,.08,0],rf=[-.34,.08,0],lt=[.9,0,.45],rt=[-.9,0,.45],root=[0,.84,0],lk=[.9,0,.5],rk=[-.9,0,.5])
k(8,root=[0,.44,.02],lh=[.3,-.38,.3],rh=[-.3,-.38,.3],bend=8,hpitch=10)              # grand plie
k(9.6,root=[0,.84,0],lh=[.42,.42,.12],rh=[-.42,.42,.12],bend=-6,hpitch=-8)
k(11,root=[-.18,.885,0],lf=[.3,.12,.05],rf=[0,.08,0],lp=.8,rt=[-.5,0,.8],rk=[-.5,0,.8])
k(12.6,root=[-.2,.885,0],lf=[.74,1.12,.1],lk=[.5,1,.3],lt=[.8,.35,.1],lp=1,side=-14,proll=16,lh=[.42,.36,.1],rh=[-.66,.02,.1],bend=0,hpitch=0,hyaw=10) # extension
k(13.6,root=[-.2,.89,0],lf=[.76,1.2,.1])
k(15,root=[0,.88,0],proll=0,side=0,lf=[.2,.08,.05],lp=0,lt=[.4,0,1],lk=[.4,0,1],rf=[-.12,.08,0],lh=[.5,-.1,.3],rh=[-.4,-.1,.35],hyaw=0)
k(15.8,root=[.1,.80,0],yaw=-30,twist=-18,lh=[.2,-.1,.4],rh=[-.5,-.05,.2])
k(16.8,root=[.4,.955,0],yaw=170,twist=10,rf=[0,.14,0],rp=.8,lf=[.16,.48,.1],lp=1,lt=[.1,-1,.2],lk=[.8,.2,.8],lh=[.15,-.05,.36],rh=[-.15,-.05,.36],le=[1,-.1,0],re=[-1,-.1,0]) # turn
k(17.7,root=[.55,.955,0],yaw=360,twist=0)
k(18.6,root=[.6,.84,0],yaw=360,rf=[-.15,.08,0],rp=0,lf=[.16,.08,.1],lp=0,lt=[.4,0,1],lk=[.4,0,1],lh=[.55,-.05,.2],rh=[-.55,-.05,.2])
k(19.4,root=[.6,.66,0],bend=12,lh=[.3,-.45,-.1],rh=[-.3,-.45,-.1])                      # jump
k(19.75,root=[.6,.95,0],bend=-4,lf=[.1,.16,0],rf=[-.1,.16,0],lp=1,rp=1,lt=[.2,-1,.4],rt=[-.2,-1,.4],lh=[.35,.35,.2],rh=[-.35,.35,.2])
k(20.05,root=[.6,1.22,0],lf=[.32,.46,.02],rf=[-.32,.46,.02],lh=[.45,.45,.1],rh=[-.45,.45,.1],hpitch=-12)
k(20.4,root=[.6,.93,0],lf=[.12,.15,0],rf=[-.12,.15,0])
k(20.75,root=[.6,.62,0],lf=[.14,.08,0],rf=[-.14,.08,0],lp=0,rp=0,lt=[.4,0,1],rt=[-.4,0,1],bend=22,hpitch=14,lh=[.35,-.35,.25],rh=[-.35,-.35,.25])
k(22,root=[.6,.88,0],bend=0,hpitch=0,lh=D['lh'],rh=D['rh'])
CUT1=22.5
k(22.5)
# segment 2: a different place, turned away -> kneel -> sit -> roll-in
k(22.51,reset=True,root=[-.7,.86,0],yaw=-35,lf=[.12,.08,.22],rf=[-.12,.12,-.2],rp=.6,lh=[.3,.5,.2],rh=[-.4,-.2,.35],bend=-10,hpitch=-20)
k(24,root=[-.7,.85,0],bend=-16,side=-10)
k(26,root=[-.6,.47,.0],yaw=-25,rf=[-.14,.06,-.40],rp=1,rt=[-.1,-.1,-1],lf=[.14,.08,.38],lk=[.3,1,.6],rk=[-.2,-1,.6],lh=[.3,-.1,.42],rh=[-.45,-.3,.1],bend=18,side=0,hpitch=18) # kneel
k(27.6,bend=28,twist=20,lh=[.1,.15,.5],rh=[-.6,.2,-.1],hpitch=0,hyaw=-25)
k(29.6,root=[-.45,.12,0],yaw=-55,ptilt=-8,bend=26,twist=0,hyaw=20,rf=[-.16,.06,.66],rp=.5,rt=[-.2,.9,.5],rk=[-.3,1,.2],lf=[.12,.06,.42],lk=[.2,1,.2],lt=[.1,0,1],lh=[.18,-.2,.42],rh=[-.28,-.42,-.18],hpitch=10) # sit
k(32,bend=46,hpitch=28,hyaw=0,lh=[.08,-.22,.4],rh=[-.05,-.2,.42],rf=[-.1,.06,.4],rt=[-.1,0,1],rp=0)
k(34,ptilt=-24,bend=-4,hpitch=-24,lh=[.3,.4,.3],rh=[-.3,-.36,-.3],rf=[-.14,.35,.74],rp=1,rt=[-.1,.6,.8])
k(36,ptilt=-6,bend=14,hpitch=0,yaw=-10,lh=[.3,-.3,.36],rh=[-.3,-.34,.3],rf=[-.45,.06,.62],lf=[.5,.06,.6],lk=[.8,1,.2],rk=[-.8,1,.2],lp=.6,rp=.6,lt=[.3,.8,.5],rt=[-.3,.8,.5])
k(38,bend=42,lh=[.42,-.1,.5],rh=[-.42,-.1,.5],hpitch=24)
k(39.4);
N=int(39.4*FPS); T=np.arange(N)/FPS
ks=np.array([a for a,_ in K])
def ch(name):
    V=np.array([np.atleast_1d(np.array(d[name],float)) for _,d in K]); out=np.zeros((N,V.shape[1]))
    for f,t in enumerate(T):
        i=min(max(np.searchsorted(ks,t,'right')-1,0),len(ks)-2); u=(t-ks[i])/(ks[i+1]-ks[i]); u=min(max(u,0),1)
        # monotone-ish hermite: zero tangent at reversals
        def tan(i,c):
            if i==0 or i==len(ks)-1: return 0
            a=(V[i,c]-V[i-1,c])/(ks[i]-ks[i-1]); b=(V[i+1,c]-V[i,c])/(ks[i+1]-ks[i])
            return 0 if a*b<=0 else 2*a*b/(a+b)
        h=ks[i+1]-ks[i]
        for c in range(V.shape[1]):
            out[f,c]=(2*u**3-3*u*u+1)*V[i,c]+(u**3-2*u*u+u)*h*tan(i,c)+(3*u*u-2*u**3)*V[i+1,c]+(u**3-u*u)*h*tan(i+1,c)
    return out
C={n:ch(n) for n in D}
def ik(a,b,l1,l2,pole):
    d=b-a; L=np.linalg.norm(d); Lc=min(L,(l1+l2)*.997); dn=nz(d); b=a+dn*Lc
    x=(l1*l1-l2*l2+Lc*Lc)/(2*Lc); h=np.sqrt(max(l1*l1-x*x,0)); p=nz(pole-dn*np.dot(pole,dn))
    return a+dn*x+p*h, b
P=np.zeros((N,24,3))
for f in range(N):
    g=lambda n:C[n][f] if C[n].shape[1]>1 else C[n][f,0]
    t=T[f]; br=np.sin(t*1.7)*.004
    root=g('root').copy(); ground=np.array([root[0],0,root[2]]); Y=R('y',g('yaw'))
    Rp=Y@R('z',g('proll'))@R('x',g('ptilt'))
    X={}; X['pelvis']=root
    X['lHip']=root+Rp@[.088,0,0]; X['rHip']=root+Rp@[-.088,0,0]
    b,s,tw=g('bend'),g('side'),g('twist')
    R1=Rp@R('z',-g('proll')*.4)@R('y',tw*.4)@R('z',s*.5)@R('x',b*.6); R2=R1@R('y',tw*.6)@R('z',s*.5-g('proll')*.3)@R('x',b*.6)
    X['spine']=root+R1@[0,.225,-.01]; X['chest']=X['spine']+R2@[0,.235+br,0]
    X['lShoulder']=X['chest']+R2@[.165,0,0];X['rShoulder']=X['chest']+R2@[-.165,0,0]
    X['neck']=X['chest']+R2@nz(np.array([0,.11,.025+b*.0006]))*.115
    Rh=R2@R('x',-b*.45)@R('y',g('hyaw'))@R('z',g('hroll'))@R('x',g('hpitch'))
    X['head']=X['neck']+Rh@[0,.085,.015]; X['nose']=X['head']+Rh@[0,-.015,.105]
    for S,sg in(('l',1),('r',-1)):
        sh=X[S+'Shoulder']; ha=g(S+'h'); lift=max(0,ha[1])*.07
        sh=sh+R2@[-sg*lift*.4,lift,0]; X[S+'Shoulder']=sh
        e,w=ik(sh,X['chest']+R2@ha,.27,.235,R2@g(S+'e')); X[S+'Elbow']=e;X[S+'Wrist']=w
        X[S+'Hand']=w+nz(nz(w-e)+.25*(R2@[0,-.3,.5]))*.085
        an=ground+Y@g(S+'f'); kn,an=ik(X[S+'Hip'],an,.395,.385,Y@g(S+'k')); X[S+'Knee']=kn;X[S+'Ankle']=an
        td=nz(Y@g(S+'t')); shin=nz(an-kn); pt=g(S+'p')
        fdir=nz(nz(td-shin*0)*(1-pt)+pt*nz(td*.35+shin)); dn=nz(shin*.8+[0,-.2,0]-fdir*np.dot(shin*.8+[0,-.2,0],fdir))
        X[S+'Heel']=an-fdir*.045+dn*.05; X[S+'Toe']=an+fdir*.15+dn*.055
    for j,n in enumerate(J): P[f,j]=X[n]
mn=P[:,:,1].min(1); P[:,:,1]+=np.maximum(0,.012-mn)[:,None]
rng=np.random.default_rng(4)
conf=np.full(N,.92)+rng.normal(0,.02,N)
def dip(a,b,v):
    w=np.clip(np.minimum(T-a,b-T)/.5,0,1); return w*v
conf-=dip(23.5,28.5,.7)+dip(16,17.8,.3)
lo=np.clip((.9-conf)/.7,0,1)
n=rng.normal(0,1,(N,24,3)); kern=np.hanning(9);kern/=kern.sum()
for j in range(24):
    for c in range(3): n[:,j,c]=np.convolve(n[:,j,c],kern,'same')
P+=n*lo[:,None,None]*np.array([.008,.008,.03])
c=int(CUT1*FPS)+1
out=dict(version=1,fps=FPS,unit="mm",joints=J,frameCount=N,segments=[dict(start=0,end=c),dict(start=c,end=N)],
 confidence=base64.b64encode((np.clip(conf,0,1)*255).astype(np.uint8).tobytes()).decode(),
 data=base64.b64encode(np.round(P*1000).astype('<i2').tobytes()).decode())
o=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'synthetic.json')
json.dump(out,open(o,'w')); print(o,N,'frames')
