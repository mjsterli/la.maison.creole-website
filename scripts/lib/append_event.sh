#!/usr/bin/env bash
# Append one event to the persistent, accumulating event calendar — but only if
# that exact line is not already present (dedupe). Existing events are never
# deleted or reordered; new runs only add.
#
# Calendar location: social-media/event-calendar.txt (one shared file across all
# runs). Override with the CALENDAR env var if needed.
#
# Usage:
#   append_event.sh "mm.dd.yyyy  Event Name — short description (city) [https://source-url]"
#
# Each event line should end with the source website URL in square brackets so
# the calendar records where the event was found.
#
# Exit status is always 0 on success whether the line was added or already
# existed; it prints "added:" or "exists:" so callers can see what happened.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
CALENDAR="${CALENDAR:-$ROOT_DIR/social-media/event-calendar.txt}"
SOURCES="${SOURCES:-$ROOT_DIR/social-media/sources-for-events.txt}"

# resort_by_date <file> — keep the comment header on top, sort event/source lines
# chronologically by the mm.dd.yyyy prefix.
resort_by_date() {
  local f="$1" t; t="$(mktemp)"
  grep -E '^#' "$f" > "$t" || true
  echo >> "$t"
  grep -E '^[0-9]{2}\.[0-9]{2}\.[0-9]{4}[[:space:]]' "$f" \
    | awk '{ key = substr($0,7,4) substr($0,1,2) substr($0,4,2); print key "\t" $0 }' \
    | sort -k1,1 -s | cut -f2- >> "$t"
  mv "$t" "$f"
}

LINE="${1:-}"
[[ -n "$LINE" ]] || { echo "append_event.sh: usage: append_event.sh 'mm.dd.yyyy  Name — desc (city)'" >&2; exit 2; }

# Validate the leading date format so the calendar stays consistent.
[[ "$LINE" =~ ^[0-9]{2}\.[0-9]{2}\.[0-9]{4}[[:space:]] ]] || {
  echo "append_event.sh: line must start with mm.dd.yyyy then whitespace: '$LINE'" >&2; exit 2; }

# Warn (don't fail) if the source URL in [brackets] is missing — the format asks
# for it, but we still allow appends so older callers keep working.
[[ "$LINE" =~ \[https?://[^][:space:]]+\]$ ]] || \
  echo "append_event.sh: note: no [source-url] at end of line — '$LINE'" >&2

mkdir -p "$(dirname "$CALENDAR")"
if [[ ! -f "$CALENDAR" ]]; then
  {
    echo "# La Maison Creole — accumulating event calendar"
    echo "# Events within ~1 hour of New Iberia, LA. Appended on each run; never deleted."
    echo "# Format: mm.dd.yyyy  Event Name — short description (city) [https://source-url]"
    echo
  } > "$CALENDAR"
fi

if grep -qxF -- "$LINE" "$CALENDAR"; then
  echo "exists: $LINE"
else
  printf '%s\n' "$LINE" >> "$CALENDAR"
  echo "added: $LINE"
fi
resort_by_date "$CALENDAR"

# Mirror the source URL (if present) into the accumulating, date-sorted sources
# file: "mm.dd.yyyy  Event Name — https://source-url".
if [[ "$LINE" =~ \[(https?://[^]]+)\]$ ]]; then
  url="${BASH_REMATCH[1]}"
  date="${LINE%%[[:space:]]*}"                       # mm.dd.yyyy
  rest="${LINE#"$date"}"; rest="${rest#"${rest%%[![:space:]]*}"}"  # strip leading ws
  name="${rest%% — *}"; name="${name%% \[*}"         # event name (before em-dash / [url])
  src="$date  $name — $url"
  if [[ ! -f "$SOURCES" ]]; then
    {
      echo "# La Maison Creole — event source URLs (date-sorted, accumulating)"
      echo "# Format: mm.dd.yyyy  Event Name — https://source-url"
      echo
    } > "$SOURCES"
  fi
  if grep -qxF -- "$src" "$SOURCES"; then
    echo "source exists: $src"
  else
    printf '%s\n' "$src" >> "$SOURCES"
    echo "source added: $src"
  fi
  resort_by_date "$SOURCES"
fi
