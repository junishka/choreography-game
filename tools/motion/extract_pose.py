"""Run MediaPipe pose tracking over the clip, shot by shot.

Usage: extract_pose.py <video> <model.task> <out.npz>
Saves per-frame image landmarks, world landmarks and visibility.
"""
import sys
import numpy as np
import cv2
import mediapipe as mp
from mediapipe.tasks import python as mpp
from mediapipe.tasks.python import vision

video, model, out = sys.argv[1], sys.argv[2], sys.argv[3]
CUTS = [38.8333, 43.4, 72.7667, 76.0, 94.2667, 97.7667]
FPS = 30.0

cap = cv2.VideoCapture(video)
n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
W = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
H = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
cut_frames = sorted({int(round(c * FPS)) for c in CUTS})
print("frames", n, "size", W, H, "cuts", cut_frames, flush=True)


def make():
    opts = vision.PoseLandmarkerOptions(
        base_options=mpp.BaseOptions(model_asset_path=model),
        running_mode=vision.RunningMode.VIDEO,
        num_poses=1,
        min_pose_detection_confidence=0.3,
        min_pose_presence_confidence=0.3,
        min_tracking_confidence=0.3,
        output_segmentation_masks=False,
    )
    return vision.PoseLandmarker.create_from_options(opts)


img = np.full((n, 33, 3), np.nan, np.float32)
wld = np.full((n, 33, 3), np.nan, np.float32)
vis = np.zeros((n, 33), np.float32)
shot = np.zeros(n, np.int16)

lm = make()
ts = 0
cur_shot = 0
for i in range(n):
    ok, frame = cap.read()
    if not ok:
        break
    if i in cut_frames:
        lm.close()
        lm = make()
        cur_shot += 1
    shot[i] = cur_shot
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    res = lm.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb), ts)
    ts += 33
    if res.pose_landmarks:
        p = res.pose_landmarks[0]
        q = res.pose_world_landmarks[0]
        img[i] = [(a.x * W, a.y * H, a.z * W) for a in p]
        wld[i] = [(a.x, a.y, a.z) for a in q]
        vis[i] = [a.visibility for a in p]
    if i % 300 == 0:
        print(i, "detected" if res.pose_landmarks else "none", flush=True)

np.savez_compressed(out, img=img, wld=wld, vis=vis, shot=shot, W=W, H=H, fps=FPS)
print("done; detected frames", int(np.isfinite(img[:, 0, 0]).sum()), "of", n)
