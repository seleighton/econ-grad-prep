"""Render the PWA icons: λ* (the optimal multiplier) in orange and green on black.

Usage: python3 scripts/make_icons.py <katex-fonts-dir> <out-dir>
"""
import sys
from PIL import Image, ImageDraw, ImageFont

fonts, out = sys.argv[1], sys.argv[2]
ORANGE = (251, 146, 60)
GREEN = (74, 222, 128)
LAMBDA = "λ"


def icon(size: int, content: float, rounded: bool = False) -> Image.Image:
    """content: fraction of the canvas the glyph group may occupy."""
    s = 4 * size  # supersample, then downscale for smooth edges
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0 if rounded else 255))
    d = ImageDraw.Draw(img)
    if rounded:
        d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(0.22 * s), fill=(0, 0, 0, 255))
    lam_font = ImageFont.truetype(f"{fonts}/KaTeX_Math-BoldItalic.ttf", int(s * 0.62 * content / 0.62))
    star_font = ImageFont.truetype(f"{fonts}/KaTeX_Main-Bold.ttf", int(s * 0.36 * content / 0.62))
    lb = d.textbbox((0, 0), LAMBDA, font=lam_font)
    sb = d.textbbox((0, 0), "*", font=star_font)
    lw, lh = lb[2] - lb[0], lb[3] - lb[1]
    sw, sh = sb[2] - sb[0], sb[3] - sb[1]
    gap = int(0.02 * s)
    group_w = lw + gap + sw
    x0 = (s - group_w) / 2
    y0 = (s - lh) / 2
    d.text((x0 - lb[0], y0 - lb[1]), LAMBDA, font=lam_font, fill=ORANGE)
    # Superscript: top of the star a little above the top of the lambda.
    d.text((x0 + lw + gap - sb[0], y0 - 0.12 * lh - sb[1]), "*", font=star_font, fill=GREEN)
    return img.resize((size, size), Image.LANCZOS)


icon(192, 0.62).convert("RGB").save(f"{out}/icons/icon-192.png")
icon(512, 0.62).convert("RGB").save(f"{out}/icons/icon-512.png")
icon(512, 0.46).convert("RGB").save(f"{out}/icons/icon-maskable-512.png")  # inside the maskable safe zone
icon(180, 0.56).convert("RGB").save(f"{out}/icons/apple-touch-icon.png")
icon(64, 0.66, rounded=True).save(f"{out}/favicon.png")
