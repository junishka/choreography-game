"""GEM-X result (.pt) -> joints and surface landmarks (.npz), in the footage camera's frame.
usage: gemx_points.py <gemx repo> <soma assets> landmarks.json in.pt out.npz
Writes cam (T,77,3) joints; land (T,L,3) landmark points on the skin (nose tip, ears, heels, toe tips) with their names; kp2d, K."""
import sys, json, numpy as np, torch
sys.path.insert(0, sys.argv[1])
from gem.motion.geometry import MotionGeometry
from gem.motion.frontend.joint_sets import SOMA77_JOINT_NAMES
ids = json.load(open(sys.argv[3])); names = list(ids); idx = [ids[k] for k in names]
d = torch.load(sys.argv[4], map_location='cpu', weights_only=False); p = {k: v.float() for k, v in d['pred_soma_params_incam'].items()}
g = MotionGeometry(sys.argv[2], device='cpu', apply_correctives=False, chunk_size=64); J, L = [], []
for _, c in g.iter_chunks(p): J.append(c['joints'][0].numpy()); L.append(c['vertices'][0][:, idx].numpy())
c = d['conditions']
np.savez_compressed(sys.argv[5], cam=np.concatenate(J), land=np.concatenate(L), land_names=np.array(names), names=np.array(SOMA77_JOINT_NAMES),
                    kp2d=c['kp2d_native77'][0].numpy(), K=c['K_fullimg'][0, 0].numpy(), shape=p['identity_coeffs'][0].numpy(), scale=p['scale_params'][0].numpy())
print('frames', len(np.concatenate(J)), 'landmarks', names)
