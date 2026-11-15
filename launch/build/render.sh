#!/usr/bin/env bash
# Rasterise build/render/*.html with headless Chrome at 2x, then write 1x copies.
# Headless Chrome reports a viewport 88px shorter than --window-size, so the
# window is oversized and the PNG cropped back to the exact frame.
set -euo pipefail
cd "$(dirname "$0")/.."
export HOME="${HOME:-/home/ubuntu}"
CHROME="${CHROME:-google-chrome}"
CHROME_CHROME_PX=88
node build/build-frames.mjs
mkdir -p assets/frames/4k assets/refs assets/plates build/tmp

shoot () { # name width height outdir
  local name=$1 w=$2 h=$3 out=$4
  "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --allow-file-access-from-files --force-device-scale-factor=2 \
    --default-background-color=00000000 --virtual-time-budget=4000 \
    --window-size="$w,$((h + CHROME_CHROME_PX))" \
    --screenshot="build/tmp/$name-raw.png" \
    "file://$PWD/build/render/$name.html" >/dev/null 2>&1
  ffmpeg -v error -y -i "build/tmp/$name-raw.png" \
    -vf "crop=$((w * 2)):$((h * 2)):0:0" "build/tmp/$name@2x.png"
  ffmpeg -v error -y -i "build/tmp/$name@2x.png" \
    -vf "scale=$w:$h:flags=lanczos" -pix_fmt rgba "$out/$name.png"
  if [ "$out" = "assets/frames" ] && [[ "$name" != bg-* ]]; then
    if [[ "$name" == *lower-third* ]]; then
      cp "build/tmp/$name@2x.png" "assets/frames/4k/$name.png"   # keep alpha
    else
      ffmpeg -v error -y -i "build/tmp/$name@2x.png" -q:v 2 "assets/frames/4k/$name.jpg"
    fi
  fi
  printf '  %-22s %sx%s\n' "$name" "$w" "$h"
}

for f in 01-hook-16x9 02-product-16x9 03-quote-16x9 04-live-16x9; do shoot "$f" 1920 1080 assets/frames; done
for f in 05-hook-9x16 06-live-9x16; do shoot "$f" 1080 1920 assets/frames; done
shoot 07-keyart-1x1 1080 1080 assets/frames
shoot 08-lower-third 1920 1080 assets/frames
for f in bg-16x9; do shoot "$f" 1920 1080 assets/frames; done
for f in bg-9x16; do shoot "$f" 1080 1920 assets/frames; done
shoot bg-1x1 1080 1080 assets/frames
for f in brand-sheet storyboard; do shoot "$f" 1920 1080 assets/refs; done

# transparent logo exports, kept at 2x for compositing
shoot_raw () { # name width height out
  local name=$1 w=$2 h=$3 out=$4
  "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --allow-file-access-from-files --force-device-scale-factor=2 \
    --default-background-color=00000000 --virtual-time-budget=3000 \
    --window-size="$w,$((h + CHROME_CHROME_PX))" \
    --screenshot="build/tmp/$name-raw.png" \
    "file://$PWD/build/render/$name.html" >/dev/null 2>&1
  ffmpeg -v error -y -i "build/tmp/$name-raw.png" \
    -vf "crop=$((w * 2)):$((h * 2)):0:0" -pix_fmt rgba "$out/$name.png"
  printf '  %-24s %sx%s @2x\n' "$name" "$w" "$h"
}
for f in plate-01-register plate-02-schedule plate-03-consult plate-04-order plate-05-bill plate-06-report; do
  shoot_raw "$f" 1400 240 assets/plates
done
shoot_raw logo-lockup-light 1600 460 assets/logo
shoot_raw logo-lockup-dark 1600 460 assets/logo
shoot_raw logo-mark-light 520 520 assets/logo
shoot_raw logo-mark-lime 520 520 assets/logo
