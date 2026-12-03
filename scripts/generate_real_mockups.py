"""
Composites wallpaper patterns onto the flat wall area of real reference
room photos, preserving the original lighting/shadow (via a luminance
multiply) and feathering the pattern edges so it blends into the wall
instead of looking like a pasted rectangle.
"""
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import os

ROOMS_DIR = "/home/claude/wallhaus/public/rooms"
PRODUCTS_DIR = "/home/claude/wallhaus/public/products/raw"
OUT_DIR = "/home/claude/wallhaus/public/mockups"
os.makedirs(OUT_DIR, exist_ok=True)

# bbox given as fractions of (width, height): (x0, y0, x1, y1)
ROOMS = {
    "sala-sofa-bege.png": {"bbox": (0.0, 0.0, 1.0, 0.42), "feather": 24, "tiles_across": 9},
    "quarto-led.png": {"bbox": (0.155, 0.07, 0.745, 0.50), "feather": 16, "tiles_across": 7},
    "sala-luminaria.png": {"bbox": (0.34, 0.0, 1.0, 0.82), "feather": 26, "tiles_across": 8},
    "escritorio-madeira.png": {
        "bbox": (0.16, 0.05, 0.84, 0.895),
        "feather": 10,
        "tiles_across": 8,
        "exclude": [(0.23, 0.43, 0.77, 0.90), (0.0, 0.54, 0.27, 0.90)],
    },
}

# which product pattern goes on which reference room
ASSIGNMENTS = [
    ("magnolia-branca-classica", "sala-sofa-bege.png", "sala"),
    ("floral-aquarela-rose", "sala-luminaria.png", "sala"),
    ("floral-lilas-delicado", "quarto-led.png", "quarto"),
    ("chinoiserie-passaros-azul", "escritorio-madeira.png", "escritorio"),
]


def make_tile(pattern_path, tile_px):
    src = Image.open(pattern_path).convert("RGB")
    side = min(src.width, src.height)
    left = (src.width - side) // 2
    top = (src.height - side) // 2
    src = src.crop((left, top, left + side, top + side))
    return src.resize((tile_px, tile_px), Image.LANCZOS)


def tiled_pattern(pattern_path, w, h, tiles_across):
    tile_px = max(24, w // tiles_across)
    tile = make_tile(pattern_path, tile_px)
    out = Image.new("RGB", (w, h))
    for y in range(0, h, tile_px):
        for x in range(0, w, tile_px):
            out.paste(tile, (x, y))
    return out


def composite(room_path, pattern_path, bbox_frac, feather, tiles_across, exclude=None):
    room = Image.open(room_path).convert("RGB")
    W, H = room.size
    x0, y0, x1, y1 = bbox_frac
    box = (int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H))
    bw, bh = box[2] - box[0], box[3] - box[1]

    pattern = tiled_pattern(pattern_path, bw, bh, tiles_across)

    # luminance of the original wall region, used to preserve shading
    wall_region = room.crop(box)
    luminance = wall_region.convert("L")
    luminance = luminance.point(lambda p: min(255, int(p * 1.05)))

    shaded = ImageChops.multiply(pattern, luminance.convert("RGB"))

    # feathered mask so the inserted rectangle blends into the wall
    mask = Image.new("L", (bw, bh), 255)
    mdraw = ImageDraw.Draw(mask)
    mdraw.rectangle([0, 0, bw - 1, bh - 1], outline=0, width=1)

    # cut out any foreground furniture (desk, chair, etc.) so the
    # pattern doesn't paste over objects that sit in front of the wall
    for ex0, ey0, ex1, ey1 in (exclude or []):
        rect = (
            int(ex0 * W) - box[0],
            int(ey0 * H) - box[1],
            int(ex1 * W) - box[0],
            int(ey1 * H) - box[1],
        )
        mdraw.rectangle(rect, fill=0)

    mask = mask.filter(ImageFilter.GaussianBlur(feather))

    result = room.copy()
    result.paste(shaded, box, mask)
    return result


for slug, room_file, env in ASSIGNMENTS:
    cfg = ROOMS[room_file]
    room_path = os.path.join(ROOMS_DIR, room_file)
    pattern_path = os.path.join(PRODUCTS_DIR, f"{slug}.jpg")
    result = composite(
        room_path,
        pattern_path,
        cfg["bbox"],
        cfg["feather"],
        cfg["tiles_across"],
        cfg.get("exclude"),
    )
    out_path = os.path.join(OUT_DIR, f"{slug}-{env}.jpg")
    result.save(out_path, quality=90)
    print("saved", out_path)
