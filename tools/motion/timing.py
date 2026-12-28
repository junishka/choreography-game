from common import *
dd=np.load('dupdiff.npy'); n=len(dd); dup=dd<.35; tau=np.arange(n).astype(float); valid=np.ones(n,bool)
for a,b in zip(CUTS,CUTS[1:]):
    dup[a]=False
    for i in range(a,b):
        lo,hi=max(a,i-45),min(b,i+46); c=np.bincount(np.arange(lo,hi)[dup[lo:hi]]%6,minlength=6)
        if c.max()<4: continue
        p=c.argmax(); j=(i-p-1)%6
        if j==5 or dup[i]: valid[i]=False
        else: tau[i]=(i-j)+1.2*j
    valid[a]=True; tau[a]=a
