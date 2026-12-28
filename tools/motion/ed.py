s=open('refine.py').read()
i=s.index("        # knee swivel"); j=s.index("        F_=np.concatenate([t,n],1)")
s=s[:i]+'''        # knee: keep its place in the picture; if it bends the wrong way in depth, change only its depth. straight legs follow the toes
        axl=nz(an-g(q+'Hip')); fr0=nz(np.cross(g('lHip')-g('rHip'),g('spine')-g('pelvis'))); fr0=sdir(nz(fr0+.5*nz(np.cross(g('lShoulder')-g('rShoulder'),g('chest')-g('pelvis')))),.03)
        k0=kv-(kv*axl).sum(1,keepdims=True)*axl; de=np.minimum(0,(k0*fr0).sum(1)); dz=-de*fr0[:,2]/(fr0[:,2]**2+.12); lim=2*np.abs(k0[:,2]); dz=np.where(dz*k0[:,2]<0,np.clip(dz,-lim,lim),0); k0=k0.copy(); k0[:,2]+=G(dz,1.5); k0=k0-(k0*axl).sum(1,keepdims=True)*axl
        tp=t-(t*axl).sum(1,keepdims=True)*axl; tp=tp-np.minimum(0,(tp*fr0).sum(1,keepdims=True))*fr0; bw=np.clip((bend-.025)/.05,0,1)**2
        pt=nz(k0)*bw[:,None]+tp*(1-bw[:,None])*.35; pw_=.03+bw*(1+20*kc); po=nz(k0+1e-7)*bw[:,None]+nz(tp+1e-6)*(1-bw[:,None]); 
        po=pen3(po,pw_,adapt(kv*2,.012)*1.2)
        def polef(ax_): return po
'''+s[j:]
open('refine.py','w').write(s)
