#!/usr/bin/env python3
"""Read-only initial-HTML audit for the AweEscapes preview.

Use a running production build, not a development server. By default the
preview canonical origin is the existing local build fallback. The audit
never fetches external links or submits a form.
"""
import argparse
import json
from pathlib import Path
from xml.etree import ElementTree
from collections import Counter, deque
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote
from urllib.request import Request, urlopen


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.titles = []
        self.descriptions = []
        self.canonicals = []
        self.robots = []
        self.og = {}
        self.twitter = {}
        self.ids = []
        self.anchors = []
        self.h1s = []
        self.capture = None
        self.anchor = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.append(a["id"])
        if tag == "title":
            self.titles.append("")
            self.capture = self.titles
        if tag == "h1":
            self.h1s.append("")
            self.capture = self.h1s
        if tag == "meta":
            if a.get("name") == "description":
                self.descriptions.append(a.get("content", ""))
            if a.get("name") == "robots":
                self.robots.append(a.get("content", ""))
            if a.get("property", "").startswith("og:"):
                self.og[a["property"]] = a.get("content", "")
            if a.get("name", "").startswith("twitter:"):
                self.twitter[a["name"]] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonicals.append(a.get("href", ""))
        if tag == "a" and "href" in a:
            self.anchor = [a["href"], a.get("aria-label", "") or a.get("title", "")]
            self.anchors.append(self.anchor)
        if tag == "img" and self.anchor:
            self.anchor[1] += a.get("alt", "")

    def handle_data(self, data):
        if self.capture is not None:
            self.capture[-1] += data
        if self.anchor is not None:
            self.anchor[1] += data

    def handle_endtag(self, tag):
        if tag in ("title", "h1"):
            self.capture = None
        if tag == "a":
            self.anchor = None


def normalize(url):
    # A bare origin and its root slash are equivalent HTTP URLs.
    u = urlsplit(url)
    return (u.scheme, u.netloc, u.path or "/", u.query, u.fragment)


def read(url):
    with urlopen(Request(url, headers={"User-Agent": "Googlebot"}), timeout=20) as r:
        if r.status != 200:
            raise RuntimeError(f"HTTP {r.status}: {url}")
        return r.read().decode("utf-8")


def jpeg_size(data):
    """Read SOF dimensions from a JPEG without third-party image libraries."""
    if data[:2] != b"\xff\xd8":
        raise ValueError("not a JPEG")
    i = 2
    while i + 9 < len(data):
        if data[i] != 0xff:
            raise ValueError("malformed JPEG header")
        while data[i] == 0xff:
            i += 1
        marker = data[i]
        i += 1
        if marker in (0xc0, 0xc1, 0xc2):
            return (int.from_bytes(data[i+5:i+7], "big"), int.from_bytes(data[i+3:i+5], "big"))
        if marker in (0xda, 0xd9):
            break
        length = int.from_bytes(data[i:i+2], "big")
        if length < 2:
            break
        i += length
    raise ValueError("no supported JPEG size header")


def run(origin, canonical, report_only=False, expected_pages=None, production_indexing=False):
    origin, canonical = origin.rstrip("/"), canonical.rstrip("/")
    expected_indexable = set(json.loads((Path(__file__).resolve().parents[1] / "src/data/indexable-paths.json").read_text())) if production_indexing else set()
    pages = {}
    depth = {}
    errors, notes = [], []
    # The empty review placeholder deliberately stays outside site navigation.
    seeds = [("/", 0)]
    queue = deque(seeds)
    while queue:
        route, hops = queue.popleft()
        if route in pages:
            continue
        try:
            p = Page(read(origin + route))
        except Exception as error:
            errors.append(f"{route}: {error}")
            continue
        pages[route], depth[route] = p, hops
        for href, _ in p.anchors:
            u = urlsplit(urljoin(origin + route, href))
            if href and u.netloc == urlsplit(origin).netloc and u.scheme in ("http", "https"):
                target = u.path or "/"
                if target not in pages and not target.startswith("/_next/"):
                    queue.append((target, hops + 1))
    reachable = set(pages)
    if "/reviews" not in pages:
        pages["/reviews"] = Page(read(origin + "/reviews"))
        notes.append("/reviews: intentionally unlinked feedback placeholder, noindex.")
    titles, descriptions, canonicals = Counter(), Counter(), Counter()
    share_assets = set()
    trek_slugs = {"poon-hill", "annapurna-base-camp", "langtang-valley", "everest-base-camp", "manaslu-circuit"}
    for route, p in sorted(pages.items()):
        target = canonical + ("/" if route == "/" else route)
        if len(p.titles) != 1 or not p.titles[0].strip():
            errors.append(f"{route}: missing or duplicate title")
        else:
            t = p.titles[0].strip()
            titles[t] += 1
            if len(t) > 65:
                notes.append(f"{route}: long title ({len(t)} chars) {t}")
            if t.lower().count("awescapes") > 1:
                notes.append(f"{route}: duplicated brand in title {t}")
        if len(p.descriptions) != 1 or not p.descriptions[0].strip():
            errors.append(f"{route}: missing or duplicate description")
        else:
            descriptions[p.descriptions[0].strip()] += 1
        if len(p.canonicals) != 1 or normalize(p.canonicals[0]) != normalize(target):
            errors.append(f"{route}: expected canonical {target}; found {p.canonicals}")
        else:
            canonicals[target] += 1
        if len(p.h1s) != 1:
            errors.append(f"{route}: expected one H1, got {p.h1s}")
        if len(p.robots) != 1 or ("noindex" in p.robots[0].lower()) == (route in expected_indexable):
            errors.append(f"{route}: wrong indexing directive: {p.robots}")
        if not all(p.og.get("og:" + key) for key in ("title", "description", "url", "type", "site_name")):
            errors.append(f"{route}: incomplete Open Graph metadata")
        if normalize(p.og.get("og:url", "")) != normalize(target):
            errors.append(f"{route}: Open Graph URL differs from canonical")
        if p.titles and p.og.get("og:title") != p.titles[0]:
            errors.append(f"{route}: Open Graph title differs from title")
        if p.descriptions and p.og.get("og:description") != p.descriptions[0]:
            errors.append(f"{route}: Open Graph description differs from description")
        slug = route.removeprefix("/treks/") if route.startswith("/treks/") else ""
        filename = slug if slug in trek_slugs else "default"
        image_path = f"/images/share/{filename}.jpg"
        expected_image = canonical + image_path
        if normalize(p.og.get("og:image", "")) != normalize(expected_image):
            errors.append(f"{route}: incorrect Open Graph image")
        if (p.og.get("og:image:width"), p.og.get("og:image:height"), p.og.get("og:image:type")) != ("1200", "630", "image/jpeg"):
            errors.append(f"{route}: incorrect Open Graph image dimensions/type")
        alt = p.og.get("og:image:alt", "")
        if not alt or "Photo:" not in alt or "CC" not in alt:
            errors.append(f"{route}: missing image attribution in alt")
        if (p.twitter.get("twitter:card") != "summary_large_image"
            or p.twitter.get("twitter:image") != expected_image
            or p.twitter.get("twitter:image:alt") != alt
            or p.twitter.get("twitter:title") != p.og.get("og:title")
            or p.twitter.get("twitter:description") != p.og.get("og:description")):
            errors.append(f"{route}: incomplete or mismatched Twitter card")
        share_assets.add(image_path)
        dup_ids = [k for k, v in Counter(p.ids).items() if v > 1]
        if dup_ids:
            errors.append(f"{route}: duplicate IDs {dup_ids}")
        for href, anchor in p.anchors:
            if not anchor.strip():
                errors.append(f"{route}: empty link text {href}")
            u = urlsplit(urljoin(origin + route, href))
            if u.netloc != urlsplit(origin).netloc or u.scheme not in ("http", "https"):
                continue
            dest = pages.get(u.path or "/")
            if dest is None:
                errors.append(f"{route}: unresolved internal link {href}")
            elif u.fragment and unquote(u.fragment) not in dest.ids:
                errors.append(f"{route}: missing fragment {href}")
    for image_path in sorted(share_assets):
        # Fetch only local, known static image paths, not metadata-supplied domains.
        try:
            with urlopen(origin + image_path, timeout=20) as response:
                data = response.read()
                if response.status != 200 or response.headers.get_content_type() != "image/jpeg":
                    raise ValueError("wrong response status or content type")
                if jpeg_size(data) != (1200, 630) or len(data) > 200000:
                    raise ValueError("wrong dimensions or exceeds 200 KB budget")
        except Exception as error:
            errors.append(f"{image_path}: {error}")
    if len(share_assets) != 6:
        errors.append(f"Expected six distinct static share images, found {len(share_assets)}")
    for label, counts in [("title", titles), ("description", descriptions), ("canonical", canonicals)]:
        errors.extend(f"Duplicate {label}: {k}" for k, v in counts.items() if v > 1)
    expected_critical = ["/experiences/trekking", "/guides/nepal", "/guides/nepal-trekking-seasons-permits", "/guides/nepal-trekking-arrival", "/guides/trekking-packing-checklist", "/guides/trek-quote-worksheet", "/treks/poon-hill", "/treks/annapurna-base-camp", "/treks/langtang-valley", "/treks/everest-base-camp", "/treks/manaslu-circuit"]
    for route in expected_critical:
        if depth.get(route, 99) > 2:
            errors.append(f"{route}: should be reachable from home in <= 2 links")
    if expected_pages is not None and len(pages) != expected_pages:
        errors.append(f"Expected {expected_pages} pages, found {len(pages)}")
    prefilled = Page(read(origin + "/plan-your-trip?experience=Everest%20Base%20Camp"))
    if len(prefilled.canonicals) != 1 or normalize(prefilled.canonicals[0]) != normalize(canonical + "/plan-your-trip"):
        errors.append("Prefilled planning URL does not canonicalize to the base form")
    if not any("noindex" in item.lower() for item in prefilled.robots):
        errors.append("Prefilled form is missing noindex")
    robots_text = read(origin + "/robots.txt").lower()
    sitemap = ElementTree.fromstring(read(origin + "/sitemap.xml"))
    found = [normalize(e.text) for e in sitemap.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    expected = {normalize(canonical + route) for route in expected_indexable}
    if set(found) != expected or len(found) != len(expected):
        errors.append("Sitemap differs from reviewed canonical allowlist")
    if bool(expected_indexable) != ("sitemap:" in robots_text) or expected_indexable and (canonical + "/sitemap.xml").lower() not in robots_text:
        errors.append("Robots sitemap advertisement does not match indexing mode")
    if expected_indexable - set(pages):
        errors.append("Indexing allowlist includes unreachable or missing pages")
    print(f"{len(expected_indexable)} reviewed indexable paths; {len(pages)-len(expected_indexable)} excluded paths.")
    link_count = sum(len(p.anchors) for p in pages.values())
    print(f"{len(pages)} pages; {len(reachable)} reachable from home; {link_count} HTML links checked.")
    print(f"{len(share_assets)} static social images verified, 1200 × 630 JPEG, <= 200 KB.")
    print("Click depth:", dict(sorted(Counter(depth.values()).items())))
    print("Observed title lengths:", min(map(len, titles)), "to", max(map(len, titles)))
    print("Observed description lengths:", min(map(len, descriptions)), "to", max(map(len, descriptions)))
    for note in sorted(set(notes)):
        print("NOTE:", note)
    for error in sorted(set(errors)):
        print("ERROR:", error)
    print(f"{len(set(errors))} distinct errors.")
    if errors and not report_only:
        raise SystemExit(1)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--origin", default="http://localhost:3000")
    parser.add_argument("--canonical-origin", default="http://localhost:3000")
    parser.add_argument("--report-only", action="store_true")
    parser.add_argument("--expected-pages", type=int)
    parser.add_argument("--production-indexing", action="store_true")
    args = parser.parse_args()
    run(args.origin, args.canonical_origin, args.report_only, args.expected_pages, args.production_indexing)
