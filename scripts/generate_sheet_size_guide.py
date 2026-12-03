"""
Gera public/brand/sheet-size-guide.jpg — infográfico GENÉRICO (sem estampa),
usado em todas as páginas de produto para mostrar o tamanho físico da folha
(30x48cm) e as opções de pacote (50 / 100 folhas).

Antes esse arquivo tinha a estampa floral roxa "queimada" na imagem, o que
ficava errado em produtos de outras coleções. Agora a folha e o rolinho ficam
em branco/neutro — só para dar noção de escala — e as cores de destaque usam
a paleta oficial da marca (verde forest), não mais roxo.

Uso:
    python3 generate_sheet_size_guide.py
Saída:
    ./sheet-size-guide.jpg  (depois copiar para public/brand/)
"""

from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

# ---------------------------------------------------------------- paleta ---
INK = (10, 10, 10)
INK_60 = (10, 10, 10, 153)
FOREST = (11, 36, 71)       # now = brand navy (kept name for minimal diff)
FOREST_DEEP = (7, 22, 48)   # brand navy-deep
PAPER = (255, 255, 255)
MIST = (245, 245, 242)
KRAFT = (223, 210, 190)
KRAFT_DARK = (196, 178, 150)
NAVY = (11, 36, 71)   # brand navy #0B2447
GOLD = (161, 128, 63) # brand gold #A1803F
LINE = (210, 206, 196)

W, H = 1536, 1024
img = Image.new("RGB", (W, H), MIST)
draw = ImageDraw.Draw(img, "RGBA")

FDIR = "/usr/share/fonts/truetype/liberation/"


def font(name, size):
    return ImageFont.truetype(FDIR + name, size)


f_title = font("LiberationSans-Bold.ttf", 30)
f_pill = font("LiberationSans-Bold.ttf", 22)
f_sub = font("LiberationSans-Regular.ttf", 20)
f_label_sm = font("LiberationSans-Regular.ttf", 13)
f_dim = font("LiberationSans-Bold.ttf", 19)
f_brand = font("LiberationSans-Bold.ttf", 22)
f_brand_sm = font("LiberationSans-Regular.ttf", 12)
f_feat_title = font("LiberationSans-Bold.ttf", 15)
f_feat_body = font("LiberationSans-Regular.ttf", 15)
f_calc_label = font("LiberationSans-Regular.ttf", 15)
f_calc_num = font("LiberationSans-Bold.ttf", 26)
f_calc_small = font("LiberationSans-Regular.ttf", 14)
f_footer_b = font("LiberationSans-Bold.ttf", 17)
f_footer = font("LiberationSans-Regular.ttf", 15)
f_note = font("LiberationSans-Regular.ttf", 13)


def text_w(t, f):
    return draw.textlength(t, font=f)


def rounded(xy, r, fill=None, outline=None, width=1):
    draw.rounded_rectangle(xy, radius=r, fill=fill, outline=outline, width=width)


def pill(cx_left, y, text, f, pad_x=20, pad_y=11, fill=FOREST, txt_color=PAPER):
    tw = text_w(text, f)
    x0, y0 = cx_left, y
    x1, y1 = x0 + tw + pad_x * 2, y0 + pad_y * 2 + 4
    rounded((x0, y0, x1, y1), (y1 - y0) / 2, fill=fill)
    draw.text((x0 + pad_x, y0 + pad_y - 2), text, font=f, fill=txt_color)
    return x1 - x0, y1 - y0


def draw_roll(cx, top, height, label_lines_top, label_lines_bottom):
    """Rolinho neutro (kraft), sem estampa — só pra escala."""
    roll_w = 118
    body_top = top + 30
    body_h = height - 60
    ellipse_h = 22

    # sombra
    draw.ellipse(
        (cx - roll_w / 2 - 4, top + body_h + 26, cx + roll_w / 2 + 4, top + body_h + 42),
        fill=(10, 10, 10, 25),
    )

    # corpo do rolo (kraft neutro, sem padrão)
    body_x0, body_x1 = cx - roll_w / 2, cx + roll_w / 2
    draw.rectangle((body_x0, body_top, body_x1, body_top + body_h), fill=KRAFT)
    for i in range(0, int(body_h), 5):
        shade = 6 if (i // 5) % 2 == 0 else 0
        draw.line(
            (body_x0, body_top + i, body_x1, body_top + i),
            fill=(KRAFT_DARK[0] - shade, KRAFT_DARK[1] - shade, KRAFT_DARK[2] - shade, 40),
            width=1,
        )
    draw.ellipse((body_x0, body_top - ellipse_h / 2, body_x1, body_top + ellipse_h / 2), fill=KRAFT)
    draw.ellipse(
        (body_x0, body_top + body_h - ellipse_h / 2, body_x1, body_top + body_h + ellipse_h / 2),
        fill=(120, 95, 60),
    )
    draw.ellipse(
        (cx - roll_w * 0.18, body_top + body_h - ellipse_h / 2 + 5, cx + roll_w * 0.18, body_top + body_h + ellipse_h / 2 - 5),
        fill=(70, 52, 32),
    )

    # faixa da etiqueta (creme) com logo + textos
    label_y0 = body_top + body_h * 0.06
    label_y1 = body_top + body_h * 0.42
    rounded((body_x0 + 3, label_y0, body_x1 - 3, label_y1), 2, fill=(250, 247, 240))
    logo = Image.open("/home/claude/zippywall/zippywall/public/brand/logo-icon.png").convert("RGBA")
    logo_w = int(roll_w * 0.5)
    logo_h = int(logo_w * logo.size[1] / logo.size[0])
    logo_r = logo.resize((logo_w, logo_h))
    img.paste(logo_r, (int(cx - logo_w / 2), int(label_y0 + 8)), logo_r)
    ty = label_y0 + 8 + logo_h + 6
    for t, fnt, col in label_lines_top:
        tw = text_w(t, fnt)
        draw.text((cx - tw / 2, ty), t, font=fnt, fill=col)
        ty += fnt.size + 3

    # faixa escura inferior (info) — texto na vertical, rolo é estreito
    band_y0 = label_y1
    band_y1 = body_top + body_h - ellipse_h / 2 - 4
    rounded((body_x0 + 3, band_y0, body_x1 - 3, band_y1), 2, fill=NAVY)
    for t, fnt, col in label_lines_bottom:
        txt_img = Image.new("RGBA", (int(text_w(t, fnt)) + 8, fnt.size + 10), (0, 0, 0, 0))
        td = ImageDraw.Draw(txt_img)
        td.text((4, 2), t, font=fnt, fill=col)
        rot = txt_img.rotate(90, expand=True)
        band_h = band_y1 - band_y0
        px = int(cx - rot.size[0] / 2)
        py = int(band_y0 + (band_h - rot.size[1]) / 2)
        img.paste(rot, (px, py), rot)


def draw_blank_sheet(x0, y0, x1, y1):
    """Folha em branco (sem estampa) — apenas escala/referência."""
    rounded((x0, y0, x1, y1), 2, fill=PAPER, outline=LINE, width=1)
    # leve textura de papel (linhas quase invisíveis) para não ficar "vazio demais"
    for i in range(0, int(x1 - x0), 26):
        draw.line((x0 + i, y0, x0 + i, y1), fill=(0, 0, 0, 4), width=1)
    # cantoneiras discretas
    c = 16
    corner_col = (10, 10, 10, 60)
    for (cx0, cy0, dx, dy) in [(x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)]:
        draw.line((cx0, cy0, cx0 + c * dx, cy0), fill=corner_col, width=2)
        draw.line((cx0, cy0, cx0, cy0 + c * dy), fill=corner_col, width=2)


def dim_line_vertical(x, y0, y1, label):
    draw.line((x, y0, x, y1), fill=INK, width=1)
    draw.line((x - 6, y0, x + 6, y0), fill=INK, width=1)
    draw.line((x - 6, y1, x + 6, y1), fill=INK, width=1)
    tw = text_w(label, f_dim)
    draw.text((x + 14, (y0 + y1) / 2 - f_dim.size / 2 - 2), label, font=f_dim, fill=INK)


def dim_line_horizontal(y, x0, x1, label):
    draw.line((x0, y, x1, y), fill=INK, width=1)
    draw.line((x0, y - 6, x0, y + 6), fill=INK, width=1)
    draw.line((x1, y - 6, x1, y + 6), fill=INK, width=1)
    tw = text_w(label, f_dim)
    draw.text(((x0 + x1) / 2 - tw / 2, y + 10), label, font=f_dim, fill=INK)


ICONS = ["square", "grid", "shield", "home"]


def draw_feature_icon(cx, cy, r, kind):
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=FOREST)
    s = r * 0.5
    if kind == "square":
        draw.rectangle((cx - s, cy - s, cx + s, cy + s), outline=PAPER, width=2)
    elif kind == "grid":
        draw.line((cx, cy - s, cx, cy + s), fill=PAPER, width=2)
        draw.line((cx - s, cy, cx + s, cy), fill=PAPER, width=2)
        draw.rectangle((cx - s, cy - s, cx + s, cy + s), outline=PAPER, width=2)
    elif kind == "shield":
        pts = [(cx, cy - s), (cx + s, cy - s * 0.4), (cx + s * 0.7, cy + s),
               (cx, cy + s * 1.1), (cx - s * 0.7, cy + s), (cx - s, cy - s * 0.4)]
        draw.polygon(pts, outline=PAPER, width=2)
    elif kind == "home":
        draw.polygon([(cx - s, cy), (cx, cy - s), (cx + s, cy)], outline=PAPER, width=2)
        draw.rectangle((cx - s * 0.7, cy, cx + s * 0.7, cy + s), outline=PAPER, width=2)


def draw_panel(x_off, folhas, area_m2, calc_folha, calc_total):
    pad = 56
    cx_left = x_off + pad
    # --- título / pill / subtítulo -----------------------------------
    title = "PAPEL DE PAREDE 30x48 cm"
    draw.text((cx_left + 210, 44), title, font=f_title, fill=INK)
    pw, ph = pill(cx_left + 210, 88, f"CONTÉM {folhas} FOLHAS", f_pill)
    draw.text((cx_left + 210, 88 + ph + 14), "Cada folha: 30 cm (largura) x 48 cm (altura)", font=f_sub, fill=INK)

    # --- rolinho neutro -------------------------------------------------
    roll_cx = cx_left + 60
    roll_top = 60
    roll_h = 620
    draw_roll(
        roll_cx, roll_top, roll_h,
        label_lines_top=[
            ("ZIPPYWALL", f_brand, INK),
            ("MÍDIAS ESPECIAIS", f_brand_sm, GOLD),
        ],
        label_lines_bottom=[
            ("PAPEL DE PAREDE", f_dim, PAPER),
        ],
    )

    # --- folha em branco (referência de escala) -------------------------
    sheet_x0 = cx_left + 210
    sheet_y0 = 150
    sheet_h = 380
    sheet_w = sheet_h * (30 / 48)
    sheet_x1 = sheet_x0 + sheet_w
    sheet_y1 = sheet_y0 + sheet_h
    draw_blank_sheet(sheet_x0, sheet_y0, sheet_x1, sheet_y1)
    dim_line_vertical(sheet_x1 + 36, sheet_y0, sheet_y1, "48 cm")
    dim_line_horizontal(sheet_y1 + 30, sheet_x0, sheet_x1, "30 cm")

    # --- caixa de área de cobertura -------------------------------------
    box_y0 = sheet_y1 + 80
    box_y1 = box_y0 + 96
    box_x0 = cx_left + 210
    box_x1 = x_off + 768 - 56
    rounded((box_x0, box_y0, box_x1, box_y1), 4, outline=LINE, width=1, fill=PAPER)
    ic_cx, ic_cy = box_x0 + 34, (box_y0 + box_y1) / 2
    rounded((ic_cx - 20, ic_cy - 20, ic_cx + 20, ic_cy + 20), 6, fill=FOREST)
    draw.rectangle((ic_cx - 9, ic_cy - 9, ic_cx + 9, ic_cy + 9), outline=PAPER, width=2)
    tx = box_x0 + 68
    draw.text((tx, box_y0 + 14), "ÁREA DE COBERTURA", font=f_calc_label, fill=(10, 10, 10, 160))
    draw.text((tx, box_y0 + 34), area_m2, font=f_calc_num, fill=INK)
    draw.text((tx, box_y0 + 68), f"({folhas} folhas de 30x48cm)", font=f_calc_small, fill=(10, 10, 10, 140))

    calc_x = box_x0 + 330
    draw.text((calc_x, box_y0 + 16), "Cálculo:", font=f_calc_label, fill=(10, 10, 10, 160))
    draw.text((calc_x, box_y0 + 40), calc_folha, font=f_calc_small, fill=INK)
    draw.text((calc_x, box_y0 + 62), calc_total, font=f_calc_small, fill=INK)

    # --- ícones de features ---------------------------------------------
    feats = [
        ("square", "Cada folha", "30 cm x 48 cm"),
        ("grid", "Fácil de aplicar", "e combinar"),
        ("shield", "Alta qualidade", "e durabilidade"),
        ("home", "Ideal para todos", "os ambientes"),
    ]
    fy = box_y1 + 60
    slot_w = (box_x1 - cx_left) / 4
    for i, (kind, l1, l2) in enumerate(feats):
        fx = cx_left + slot_w * i + slot_w / 2
        draw_feature_icon(fx, fy, 22, kind)
        draw.text((fx - text_w(l1, f_feat_title) / 2, fy + 32), l1, font=f_feat_title, fill=INK)
        draw.text((fx - text_w(l2, f_feat_body) / 2, fy + 50), l2, font=f_feat_body, fill=INK)


draw_panel(0, 50, "7,20 m²", "0,30 m x 0,48 m = 0,144 m² por folha", "0,144 m² x 50 folhas = 7,20 m²")
draw_panel(768, 100, "14,40 m²", "0,30 m x 0,48 m = 0,144 m² por folha", "0,144 m² x 100 folhas = 14,40 m²")

# divisor central
draw.line((768, 30, 768, 900), fill=LINE, width=1)

# ---- rodapé ------------------------------------------------------------
foot_y0, foot_y1 = 920, 1000
rounded((40, foot_y0, W - 40, foot_y1), 4, fill=PAPER, outline=LINE, width=1)

# caminhão (embalagem segura)
tx0 = 70
draw.rounded_rectangle((tx0, foot_y0 + 24, tx0 + 34, foot_y0 + 46), 3, outline=INK, width=2)
draw.rounded_rectangle((tx0 + 34, foot_y0 + 30, tx0 + 54, foot_y0 + 46), 3, outline=INK, width=2)
draw.ellipse((tx0 + 4, foot_y0 + 44, tx0 + 16, foot_y0 + 56), outline=INK, width=2)
draw.ellipse((tx0 + 38, foot_y0 + 44, tx0 + 50, foot_y0 + 56), outline=INK, width=2)
draw.text((tx0 + 66, foot_y0 + 22), "EMBALAGEM SEGURA:", font=f_footer_b, fill=INK)
draw.text((tx0 + 66, foot_y0 + 44), "Seu papel de parede chega protegido e pronto para transformar seu ambiente!",
          font=f_footer, fill=INK)

# caixa (prático e resistente)
bx0 = 830
draw.rounded_rectangle((bx0, foot_y0 + 24, bx0 + 40, foot_y0 + 56), 4, outline=INK, width=2)
draw.line((bx0, foot_y0 + 38, bx0 + 40, foot_y0 + 38), fill=INK, width=2)
draw.line((bx0 + 20, foot_y0 + 24, bx0 + 20, foot_y0 + 56), fill=INK, width=2)
draw.text((bx0 + 56, foot_y0 + 22), "PRÁTICO, RESISTENTE E DE FÁCIL APLICAÇÃO.", font=f_footer_b, fill=INK)
draw.text((bx0 + 56, foot_y0 + 44), "Transforme suas paredes com beleza e praticidade.", font=f_footer, fill=INK)

# nota final
note = "IMPORTANTE: As medidas podem ter pequenas variações de até 2% devido ao processo de corte e impressão."
draw.ellipse((70, 1008, 84, 1022), fill=FOREST)
draw.text((76, 1010, ) if False else (76, 1009), "i", font=f_footer_b, fill=PAPER)
draw.text((96, 1009), note, font=f_note, fill=(10, 10, 10, 160))

import os
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "brand", "sheet-size-guide.jpg")
img.save(OUT, quality=92)
print("done")
