#!/bin/sh
# PP Neue Montreal is a licensed font, so it is not in this public repo.
# Usage: FONT_DIR=/path/to/PPNeueMontreal/ttf sh scripts/fonts.sh  (needs: pip install fonttools brotli)
set -e
: "${FONT_DIR:?Set FONT_DIR to the folder with the PPNeueMontreal-*.ttf files}"
OUT="$(dirname "$0")/../public/fonts"
mkdir -p "$OUT"
for w in Book BookItalic Medium MediumItalic SemiBold; do
  pyftsubset "$FONT_DIR/PPNeueMontreal-$w.ttf" \
    --unicodes="U+0000-00FF,U+0100-017F,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212" \
    --layout-features='*' --flavor=woff2 --output-file="$OUT/PPNeueMontreal-$w.woff2"
done
echo "Fonts written to $OUT"
