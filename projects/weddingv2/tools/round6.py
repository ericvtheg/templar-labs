"""Turn the teal lines of the FAQ drawing lime, the color they have in Emma's PDF.

Only the teal changes. The lines, the flowers and the planter stay as they are.

usage: python tools/round6.py     (run from projects/weddingv2)
"""

import os

import numpy as np
from PIL import Image

SOURCE = "apps/web/src/assets/round-4/faq-flowers.webp"
OUT = "apps/web/src/assets/round-6/faq-flowers.webp"

TEAL = np.array([2.0, 87.0, 81.0])
LIME = np.array([152.0, 185.0, 17.0])  # sampled from the drawing in the PDF
WARM_RED = 215.0  # every other color in the drawing has at least this much red
SOLID = 0.74  # how opaque the middle of a teal line is. The lime is solid there


def main() -> None:
    image = np.asarray(Image.open(SOURCE).convert("RGBA")).astype(float)
    color, alpha = image[..., :3], image[..., 3:] / 255

    # Teal has no red and the other colors are full of it, so the red channel says
    # how much of a pixel is teal, even where two lines cross.
    share = np.clip((WARM_RED - color[..., :1]) / (WARM_RED - TEAL[0]), 0, 1)
    teal = alpha * share
    lime = np.clip(teal / SOLID, 0, 1)
    rest = np.clip(color * alpha - teal * TEAL, 0, 255)

    total = np.maximum(np.clip(alpha - teal, 0, 1), 0) + lime
    out_alpha = np.clip(total, 0, 1)
    # Where nothing is teal the pixel is copied exactly.
    mixed = (rest + lime * LIME) / np.maximum(total, 1e-6)
    out = np.where(share > 0, np.concatenate([np.clip(mixed, 0, 255), out_alpha * 255], axis=2), image)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    Image.fromarray(out.round().astype(np.uint8), "RGBA").save(
        OUT, "WEBP", quality=82, alpha_quality=92, method=6
    )
    print(f"{OUT}: {os.path.getsize(OUT) // 1024} KB")


if __name__ == "__main__":
    main()
