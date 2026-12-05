# /// script
# dependencies = ["pillow"]
# ///
"""Turn Claude Academy badge screenshots into the site's badge images.

Usage: uv run scripts/claude-academy-badge.py OUT_DIR SHOT.png...
Each SHOT is a 2x screenshot of a verify page with only the card visible on black
(see "Claude Academy badges" in CLAUDE.md). Writes OUT_DIR/<SHOT stem>.webp.
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw

SIZE = (1306, 890)  # matches the existing badge images
RADIUS = 16 * SIZE[0] / 720 - 2  # the card's 16px corner radius at this size, minus the inset

out, shots = Path(sys.argv[1]), [Path(p) for p in sys.argv[2:]]
for shot in shots:
    im = Image.open(shot).convert("RGB")
    bbox = im.convert("L").point(lambda v: 255 if v > 40 else 0).getbbox()
    if bbox is None:
        sys.exit(f"{shot}: no card found on the black background")
    l, t, r, b = bbox
    assert abs((r - l) / (b - t) - 720 / 490.90625) < 0.01, f"{shot}: not a badge card"
    # Inset 2px to drop the anti-aliased edge before rounding the corners again.
    card = im.crop((l + 2, t + 2, r - 2, b - 2)).resize(SIZE, Image.LANCZOS)
    mask = Image.new("L", (SIZE[0] * 4, SIZE[1] * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, SIZE[0] * 4 - 1, SIZE[1] * 4 - 1), radius=RADIUS * 4, fill=255
    )
    card.putalpha(mask.resize(SIZE, Image.LANCZOS))
    dst = out / f"{shot.stem}.webp"
    card.save(dst, "WEBP", quality=90, method=6)
    print(f"{dst} {dst.stat().st_size // 1024}KB")
