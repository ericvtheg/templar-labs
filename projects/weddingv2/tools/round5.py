"""Round five: the pen-written tagline, as vector data.

    python3 tools/round5.py <save-the-dates.pdf>

Needs pymupdf and fonttools. The PDF is private, so it is not in the repository. Only
the shapes below come out of it.

Writes apps/web/src/tagline.json. The PDF embeds Emma's handwriting font (Biro Script
Plus), so the letters are its real outlines. `PEN` is the path a pen takes through each
one, in the order a hand would write it. The page reveals the letters along those paths.
"""

import io
import json
import math
import pathlib
import re
import sys

import pymupdf
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

OUT = pathlib.Path(__file__).parent.parent / "apps/web/src/tagline.json"

# The pen strokes of each letter, in the units of the tagline drawing.
E = [
    "130,135 137,131 145,124 151,116 154,108 151,103 146,103 141,106 135,112 "
    "131,120 127,128 125,136 127,142 133,146 142,148.5 152,147.5 160,146 169,144.5"
]
N = [
    "505,108 502,114 498,122 495,130 493,139",
    "495,138 499,133 506,129 514,126 522,124.5 527,128 528,136 527,144 527,149 531,149 535,146",
]
S = [
    "399,114 397,108 393,104 387,103 381,105 379,111 381,118 385,124 390,131 394,138 "
    "392,143 385,144.5 378,146 373,147"
]
A = [
    "704,119 705,112 699,110.5 692,113 687,118 683,126 680,134 680,141 684,143 690,141 "
    "697,136 704,129 711,121 717,115 716,121 713,128 711,136 713,143 717,146 724,143"
]


def shifted(strokes, dx):
    """The same strokes, for the same letter further along the line."""
    moved = []
    for stroke in strokes:
        points = (point.split(",") for point in stroke.split())
        moved.append(" ".join(f"{float(x) + dx},{y}" for x, y in points))
    return moved


PEN = [
    [
        "17,155 19,146 23,135 28,123 34,110 40,97 45,84 51,66 57,65 52,70 50,80 47,95 46,108 "
        "47,117 53,119 60,116 70,106 82,95 94,84 105,74 115,67 113,76 108,90 101,105 95,120 "
        "91,133 90.5,140 94,141"
    ],
    E,
    shifted(E, 48.4),
    [
        "275,53 270,62 262,72 254,84 247,95 240,105 235,113 230,124 226,136 224,146 227,150 "
        "233,149 239,145",
        "224,92 217,93.5 217,99 224,104 232,108 242,110.5 252,111 262,111",
    ],
    [
        "327,104 325,112 322,120 318,129 316,137 319,140 326,137 336,131 346,124 354,118 "
        "359,116 359,122 356,130 353,138 351,145 352,149 357,148"
    ],
    S,
    ["477,108 475,116 471,125 467,134 464,142 465,145"],
    N,
    # The dot of the i, which a hand adds after the word.
    ["500,69 499,62 502,57 507,59 511,61"],
    [
        "631,58 627,62 628,69 626,77 622,86 617,98 613,108 608,118 605,128 604,134 609,132 "
        "617,128 625,123 632,117 640,107 649,99 658,90 667,81 675,72 682,66 685,62",
        "631,119 636,127 641,135 645,143 651,149",
    ],
    A,
    shifted(N, 243.7),
    shifted(S, 417.9),
    shifted(A, 152.7),
    shifted(S, 512.3),
    [
        "939,62 938,56 941,52 949,48.5 958,48 965,51 965,58 960,66 952,75 946,85 942,94 "
        "942,102 947,106 956,108 966,108",
        "938,151 944,149 947,153 944,158",
    ],
]


def num(value):
    return f"{value:.1f}".rstrip("0").rstrip(".")


def smooth(points, scale=1.0, origin=(0.0, 0.0)):
    """A smooth curve through the points (a centripetal Catmull-Rom spline)."""
    pts = [((x - origin[0]) * scale, (y - origin[1]) * scale) for x, y in points]
    d = f"M{num(pts[0][0])} {num(pts[0][1])}"
    for i in range(len(pts) - 1):
        p1, p2 = pts[i], pts[i + 1]
        p0 = pts[i - 1] if i else (2 * p1[0] - p2[0], 2 * p1[1] - p2[1])
        p3 = pts[i + 2] if i + 2 < len(pts) else (2 * p2[0] - p1[0], 2 * p2[1] - p1[1])
        a, b, c = (math.sqrt(max(math.dist(*pair), 1e-6)) for pair in ((p0, p1), (p1, p2), (p2, p3)))
        first = (
            (a * a * p2[k] - b * b * p0[k] + (2 * a * a + 3 * a * b + b * b) * p1[k]) / (3 * a * (a + b))
            for k in (0, 1)
        )
        second = (
            (c * c * p1[k] - b * b * p3[k] + (2 * c * c + 3 * c * b + b * b) * p2[k]) / (3 * c * (c + b))
            for k in (0, 1)
        )
        d += f"C{' '.join(num(v) for v in (*first, *second, *p2))}"
    return d


def parse(stroke):
    return [tuple(float(v) for v in point.split(",")) for point in stroke.split()]


def length(points):
    return sum(math.dist(a, b) for a, b in zip(points, points[1:]))


def tagline(pdf):
    doc = pymupdf.open(pdf)
    page = doc[0]
    line = next(
        trace
        for trace in page.get_texttrace()
        if "Biro" in trace["font"] and "".join(chr(c[0]) for c in trace["chars"]).startswith("Meet us in")
    )
    # The PDF embeds the font in several subsets. Use the one that has every letter.
    for xref, *_, in (font for font in page.get_fonts(full=True) if "Biro" in font[3]):
        font = TTFont(io.BytesIO(doc.extract_font(xref)[3]))
        order = font.getGlyphOrder()
        letters = [c for c in line["chars"] if chr(c[0]) != " "]
        if all(c[1] < len(order) and font["glyf"][order[c[1]]].numberOfContours for c in letters):
            break
    else:
        raise SystemExit("No embedded subset has every letter of the tagline.")

    glyphs = font.getGlyphSet()
    k = 1000 / 325
    size = line["size"] / font["head"].unitsPerEm
    shapes, boxes = [], []
    for _, gid, (x, y), _ in letters:
        place = (size * k, 0, 0, -size * k, (x - 60) * k, (y - 395) * k)
        path, box = SVGPathPen(glyphs, ntos=num), BoundsPen(glyphs)
        glyphs[order[gid]].draw(TransformPen(path, place))
        glyphs[order[gid]].draw(TransformPen(box, place))
        shapes.append(path.getCommands())
        boxes.append(box.bounds)
    # The font's i carries its dot, which is written after the n.
    i = 6
    contours = ["M" + part for part in shapes[i].split("M") if part]
    top = [c for c in contours if float(re.findall(r"-?[\d.]+", c)[1]) < 90]
    stem = [c for c in contours if c not in top]
    ordered = [*shapes[:i], "".join(stem), shapes[i + 1], "".join(top), *shapes[i + 2 :]]
    assert len(ordered) == len(PEN), (len(ordered), len(PEN))

    x0, y0 = (min(b[k] for b in boxes) for k in (0, 1))
    x1, y1 = (max(b[k] for b in boxes) for k in (2, 3))

    # Time. A pen moves at a steady pace, and pauses a little when it lifts.
    clock, out = 0.0, []
    words = {4: 0.16, 6: 0.16, 9: 0.18}  # a longer pause before these letters
    for index, (shape, strokes) in enumerate(zip(ordered, PEN)):
        clock += words.get(index, 0)
        pen = []
        for stroke in strokes:
            points = parse(stroke)
            seconds = max(0.07, length(points) / 650)
            pen.append({"d": smooth(points), "at": round(clock, 2), "for": round(seconds, 2)})
            clock += seconds + 0.045
        out.append({"d": shape, "pen": pen})
    return {
        "viewBox": f"{num(x0)} {num(y0)} {num(x1 - x0)} {num(y1 - y0)}",
        "seconds": round(clock, 2),
        "letters": out,
    }


if __name__ == "__main__":
    OUT.write_text(json.dumps(tagline(sys.argv[1]), indent=2) + "\n")
