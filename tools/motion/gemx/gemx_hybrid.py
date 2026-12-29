"""NVIDIA GEM-X with the heavy picture models on the Mac's graphics chip and the final motion step on the processor
(that last step uses 64-bit numbers the graphics chip does not have). The person detector runs through Apple's Core ML,
which gives the same boxes as the processor route (checked: 0.0 px apart on ten frames) about a hundred times faster here.
usage: gemx_hybrid.py <gemx repo> clip.mp4 config.yaml out.pt [start duration]"""
import sys, time
from dataclasses import asdict
from pathlib import Path
from tempfile import TemporaryDirectory
repo, clip, cfg, out = sys.argv[1:5]; start = float(sys.argv[5]) if len(sys.argv) > 5 else 0.0; duration = float(sys.argv[6]) if len(sys.argv) > 6 else None
sys.path.insert(0, repo)
from gem.inference import body_video as bv
from gem.inference.video import VideoFrames, normalize_video
from gem.inference.serialization import tensor_tree, save_predictions
import onnxruntime as ort
class FastDetector(bv.YOLOXONNX):
    def __init__(self, onnx_path, **kw):
        kw['device'] = 'cpu'; super().__init__(onnx_path, **kw); o = ort.SessionOptions(); o.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
        self.sess = ort.InferenceSession(str(onnx_path), sess_options=o, providers=[('CoreMLExecutionProvider', {'ModelFormat': 'MLProgram', 'MLComputeUnits': 'CPUAndGPU'}), 'CPUExecutionProvider'])
bv.YOLOXONNX = FastDetector
config = bv.load_body_video_config(cfg); config.setdefault('camera', {})['mode'] = 'static'; t0 = time.time(); say = lambda m: print(f'[{time.time() - t0:6.0f} s] {m}', flush=True)
with TemporaryDirectory(prefix='gem-body-video-') as tmp:
    normalized = Path(tmp) / 'input.mp4'; meta = normalize_video(clip, normalized, start=start, duration=duration)
    with VideoFrames(normalized) as frames:
        sequence, tracks, camera = bv.build_body_conditions(frames, config, device='mps', progress=say)
    sequence = tensor_tree(sequence); say('Predicting native temporal Motion (processor)')
    predictor = bv.load_predictor(config['motion']['checkpoint'], config['motion'], stats_path=config['motion'].get('stats'), device='cpu')
    result = bv.run_motion(predictor, sequence, device='cpu')
meta['normalized'].pop('path', None)
save_predictions({**result, 'format': 'gem_body_video_predictions_v1', 'video': meta, 'release': config, 'conditions': sequence, 'tracking': asdict(tracks), 'camera': camera}, out)
say(f'saved {out}')
