#!/usr/bin/env bash
# Generate researched captions and AI artwork for La Maison Creole.
#
# Usage: scripts/generate_social_posts.sh <claude|codex> [mm.dd.yyyy]
#
# Env:
#   IMAGE_STYLE=abstract|illustrated|mixed|both (default: abstract, with event title)
#   POST_COUNT=4              number of distinct event concepts (1-12)
#   OUTPUT_DIR=<path>         optional empty destination, useful for another run
#   DRY_RUN=1                 print the complete prompt without invoking a CLI
#   CLAUDE_FLAGS / CODEX_FLAGS override the existing CLI invocation flags
#
# Outputs: social-media/posts/<mm.dd.yyyy>/assets/NN-<slug>/ with research,
# prompts, artwork and status; platform folders with captions and PNG artwork.
# Exit: 0 = assets verified; 3 = captions/briefs ready but image generation pending.
# Requires an image-capable agent for completed artwork. No API fallback.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BRIEF_TEMPLATE="$ROOT_DIR/social-media/post-generator/generation-brief.md"
IMAGE_BRIEF="$ROOT_DIR/social-media/post-generator/image-generation-guide.md"
APPEND_EVENT="$ROOT_DIR/scripts/lib/append_event.sh"
CALENDAR="$ROOT_DIR/social-media/event-calendar.txt"
SOURCES="$ROOT_DIR/social-media/sources-for-events.txt"

die() { echo "Error: $*" >&2; exit 1; }
ENGINE="${1:-}"
RUN_DATE="${2:-$(date +%m.%d.%Y)}"
case "$ENGINE" in
  claude|codex) ;;
  ""|-h|--help)
    sed -n 's/^# \{0,1\}//p' "$0"
    [[ -z "$ENGINE" ]] && exit 2 || exit 0 ;;
  *) die "engine must be 'claude' or 'codex' (got '$ENGINE')" ;;
esac
[[ $# -le 2 ]] || die "usage: $0 <claude|codex> [mm.dd.yyyy]"
command -v python3 >/dev/null 2>&1 || die "'python3' not found"
POST_COUNT="${POST_COUNT:-4}"
IMAGE_STYLE="${IMAGE_STYLE:-abstract}"
[[ "$POST_COUNT" =~ ^([1-9]|1[0-2])$ ]] || die "POST_COUNT must be 1-12"
case "$IMAGE_STYLE" in abstract|illustrated|mixed|both) ;; *) die "IMAGE_STYLE must be abstract, illustrated, mixed, or both" ;; esac

RUN_DATE_LONG="$(python3 - "$RUN_DATE" <<'PY'
import datetime, re, sys
value = sys.argv[1]
try:
    if not re.fullmatch(r"\d{2}\.\d{2}\.\d{4}", value):
        raise ValueError()
    day = datetime.datetime.strptime(value, "%m.%d.%Y")
except ValueError:
    sys.exit("Error: date must be a valid mm.dd.yyyy calendar date")
print(day.strftime("%A, %B %d, %Y"))
PY
)"
OUTPUT_DIR="${OUTPUT_DIR:-$ROOT_DIR/social-media/posts/$RUN_DATE}"
OUTPUT_DIR="$(python3 - "$OUTPUT_DIR" <<'PY'
from pathlib import Path
import sys
print(Path(sys.argv[1]).resolve())
PY
)"
for file in "$BRIEF_TEMPLATE" "$IMAGE_BRIEF" "$APPEND_EVENT"; do
  [[ -f "$file" ]] || die "required file not found: $file"
done

PROMPT="$(
  RUN_DATE="$RUN_DATE" RUN_DATE_LONG="$RUN_DATE_LONG" REPO_ROOT="$ROOT_DIR" \
  OUTPUT_DIR="$OUTPUT_DIR" APPEND_EVENT="$APPEND_EVENT" CALENDAR="$CALENDAR" \
  SOURCES="$SOURCES" POST_COUNT="$POST_COUNT" IMAGE_STYLE="$IMAGE_STYLE" \
  python3 - "$BRIEF_TEMPLATE" "$IMAGE_BRIEF" <<'PY'
import os, re, sys
from pathlib import Path
text = Path(sys.argv[1]).read_text()
text = text.replace("{{IMAGE_GENERATION_GUIDE}}", Path(sys.argv[2]).read_text())
keys = ("RUN_DATE", "RUN_DATE_LONG", "REPO_ROOT", "OUTPUT_DIR", "APPEND_EVENT",
        "CALENDAR", "SOURCES", "POST_COUNT", "IMAGE_STYLE")
text = re.sub(r"\{\{(" + "|".join(keys) + r")\}\}", lambda m: os.environ[m[1]], text)
if re.search(r"\{\{[A-Z_]+\}\}", text):
    sys.exit("Error: unresolved generation-brief placeholder")
sys.stdout.write(text)
PY
)"

printf 'Engine: %s\nRun date: %s\nOutput: %s\nPosts: %s\nImage style: %s\n' \
  "$ENGINE" "$RUN_DATE_LONG" "$OUTPUT_DIR" "$POST_COUNT" "$IMAGE_STYLE"
if [[ "${DRY_RUN:-0}" == "1" ]]; then
  printf '\n%s\n' "$PROMPT"
  exit 0
fi
command -v "$ENGINE" >/dev/null 2>&1 || die "'$ENGINE' CLI not found on PATH"
# Refuse to replace an earlier batch; use OUTPUT_DIR for a separate run.
mkdir -p "$(dirname "$OUTPUT_DIR")"
mkdir "$OUTPUT_DIR" || die "output already exists; choose a new OUTPUT_DIR to preserve it"
printf '%s\n' "$PROMPT" > "$OUTPUT_DIR/generation-request.md"
# Run from the repository so relative paths, instructions and tools resolve there.
cd "$ROOT_DIR"
case "$ENGINE" in
  claude)
    read -r -a flags <<< "${CLAUDE_FLAGS:---dangerously-skip-permissions}"
    claude -p "$PROMPT" "${flags[@]}"
    ;;
  codex)
    if [[ -n "${CODEX_FLAGS:-}" ]]; then
      read -r -a flags <<< "$CODEX_FLAGS"
    else
      flags=(--dangerously-bypass-approvals-and-sandbox)
    fi
    codex --search exec "${flags[@]}" "$PROMPT"
    ;;
esac
python3 "$ROOT_DIR/scripts/lib/validate_social_posts.py" "$OUTPUT_DIR" "$POST_COUNT" "$IMAGE_STYLE"
