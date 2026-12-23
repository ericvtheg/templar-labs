"""Round fourteen: Emma's pictures of outfits, cleaned up, and the reworded letter.

    python3 tools/round14.py outfits <men.png> <women.png>
    python3 tools/round14.py letter <save-the-dates.pdf>

Run from projects/weddingv2. Needs numpy, scipy, pillow, pymupdf and fonttools (use a
venv). The pictures she emailed (IMG_7323.png and IMG_7330.png) and her PDF are
private, so they are not in the repository. Only what comes out of them is.

- outfits: her two collages of outfits, cut out on a transparent background. Where
  a cutout kept a thin white rim of its old background, the rim is made transparent.
  It is a rim where an edge pixel is much lighter and greyer than the figure just
  inside it, so white shirts, bags and the cream suit stay. Where one cutout lies on
  another, the white line between them is painted from the colors on either side.
  Those lines were picked by eye (SEAMS), because collars and cuffs look the same to
  the test. Grass is taken from around one couple's feet. Writes
  apps/web/src/assets/round-14/dress-code-1.webp and dress-code-2.webp.
- letter: the homepage letter, with her rewording of its end. Her PDF embeds her
  handwriting font, Biro Script Plus, and sets the letter at 26 pt, 39.79 pt apart,
  centered on x = 749.35, with no kerning or tracking. The lines are set the same way
  and smoothed as Real-ESRGAN smoothed the letter before it (round3.py), so only the
  words differ. Writes apps/web/src/assets/round-14/letter.webp.
"""

import io
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

OUT = "apps/web/src/assets/round-14"

# ---------- outfits ----------

RIM = 6  # how far into a cutout a rim can reach, in px

# The white lines between overlapping cutouts, as boxes around each (x0, y0, x1, y1).
SEAMS = {
    "men": [
        (520, 311, 524, 362),  # between the charcoal and the navy suits
        (306, 350, 317, 487),  # between the pink dress and the charcoal suit
        (893, 794, 918, 808),  # under the brown loafer, over a head
        (869, 812, 893, 822),
        (539, 820, 566, 840),  # under the black shoe, over blonde hair
    ],
    "women": [
        (382, 247, 394, 318),
        (1028, 349, 1041, 380),
        (177, 519, 248, 579),  # around a head, over the orange fringe
        (669, 521, 750, 616),  # around a head, over the pink dress
        (21, 629, 30, 654),
        (331, 713, 340, 758),
        (137, 734, 140, 765),
        (296, 793, 298, 816),
        (587, 851, 598, 888),  # around a hand, over the brown dress
        (655, 1142, 661, 1187),
        (256, 1151, 263, 1175),
        (770, 1158, 821, 1182),
        (586, 1184, 598, 1223),
        (720, 1305, 726, 1374),
        (877, 1456, 881, 1529),
        (713, 1488, 719, 1526),
        (553, 1493, 559, 1519),
    ],
}

# Grass left at the feet of the couple top left of the first picture.
GRASS = {"men": [(0, 480, 362, 845)], "women": []}


def boxes_mask(shape, boxes, pad=0):
    mask = np.zeros(shape, bool)
    for x0, y0, x1, y1 in boxes:
        mask[max(y0 - pad, 0) : y1 + pad, max(x0 - pad, 0) : x1 + pad] = True
    return mask


def inpaint(rgb, hole, solid):
    """Fill the hole from its edge inward, each pixel the mean of its known neighbors."""
    out = rgb.astype(float).copy()
    known = solid & ~hole
    todo = hole.copy()
    kernel = np.ones((3, 3))
    while todo.any():
        weight = ndi.convolve(known.astype(float), kernel, mode="constant")
        ring = todo & (weight > 0)
        if not ring.any():
            break
        for c in range(3):
            total = ndi.convolve(np.where(known, out[..., c], 0.0), kernel, mode="constant")
            out[..., c][ring] = total[ring] / weight[ring]
        known |= ring
        todo &= ~ring
    return np.clip(out, 0, 255).astype(np.uint8)


def clean(rgba, name):
    rgba = rgba.copy()
    rgb = rgba[..., :3].astype(float)
    alpha = rgba[..., 3].astype(float)
    hi, lo = rgb.max(-1), rgb.min(-1)
    sat = (hi - lo) / np.maximum(hi, 1)
    lum = rgb[..., 0] * 0.299 + rgb[..., 1] * 0.587 + rgb[..., 2] * 0.114
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]

    # 1. Grass: green pixels in the named boxes, with the speckles between them.
    area = boxes_mask(alpha.shape, GRASS[name])
    grass = area & (g > r - 6) & (g > b + 12)
    grass = ndi.binary_closing(grass, structure=np.ones((3, 3))) & area
    alpha[grass] = 0

    # 2. Rims lighter than the figure inside them, reached from the background.
    clear = alpha < 24
    dist = ndi.distance_transform_edt(~clear)
    smooth = ndi.median_filter(lum, size=5)
    inner = (dist >= RIM + 2) & (dist <= RIM + 6)
    _, (iy, ix) = ndi.distance_transform_edt(~inner, return_indices=True)
    ref = smooth[iy, ix]
    rim = (dist > 0) & (dist <= RIM)
    white = (lo > 190) & (sat < 0.14)
    thick = ndi.binary_dilation(
        ndi.binary_opening(white, structure=np.ones((9, 9))), structure=np.ones((3, 3))
    )
    halo = rim & (((lum - ref > 38) & (sat < 0.32) & (lum > 150)) | (white & ~thick))
    labels, _ = ndi.label(halo, structure=np.ones((3, 3)))
    touching = np.unique(labels[halo & (dist <= 1.5)])
    halo = np.isin(labels, touching[touching > 0])
    # One more pixel where the rim meets the figure: it is blended with it.
    halo |= (
        ndi.binary_dilation(halo, structure=np.ones((3, 3)))
        & rim
        & (lum - ref > 18)
        & (sat < 0.4)
    )
    alpha[halo] = 0
    clear = alpha < 24
    edge = ndi.binary_dilation(clear, structure=np.ones((3, 3))) & ~clear
    alpha[edge & (alpha < 200) & (lum > 170) & (sat < 0.3)] = 0

    # 3. Seams: long, thin ridges much lighter than either side, in the picked boxes.
    ridge = ((lum - ndi.grey_opening(lum, size=(9, 9))) > 40) & (lum > 150) & (sat < 0.3) & (alpha > 200)
    labels, count = ndi.label(ridge, structure=np.ones((3, 3)))
    picked = np.zeros(count + 1, bool)
    for index, part in enumerate(ndi.find_objects(labels), start=1):
        height = part[0].stop - part[0].start
        width = part[1].stop - part[1].start
        cy = (part[0].start + part[0].stop) / 2
        cx = (part[1].start + part[1].stop) / 2
        for x0, y0, x1, y1 in SEAMS[name]:
            if max(height, width) >= 15 and x0 - 3 <= cx <= x1 + 3 and y0 - 3 <= cy <= y1 + 3:
                picked[index] = True
    seam = picked[labels]
    near = boxes_mask(alpha.shape, SEAMS[name], pad=4)
    seam = ndi.binary_dilation(seam, structure=np.ones((5, 5))) & near & (alpha > 0)
    rgba[..., :3] = inpaint(rgba[..., :3], seam, alpha > 0)

    # Soften the new edges a little so they are not jagged.
    changed = alpha != rgba[..., 3]
    clear = alpha < 24
    edge = ndi.binary_dilation(clear, structure=np.ones((3, 3))) & ~clear
    near_change = ndi.binary_dilation(changed, structure=np.ones((5, 5)))
    alpha = np.where(edge & near_change, np.minimum(alpha, ndi.uniform_filter(alpha, size=3)), alpha)
    rgba[..., 3] = np.clip(alpha, 0, 255).astype(np.uint8)
    return rgba


def outfits(men, women):
    for name, path, out in (("men", men, "dress-code-1"), ("women", women, "dress-code-2")):
        rgba = np.asarray(Image.open(path).convert("RGBA"))
        image = Image.fromarray(clean(rgba, name))
        image.save(f"{OUT}/{out}.webp", "WEBP", quality=84, alpha_quality=90, method=6)
        print(f"{out}: {image.size[0]}x{image.size[1]}")


# ---------- letter ----------

LINES = [
    "Dear family and friends, ",
    "We would be delighted for you to",
    "join us in Wichita, Kansas to celebrate",
    "our marriage together.",
    "",
    "Here you can find travel and",
    "accommodation information.",
    "Please reach out to us if",
    "you have any questions!",
]
SIZE = 26.0
PITCH = 39.785
CENTER = 749.345
FIRST = 711.33
# The old letter's ink box, in points, so the new picture has its size and place.
BOX = (556.872, 690.627, 937.602, 1044.795)
ZOOM = 2023 / (938.066 - 556.959)  # 2023 px across the widest line, as before
SOFTEN, LOW, HIGH = 1.6, 0.39, 0.65
CORAL = (241, 110, 80)


def letter(pdf):
    import pymupdf
    from fontTools.ttLib import TTFont

    doc = pymupdf.open(pdf)
    font = None
    for entry in doc[0].get_fonts(full=True):
        xref, basefont = entry[0], entry[3]
        if "BiroScriptPlus" in basefont:
            font = doc.extract_font(xref)[3]
            break
    if font is None:
        raise SystemExit("The PDF has no Biro Script Plus.")
    tt = TTFont(io.BytesIO(font))
    cmap, hmtx = tt.getBestCmap(), tt["hmtx"]

    page = pymupdf.open().new_page(width=1024.5, height=1300)
    page.insert_font(fontname="biro", fontbuffer=font)
    for index, line in enumerate(LINES):
        if line:
            # Her first line ends in a space, which counts when Canva centers it.
            width = sum(hmtx[cmap[ord(c)]][0] for c in line) * SIZE / 1000
            page.insert_text(
                (CENTER - width / 2, FIRST + index * PITCH),
                line.rstrip(" "),
                fontname="biro",
                fontsize=SIZE,
                color=tuple(v / 255 for v in (0xF1, 0x6E, 0x51)),
            )
    # At the size of Canva's export, enlarged four times and firmed up, as before.
    pix = page.get_pixmap(matrix=pymupdf.Matrix(ZOOM / 4, ZOOM / 4), alpha=True)
    small = Image.frombytes("RGBA", (pix.width, pix.height), pix.samples).getchannel("A")
    big = np.asarray(small.resize((pix.width * 4, pix.height * 4), Image.LANCZOS), float) / 255
    ink = np.clip((ndi.gaussian_filter(big, SOFTEN) - LOW) / (HIGH - LOW), 0, 1)
    rgba = np.zeros((*ink.shape, 4), np.uint8)
    rgba[..., :3] = CORAL
    rgba[..., 3] = (ink * 255).round().astype(np.uint8)
    image = Image.fromarray(rgba).crop(tuple(round(v * ZOOM) for v in BOX))
    image.save(f"{OUT}/letter.webp", "WEBP", lossless=True, method=6)
    print(f"letter: {image.size[0]}x{image.size[1]}")


if __name__ == "__main__":
    if len(sys.argv) == 4 and sys.argv[1] == "outfits":
        outfits(sys.argv[2], sys.argv[3])
    elif len(sys.argv) == 3 and sys.argv[1] == "letter":
        letter(sys.argv[2])
    else:
        raise SystemExit(__doc__)
