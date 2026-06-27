#!/usr/bin/env python3
"""Fetch persona portraits from Wikipedia/Wikimedia Commons with attribution.

Writes JPEGs into public/personas/{id}.jpg and prints a JSON manifest of the
entries that succeeded. Figures with no usable image are simply omitted —
the app shows no picture for them.
"""
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

UA = "father-quiz-portrait-fetch/1.0 (educational satire app; contact: local)"
API = "https://en.wikipedia.org/w/api.php"

# persona id -> Wikipedia article title
FIGURES = {
    "mahinda_rajapaksa": "Mahinda Rajapaksa",
    "gotabaya_rajapaksa": "Gotabaya Rajapaksa",
    "ranil_wickremesinghe": "Ranil Wickremesinghe",
    "anura_dissanayake": "Anura Kumara Dissanayake",
    "sajith_premadasa": "Sajith Premadasa",
    "wimal_weerawansa": "Wimal Weerawansa",
    "harsha_de_silva": "Harsha de Silva",
    "mervyn_silva": "Mervyn Silva",
    "basil_rajapaksa": "Basil Rajapaksa",
    "namal_rajapaksa": "Namal Rajapaksa",
    "champika_ranawaka": "Champika Ranawaka",
    "sarath_fonseka": "Sarath Fonseka",
    "chandrika_kumaratunga": "Chandrika Kumaratunga",
    "maithripala_sirisena": "Maithripala Sirisena",
    "mangala_samaraweera": "Mangala Samaraweera",
    "tilvin_silva": "Tilvin Silva",
    "ranjan_ramanayake": "Ranjan Ramanayake",
    "arjuna_ranatunga": "Arjuna Ranatunga",
    "sanath_jayasuriya": "Sanath Jayasuriya",
    "ma_sumanthiran": "M. A. Sumanthiran",
    "mano_ganesan": "Mano Ganesan",
    "karu_jayasuriya": "Karu Jayasuriya",
    "rauff_hakeem": "Rauff Hakeem",
    "eran_wickramaratne": "Eran Wickramaratne",
    "dinesh_gunawardena": "Dinesh Gunawardena",
}

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "personas")


def get(url):
    # Retry with exponential backoff to ride out 429 rate limits.
    delay = 3.0
    last = None
    for attempt in range(6):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            last = e
            if e.code == 429:
                time.sleep(delay)
                delay *= 2
                continue
            raise
    raise last


def api(params):
    params = {**params, "format": "json", "action": "query"}
    return json.loads(get(API + "?" + urllib.parse.urlencode(params)).decode("utf-8"))


def strip_html(s):
    return re.sub(r"<[^>]+>", "", s or "").strip()


def fetch_one(pid, title):
    # 1) page thumbnail + the underlying file name
    data = api({
        "titles": title,
        "prop": "pageimages",
        "piprop": "thumbnail|name",
        "pithumbsize": "700",
    })
    pages = data.get("query", {}).get("pages", {})
    page = next(iter(pages.values()), {})
    thumb = page.get("thumbnail", {}).get("source")
    fname = page.get("pageimage")
    if not thumb or not fname:
        return None

    # 2) license + author for the file (from Commons via the file page)
    info = api({
        "titles": "File:" + fname,
        "prop": "imageinfo",
        "iiprop": "extmetadata|url",
    })
    ipage = next(iter(info.get("query", {}).get("pages", {}).values()), {})
    ii = (ipage.get("imageinfo") or [{}])[0]
    meta = ii.get("extmetadata", {})
    license_name = (meta.get("LicenseShortName", {}) or {}).get("value", "See source")
    artist = strip_html((meta.get("Artist", {}) or {}).get("value", "")) or "Unknown author"
    desc_url = ii.get("descriptionurl") or thumb

    # 3) download the thumbnail
    img = get(thumb)
    if len(img) < 2000:  # implausibly tiny — treat as failure
        return None
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(os.path.join(OUT_DIR, pid + ".jpg"), "wb") as f:
        f.write(img)

    return {
        "file": pid + ".jpg",
        "sourceUrl": desc_url,
        "license": license_name,
        "attribution": f"{artist}, via Wikimedia Commons",
    }


def main():
    manifest = {}
    for pid, title in FIGURES.items():
        try:
            entry = fetch_one(pid, title)
            time.sleep(2.0)  # be polite to the API between figures
            if entry:
                manifest[pid] = entry
                print(f"  ok   {pid:24} {entry['license']}", file=sys.stderr)
            else:
                print(f"  MISS {pid:24} (no image)", file=sys.stderr)
        except Exception as e:  # noqa
            print(f"  ERR  {pid:24} {e}", file=sys.stderr)
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
