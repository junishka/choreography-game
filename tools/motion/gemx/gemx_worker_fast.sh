#!/bin/sh
# usage: gemx_worker_fast.sh "4 6 2 ..."   One shot after another: detector through Core ML, picture models on the graphics chip, final motion on the processor.
W="$HOME/marking-tracking/work"; E="$HOME/marking-tracking/gemx-env/bin"; cd "$W/gemx-out/shots"
for id in $1; do
  [ -f "shot$id.points.npz" ] && continue
  t0=$(date +%s)
  PYTORCH_ENABLE_MPS_FALLBACK=1 "$E/python" "$W/gemx_hybrid.py" "$HOME/marking-tracking/gemx" "$W/shots/shot$id.mp4" "$W/gemx-test.yaml" "shot$id.pt" > "$W/logs/gemx-shot$id.log" 2>&1 \
    && "$E/python" -I "$W/gemx_points.py" "$HOME/marking-tracking/gemx" "$HOME/marking-tracking/gemx-soma" "$W/gemx_landmarks.json" "shot$id.pt" "shot$id.points.npz" >> "$W/logs/gemx-shot$id.log" 2>&1 \
    && echo "shot $id done in $(( $(date +%s) - t0 )) s" || echo "shot $id FAILED, see logs/gemx-shot$id.log"
done
