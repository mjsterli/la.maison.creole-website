#!/usr/bin/env bash
# Generate 4 unique, ready-to-publish social media posts for La Maison Creole,
# adapted to every target platform, using a local LLM CLI (claude or codex).
#
# The 4 posts are tied to festivals / holidays / events happening near
# New Iberia, LA around the run date. The chosen LLM does the web research,
# writes the caption files, and renders branded post images via
# scripts/lib/render_post_image.sh.
#
# Usage:
#   scripts/generate_social_posts.sh <claude|codex> [mm.dd.yyyy]
#
#   <engine>      required: which CLI to drive — "claude" or "codex"
#   [mm.dd.yyyy]  optional: override the run date (defaults to today)
#
# Env overrides (advanced):
#   CLAUDE_FLAGS  flags passed to `claude -p` (default: --dangerously-skip-permissions)
#   CODEX_FLAGS   flags passed to `codex exec` (default: enables web search + workspace write)
#   DRY_RUN=1     build the prompt and print the command, but don't call the LLM
#
# Output:
#   social-media/posts/<mm.dd.yyyy>/<Platform>/NN-<slug>/{source-image.jpg,post-image.jpg,caption.txt,comments.txt}
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RENDER_SCRIPT="$ROOT_DIR/scripts/lib/render_post_image.sh"
APPEND_EVENT="$ROOT_DIR/scripts/lib/append_event.sh"
BRIEF_TEMPLATE="$ROOT_DIR/social-media/post-generator/generation-brief.md"
# Persistent, accumulating files shared across all runs (never overwritten).
CALENDAR="$ROOT_DIR/social-media/event-calendar.txt"
SOURCES="$ROOT_DIR/social-media/sources-for-events.txt"

die() { echo "Error: $*" >&2; exit 1; }

# --- args ---------------------------------------------------------------------
ENGINE="${1:-}"
RUN_DATE="${2:-$(date +%m.%d.%Y)}"

case "$ENGINE" in
  claude|codex) ;;
  ""|-h|--help)
    grep '^#' "$0" | sed 's/^# \{0,1\}//'
    [[ -z "$ENGINE" ]] && exit 2 || exit 0 ;;
  *) die "engine must be 'claude' or 'codex' (got '$ENGINE')" ;;
esac

[[ "$RUN_DATE" =~ ^[0-9]{2}\.[0-9]{2}\.[0-9]{4}$ ]] || die "date must be mm.dd.yyyy (got '$RUN_DATE')"
command -v "$ENGINE" >/dev/null 2>&1 || die "'$ENGINE' CLI not found on PATH"
command -v magick    >/dev/null 2>&1 || die "ImageMagick 'magick' not found (needed to render images)"
command -v rsvg-convert >/dev/null 2>&1 || die "'rsvg-convert' not found (needed to render the logo)"
[[ -f "$BRIEF_TEMPLATE" ]] || die "generation brief not found: $BRIEF_TEMPLATE"
[[ -f "$RENDER_SCRIPT"   ]] || die "image renderer not found: $RENDER_SCRIPT"
[[ -f "$APPEND_EVENT"    ]] || die "event appender not found: $APPEND_EVENT"
chmod +x "$RENDER_SCRIPT" "$APPEND_EVENT" 2>/dev/null || true

# Long, human date for the prompt (e.g. "Sunday, May 31, 2026").
RUN_DATE_ISO="${RUN_DATE:6:4}-${RUN_DATE:0:2}-${RUN_DATE:3:2}"
RUN_DATE_LONG="$(date -d "$RUN_DATE_ISO" +"%A, %B %-d, %Y" 2>/dev/null || echo "$RUN_DATE")"

OUTPUT_DIR="$ROOT_DIR/social-media/posts/$RUN_DATE"
mkdir -p "$OUTPUT_DIR"

# --- platform list ------------------------------------------------------------
PLATFORMS_LIST=(Facebook Instagram X TikTok Pinterest "YouTube Shorts" "Google Business Profile" Vrbo)
PLATFORMS="$(printf -- '- %s\n' "${PLATFORMS_LIST[@]}")"

# --- assemble the prompt ------------------------------------------------------
PROMPT="$(
  RUN_DATE="$RUN_DATE" RUN_DATE_LONG="$RUN_DATE_LONG" REPO_ROOT="$ROOT_DIR" \
  OUTPUT_DIR="$OUTPUT_DIR" RENDER_SCRIPT="$RENDER_SCRIPT" \
  APPEND_EVENT="$APPEND_EVENT" CALENDAR="$CALENDAR" \
  PLATFORMS="$PLATFORMS" \
  python3 - "$BRIEF_TEMPLATE" <<'PY'
import os, sys
tmpl = open(sys.argv[1]).read()
for k in ("RUN_DATE","RUN_DATE_LONG","REPO_ROOT","OUTPUT_DIR","RENDER_SCRIPT","APPEND_EVENT","CALENDAR","PLATFORMS"):
    tmpl = tmpl.replace("{{%s}}" % k, os.environ[k])
sys.stdout.write(tmpl)
PY
)"

echo "Engine:      $ENGINE"
echo "Run date:    $RUN_DATE ($RUN_DATE_LONG)"
echo "Output dir:  $OUTPUT_DIR"
echo "Calendar:    $CALENDAR (accumulating)"
echo "Sources:     $SOURCES (accumulating)"
echo "Platforms:   ${PLATFORMS_LIST[*]}"
echo

if [[ "${DRY_RUN:-0}" == "1" ]]; then
  echo "----- DRY RUN: prompt that would be sent to $ENGINE -----"
  echo "$PROMPT"
  exit 0
fi

# --- invoke the chosen CLI ----------------------------------------------------
case "$ENGINE" in
  claude)
    # Headless print mode. Bypass interactive permission prompts so the agent
    # can web-search, write files, and run the renderer unattended.
    read -r -a flags <<< "${CLAUDE_FLAGS:---dangerously-skip-permissions}"
    claude -p "$PROMPT" "${flags[@]}"
    ;;
  codex)
    # Non-interactive exec with web search enabled and workspace write access.
    if [[ -n "${CODEX_FLAGS:-}" ]]; then
      read -r -a flags <<< "$CODEX_FLAGS"
    else
      flags=(--dangerously-bypass-approvals-and-sandbox -c tools.web_search=true)
    fi
    codex exec "${flags[@]}" "$PROMPT"
    ;;
esac

echo
echo "Done. Review generated posts under: $OUTPUT_DIR"
