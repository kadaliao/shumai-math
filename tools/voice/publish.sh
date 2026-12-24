#!/bin/bash
# 把录音传到 GitHub Release（标签 voice），一个专题一个压缩包；网站发布时会从那里取回。
#   tools/voice/publish.sh [专题…]      不写就是全部
set -e; cd "$(dirname "$0")/../.."
gh release view voice >/dev/null 2>&1 || gh release create voice --title '视频配音' --notes '视频讲解的旁白录音，网站发布时自动取用。' --latest=false
mkdir -p media/tar
for d in "${@:-$(ls videos)}"; do for x in $d; do
  files=$(for j in videos/$x/*.voice.json; do [ -f "$j" ] || continue; b=$(basename "$j" .voice.json); v=$(node -p "JSON.parse(require('fs').readFileSync('$j','utf8')).v"); [ -f "media/voice/$b.$v.m4a" ] && echo "$b.$v.m4a"; done)
  [ -n "$files" ] || continue
  tar -cf "media/tar/voice-$x.tar" -C media/voice $files
  gh release upload voice "media/tar/voice-$x.tar" --clobber
  echo "$x：$(echo "$files" | wc -l | tr -d ' ') 支"
done; done
