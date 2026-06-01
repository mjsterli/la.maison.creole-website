#!/usr/bin/env bash
# Render a branded 1080x1350 La Maison Creole social post image for an event.
#
# Each --variant is a DISTINCT design (different layout, fonts, and palette) so
# the 4 posts in a batch look different from one another. Every variant works
# with OR without a background photo:
#   * --photo <file>  : use that image (e.g. an event photo downloaded online)
#                       as the background, treated to fit the design.
#   * (no --photo)     : generate a designed graphic background (gradient /
#                       plasma + shapes) so a post still works when no suitable
#                       event image can be found online.
#
# It intentionally does NOT default to the property/attraction asset photos.
#
# Text is stacked into a single column and composited as one block, so a
# headline of any length wraps without colliding with the other lines.
#
# Usage:
#   render_post_image.sh \
#     --variant  1|2|3|4 \
#     --out      <output jpg path> \
#     --kicker   "EVENT / SEASON LABEL" \
#     --headline "Main headline text" \
#     --subhead  "One supporting line." \
#     [--photo   <background image path>] \
#     [--brand   "La Maison Creole"]
#
# Variants:
#   1  Bold festival poster  — geometric sans, red→gold, energetic bottom-left
#   2  Elegant editorial     — serif + script accent, deep green, centered
#   3  Modern split          — clean sans, blue block + cream caption panel
#   4  Warm vintage band      — Bookman serif, cream bottom band, gold accents
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
LOGO="$ROOT_DIR/public/assets/maison-creole-house-logo.svg"
WORDMARK="$ROOT_DIR/public/assets/la.maison.creole.logo-v1.svg"

VARIANT="1"
PHOTO=""
OUT=""
KICKER="THIS WEEK NEAR NEW IBERIA"
HEADLINE="An event worth the trip"
SUBHEAD="Make La Maison Creole your easy basecamp."
BRAND="La Maison Creole"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --variant)  VARIANT="$2"; shift 2 ;;
    --photo)    PHOTO="$2"; shift 2 ;;
    --out)      OUT="$2"; shift 2 ;;
    --kicker)   KICKER="$2"; shift 2 ;;
    --headline) HEADLINE="$2"; shift 2 ;;
    --subhead)  SUBHEAD="$2"; shift 2 ;;
    --brand)    BRAND="$2"; shift 2 ;;
    -h|--help)  grep '^#' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) echo "render_post_image.sh: unknown arg: $1" >&2; exit 2 ;;
  esac
done

[[ -n "$OUT" ]] || { echo "render_post_image.sh: --out is required" >&2; exit 2; }
[[ -z "$PHOTO" || -f "$PHOTO" ]] || { echo "render_post_image.sh: photo not found: $PHOTO" >&2; exit 2; }
mkdir -p "$(dirname "$OUT")"

W=1080; H=1350
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

# ImageMagick here has no rsvg delegate; pre-render the SVG logos to PNG.
LOGO_PNG="$TMP_DIR/house-logo.png"
WORDMARK_PNG="$TMP_DIR/wordmark.png"
rsvg-convert -w 240 "$LOGO" -o "$LOGO_PNG"
rsvg-convert -w 400 "$WORDMARK" -o "$WORDMARK_PNG"

BG="$TMP_DIR/bg.png"
COL="$TMP_DIR/col.png"

# text_layer <out> <font> <pointsize> <fill> <boxwidth> <align W|Center|East> <text>
text_layer() {
  magick -background none -fill "$4" -font "$2" -pointsize "$3" \
    -size "${5}x" -gravity "$6" caption:"$7" "$1"
}
# spacer <width> <height> <out>  — transparent gap so appended columns line up
spacer() { magick -size "${1}x${2}" xc:none "$3"; }

case "$VARIANT" in
  1)  # ---- Bold festival poster: red→gold, geometric sans, bottom-left -------
    CW=950
    if [[ -n "$PHOTO" ]]; then
      magick "$PHOTO" -resize ${W}x${H}^ -gravity center -extent ${W}x${H} \
        \( -size ${W}x${H} gradient:'#7c120000-#5c0d00f2' \) -compose over -composite \
        \( -size ${W}x${H} xc:'#d9902226' \) -compose multiply -composite "$BG"
    else
      magick -size ${H}x${W} gradient:'#e0a83a-#7c1200' -rotate 90 \
        \( -size ${W}x${H} plasma:'#a8160033-#e0a83a22' \) -compose overlay -composite "$BG"
    fi
    magick -size ${CW}x12 xc:none -fill '#ffd27a' -draw 'rectangle 0,0 66,12' "$TMP_DIR/acc.png"
    text_layer "$TMP_DIR/k.png" Nimbus-Sans-Bold    34 '#ffd98a' $CW West "$KICKER"
    text_layer "$TMP_DIR/h.png" URW-Gothic-Demi      88 '#fff7e6' $CW West "$HEADLINE"
    text_layer "$TMP_DIR/s.png" Nimbus-Sans-Regular  33 '#ffe9bf' $CW West "$SUBHEAD"
    text_layer "$TMP_DIR/b.png" Nimbus-Sans-Bold     32 '#ffd27a' $CW West "$BRAND"
    spacer $CW 16 "$TMP_DIR/g1.png"; spacer $CW 18 "$TMP_DIR/g2.png"
    spacer $CW 22 "$TMP_DIR/g3.png"; spacer $CW 18 "$TMP_DIR/g4.png"
    magick -background none "$TMP_DIR/acc.png" "$TMP_DIR/g1.png" "$TMP_DIR/k.png" \
      "$TMP_DIR/g2.png" "$TMP_DIR/h.png" "$TMP_DIR/g3.png" "$TMP_DIR/s.png" \
      "$TMP_DIR/g4.png" "$TMP_DIR/b.png" -append "$COL"
    magick "$BG" \
      "$COL" -gravity southwest -geometry +66+72 -composite \
      \( "$LOGO_PNG" -resize 104x104 \) -gravity northeast -geometry +54+54 -composite \
      "$OUT"
    ;;

  2)  # ---- Elegant editorial: deep green, serif + script, centered ----------
    CW=900
    if [[ -n "$PHOTO" ]]; then
      magick "$PHOTO" -resize ${W}x${H}^ -gravity center -extent ${W}x${H} \
        \( -size ${W}x${H} xc:'#03281bcc' \) -compose multiply -composite "$BG"
    else
      magick -size ${W}x${H} radial-gradient:'#0a5235-#022115' \
        \( -size ${W}x${H} plasma:'#0a523522-#02211544' \) -compose overlay -composite "$BG"
    fi
    text_layer "$TMP_DIR/k.png" Z003-Medium-Italic  52 '#e7c987' $CW Center "$KICKER"
    text_layer "$TMP_DIR/h.png" Nimbus-Roman-Bold   80 '#fbf6ea' $CW Center "$HEADLINE"
    text_layer "$TMP_DIR/s.png" Nimbus-Roman-Italic 36 '#d8e6dd' $CW Center "$SUBHEAD"
    text_layer "$TMP_DIR/b.png" Nimbus-Sans-Bold    30 '#e7c987' $CW Center "$BRAND"
    magick -size ${CW}x4 xc:none -fill '#e7c987' -draw "rectangle $((CW/2-60)),0 $((CW/2+60)),4" "$TMP_DIR/div.png"
    spacer $CW 30 "$TMP_DIR/g1.png"; spacer $CW 34 "$TMP_DIR/g2.png"
    spacer $CW 34 "$TMP_DIR/g3.png"; spacer $CW 60 "$TMP_DIR/g4.png"
    magick -background none "$TMP_DIR/k.png" "$TMP_DIR/g1.png" "$TMP_DIR/h.png" \
      "$TMP_DIR/g2.png" "$TMP_DIR/div.png" "$TMP_DIR/g3.png" "$TMP_DIR/s.png" \
      "$TMP_DIR/g4.png" "$TMP_DIR/b.png" -append "$COL"
    magick "$BG" \
      "$COL" -gravity center -geometry +0+40 -composite \
      \( "$LOGO_PNG" -resize 96x96 \) -gravity north -geometry +0+96 -composite \
      "$OUT"
    ;;

  3)  # ---- Modern split: blue block + cream caption panel, clean sans -------
    CW=780; PANEL=520; TOP=$((H-PANEL))
    if [[ -n "$PHOTO" ]]; then
      magick "$PHOTO" -resize ${W}x${TOP}^ -gravity center -extent ${W}x${TOP} \
        \( -size ${W}x${TOP} gradient:'#03206b00-#03206b66' \) -compose over -composite "$TMP_DIR/top.png"
    else
      magick -size ${W}x${TOP} gradient:'#0a3aa0-#03206b' \
        \( -size ${W}x${TOP} plasma:'#0a3aa022-#02174d33' \) -compose overlay -composite "$TMP_DIR/top.png"
    fi
    magick "$TMP_DIR/top.png" \( -size ${W}x${PANEL} xc:'#f3f1ea' \) -append "$BG"
    magick -size ${CW}x10 xc:none -fill '#1d4ed8' -draw 'rectangle 0,0 72,10' "$TMP_DIR/acc.png"
    text_layer "$TMP_DIR/k.png" URW-Gothic-Demi 32 '#1d4ed8' $CW West "$KICKER"
    text_layer "$TMP_DIR/h.png" AvantGarde-Demi  68 '#0f213f' $CW West "$HEADLINE"
    text_layer "$TMP_DIR/s.png" URW-Gothic-Book  30 '#46566b' $CW West "$SUBHEAD"
    text_layer "$TMP_DIR/b.png" URW-Gothic-Demi  30 '#1d4ed8' $CW West "$BRAND"
    spacer $CW 16 "$TMP_DIR/g1.png"; spacer $CW 18 "$TMP_DIR/g2.png"
    spacer $CW 20 "$TMP_DIR/g3.png"; spacer $CW 22 "$TMP_DIR/g4.png"
    magick -background none "$TMP_DIR/acc.png" "$TMP_DIR/g1.png" "$TMP_DIR/k.png" \
      "$TMP_DIR/g2.png" "$TMP_DIR/h.png" "$TMP_DIR/g3.png" "$TMP_DIR/s.png" \
      "$TMP_DIR/g4.png" "$TMP_DIR/b.png" -append "$COL"
    magick "$BG" \
      "$COL" -gravity southwest -geometry +70+64 -composite \
      \( "$WORDMARK_PNG" -resize 128x128 \) -gravity southeast -geometry +56+150 -composite \
      "$OUT"
    ;;

  4)  # ---- Warm vintage band: cream bottom band, Bookman serif --------------
    CW=820; BAND=480; TOP=$((H-BAND))
    if [[ -n "$PHOTO" ]]; then
      magick "$PHOTO" -resize ${W}x${TOP}^ -gravity center -extent ${W}x${TOP} \
        \( -size ${W}x${TOP} gradient:'#3a210800-#3a210855' \) -compose over -composite "$TMP_DIR/top.png"
    else
      magick -size ${W}x${TOP} gradient:'#c98a2e-#6e3d10' \
        \( -size ${W}x${TOP} plasma:'#e6b25c22-#5b330e44' \) -compose overlay -composite "$TMP_DIR/top.png"
    fi
    magick "$TMP_DIR/top.png" \( -size ${W}x${BAND} xc:'#f4ead0' \) -append "$BG"
    text_layer "$TMP_DIR/k.png" Nimbus-Sans-Bold  30 '#9a6b1f' $CW West "$KICKER"
    text_layer "$TMP_DIR/h.png" URW-Bookman-Demi  64 '#4a2e0d' $CW West "$HEADLINE"
    text_layer "$TMP_DIR/s.png" URW-Bookman-Light 30 '#6b4a22' $CW West "$SUBHEAD"
    text_layer "$TMP_DIR/b.png" Nimbus-Sans-Bold  28 '#9a6b1f' $CW West "$BRAND"
    spacer $CW 14 "$TMP_DIR/g1.png"; spacer $CW 18 "$TMP_DIR/g2.png"
    spacer $CW 18 "$TMP_DIR/g3.png"
    magick -background none "$TMP_DIR/k.png" "$TMP_DIR/g1.png" "$TMP_DIR/h.png" \
      "$TMP_DIR/g2.png" "$TMP_DIR/s.png" "$TMP_DIR/g3.png" "$TMP_DIR/b.png" -append "$COL"
    magick "$BG" \
      "$COL" -gravity southwest -geometry +72+60 -composite \
      \( "$LOGO_PNG" -resize 96x96 \) -gravity southeast -geometry +56+58 -composite \
      "$OUT"
    ;;

  *)
    echo "render_post_image.sh: unknown --variant '$VARIANT' (use 1|2|3|4)" >&2
    exit 2
    ;;
esac

echo "rendered: $OUT (variant $VARIANT${PHOTO:+, photo})"
