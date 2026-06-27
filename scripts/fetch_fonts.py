#!/usr/bin/env python3
"""Download self-hosted woff2 fonts (latin subset) from Google Fonts.

Writes files into public/fonts/ and prints @font-face CSS to stdout.
English-only app, so we keep just the basic-latin subset per weight.
"""
import os
import re
import sys
import urllib.request

UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
)
OUT = os.path.join(os.path.dirname(__file__), "..", "src", "styles", "fonts")

# (family, file slug, weights requested, css weight-range for @font-face)
# Both are variable fonts on Google Fonts, so every weight resolves to the same
# woff2 — we download it once and declare a weight range.
FAMILIES = [
    ("Inter", "Inter", [400, 500, 600, 700], "100 900"),
    ("Space Grotesk", "SpaceGrotesk", [500, 600, 700], "300 700"),
]


def get(url, binary=False):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read() if binary else r.read().decode("utf-8")


def main():
    os.makedirs(OUT, exist_ok=True)
    css_out = []
    for family, slug, weights, wrange in FAMILIES:
        wspec = ";".join(f"0,{w}" for w in weights)
        url = (
            "https://fonts.googleapis.com/css2?family="
            + family.replace(" ", "+")
            + ":ital,wght@"
            + wspec
            + "&display=swap"
        )
        css = get(url)
        # Find the basic-latin @font-face block and grab its woff2 url.
        woff2 = None
        for b in re.split(r"(?=@font-face)", css):
            if "@font-face" not in b or "U+0000" not in (b):
                continue
            src = re.search(r"url\((https://[^)]+\.woff2)\)", b)
            if src:
                woff2 = src.group(1)
                break
        if not woff2:
            print(f"  MISS {family} (no latin woff2)", file=sys.stderr)
            continue
        fname = f"{slug}.woff2"
        data = get(woff2, binary=True)
        with open(os.path.join(OUT, fname), "wb") as f:
            f.write(data)
        print(f"  ok {fname} ({len(data)} bytes)", file=sys.stderr)
        css_out.append(
            "@font-face {\n"
            f"  font-family: '{family}';\n"
            "  font-style: normal;\n"
            f"  font-weight: {wrange};\n"
            "  font-display: swap;\n"
            f"  src: url('/fonts/{fname}') format('woff2');\n"
            "}"
        )
    print("\n".join(css_out))


if __name__ == "__main__":
    main()
