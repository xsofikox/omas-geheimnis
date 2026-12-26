#!/bin/bash
# PNG → WebP для всех картинок в img/ (PNG-оригиналы в git не попадают).
# Запуск: bash tools/convert_images.sh   (нужен: brew install webp)
cd "$(dirname "$0")/.."
for f in img/bg/*.png img/char/*.png; do
  [ -e "$f" ] || continue
  out="${f%.png}.webp"
  if [ ! -e "$out" ] || [ "$f" -nt "$out" ]; then
    cwebp -quiet -q 82 -alpha_q 90 -resize $( [[ $f == img/bg/* ]] && echo "1536 0" || echo "0 900" ) "$f" -o "$out" && echo "$out"
  fi
done
