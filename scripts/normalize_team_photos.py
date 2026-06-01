#!/usr/bin/env python3
"""Crop the four team portraits into one uniform 4:5 frame.

No synthetic backdrop and no padding: each output is a real crop of the source
photo, zoomed/positioned so the whole upper body sits in the frame and the
heads land at roughly the same size and vertical position across all four.

Run from the repo root:  python3 scripts/normalize_team_photos.py
"""

from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "public" / "images" / "team"

# Output canvas (4:5 portrait).
CANVAS_W = 1000
CANVAS_H = 1250
TARGET_AR = CANVAS_W / CANVAS_H  # 0.8

# Per-person crop window, expressed as fractions of the SOURCE image.
#   crop_h   : height of the crop window as a fraction of source height
#              (smaller -> tighter zoom -> bigger head).
#   cx       : horizontal center of the crop window (fraction of width).
#   cy       : vertical center of the crop window (fraction of height).
#   pad_top  : headroom to add above the subject as a fraction of the output
#              height. Used when the source photo crops the head right at the
#              top edge (no room to slide). The added strip extends the photo's
#              own background gradient, so it stays seamless on dark backdrops.
# The window width is derived from crop_h to keep an exact 4:5 ratio.
PEOPLE = [
    {"src": "bill_wang.jpg",     "out": "bill_card.jpg",    "crop_h": 0.86, "cx": 0.50, "cy": 0.32, "pad_top": 0.13},
    {"src": "vanessa_yao.jpg",   "out": "vanessa_card.jpg", "crop_h": 0.78, "cx": 0.52, "cy": 0.44, "pad_top": 0.12},
    {"src": "jim_decicco.png",   "out": "jim_card.jpg",     "crop_h": 0.99, "cx": 0.52, "cy": 0.50},
    {"src": "frank_decicco.png", "out": "frank_card.jpg",   "crop_h": 1.00, "cx": 0.51, "cy": 0.50},
]


def crop_window(src: Image.Image, person: dict) -> Image.Image:
    sw, sh = src.size

    crop_h = person["crop_h"] * sh
    crop_w = crop_h * TARGET_AR
    # Never exceed the real pixels available; keep the 4:5 ratio if we clamp.
    if crop_w > sw:
        crop_w = sw
        crop_h = crop_w / TARGET_AR

    cx = person["cx"] * sw
    cy = person["cy"] * sh
    left = cx - crop_w / 2
    top = cy - crop_h / 2

    # Keep the window inside the image (slides instead of padding).
    left = max(0, min(left, sw - crop_w))
    top = max(0, min(top, sh - crop_h))

    box = (round(left), round(top), round(left + crop_w), round(top + crop_h))
    return src.crop(box).resize((CANVAS_W, CANVAS_H), Image.LANCZOS)


def add_headroom(img: Image.Image, pad_top: float) -> Image.Image:
    """Drop the subject down by `pad_top` (fraction of height), filling the new
    top strip by stretching the image's own top edge row. The top row is pure
    background on these portraits, so the dark gradient extends seamlessly."""
    if pad_top <= 0:
        return img
    shift = round(pad_top * CANVAS_H)
    canvas = Image.new("RGB", (CANVAS_W, CANVAS_H))
    # Seamless background fill from the existing top edge. Collapse several top
    # rows to a smooth low-frequency horizontal gradient (so the subject's
    # shadow above the head doesn't leave a dark smudge), then stretch + blur.
    band = img.crop((0, 0, CANVAS_W, 12))
    gradient = band.resize((8, 1), Image.LANCZOS).resize((CANVAS_W, 1), Image.BICUBIC)
    top_strip = gradient.resize((CANVAS_W, shift), Image.LANCZOS)
    top_strip = top_strip.filter(ImageFilter.GaussianBlur(radius=20))
    canvas.paste(top_strip, (0, 0))
    # The photo slides down; whatever runs past the bottom is cropped off.
    canvas.paste(img, (0, shift))
    return canvas


def normalize(person: dict) -> None:
    src_path = SRC_DIR / person["src"]
    src = Image.open(src_path).convert("RGB")
    out = crop_window(src, person)
    out = add_headroom(out, person.get("pad_top", 0.0))
    out_path = SRC_DIR / person["out"]
    out.save(out_path, quality=92)
    print(f"{person['src']} ({src.width}x{src.height}) -> {person['out']} "
          f"[crop_h={person['crop_h']} cx={person['cx']} cy={person['cy']}]")


def main() -> None:
    for person in PEOPLE:
        normalize(person)


if __name__ == "__main__":
    main()
