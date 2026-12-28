from extras import *
import hashlib
Z,Z2,Y1,con,AT,R,inf,pt,HC=build(); fg=np.load('v21.npz')['fg']; P_='/home/user/marking-prototype/motion/'
for a,b in((489,501),(2318,2324)): pt[a:b,1]=255          # hand at the mouth / hidden behind the thigh: not judgeable
pt[3870:3892,1]=np.where(pt[3870:3892,1]==255,255,0)        # claw hand, not pointing (by eye)
g=pt[279:402,0]; g[:]=254                                   # one held pointing pose, tracker gaps filled (by eye)
J2=json.load(open(P_+'motion.v2.json')); cf=np.frombuffer(base64.b64decode(J2['confidence']),np.uint8).copy(); w=rampm(N,[(1053,1059)],0,3); cf=np.minimum(cf,np.round(255-w*(255-95))).astype(np.uint8)
b64=lambda x:base64.b64encode(np.ascontiguousarray(x).tobytes()).decode(); data=J2.pop('data'); J2.update(confidence=b64(cf),fingers=b64(fg),point=b64(pt),handConfidence=b64(HC),data=b64(np.round(Z*1000).astype('<i2'))); json.dump(J2,open(P_+'motion.json','w')); json.dump(J2,open('v21test.json','w'))
J=json.load(open(P_+'motion.json')); D=np.frombuffer(base64.b64decode(J['data']),'<i2').reshape(-1,32,3)/1000.; q2=json.load(open(P_+'motion.v2.json'))
print('keys',list(J),'version',J['version'],'fingers same as v2',J['fingers']==q2['fingers'],'segments same',J['segments']==q2['segments'],'lens',[len(base64.b64decode(J[k])) for k in('confidence','fingers','point','handConfidence','data')],N, os.path.getsize(P_+'motion.json'))
bn=dict(PAR); bn.update({q+k:q+'Wrist' for q in 'lr' for k in KN}); bn.update({q+'Ear':'head' for q in 'lr'}); print('bone range mm max',max((np.ptp(np.linalg.norm(D[:,c2[k]]-D[:,c2[p]],axis=1))*1000).round(2) for k,p in bn.items()),'min y mm',D[...,1].min()*1000)
print('--- contact table, exported files')
sup={q:np.concatenate([r[q+'hand'] for r in R]) for q in 'lr'}; Dv=lambda f,n:np.frombuffer(base64.b64decode(json.load(open(P_+f))['data']),'<i2').reshape(-1,n,3)/1000.
table({'v1':Dv('motion.v1.json',24),'v2':Dv('motion.v2.json',32),'v21':D},con,AT,sup)
print('point known',(pt!=255).mean(0).round(3),'pointing',((pt>127)&(pt<255)).sum(0)); 
for si in(0,1): print('LR'[si],rn(np.where((pt[:,si]>127)&(pt[:,si]<255))[0],3))
print('hc median',np.median(HC,axis=0),'<64',(HC<64).mean(0).round(2),'>=128',(HC>=128).mean(0).round(2),'conf<128',(cf<128).mean().round(3))
O_=np.load('obs.npz')['O'][...,:2]; jj=[('lShoulder',11),('rShoulder',12),('lElbow',13),('rElbow',14),('lWrist',15),('rWrist',16),('lKnee',25),('rKnee',26),('lAnkle',27),('rAnkle',28)]
A2=np.stack([O_[:,k]-O_[:,23:25].mean(1) for _,k in jj],1)*[1,-1]
for nm,Q in(('v2',Dv('motion.v2.json',32)),('v2.1',D)):
    B2=np.stack([Q[:,c2[n],:2]-Q[:,0,:2] for n,_ in jj],1); o=[]
    for a,b in zip(CUTS,CUTS[1:]): k=G(median_filter((A2[a:b]*B2[a:b]).sum((1,2))/(A2[a:b]**2).sum((1,2)),61),15); o.append((np.linalg.norm(A2[a:b]*k[:,None,None]-B2[a:b],axis=2).mean()*100).round(2))
    print('front error cm per shot',nm,o)
from refine import legx
for nm,Q in(('v2',Dv('motion.v2.json',32)),('v2.1',D)): dz=legx(Q); ok=np.isfinite(dz)&(Q[:,0,1]>.35); print(nm,'leg crossings',ok.sum(),'<7cm',(abs(dz[ok])<.07).sum()); s0=dz if nm=='v2' else s0; 
b=np.isfinite(s0)&np.isfinite(dz)&(np.sign(s0)!=np.sign(dz)); print('leg order changed',rn(np.where(b)[0]))
