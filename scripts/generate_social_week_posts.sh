#!/usr/bin/env bash
# Generate a weekly batch using the shared researched-caption and AI-art workflow.
# Usage: scripts/generate_social_week_posts.sh <claude|codex> [mm.dd.yyyy]
# Defaults to 3 concepts; supports the same environment options as generate_social_posts.sh.
# The old hardcoded April images are no longer rendered or overwritten.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export POST_COUNT="${POST_COUNT:-3}"
exec bash "$SCRIPT_DIR/generate_social_posts.sh" "$@"
