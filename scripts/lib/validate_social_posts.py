#!/usr/bin/env python3
"""Verify a caption/artwork batch without image libraries or network access."""
import hashlib
import json
from pathlib import Path
import re
import struct
import sys
import zlib

PLATFORMS = (
    "Facebook", "Instagram", "X", "TikTok", "Pinterest",
    "YouTube Shorts", "Google Business Profile", "Vrbo",
)


def require_text(path):
    if not path.is_file() or not path.read_text().strip():
        raise ValueError(f"missing or empty text file: {path}")


def check_png(path):
    data = path.read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"not a PNG image: {path}")
    offset, dimensions, has_data = 8, None, False
    while offset < len(data):
        if offset + 12 > len(data):
            break
        size = struct.unpack(">I", data[offset:offset + 4])[0]
        kind = data[offset + 4:offset + 8]
        end = offset + 8 + size
        if end + 4 > len(data):
            break
        payload = data[offset + 8:end]
        crc = struct.unpack(">I", data[end:end + 4])[0]
        if zlib.crc32(kind + payload) != crc:
            raise ValueError(f"invalid PNG checksum: {path}")
        if dimensions is None:
            if kind != b"IHDR" or size != 13:
                raise ValueError(f"invalid PNG header: {path}")
            dimensions = struct.unpack(">II", payload[:8])
        if kind == b"IDAT" and size:
            has_data = True
        offset = end + 4
        if kind == b"IEND":
            if not has_data or size or offset != len(data):
                break
            width, height = dimensions
            if width != height or width < 1024:
                raise ValueError(f"expected square PNG at least 1024px: {path}")
            return hashlib.sha256(data).digest()
    raise ValueError(f"incomplete PNG: {path}")


def validate(output, count, style):
    assets = output / "assets"
    posts = sorted(p for p in assets.iterdir() if p.is_dir())
    if len(posts) != count:
        raise ValueError(f"expected {count} asset folders, found {len(posts)}")
    expected_slugs = {p.name for p in posts}
    for platform in PLATFORMS:
        actual = {p.name for p in (output / platform).iterdir() if p.is_dir()}
        if actual != expected_slugs:
            raise ValueError(f"concept folders differ for {platform}")
    pending = []
    for index, post in enumerate(posts, 1):
        if not re.fullmatch(rf"{index:02d}-[a-z0-9]+(?:-[a-z0-9]+)*", post.name):
            raise ValueError(f"invalid or nonsequential concept slug: {post.name}")
        require_text(post / "image-generation-brief.md")
        for platform in PLATFORMS:
            for name in ("caption.txt", "comments.txt"):
                require_text(output / platform / post.name / name)
        styles = ("illustrated", "abstract") if style == "both" else (style,)
        if style == "mixed":
            styles = ("illustrated" if index % 2 else "abstract",)
        for selected_style in styles:
            variant = post / selected_style if style == "both" else post
            platform_name = f"post-image-{selected_style}.png" if style == "both" else "post-image.png"
            label = f"{post.name}/{selected_style}" if style == "both" else post.name
            for name in ("generation-prompt.txt", "generation-prompt-vertical.txt"):
                require_text(variant / name)
            status = json.loads((variant / "image-status.json").read_text())
            if status.get("style") != selected_style:
                raise ValueError(f"incorrect artwork style for {label}")
            state = status.get("status")
            canonical = variant / "post-image.png"
            if state == "generated":
                if status.get("image") != "post-image.png" or status.get("reason") != "":
                    raise ValueError(f"invalid generated image status for {label}")
                digest = check_png(canonical)
            elif state == "pending":
                if status.get("image") is not None or not str(status.get("reason") or "").strip():
                    raise ValueError(f"pending image needs null image and a reason: {label}")
                if canonical.exists():
                    raise ValueError(f"pending status conflicts with existing image: {label}")
                pending.append((label, status["reason"]))
            else:
                raise ValueError(f"unknown image status for {label}: {state}")
            for platform in PLATFORMS:
                image = output / platform / post.name / platform_name
                if state == "generated":
                    if not image.is_file() or hashlib.sha256(image.read_bytes()).digest() != digest:
                        raise ValueError(f"missing or different platform artwork: {image}")
                elif image.exists():
                    raise ValueError(f"pending concept has platform artwork: {image}")
    if pending:
        print("Captions and briefs verified; artwork is PENDING:")
        for slug, reason in pending:
            print(f"  {slug}: {reason}")
        print(f"Complete the saved prompts in an image-capable session: {output}")
        return 3
    print(f"Verified {count} concepts across {len(PLATFORMS)} platforms: {output}")
    print("Review factual accuracy, lettering and channel format before publishing.")
    return 0


def main():
    if len(sys.argv) != 4:
        print("Usage: validate_social_posts.py OUTPUT_DIR POST_COUNT IMAGE_STYLE", file=sys.stderr)
        return 1
    try:
        count = int(sys.argv[2])
        if not 1 <= count <= 12 or sys.argv[3] not in ("abstract", "illustrated", "mixed", "both"):
            raise ValueError("invalid post count or image style")
        return validate(Path(sys.argv[1]), count, sys.argv[3])
    except (OSError, ValueError, TypeError, KeyError, struct.error) as error:
        print(f"Incomplete social post batch: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
