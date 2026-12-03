"""
Generates the main product listing image for each wallpaper as a tiled
swatch at realistic roll scale (instead of one giant zoomed motif from
the raw uploaded art). This keeps flower/motif size consistent with how
the pattern actually reads once printed and hung.
"""
from PIL import Image
import os

RAW_DIR = "/home/claude/wallhaus/public/products/raw"
OUT_DIR = "/home/claude/wallhaus/public/products"

W, H = 960, 1200  # matches the 4:5 card aspect used across the site

ROLL_WIDTH_M = 0.33
REPRESENTED_WIDTH_M = 1.8  # swatch previews about 1.8m of wall width
TILE_PX = int(W * (ROLL_WIDTH_M / REPRESENTED_WIDTH_M))  # ~317px

SLUGS = [
    "magnolia-branca-classica",
    "floral-aquarela-rose",
    "floral-lilas-delicado",
    "folhagem-outonal-colorida",
    "chinoiserie-passaros-azul",
    "constela",
    "zenite",
    "florence",
    "hexa-line",
    "arco-sereno",
    "aurora",
    "marmo-wood",
    "linear-prime",
    "vila-encantada",
    "carrinho",
    "xadrez-serenity",
    "sonhos-celestes",
    "imaginacao-livre",
    "navegar",
    "capivara-floratta",
]


def make_tile(pattern_path, tile_px):
    src = Image.open(pattern_path).convert("RGB")
    side = min(src.width, src.height)
    left = (src.width - side) // 2
    top = (src.height - side) // 2
    src = src.crop((left, top, left + side, top + side))
    return src.resize((tile_px, tile_px), Image.LANCZOS)


for slug in SLUGS:
    src_path = os.path.join(RAW_DIR, f"{slug}.jpg")
    tile = make_tile(src_path, TILE_PX)
    canvas = Image.new("RGB", (W, H))
    for y in range(0, H, TILE_PX):
        for x in range(0, W, TILE_PX):
            canvas.paste(tile, (x, y))
    out_path = os.path.join(OUT_DIR, f"{slug}.jpg")
    canvas.save(out_path, quality=90)
    print("saved", out_path)
