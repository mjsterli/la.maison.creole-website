# Social post generator

Both shell entry points load [generation-brief.md](generation-brief.md) and
embed [image-generation-guide.md](image-generation-guide.md) into a single
agent request. Edit those Markdown files to change future captions and artwork.
No image API key is needed or used.

From the repository root:

```bash
# Four concepts, eight platform versions per concept.
scripts/generate_social_posts.sh codex

# Three concepts using the same workflow; date is optional.
scripts/generate_social_week_posts.sh claude 12.01.2026

# Choose the painted scene style, or alternate scenes and abstracts.
IMAGE_STYLE=illustrated scripts/generate_social_posts.sh codex
IMAGE_STYLE=mixed scripts/generate_social_posts.sh codex

# Create both versions of every event: people/faces and abstract.
IMAGE_STYLE=both scripts/generate_social_posts.sh codex

# Preview the entire assembled request; no CLI call or output folder creation.
DRY_RUN=1 scripts/generate_social_posts.sh codex 12.01.2026
```

Default artwork is **abstract with the event name**, no people or faces, using
the approved Sounds of the Season image as the style reference. Illustrated
mode includes people and expressive faces and follows the Delcambre Market and
Queen City Christmas examples. `mixed` alternates styles between events;
`both` generates both styles for every event. All four choices work with either
script and either CLI.
`POST_COUNT` may be 1–12; the standard and weekly defaults are 4 and 3.

## Outputs

```text
social-media/posts/mm.dd.yyyy/
  generation-request.md
  assets/01-event-name/
    image-generation-brief.md
    generation-prompt.txt
    generation-prompt-vertical.txt
    image-status.json
    post-image.png
  Instagram/01-event-name/
    caption.txt
    comments.txt
    post-image.png
  ...the same concept for the other seven platforms
```

Research and prompts are generated once per concept. The chosen square PNG is
copied to matching platform folders. Vertical prompts are saved, but generating
a vertical asset or video is a separate step; a square still does not complete
a Reel or Short.

For `IMAGE_STYLE=both`, keep the shared event brief in `assets/NN-event-name/`.
Each event has an `illustrated/` and an `abstract/` subfolder containing its own
prompts, `image-status.json`, and `post-image.png`. Platform folders contain
`post-image-illustrated.png` and `post-image-abstract.png`, with one shared
caption and comments file. Choose which image to publish; no default platform
`post-image.png` is created in this mode. Existing output folders are preserved.

The old ImageMagick renderer has been removed. These entry points no longer
require ImageMagick or rsvg-convert, use stock-photo fallback graphics, or
write into the hardcoded April 2026 folders. Existing posts and template
examples are preserved. Generated dated post folders remain ignored by Git.

## Image tool availability

Claude/Codex CLI access does not itself guarantee an image-generation tool.
The agent uses the imagegen skill and built-in image tool if available. If
unavailable, it saves all research, prompts and captions, marks the concept
pending, and leaves its PNGs absent. It must not fall back to old-style graphics,
call a paid image API, or claim that a prompt is a generated image.

Exit codes:

- 0: all expected caption/brief files and square PNG copies passed validation.
- 3: captions and briefs passed, but at least one image remains pending.
- 1: invalid inputs, CLI failure, incomplete files or inconsistent artwork.
  A failing CLI may also return its own exit code.

For pending artwork, open the saved event brief and `generation-prompt.txt`
in an image-capable session. Generate, inspect and save the image in
`assets/NN-event-name/post-image.png`; copy it to each matching platform
folder, and set that concept's `image-status.json` to:

```json
{
  "status": "generated",
  "style": "abstract",
  "image": "post-image.png",
  "reason": ""
}
```

Use `illustrated` when that was the selected style. Preserve prior versions.
In `both` mode, complete and update each style subfolder independently. Copy its
PNG to the matching platform filename above. One completed image does not mark
the other complete; validation reports pending artwork by event and style.
Then validate without invoking the LLM again:

```bash
python3 scripts/lib/validate_social_posts.py social-media/posts/12.01.2026 4 abstract
# For a batch that requested both versions:
python3 scripts/lib/validate_social_posts.py social-media/posts/12.01.2026 4 both
```

Validation checks folder coverage, prompt/caption presence, statuses, PNG
structure and dimensions, and matching copies. The image-capable agent and
human review still need to check event accuracy, lettering and visual quality.

## Repeat runs and configuration

Existing destinations are never overwritten. For a second batch on the same
date, choose a new destination:

```bash
OUTPUT_DIR="$PWD/social-media/posts/12.01.2026/run-02" \
  scripts/generate_social_posts.sh codex 12.01.2026
```

Dependencies: Bash, Python 3, the selected authenticated CLI, and web research
tools. Image generation additionally needs an image-capable session. Scripts
run the CLI from the repository root. `CODEX_FLAGS` and `CLAUDE_FLAGS`
retain their existing override behavior; flags are whitespace-separated.
Codex live search is enabled using `codex --search exec`.

The scripts retain the existing unattended CLI permission flags. No posts are
published or sent to social accounts by this workflow.

Run the local workflow checks with:

```bash
python3 -m unittest discover -s scripts/tests -p 'test_social_posts.py'
```
