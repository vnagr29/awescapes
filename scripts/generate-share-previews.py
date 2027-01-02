#!/usr/bin/env python3
"""Optional offline artwork build. Requires Pillow and DejaVu Sans fonts.

The site ships the generated JPEGs, not the generator dependencies.
Only use the already reviewed local documentary photos. See attribution.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/images/share"
PHOTOS = ROOT / "public/images/treks"
FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
NAVY, WHITE, YELLOW = "#10152b", "#fff", "#f4ba16"
CARDS = [
    ("default", "annapurna-base-camp", ["Travel", "discovery"], "NEPAL / ADVENTURE", "The Annapurna massif from base camp", "Rosan Harmens (contrast edits: Yann)", "CC0 1.0", "Annapurna_Base_Camp,_Ghandruk,_Nepal.jpg", 0.47),
    ("poon-hill", "poon-hill", ["Poon Hill"], "ANNAPURNA / TREK GUIDE", "Morning light on Poon Hill", "Ali Sabbagh", "CC0 1.0", "Himalaya_sunrise1.jpg", 0.55),
    ("annapurna-base-camp", "annapurna-base-camp", ["Annapurna", "Base Camp"], "ANNAPURNA / TREK GUIDE", "The Annapurna massif from base camp", "Rosan Harmens (contrast edits: Yann)", "CC0 1.0", "Annapurna_Base_Camp,_Ghandruk,_Nepal.jpg", 0.45),
    ("langtang-valley", "langtang-valley", ["Langtang", "Valley"], "LANGTANG / TREK GUIDE", "Views from Kyanjin Ri, Langtang", "Deodar16", "CC0 1.0", "Langtang_Himal_from_Kyanjin_Ri.jpg", 0.45),
    ("everest-base-camp", "everest-base-camp", ["Everest", "Base Camp"], "KHUMBU / TREK GUIDE", "Namche Bazaar on the Everest approach", "© Vyacheslav Argenberg / www.vascoplanet.com", "CC BY 4.0", "Namche_Bazaar,_Mountains,_Nepal.jpg", 0.55),
    ("manaslu-circuit", "manaslu-circuit", ["Manaslu", "Circuit"], "MANASLU / TREK GUIDE", "Trail near the Shyala–Samagaun bridge", "Nrik kiran (Kiran Dhukuchhu / kiranfotoz)", "CC BY-SA 4.0", "Manaslu_Circuit_Trek.jpg", 0.65),
]

def font(size, bold=False):
    return ImageFont.truetype(str(FONT_DIR / ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")), size)


def render(card):
    key, source, lines, label, caption, author, license_name, filename, focus = card
    img = Image.new("RGB", (1200, 630), NAVY)
    with Image.open(PHOTOS / f"{source}.webp") as photo:
        tile = ImageOps.fit(photo.convert("RGB"), (674, 446), method=Image.Resampling.LANCZOS, centering=(0.5, focus))
    img.paste(tile, (496, 30))
    draw = ImageDraw.Draw(img)
    draw.rectangle((36, 38, 108, 45), fill=YELLOW)
    draw.text((36, 65), "AweEscapes", font=font(34, True), fill=WHITE)
    draw.text((36, 145), label, font=font(19, True), fill=YELLOW)
    size = 65
    while any(draw.textlength(line, font=font(size, True)) > 445 for line in lines):
        size -= 1
    for i, line in enumerate(lines):
        draw.text((36, 195+i*78), line, font=font(size, True), fill=WHITE)
    draw.text((36, 380), "Editorial website preview", font=font(23), fill=WHITE)
    draw.text((36, 412), "Not a booking or operating trip", font=font(19), fill="#c5cbd8")
    draw.line((36, 496, 1164, 496), fill="#647087", width=1)
    draw.text((36, 507), caption, font=font(23, True), fill=WHITE)
    credit = f"Photo: {author}  |  {license_name}  |  resized, cropped, composed"
    source_url = f"commons.wikimedia.org/wiki/File:{filename}"
    license_url = {"CC0 1.0": "creativecommons.org/publicdomain/zero/1.0/", "CC BY 4.0": "creativecommons.org/licenses/by/4.0/", "CC BY-SA 4.0": "creativecommons.org/licenses/by-sa/4.0/"}[license_name]
    for y, value in [(539, credit), (564, source_url), (589, license_url)]:
        assert draw.textlength(value, font=font(18)) < 1128, value
        draw.text((36, y), value, font=font(18), fill="#e2e5eb")
    # The Manaslu derivative card itself is distributed under CC BY-SA 4.0.
    img.save(OUT / f"{key}.jpg", "JPEG", quality=84, optimize=True, progressive=True)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for card in CARDS:
        render(card)
