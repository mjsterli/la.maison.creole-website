#!/usr/bin/env bash
# Render a branded 1080x1350 La Maison Creole social post image for an event.
#
# Each --variant is a DISTINCT design (different layout, fonts, and palette) so
# the 4 posts in a batch look different from one another.
#
# Background priority:
#   1. --photo <file>  : use that image (e.g. an event photo found online).
#   2. --motif <name>  : GENERATE an event graphic — a themed scene built around
#                        a large icon of the event (so the image depicts the
#                        event, not just an abstract background).
#   3. neither         : a plain themed gradient (last-resort fallback only).
#
# It never uses the property/attraction asset photos. The only logo used is
# la.maison.creole.logo-v1.svg (per brand direction).
#
# Usage:
#   render_post_image.sh \
#     --variant  1|2|3|4 \
#     --out      <output jpg path> \
#     --kicker   "EVENT / SEASON LABEL" \
#     --headline "Main headline text" \
#     --subhead  "One supporting line." \
#     [--motif   pirate|shrimp|sugarcane|gumbo|fireworks|music|food|festival] \
#     [--photo   <background image path>] \
#     [--brand   "La Maison Creole"]
#
# Variants: 1 bold poster · 2 elegant editorial · 3 modern split · 4 vintage band
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
WORDMARK="$ROOT_DIR/public/assets/la.maison.creole.logo-v1.svg"
EMOJI_FONT="Noto Color Emoji"

VARIANT="1"; PHOTO=""; MOTIF=""; OUT=""
KICKER="THIS WEEK NEAR NEW IBERIA"
HEADLINE="An event worth the trip"
SUBHEAD="Make La Maison Creole your easy basecamp."
BRAND="La Maison Creole"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --variant)  VARIANT="$2"; shift 2 ;;
    --photo)    PHOTO="$2"; shift 2 ;;
    --motif)    MOTIF="$2"; shift 2 ;;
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
TMP_DIR="$(mktemp -d)"; trap 'rm -rf "$TMP_DIR"' EXIT
WORDMARK_PNG="$TMP_DIR/wordmark.png"
rsvg-convert -w 440 "$WORDMARK" -o "$WORDMARK_PNG"

# text_layer <out> <font> <pt> <fill> <boxwidth> <align W|Center|East> <text>
text_layer() { magick -background none -fill "$4" -font "$2" -pointsize "$3" \
  -size "${5}x" -gravity "$6" caption:"$7" "$1"; }
spacer() { magick -size "${1}x${2}" xc:none "$3"; }

# event_graphic <motif> <out.png> — themed scene with a large event icon, drawn
# as an SVG (emoji glyphs render as crisp silhouettes via rsvg/Pango/Cairo).
event_graphic() {
  local motif="$1" out="$2" c1 c2 glyph mainfill accfill svg="$TMP_DIR/scene.svg"
  case "$motif" in
    pirate)    c1="#28394b"; c2="#0a141f"; glyph="🏴‍☠️"; mainfill="#f3ead2"; accfill="#8493a3";;
    shrimp)    c1="#15828f"; c2="#06343d"; glyph="🦐"; mainfill="#ff7a4d"; accfill="#ffd3b0";;
    sugarcane) c1="#5d8c2a"; c2="#233c10"; glyph="🌾"; mainfill="#e7c24a"; accfill="#c4e08c";;
    gumbo)     c1="#c4692b"; c2="#581808"; glyph="🍲"; mainfill="#f3ead2"; accfill="#ffcaa0";;
    fireworks) c1="#152a55"; c2="#060e22"; glyph="🎆"; mainfill="#ffd27a"; accfill="#9fc0ff";;
    music)     c1="#5a2a7a"; c2="#1c0e2c"; glyph="🎷"; mainfill="#ffd27a"; accfill="#d6b0ff";;
    food)      c1="#b5462a"; c2="#4d1407"; glyph="🍤"; mainfill="#ffd9a3"; accfill="#ffb27a";;
    *)         c1="#3a4a5a"; c2="#10181f"; glyph="🎉"; mainfill="#f0d9a8"; accfill="#9fb0c0";;
  esac
  cat > "$svg" <<EOF
<svg xmlns="http://www.w3.org/2000/svg" width="$W" height="$H" viewBox="0 0 $W $H">
 <defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0.45" y2="1">
   <stop offset="0" stop-color="$c1"/><stop offset="1" stop-color="$c2"/>
  </linearGradient>
  <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0.48" stop-color="$c2" stop-opacity="0"/>
   <stop offset="1" stop-color="#000000" stop-opacity="0.62"/>
  </linearGradient>
 </defs>
 <rect width="$W" height="$H" fill="url(#bg)"/>
 <g font-family="$EMOJI_FONT" fill="$accfill" opacity="0.15">
  <text x="90"  y="250" font-size="150">$glyph</text>
  <text x="880" y="210" font-size="120">$glyph</text>
  <text x="150" y="800" font-size="135">$glyph</text>
  <text x="900" y="780" font-size="150">$glyph</text>
  <text x="470" y="1010" font-size="115">$glyph</text>
 </g>
 <text x="540" y="560" font-family="$EMOJI_FONT" font-size="430" fill="$mainfill"
       text-anchor="middle">$glyph</text>
 <rect width="$W" height="$H" fill="url(#shade)"/>
</svg>
EOF
  rsvg-convert -w "$W" -h "$H" "$svg" -o "$out"
}

# make_base <out> — full 1080x1350 background for the current photo/motif/fallback.
make_base() { # $2,$3 = fallback gradient colors
  if [[ -n "$PHOTO" ]]; then
    magick "$PHOTO" -resize ${W}x${H}^ -gravity center -extent ${W}x${H} \
      \( -size ${W}x${H} gradient:'#00000000-#000000cc' \) -compose over -composite "$1"
  elif [[ -n "$MOTIF" ]]; then
    event_graphic "$MOTIF" "$1"
  else
    magick -size ${W}x${H} gradient:"${2}-${3}" "$1"
  fi
}

BG="$TMP_DIR/bg.png"; COL="$TMP_DIR/col.png"; BASE="$TMP_DIR/base.png"

case "$VARIANT" in
  1)  # ---- Bold festival poster: geometric sans, bottom-left ----------------
    CW=950; make_base "$BASE" '#e0a83a' '#7c1200'; cp "$BASE" "$BG"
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
    magick "$BG" "$COL" -gravity southwest -geometry +66+72 -composite \
      \( "$WORDMARK_PNG" -resize 188x188 \) -gravity northeast -geometry +48+44 -composite "$OUT"
    ;;

  2)  # ---- Elegant editorial: serif + script, centered, text low ------------
    CW=900; make_base "$BASE" '#0a5235' '#022115'; cp "$BASE" "$BG"
    text_layer "$TMP_DIR/k.png" Z003-Medium-Italic  52 '#e7c987' $CW Center "$KICKER"
    text_layer "$TMP_DIR/h.png" Nimbus-Roman-Bold   78 '#fbf6ea' $CW Center "$HEADLINE"
    text_layer "$TMP_DIR/s.png" Nimbus-Roman-Italic 36 '#e8eee9' $CW Center "$SUBHEAD"
    text_layer "$TMP_DIR/b.png" Nimbus-Sans-Bold    30 '#e7c987' $CW Center "$BRAND"
    magick -size ${CW}x4 xc:none -fill '#e7c987' -draw "rectangle $((CW/2-60)),0 $((CW/2+60)),4" "$TMP_DIR/div.png"
    spacer $CW 26 "$TMP_DIR/g1.png"; spacer $CW 28 "$TMP_DIR/g2.png"
    spacer $CW 28 "$TMP_DIR/g3.png"; spacer $CW 40 "$TMP_DIR/g4.png"
    magick -background none "$TMP_DIR/k.png" "$TMP_DIR/g1.png" "$TMP_DIR/h.png" \
      "$TMP_DIR/g2.png" "$TMP_DIR/div.png" "$TMP_DIR/g3.png" "$TMP_DIR/s.png" \
      "$TMP_DIR/g4.png" "$TMP_DIR/b.png" -append "$COL"
    magick "$BG" "$COL" -gravity south -geometry +0+120 -composite \
      \( "$WORDMARK_PNG" -resize 200x200 \) -gravity north -geometry +0+64 -composite "$OUT"
    ;;

  3)  # ---- Modern split: graphic/photo top + cream caption panel ------------
    CW=780; PANEL=520; TOP=$((H-PANEL))
    make_base "$BASE" '#0a3aa0' '#03206b'
    magick "$BASE" -gravity north -crop ${W}x${TOP}+0+0 +repage \
      \( -size ${W}x${PANEL} xc:'#f3f1ea' \) -append "$BG"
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
    magick "$BG" "$COL" -gravity southwest -geometry +70+64 -composite \
      \( "$WORDMARK_PNG" -resize 150x150 \) -gravity southeast -geometry +56+150 -composite "$OUT"
    ;;

  4)  # ---- Warm vintage band: cream bottom band, Bookman serif --------------
    CW=820; BAND=480; TOP=$((H-BAND))
    make_base "$BASE" '#c98a2e' '#6e3d10'
    magick "$BASE" -gravity north -crop ${W}x${TOP}+0+0 +repage \
      \( -size ${W}x${BAND} xc:'#f4ead0' \) -append "$BG"
    text_layer "$TMP_DIR/k.png" Nimbus-Sans-Bold  30 '#9a6b1f' $CW West "$KICKER"
    text_layer "$TMP_DIR/h.png" URW-Bookman-Demi  64 '#4a2e0d' $CW West "$HEADLINE"
    text_layer "$TMP_DIR/s.png" URW-Bookman-Light 30 '#6b4a22' $CW West "$SUBHEAD"
    text_layer "$TMP_DIR/b.png" Nimbus-Sans-Bold  28 '#9a6b1f' $CW West "$BRAND"
    spacer $CW 14 "$TMP_DIR/g1.png"; spacer $CW 18 "$TMP_DIR/g2.png"
    spacer $CW 18 "$TMP_DIR/g3.png"
    magick -background none "$TMP_DIR/k.png" "$TMP_DIR/g1.png" "$TMP_DIR/h.png" \
      "$TMP_DIR/g2.png" "$TMP_DIR/s.png" "$TMP_DIR/g3.png" "$TMP_DIR/b.png" -append "$COL"
    magick "$BG" "$COL" -gravity southwest -geometry +72+60 -composite \
      \( "$WORDMARK_PNG" -resize 150x150 \) -gravity southeast -geometry +56+58 -composite "$OUT"
    ;;

  *) echo "render_post_image.sh: unknown --variant '$VARIANT' (use 1|2|3|4)" >&2; exit 2 ;;
esac

echo "rendered: $OUT (variant $VARIANT${MOTIF:+, motif=$MOTIF}${PHOTO:+, photo})"
