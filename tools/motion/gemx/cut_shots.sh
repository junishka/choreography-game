#!/bin/sh
# One clip per camera shot: every footage picture once, labelled 30 a second for the tracker.
REC="$HOME/marking-tracking/footage/Screen-Recording-2026-12-28-at-21.17.29.mov"; cd "$HOME/marking-tracking/work"
python3 -I -c "
import json
for s in json.load(open('shots.json'))['shots']: print(s['id'], s['a'], s['b'])" | while read id a b; do
  n=$((b - a)); ss=$(python3 -I -c "print($a / 25)"); t=$(python3 -I -c "print($n / 25)")
  [ -s shots/shot$id.mp4 ] || ffmpeg -v error -y -ss $ss -t $t -i "$REC" -vf "setpts=PTS+0.01/TB,fps=25,setpts=N/30/TB" -r 30 -frames:v $n -an -c:v libx264 -preset medium -crf 12 -pix_fmt yuv420p shots/shot$id.mp4 </dev/null
  got=$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames -of csv=p=0 shots/shot$id.mp4)
  echo "shot $id: wanted $n pictures, got $got"
done
