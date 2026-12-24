#!/bin/sh
# 사용법: sh cards/render.sh blog-01  → cards/blog-01/card-01.png ~ card-05.png
set -e
dir="$(cd "$(dirname "$0")/$1" && pwd -W)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
pids=""
for n in 01 02 03 04 05; do
  # 동시에 실행해도 섞이지 않게 카드마다 임시 프로필을 따로 씀
  "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --hide-scrollbars \
    --user-data-dir="$(cd "$tmp" && pwd -W)/$n" --window-size=1080,1350 --virtual-time-budget=8000 \
    --screenshot="$dir/card-$n.png" "file:///$dir/cards.html#$n" 2>/dev/null &
  pids="$pids $!"
done
for p in $pids; do wait "$p"; done
