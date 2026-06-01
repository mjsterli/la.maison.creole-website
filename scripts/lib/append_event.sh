#!/usr/bin/env bash
# Append one event to the persistent, accumulating event calendar — but only if
# that exact line is not already present (dedupe). Existing events are never
# deleted or reordered; new runs only add.
#
# Calendar location: social-media/event-calendar.txt (one shared file across all
# runs). Override with the CALENDAR env var if needed.
#
# Usage:
#   append_event.sh "mm.dd.yyyy  Event Name — short description (city)"
#
# Exit status is always 0 on success whether the line was added or already
# existed; it prints "added:" or "exists:" so callers can see what happened.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
CALENDAR="${CALENDAR:-$ROOT_DIR/social-media/event-calendar.txt}"

LINE="${1:-}"
[[ -n "$LINE" ]] || { echo "append_event.sh: usage: append_event.sh 'mm.dd.yyyy  Name — desc (city)'" >&2; exit 2; }

# Validate the leading date format so the calendar stays consistent.
[[ "$LINE" =~ ^[0-9]{2}\.[0-9]{2}\.[0-9]{4}[[:space:]] ]] || {
  echo "append_event.sh: line must start with mm.dd.yyyy then whitespace: '$LINE'" >&2; exit 2; }

mkdir -p "$(dirname "$CALENDAR")"
if [[ ! -f "$CALENDAR" ]]; then
  {
    echo "# La Maison Creole — accumulating event calendar"
    echo "# Events within ~1 hour of New Iberia, LA. Appended on each run; never deleted."
    echo "# Format: mm.dd.yyyy  Event Name — short description (city)"
    echo
  } > "$CALENDAR"
fi

if grep -qxF -- "$LINE" "$CALENDAR"; then
  echo "exists: $LINE"
else
  printf '%s\n' "$LINE" >> "$CALENDAR"
  echo "added: $LINE"
fi
