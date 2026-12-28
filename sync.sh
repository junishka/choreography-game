#!/bin/sh
# Copy the cloud working copy into this clone, leaving the root README alone.
# Usage: sh sync.sh /path/to/working/copy
set -e
src="${1:?path to working copy}"
(cd "$src" && tar -cf - --exclude=node_modules --exclude=.git --exclude='*.npz' --exclude='*.task' \
  --exclude='*.mp4' --exclude='*.mov' --exclude='*.wav' --exclude=__pycache__ --exclude=./README.md .) | tar -xf -
