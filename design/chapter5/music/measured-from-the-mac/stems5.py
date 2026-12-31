# How far the voice stands in front of what plays with it, from Gemini's own renderer with the parts taken apart. Run inside the sketch folder.
import json,copy,numpy as np,render_ebb5 as R
SR=R.SR; doc=json.load(open(R.VERSIONS_JSON)); R.K.RNG=np.random.default_rng(20260510); irl,irr=R.K.build_room_ir(rt60=1.85)
def db(x): return 20*np.log10(max(1e-9,float(np.sqrt(np.mean(x**2)))))
def part(F,keep,breath=False):
    G=copy.deepcopy(F); G['notes']=[n for n in F['notes'] if keep(n['instrument'])]
    n=int(22*SR); dry=np.zeros((n,2)); wet=np.zeros((n,2)); R.place_form(dry,wet,G,0.0,base_rate=1.0,repeats=1,include_breath=breath,seed=1); return R.finish_room(dry,wet,irl,irr)
for v in 'UVW':
    F=doc['versions'][v]['forms']['certain']
    vo=part(F,lambda i:i.startswith('voice')); ot=part(F,lambda i:not i.startswith('voice'))
    G=copy.deepcopy(F); G['notes']=[]; n=int(22*SR); dry=np.zeros((n,2)); wet=np.zeros((n,2)); R.place_form(dry,wet,G,0.0,include_breath=True,seed=1); br=R.finish_room(dry,wet,irl,irr)
    out=np.concatenate([np.arange(int(k*3.6*SR),int((k*3.6+2)*SR)) for k in range(4)]); inn=np.concatenate([np.arange(int((k*3.6+2)*SR),int((k*3.6+3.6)*SR)) for k in range(4)]); five=np.arange(int(14.4*SR),int(18*SR))
    print(f'{v}: while the voice sounds: voice {db(vo[out]):.1f}, the others {db(ot[out]):.1f} (voice {db(vo[out])-db(ot[out]):+.1f} dB), breath {db(br[out]):.1f} | in the four of the breath in: the others {db(ot[inn]):.1f}, breath {db(br[inn]):.1f}, voice still ringing {db(vo[inn]):.1f} | fifth nine: the others {db(ot[five]):.1f}, breath {db(br[five]):.1f} | the others in nines 1-4 {db(ot[:int(14.4*SR)]):.1f}')
