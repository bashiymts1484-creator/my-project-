#!/usr/bin/env python3
"""Download a URL and save the HTML to ~/Downloads."""

import sys
import os
import re
import urllib.request
import urllib.error
from datetime import datetime
from pathlib import Path


def sanitize_filename(name: str) -> str:
    name = re.sub(r'[^\w\-.]', '_', name)
    return name[:100] or "page"


def save_html(url: str, output_dir: Path) -> Path:
    output_dir.mkdir(parents=True, exist_ok=True)

    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as response:
        html = response.read()

    # Build filename from URL path or timestamp
    path_part = url.rstrip("/").rsplit("/", 1)[-1]
    path_part = path_part.split("?")[0]
    base = sanitize_filename(path_part) if path_part else "index"
    if not base.endswith(".html"):
        base += ".html"

    # Avoid overwriting existing files
    dest = output_dir / base
    if dest.exists():
        stem = dest.stem
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        dest = output_dir / f"{stem}_{timestamp}.html"

    dest.write_bytes(html)
    return dest


def main():
    if len(sys.argv) < 2:
        print(f"Usage: {sys.argv[0]} <url> [output_dir]")
        print(f"  Default output_dir: ~/Downloads")
        sys.exit(1)

    url = sys.argv[1]
    output_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else Path.home() / "Downloads"

    try:
        saved_path = save_html(url, output_dir)
        print(f"Saved: {saved_path}")
    except urllib.error.URLError as e:
        print(f"Error fetching URL: {e}", file=sys.stderr)
        sys.exit(1)
    except OSError as e:
        print(f"Error saving file: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
