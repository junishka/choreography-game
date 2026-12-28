from final import *
Y=np.load('final.npz')['Y']; d=np.load('obs.npz'); f=np.load('fused.npz')
cost=d['cost']; ag=f['agree'][:,11:33].mean(1); vi=f['vis'][:,11:33].mean(1); wide=np.zeros(N,bool)
for s in(1,3,5): wide[CUTS[s]:CUTS[s+1]]=True
ex=np.clip(cost-.10-.12*wide,0,1); q=np.clip(1-1.7*ex,0,1)*np.clip(.55+.55*ag,0,1)*np.clip(.45+.7*vi,0,1)*np.where(wide,.85,1)
O_=d['O'][...,:2]; jj=[('lShoulder',11),('rShoulder',12),('lElbow',13),('rElbow',14),('lWrist',15),('rWrist',16),('lKnee',25),('rKnee',26),('lAnkle',27),('rAnkle',28)]
R_=np.zeros(N)
A2=np.stack([O_[:,k]-O_[:,23:25].mean(1) for _,k in jj],1)*[1,-1]; ZZ=np.load('v2.npz')['Z']; B2=np.stack([ZZ[:,cx[n],:2]-ZZ[:,0,:2] for n,_ in jj],1)
for s_,(a,b) in enumerate(zip(CUTS,CUTS[1:])):
    k=G(median_filter((A2[a:b]*B2[a:b]).sum((1,2))/(A2[a:b]**2).sum((1,2)),61),15); er=np.linalg.norm(A2[a:b]*k[:,None,None]-B2[a:b],axis=2); R_[a:b]=er.mean(1); print('front-view error cm shot',s_,'mean',(er.mean()*100).round(1),'p95',(np.percentile(er,95)*100).round(1))
r_=G(R_,1.5); q=q*np.clip(1-(r_-.07)/.15,.25,1); w_=np.where(r_>.11)[0]; print('err>11cm',[(int(g[0]),int(g[-1])) for g in np.split(w_,np.where(np.diff(w_)>6)[0]+1)])
q[911:942]=np.minimum(q[911:942],.12); q[1571:1577]=np.minimum(q[1571:1577],.45)
s=q.copy()
for a,b in zip(CUTS,CUTS[1:]): s[a:b]=np.minimum(G(q[a:b],2),1)
cf=np.clip(np.round(s*255),0,255).astype(np.uint8)
V=np.load('v2.npz'); Z32,fg=V['Z'],V['fg']; from refine import CN2,dump
p='/home/user/marking-prototype/motion/motion.json'; dump(p,Z32,fg,cf)
# ---- independent re-read + numbers
J_=json.load(open(p)); assert J_['version']==2 and J_['joints']==CN2 and len(base64.b64decode(J_['fingers']))==N*4; D=np.frombuffer(base64.b64decode(J_['data']),'<i2').reshape(-1,32,3)/1000.; C_=np.frombuffer(base64.b64decode(J_['confidence']),np.uint8)
assert len(D)==len(C_)==J_['frameCount']==N; print('bytes',os.path.getsize(p),'dur',N/30)
sp={k:np.ptp(np.linalg.norm(D[:,cx[k]]-D[:,cx[p_]],axis=1))*1000 for k,p_ in PAR.items()}; print('bone range mm max',max(sp.values()),'L/R',[(np.linalg.norm(D[:,cx['l'+k]]-D[:,cx['l'+m]],axis=1).mean()-np.linalg.norm(D[:,cx['r'+k]]-D[:,cx['r'+m]],axis=1).mean()).round(4) for k,m in(('Knee','Hip'),('Ankle','Knee'),('Elbow','Shoulder'),('Wrist','Elbow'))])
print('min y mm',D[...,1].min()*1000,'per-frame lowest pct mm',(np.percentile(D[...,1].min(1),[0,5,50,95,99,100])*1000).round())
print('x range',[(D[a:b,0,0].min().round(2),D[a:b,0,0].max().round(2)) for a,b in zip(CUTS,CUTS[1:])],'z',D[:,0,2].min().round(2),D[:,0,2].max().round(2))
Z=np.load('final.npz'); con,AT=Z['con'],Z['AT']; best=np.full(N-1,np.nan)
order=['lT','rT','lHe','rHe','lK','rK','lH','rH','lHa','rHa']; allv={}
for k in order:
    v=np.linalg.norm(np.diff(D[:,0 if k[1:]=='H' else cx[CJ[k]]][:,[0,2]],axis=0),axis=1)*30; m=con[1:,ix[k]]&con[:-1,ix[k]]; m&=np.abs(AT[1:,ix[k],0]-AT[:-1,ix[k],0])<1e-9
    m[[c-1 for c in CUTS[1:-1]]]=False; g='feet' if k[1:] in('T','He') else {'K':'knees','H':'seat','Ha':'hands'}[k[1:]]; allv.setdefault(g,[]).append(v[m]); best[m]=np.fmin(best[m],v[m])
for g,v in allv.items(): v=np.concatenate(v); print('contact speed cm/s',g,len(v),'mean',(v.mean()*100).round(2),'med',(np.median(v)*100).round(2),'p95',(np.percentile(v,95)*100).round(2),'max',(v.max()*100).round())
b_=best[np.isfinite(best)]; print('best support/frame: coverage',np.isfinite(best).mean().round(3),'mean cm/s',(b_.mean()*100).round(2),'p99',(np.percentile(b_,99)*100).round(2))
print('conf mean',C_.mean().round(),'<128',(C_<128).mean().round(3),'<64',(C_<64).mean().round(3),'per shot',[int(C_[a:b].mean()) for a,b in zip(CUTS,CUTS[1:])])
l=np.where(C_<128)[0]; print('low runs',[(int(g[0]),int(g[-1])) for g in np.split(l,np.where(np.diff(l)>4)[0]+1)])
up=(D[:,cx['head'],1]); print('ear height pct',np.percentile(up,[90,95,99]).round(3))
ac=np.linalg.norm(np.diff(D,2,axis=0),axis=2); 
for c in CUTS[1:-1]: ac[c-2:c]=0
print('acc',[(int(i)+1,CN2[ac[i].argmax()],ac[i].max().round(2)) for i in np.argsort(-ac.max(1))[:14]],'p99',np.percentile(ac.max(1),99).round(3)); print('still jitter mm/f2 (3440-3600)',(np.median(ac[3440:3600],axis=0)*1000).round(1).max(),'(5-90)',(np.median(ac[5:90],axis=0)*1000).round(1).max())

for k in('lK','rK'):
    v=np.linalg.norm(np.diff(D[:,cx[CJ[k]]][:,[0,2]],axis=0),axis=1)*30; m=con[1:,ix[k]]&con[:-1,ix[k]]; i=np.where(m&(v>.4))[0]; print(k,i[:60])

c2={k:i for i,k in enumerate(CN2)}; ex=[('Wrist','Hand'),('Wrist','Thumb'),('Wrist','Index'),('Wrist','Pinky'),('Index','Pinky'),('Heel','Toe')]
print('new bones range mm',{q+b:round(float(np.ptp(np.linalg.norm(D[:,c2[q+a]]-D[:,c2[q+b]],axis=1))*1000),2) for q in 'lr' for a,b in ex},'ear',[round(float(np.ptp(np.linalg.norm(D[:,c2['head']]-D[:,c2[q+'Ear']],axis=1))*1000),2) for q in 'lr'])
F=np.frombuffer(base64.b64decode(J_['fingers']),np.uint8).reshape(-1,4); print('fingers known share per shot L/R',[tuple((F[a:b,[0,2]]!=255).mean(0).round(2)) for a,b in zip(CUTS,CUTS[1:])],'overall',(F[:,[0,2]]!=255).mean(0).round(2))

D1=np.load('final.npz')['Y']
for nme,Q in(('v1',D1),('v2',D)):
    r=[]
    for q in 'lr':
        t,h=con[:,ix[q+'T']],con[:,ix[q+'He']]; tv,hv=[np.r_[0,np.linalg.norm(np.diff(Q[:,cx[q+k]][:,[0,2]],axis=0),axis=1)*3000] for k in('Toe','Heel')]
        for m_,v_ in((t,tv),(h&~t,hv)): m2=m_&np.r_[False,m_[:-1]]; m2[CUTS[1:-1]]=False; j_=ix[q+('T' if m_ is t else 'He')]; m2&=np.r_[False,np.abs(np.diff(AT[:,j_,0]))<1e-9]; r.append(v_[m2])
    r=np.concatenate(r); print('planted foot point cm/s',nme,len(r),'mean',r.mean().round(2),'p95',np.percentile(r,95).round(1),'>20',(r>20).mean().round(4))
