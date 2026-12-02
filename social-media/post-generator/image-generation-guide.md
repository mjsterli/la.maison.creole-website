# Event artwork generation guide

Use this guide together with the caption brief. Create original AI artwork that
captures each event's researched essence. Default style: **{{IMAGE_STYLE}}**.
The event title belongs in the artwork; logistical details belong in the caption.
Choose `illustrated` for people and faces, `abstract` for symbolic work without
people, `mixed` to alternate styles between events, or `both` to create two
separate versions of every event. Apply the people restrictions only to abstract
artwork, never to the illustrated version.

## Research before prompting

Start with `{{SOURCES}}`, then open the current organizer and tourism
pages. Verify year, date, local start time, actual city, venue, admission and
distinctive activities. Record direct source links, date checked, and any
conflicts or unknowns. Treat a past year's program as historical context.
Separate confirmed details from creative interpretation. Never substitute
another similarly named event or promise unverified performers or amenities.

For each concept, write `image-generation-brief.md` with research summary,
verified fields, visual hook, property connection, art direction, exact title,
source notes and limitations. Frame La Maison Creole as a New Iberia home base;
do not imply event sponsorship, guaranteed availability, included services,
exact drive times, discounts or ticket packages.

## Visual family and references

Inspect the relevant local reference images before using them as style inputs:

- Illustrated: `{{REPO_ROOT}}/social-media/templates/delcambre-seafood-farmers-market/delcambre-seafood-farmers-market-feed.png`
- Illustrated holiday: `{{REPO_ROOT}}/social-media/templates/queen-city-christmas/queen-city-christmas-feed.png`
- Abstract with title: `{{REPO_ROOT}}/social-media/templates/sounds-of-the-season/sounds-of-the-season-abstract-titled-square.png`
- Abstract without title: `{{REPO_ROOT}}/social-media/templates/sounds-of-the-season/sounds-of-the-season-abstract-square.png`

These supply style, not event facts. Read their accompanying briefs when useful.
Do not copy church imagery into food events or parade imagery into concerts.
Do not use property photos as illustration backgrounds.

Shared finish: rich painterly shading, confident graphic forms, layered depth,
subtle printed texture, tasteful colors, strong focal point, readable lettering.
Avoid photo collages, flat stock icons, generic gradients and template panels.

### Abstract

Create a lyrical, event-specific composition from symbolic forms, textures,
motion, light and regional cues. No people, faces, hands, bodies, silhouettes,
figurative statues, anthropomorphic objects or face-like patterns. Use
recognizable motifs blended into abstraction: musical resonance and instrument
curves for a concert; water, nets and harvest shapes for a seafood market;
rhythmic light and ornament for a parade. It must communicate this event rather
than look like an unrelated decorative background.

Use refined upright serif lettering, generous spacing and a balanced hierarchy.
The approved abstract concert image is the typography reference. Do not reuse
the oversized flowing script of the illustrated images.

### Illustrated

Create an inviting scene showing the event's distinctive activity and setting,
with naturally depicted people and expressive faces as part of the event scene.
Show welcoming visitors, performers or vendors appropriate to the actual event.
Use the illustrated
Delcambre and Queen City images as style references: painted editorial detail,
human warmth, layered storytelling and expressive headline lettering.
Do not present imagined crowds, architecture, costumes or floats as verified
documentary details.

### Mixed

Alternate illustrated and abstract concepts, starting with illustrated for
post 01. Vary composition, typography, lighting and event-specific palette
between posts without losing the shared painted finish.

### Both

Generate **two separate images for every event**: one illustrated scene with
people and faces, and one abstract composition without any people or faces.
Keep the verified event details and event name consistent across both images.
Create distinct prompts and compositions using each style's rules above.
Do not blend them into a single image or alternate styles between events.

Keep one shared `image-generation-brief.md` in the event's asset folder, covering
both directions. Create `illustrated/` and `abstract/` subfolders there, each
with its own `generation-prompt.txt`, `generation-prompt-vertical.txt`,
`image-status.json`, and generated `post-image.png`. Copy each finished PNG to
every platform's event folder as `post-image-illustrated.png` and
`post-image-abstract.png`, respectively. Both versions share the platform caption;
the user can choose the image when publishing. Do not create a default
`post-image.png` in the platform folder for this mode.

## Prompt and output contract

Save the **exact final prompt** in `generation-prompt.txt`. Include:

- Use case: ads-marketing; new square event artwork.
- Role of each reference: style reference, never an edit target by default.
- Verified event identity and essence.
- Scene or symbolic motifs, composition, light, palette and texture.
- Text verbatim: the event name, with deliberate line breaks and typography.
  If shortening is essential, keep the full name in the brief and explain the
  approved-style short form. No invented slogans or ambiguous event names.
- Constraints specific to the selected style, plus no official logos, invented
  sponsors, watermarks, spelling errors, fabricated dates or full caption text.

Generate a square PNG at least 1024 pixels on each side. Preserve the original
resolution (the approved examples are 1254×1254). A 1080×1080 export is optional;
never stretch or crop away important lettering. For vertical channels, supply
`generation-prompt-vertical.txt` for a new 9:16 composition with safe space
for platform controls. A single still is not a finished Reel or Short.

Use the available built-in image generation tool and imagegen skill. Inspect
the output for event relevance, text accuracy, readability, anatomy where
applicable, and the absolute absence of people/faces in abstract work. Fix
specific issues with the image tool. Save the chosen original in this run's
asset folder and copy identical PNG bytes to each platform's matching folder.
In `both` mode, inspect and save each version separately and verify both outputs.

Never call `render_post_image.sh`, draw replacements with ImageMagick,
SVG/HTML/canvas, download stock art as a substitute, or silently use an API.
No `OPENAI_API_KEY` is required for the built-in workflow.

## When the CLI has no image tool

Tool availability depends on the agent session. A Markdown prompt does not add
an image model to a CLI. Discover the available tools before promising images.

If image generation is unavailable or fails, complete the source research,
all captions and all prompt files. Set `image-status.json` to pending with
the actual reason, and leave the corresponding canonical/platform PNGs absent.
In `both` mode, track status independently in each style subfolder; preserve a
completed version even if the other is pending. Never copy an
older event image or create a placeholder to make the run appear complete.

The user can open the saved brief and prompt in an image-capable session,
generate and inspect the artwork, save it to the documented PNG paths, and
update the status to generated. Then rerun the validator. Do not start a fresh
batch or rewrite the captions just to finish pending images.
