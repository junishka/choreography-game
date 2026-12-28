from lock import *
def build():
    Z,Z2,Y1,con,AT,R,inf=main_lock(); pt=np.full((N,2),255,np.uint8); hc=np.zeros((N,2)); lowc=np.load('obs.npz')['lowc']
    for s,(a,b) in enumerate(zip(CUTS,CUTS[1:])):
        for si,q in enumerate('lr'):
            h=inf[s][q+'hc'].copy(); m=R[s][q+'hand']; h=np.where(m,np.maximum(h,.85),h); hc[a:b,si]=np.clip(G(h,2),0,1)*(1-lowc[a:b])
            if f'cur{si}' not in inf[s]: continue
            t0,c=inf[s][f'cur{si}']
            if len(t0)<5: continue
            v=median_filter(c[:,2],7); tt=np.arange(b-a); y=np.clip(pen3(np.interp(tt,t0,v)[:,None],1.,60.)[:,0],0,1); near=np.abs(tt[:,None]-t0[None]).min(1)<=3; near&=np.convolve(near,np.ones(7),'same')>=5; y=np.where(y<.12,0,y); pt[a:b,si][near]=np.round(y[near]*254)
    HC=np.round(hc*255).astype(np.uint8); return Z,Z2,Y1,con,AT,R,inf,pt,HC
if __name__=='__main__':
    Z,Z2,Y1,con,AT,R,inf,pt,HC=build(); np.savez_compressed('extras.npz',pt=pt,hc=HC); print('min y',Z[...,1].min())
    print('point known',(pt!=255).mean(0).round(3)); 
    for si in(0,1): print('LR'[si],'pointing runs >127',rn(np.where((pt[:,si]>127)&(pt[:,si]<255))[0],3))
    print('handconf mean',HC.mean(0).round(),'<64',(HC<64).mean(0).round(2),'>160',(HC>160).mean(0).round(2),[tuple(HC[a:b].mean(0).round().astype(int)) for a,b in zip(CUTS,CUTS[1:])])
    for r,si in(((285,400),0),((2360,2390),1),((3380,3400),1)): p=pt[r[0]:r[1],si]; print(r,'known',(p!=255).mean().round(2),'vals',p[::6])
