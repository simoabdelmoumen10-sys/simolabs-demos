"""Verify the CoachOS hero source and the bundle referenced by the Pages index."""
import argparse
import re
from pathlib import Path

TARGET = "https://coachos-pro.vercel.app"
STALE = "/03-coach-os/"

def check(hero, index):
    source = hero.read_text(encoding="utf-8")
    match = re.search(r"\bconst\s+COACH_DEMO_URL\s*=\s*(['\"])(.*?)\1", source)
    if not match or match[2] != TARGET or not re.search(r"href\s*=\s*\{\s*COACH_DEMO_URL\s*\}", source):
        raise ValueError("Hero.tsx does not bind COACH_DEMO_URL to the documented demo")
    page = index.read_text(encoding="utf-8")
    scripts = re.findall(r'<script\b[^>]*\bsrc=["\'](?:\./|/storefront/)assets/([A-Za-z0-9._-]+\.js)["\']', page)
    if len(scripts) != 1:
        raise ValueError(f"Expected one entry bundle in {index.name}; got {len(scripts)}")
    bundle = (index.parent / "assets" / scripts[0]).read_text(encoding="utf-8")
    if TARGET not in bundle or STALE in bundle:
        raise ValueError("The referenced bundle is missing the documented demo or contains the stale route")

if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("hero", type=Path)
    cli.add_argument("index", type=Path, nargs="?", default=Path(__file__).resolve().parents[1] / "storefront/index.html")
    args = cli.parse_args()
    try:
        check(args.hero, args.index)
    except (OSError, ValueError) as error:
        cli.exit(1, f"FAIL: {error}\n")
    print(f"PASS: Hero.tsx and referenced bundle target {TARGET}")
