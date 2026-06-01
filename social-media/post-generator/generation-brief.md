Goal: Generate 4 unique, ready-to-publish social media posts for the vacation
rental **La Maison Creole** in New Iberia, Louisiana, and adapt each of the 4
posts to every target platform listed below.

You are running as an autonomous CLI agent with file-system and web tools. Do
the research, write the files, download or generate the images yourself, and
finish the whole job. Do not ask the user questions — make reasonable choices.

## Context

- Property: La Maison Creole — a boutique Airbnb vacation rental in New Iberia,
  LA (Acadiana / South Louisiana / Cajun Country).
- Audience: travelers planning a weekend getaway or short vacation to the area.
- Today's date (the run date) is: {{RUN_DATE_LONG}} ({{RUN_DATE}}).
- Repository root: {{REPO_ROOT}}
- Booking is via Airbnb; brand voice is warm, relaxed, inviting.

## Step 1 — Build the event calendar (use web search)

Search the web for festivals, holidays, fairs, food/music/cultural events, and
seasonal happenings **within about a 1-hour drive of New Iberia, LA** — e.g.
New Iberia, Lafayette, St. Martinville, Breaux Bridge, Abbeville, Avery Island,
Jeanerette, Morgan City, Franklin. Focus on events dated **on or after
{{RUN_DATE}}** (look ~2–3 months ahead).

Add each event to the persistent, **accumulating** calendar:

    {{CALENDAR}}

This file is shared across every run and grows over time — **append only, never
delete or overwrite existing events.** Use the provided helper for each event,
which appends in the correct format and skips exact duplicates:

    {{APPEND_EVENT}} "mm.dd.yyyy  Event Name — short description (city) [https://source-url]"

End every line with the **source website URL in square brackets `[ ]`** — the
page where you found the event. The helper re-sorts the file by date on each
append and skips exact duplicates. It also mirrors the source URL into a
date-sorted `sources-for-events.txt` automatically, so you don't write that file
yourself.

Run the web search **every time** and append any new events you find. Do not
invent events, dates, or source URLs. Aim to add ~8–15 real entries per run
(duplicates from prior runs are skipped automatically).

## Step 2 — Choose 4 post concepts

From the calendar, pick **4 distinct upcoming events/holidays** (different dates
and themes) to feature. Each post needs:
- a short Title (e.g. "Sugarcane Festival Weekend"),
- a two-digit kebab-case slug: `01-<slug>` … `04-<slug>`,
- a chosen image variant **1, 2, 3, or 4** — use a *different* variant for each
  of the 4 posts so they look visually distinct (see Step 5).

## Step 3 — Images (do NOT use the property/attraction asset files)

Do not use any images from `public/assets/`. For each post, get an
event-relevant image one of two ways:

1. **Find one online.** Search for an image clearly free to reuse (Wikimedia
   Commons, public domain, Creative Commons, or an official event press kit that
   permits use). Download it with `curl -L` into the post folder as
   `source-image.jpg`. If you are not confident it is free to use, do NOT use
   it — fall back to option 2.
2. **Generate one.** If no suitable free image is found, skip `--photo` and let
   the renderer produce a designed graphic background (no source-image.jpg).

## Step 4 — Build the output

Base output directory (already created for you):

    {{OUTPUT_DIR}}

The 4 post **themes and images are the SAME across every platform** — only the
caption copy changes per platform. Render each post's image **once**, then copy
it into every platform's matching post folder.

Create one top-level folder per platform using these exact names:

{{PLATFORMS}}

For **every platform** and **every one of the 4 posts**, create:

    {{OUTPUT_DIR}}/<Platform>/NN-<slug>/
        post-image.jpg      # the rendered branded image (Step 5)
        source-image.jpg    # ONLY if you downloaded a free online image
        caption.txt         # platform-adapted copy (format below)
        comments.txt        # the suggested first comment only

Efficient approach: render each post's image once, then `cp` it (and the
downloaded source, if any) into the other platforms' matching `NN-<slug>`
folders. Write fresh, platform-tailored `caption.txt` / `comments.txt` in each.

## Step 5 — Render the branded post image

Use the provided renderer (do NOT hand-write magick commands). Each `--variant`
is a different design (layout + fonts + palette); give each of the 4 posts a
different one:

    {{RENDER_SCRIPT}} \
      --variant  <1|2|3|4> \
      --out      "<.../post-image.jpg>" \
      --kicker   "EVENT · CITY"          # short label, sits small above headline \
      --headline "Punchy headline"        # auto-wraps; keep to a few words \
      --subhead  "One supporting line about the stay or event." \
      --brand    "La Maison Creole" \
      [--photo   "<.../source-image.jpg>"]   # omit to generate a graphic

Variants: 1 = bold festival poster (red/gold, geometric sans) ·
2 = elegant editorial (deep green, serif + script) ·
3 = modern split (blue block + cream caption panel) ·
4 = warm vintage band (cream band, Bookman serif).
All work with or without `--photo`.

## Caption format (`caption.txt`)

Follow this structure (see `{{REPO_ROOT}}/social-media/post-generator/post-template.md`):

    Post N: <Theme / Title>

    Event date: <mm.dd.yyyy>
    Suggested publish day: <day>
    Platform: <this platform>
    Format: <feed post | story | Reel/Short | pin | profile update | listing>

    Caption:
    <Hook — first line works as a standalone preview.>
    <1–2 short body paragraphs tying the stay to the event.>

    CTA:
    <One clear action — book on Airbnb / message us.>

    Hashtags:
    <layered tags ending with #LaMaisonCreole — omit on platforms noted below>

    Suggested first comment:
    <Engagement nudge — also written alone into comments.txt>

### Per-platform tailoring rules

| Platform                | Caption length          | Hashtags        | CTA placement                    |
|-------------------------|-------------------------|-----------------|----------------------------------|
| Facebook                | 1–2 paragraphs OK       | 3–6             | direct link in post              |
| Instagram               | hook-first, 1–2 paras   | 8–12 layered    | link in bio + first comment      |
| X                       | tight, ≤280 chars       | 1–2 max         | direct link in post              |
| TikTok                  | casual, trend-aware     | 5–8 + on-screen | link in bio                      |
| Pinterest               | keyword-rich            | 3–6             | direct link to booking           |
| YouTube Shorts          | punchy title + 2–3 line desc | 3–6        | link in description              |
| Google Business Profile | concise local update    | none            | use a "Book"/"Learn more" CTA line + link |
| Vrbo                    | listing-style, professional | none        | "book on Vrbo" / message us      |

Rules: hook first; exactly one CTA; layered hashtags end with `#LaMaisonCreole`;
the "save/share" nudge goes in the first comment, not the caption. Google
Business Profile and Vrbo should not use hashtags.

## Finish

When done, print a short summary: the 4 chosen events (with dates) and their
variants, whether each used a downloaded image or a generated graphic, and the
count of folders/files created, and how many new events were appended to the
accumulating calendar (vs. skipped as duplicates).
