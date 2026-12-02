"""Local workflow checks; no external CLI, API, research, or generated art."""
import importlib.util
import json
import os
from pathlib import Path
import struct
import subprocess
import tempfile
import unittest
import zlib

ROOT = Path(__file__).resolve().parents[2]
SCRIPT = ROOT / "scripts/generate_social_posts.sh"
WEEK = ROOT / "scripts/generate_social_week_posts.sh"
VALIDATOR = ROOT / "scripts/lib/validate_social_posts.py"
spec = importlib.util.spec_from_file_location("validator", VALIDATOR)
validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)


def png(color=0):
    def chunk(kind, data):
        return (struct.pack(">I", len(data)) + kind + data
                + struct.pack(">I", zlib.crc32(kind + data)))
    rows = (b"\0" + bytes([color]) * 1024) * 1024
    return (b"\x89PNG\r\n\x1a\n"
            + chunk(b"IHDR", struct.pack(">IIBBBBB", 1024, 1024, 8, 0, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(rows)) + chunk(b"IEND", b""))


def fixture(output, generated=True, both=False):
    slug = "01-holiday-concert"
    asset = output / "assets" / slug
    asset.mkdir(parents=True)
    for name in ("image-generation-brief.md", "generation-prompt.txt",
                 "generation-prompt-vertical.txt"):
        (asset / name).write_text("Fixture content for workflow checks.")
    (asset / "image-status.json").write_text(json.dumps({
        "status": "generated" if generated else "pending",
        "style": "abstract",
        "image": "post-image.png" if generated else None,
        "reason": "" if generated else "Image tool unavailable in this session.",
    }))
    for platform in validator.PLATFORMS:
        folder = output / platform / slug
        folder.mkdir(parents=True)
        (folder / "caption.txt").write_text("Fixture caption")
        (folder / "comments.txt").write_text("Fixture comment")
        if generated:
            (folder / "post-image.png").write_bytes(png())
    if generated:
        (asset / "post-image.png").write_bytes(png())
    if both:
        for style in ("illustrated", "abstract"):
            variant = asset / style
            variant.mkdir()
            for name in ("generation-prompt.txt", "generation-prompt-vertical.txt"):
                (variant / name).write_text((asset / name).read_text())
            status = json.loads((asset / "image-status.json").read_text())
            status["style"] = style
            (variant / "image-status.json").write_text(json.dumps(status))
            if generated:
                data = png(color=128 if style == "illustrated" else 0)
                (variant / "post-image.png").write_bytes(data)
                for platform in validator.PLATFORMS:
                    (output / platform / slug / f"post-image-{style}.png").write_bytes(data)
        for name in ("generation-prompt.txt", "generation-prompt-vertical.txt",
                     "image-status.json", "post-image.png"):
            (asset / name).unlink(missing_ok=True)
        for platform in validator.PLATFORMS:
            (output / platform / slug / "post-image.png").unlink(missing_ok=True)


class WorkflowTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(prefix="social-workflow-test-")
        self.base = Path(self.temp.name)
        self.env = dict(os.environ)
        for key in ("POST_COUNT", "IMAGE_STYLE", "DRY_RUN", "CODEX_FLAGS", "CLAUDE_FLAGS"):
            self.env.pop(key, None)
        self.env["OUTPUT_DIR"] = str(self.base / "output")

    def tearDown(self):
        self.temp.cleanup()

    def run_script(self, script=SCRIPT, engine="codex", date="12.01.2026", **env):
        return subprocess.run(
            ["bash", str(script), engine, date], cwd="/tmp",
            env=dict(self.env, **env), capture_output=True, text=True,
        )

    def validate(self, folder, style="abstract"):
        return subprocess.run(
            ["python3", str(VALIDATOR), str(folder), "1", style],
            capture_output=True, text=True,
        )

    def install_fake_cli(self, generated=True, both=False):
        source = self.base / "fixture"
        fixture(source, generated, both=both)
        binary = self.base / "bin"
        binary.mkdir()
        body = """#!/usr/bin/env python3
import os, pathlib, shutil, sys
assert pathlib.Path.cwd() == pathlib.Path(os.environ['TEST_REPO'])
pathlib.Path(os.environ['TEST_ARGS']).write_text(repr(sys.argv[1:3]))
shutil.copytree(os.environ['TEST_FIXTURE'], os.environ['OUTPUT_DIR'], dirs_exist_ok=True)
"""
        for name in ("codex", "claude"):
            (binary / name).write_text(body)
            (binary / name).chmod(0o755)
        self.env.update(
            PATH=str(binary) + os.pathsep + self.env["PATH"],
            TEST_FIXTURE=str(source), TEST_REPO=str(ROOT),
            TEST_ARGS=str(self.base / "args"),
            POST_COUNT="1",
        )

    def test_dry_runs_embed_guide_and_forward_weekly_defaults(self):
        for script, count in ((SCRIPT, 4), (WEEK, 3)):
            result = self.run_script(script, DRY_RUN="1", IMAGE_STYLE="mixed")
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn(f"Generate **{count} distinct event concepts**", result.stdout)
            self.assertIn("# Event artwork generation guide", result.stdout)
            self.assertIn("sounds-of-the-season-abstract-titled-square.png", result.stdout)
            self.assertNotRegex(result.stdout, r"\{\{[A-Z_]+\}\}")
        self.assertFalse((self.base / "output").exists())

    def test_invalid_date_and_style_are_rejected(self):
        for date, env in (("02.30.2026", {}), ("12.01.2026", {"IMAGE_STYLE": "old"})):
            result = self.run_script(date=date, DRY_RUN="1", **env)
            self.assertNotEqual(result.returncode, 0)
        self.assertFalse((self.base / "output").exists())

    def test_complete_codex_run_uses_live_search_and_verifies_copies(self):
        self.install_fake_cli()
        result = self.run_script()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("Verified 1 concepts", result.stdout)
        self.assertEqual((self.base / "args").read_text(), "['--search', 'exec']")
        self.assertTrue((self.base / "output/generation-request.md").is_file())

    def test_claude_run_reports_pending_instead_of_success(self):
        self.install_fake_cli(generated=False)
        result = self.run_script(engine="claude")
        self.assertEqual(result.returncode, 3, result.stderr)
        self.assertIn("PENDING", result.stdout)
        self.assertIn("Image tool unavailable", result.stdout)
        self.assertFalse(list((self.base / "output").rglob("*.png")))

    def test_existing_output_is_preserved_before_cli_invocation(self):
        self.install_fake_cli()
        output = self.base / "output"
        output.mkdir()
        sentinel = output / "keep.txt"
        sentinel.write_text("keep")
        result = self.run_script()
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(sentinel.read_text(), "keep")
        self.assertFalse((self.base / "args").exists())

    def test_mismatched_or_truncated_artwork_fails_validation(self):
        output = self.base / "fixture"
        fixture(output)
        platform_image = output / "Instagram/01-holiday-concert/post-image.png"
        platform_image.write_bytes(png(color=255))
        self.assertEqual(self.validate(output).returncode, 1)
        platform_image.write_bytes(png())
        (output / "assets/01-holiday-concert/post-image.png").write_bytes(png()[:33])
        self.assertEqual(self.validate(output).returncode, 1)

    def test_pending_status_cannot_hide_existing_artwork(self):
        output = self.base / "fixture"
        fixture(output, generated=False)
        (output / "assets/01-holiday-concert/post-image.png").write_bytes(png())
        self.assertEqual(self.validate(output).returncode, 1)

    def test_missing_platform_caption_fails_validation(self):
        output = self.base / "fixture"
        fixture(output)
        (output / "X/01-holiday-concert/caption.txt").unlink()
        self.assertEqual(self.validate(output).returncode, 1)

    def test_both_styles_complete_through_script(self):
        self.install_fake_cli(both=True)
        result = self.run_script(IMAGE_STYLE="both")
        self.assertEqual(result.returncode, 0, result.stderr)
        folder = self.base / "output/Instagram/01-holiday-concert"
        self.assertTrue((folder / "post-image-illustrated.png").is_file())
        self.assertTrue((folder / "post-image-abstract.png").is_file())
        self.assertFalse((folder / "post-image.png").exists())
        request = (self.base / "output/generation-request.md").read_text()
        self.assertIn("Generate **two separate images for every event**", request)
        self.assertNotRegex(request, r"\{\{[A-Z_]+\}\}")

    def test_both_requires_both_versions(self):
        output = self.base / "fixture"
        fixture(output, both=True)
        (output / "Instagram/01-holiday-concert/post-image-abstract.png").unlink()
        result = self.validate(output, "both")
        self.assertEqual(result.returncode, 1)
        self.assertIn("post-image-abstract.png", result.stderr)

    def test_one_pending_style_preserves_completed_version(self):
        output = self.base / "fixture"
        fixture(output, both=True)
        asset = output / "assets/01-holiday-concert/abstract"
        (asset / "post-image.png").unlink()
        (asset / "image-status.json").write_text(json.dumps({
            "status": "pending", "style": "abstract", "image": None,
            "reason": "Abstract version not generated yet.",
        }))
        for platform in validator.PLATFORMS:
            (output / platform / "01-holiday-concert/post-image-abstract.png").unlink()
        result = self.validate(output, "both")
        self.assertEqual(result.returncode, 3, result.stderr)
        self.assertIn("01-holiday-concert/abstract", result.stdout)
        self.assertTrue((asset.parent / "illustrated/post-image.png").is_file())


if __name__ == "__main__":
    unittest.main()
