"""Render the PWA icons (a nabla with a tangency point) into public/icons."""
import sys
from PIL import Image, ImageDraw

out = sys.argv[1]

def icon(size: int, pad: float) -> Image.Image:
    s = 4 * size  # supersample, then downscale for smooth edges
    img = Image.new("RGB", (s, s), (0, 0, 0))
    d = ImageDraw.Draw(img)
    p = pad * s
    w = s - 2 * p
    top, bottom = p + 0.22 * w, p + 0.86 * w
    left, right = p + 0.14 * w, p + 0.86 * w
    d.line([(left, top), (right, top), (s / 2, bottom), (left, top)], fill=(245, 184, 75), width=int(0.075 * w), joint="curve")
    r = 0.065 * w
    cx, cy = s / 2, top + 0.30 * (bottom - top)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(94, 234, 212))
    return img.resize((size, size), Image.LANCZOS)

icon(192, 0.06).save(f"{out}/icon-192.png")
icon(512, 0.06).save(f"{out}/icon-512.png")
icon(512, 0.18).save(f"{out}/icon-maskable-512.png")  # content inside the maskable safe zone
icon(180, 0.10).save(f"{out}/apple-touch-icon.png")
