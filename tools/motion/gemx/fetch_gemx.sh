#!/bin/sh
# Models for GEM-X from NVIDIA's own Hugging Face repository (not gated), the person detector from OpenMMLab, the body files from NVIDIA's SOMA-X.
set -u
W="$HOME/marking-tracking/gemx-weights"; D="$HOME/marking-tracking/gemx-detector"; S="$HOME/marking-tracking/gemx-soma"
get() { curl -sS -L --fail --retry 5 --retry-delay 5 -C - -o "$2" "$1" && echo "ok   $2" || echo "FAIL $2"; }
for f in body_config.json body_video_native77.yaml motion_native77.yaml motion_stats_raw.npz motion_native77_e774_s292175.ckpt; do get "https://huggingface.co/nvidia/GEM-X/resolve/main/$f" "$W/$f"; done
for f in SOMA_neutral.npz SOMA_template_rig.usda SOMA_procedural_transforms.json; do get "https://huggingface.co/nvidia/SOMA-X/resolve/v0.3.3/$f" "$S/$f"; done
get "https://download.openmmlab.com/mmpose/v1/projects/rtmposev1/onnx_sdk/yolox_x_8xb8-300e_humanart-a39d44ed.zip" "$D/yolox_humanart.zip" &
get "https://huggingface.co/nvidia/GEM-X/resolve/main/vitpose.pth" "$W/vitpose.pth" &
get "https://huggingface.co/nvidia/GEM-X/resolve/main/body_s240000.ckpt" "$W/body_s240000.ckpt" &
wait; echo done
