#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOGO="$ROOT_DIR/public/assets/maison-creole-house-logo.svg"
WORDMARK="$ROOT_DIR/public/assets/la.maison.creole.logo-v1.svg"
SANS="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_BOLD="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SERIF_BOLD="/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"

POST1_DIR="$ROOT_DIR/social-media/2026-04-20-week/01-welcome-home"
POST2_DIR="$ROOT_DIR/social-media/2026-04-20-week/02-gather-and-stay"
POST3_DIR="$ROOT_DIR/social-media/2026-04-20-week/03-explore-the-area"

mkdir -p "$POST1_DIR" "$POST2_DIR" "$POST3_DIR"

# This machine's ImageMagick has no rsvg library delegate and falls back to a
# broken snap Inkscape, so it cannot rasterize SVGs (and its internal parser
# chokes on the logo's embedded base64 raster). Pre-render the logos to PNG with
# rsvg-convert, then composite those PNGs instead of the raw SVGs.
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT
LOGO_PNG="$TMP_DIR/house-logo.png"
WORDMARK_PNG="$TMP_DIR/wordmark.png"
rsvg-convert -w 240 "$LOGO" -o "$LOGO_PNG"
rsvg-convert -w 400 "$WORDMARK" -o "$WORDMARK_PNG"

magick \
  "$ROOT_DIR/public/assets/photos/001.jpg" -resize 1080x1350^ -gravity center -extent 1080x1350 \
  \( -size 1080x1350 gradient:'#04131b00-#04131bdd' \) -compose multiply -composite \
  \( -size 1080x1350 xc:none -fill 'rgba(240,187,97,0.18)' -draw "roundrectangle 48,48 348,118 28,28" \) -composite \
  \( "$LOGO_PNG" -resize 112x112 \) -gravity northeast -geometry +58+54 -composite \
  -fill '#fff4db' -font "$SANS_BOLD" -pointsize 38 -gravity northwest -annotate +78+85 "THIS WEEK IN NEW IBERIA" \
  -fill white -font "$SERIF_BOLD" -pointsize 86 -gravity southwest -annotate +64+240 "Your Louisiana\nairbnb stay\nstarts here" \
  -fill '#f7dfb1' -font "$SANS" -pointsize 34 -gravity southwest -annotate +66+118 "Warm curb appeal, classic neighborhood charm,\nand a stay designed for easy weekends away." \
  -fill '#f0bb61' -font "$SANS_BOLD" -pointsize 30 -gravity southwest -annotate +66+60 "La Maison Creole" \
  "$POST1_DIR/post-image.jpg"

magick \
  \( "$ROOT_DIR/public/assets/photos/009.jpg" -resize 1080x810^ -gravity center -extent 1080x810 \) \
  \( -size 1080x540 xc:'#f7f1e7' \) \
  -append \
  \( "$ROOT_DIR/public/assets/photos/016.jpg" -resize 360x260^ -gravity center -extent 360x260 \) -gravity northeast -geometry +68+78 -composite \
  \( "$WORDMARK_PNG" -resize 180x180 \) -gravity southwest -geometry +68+56 -composite \
  -fill '#41525d' -font "$SANS_BOLD" -pointsize 28 -gravity northwest -annotate +380+900 "GATHER, COOK, UNWIND" \
  -fill '#102534' -font "$SERIF_BOLD" -pointsize 50 -gravity northwest -annotate +378+970 "Made for slow mornings\n& easy evenings" \
  -fill '#516470' -font "$SANS" -pointsize 25 -gravity northwest -annotate +380+1125 "A kitchen built for conversation and a living room\nthat lets everyone settle in." \
  "$POST2_DIR/post-image.jpg"

magick \
  "$ROOT_DIR/public/assets/attractions/shadows.on.the.teche.jpg" -resize 1080x1350^ -gravity center -extent 1080x1350 \
  \( -size 1080x1350 xc:none -fill 'rgba(9,24,36,0.38)' -draw "rectangle 0,0 1080,1350" \) -composite \
  \( -size 420x1350 xc:'#0d2230ee' \) -gravity east -composite \
  \( "$LOGO_PNG" -resize 116x116 \) -gravity northeast -geometry +152+80 -composite \
  -fill '#f0bb61' -font "$SANS_BOLD" -pointsize 28 -gravity northeast -annotate +74+238 "EXPLORE NEARBY" \
  -fill white -font "$SERIF_BOLD" -pointsize 48 -gravity northeast -annotate +58+405 "Stay close to\nLouisiana icons" \
  -fill '#d8e5ee' -font "$SANS" -pointsize 23 -gravity northeast -annotate +58+595 "Historic sites, local flavor,\nand easy day trips are all part\nof the stay." \
  -fill '#f0bb61' -font "$SANS_BOLD" -pointsize 26 -gravity southeast -annotate +62+74 "Book La Maison Creole" \
  "$POST3_DIR/post-image.jpg"
