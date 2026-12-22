import os
import re
import fitz
import numpy as np
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
ASSETS_DIR = os.path.join(BASE_DIR, "src", "assets")
BRAND_MARK_JS = os.path.join(BASE_DIR, "src", "constants", "brandMark.js")
PORTRAIT_PATH = os.path.join(PUBLIC_DIR, "photos", "shifokorlar", "abrorbek-usarov-800.webp")

os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(ASSETS_DIR, exist_ok=True)

DEEP_NAVY = (11, 19, 43)      # #0B132B
CARD_NAVY = (28, 37, 65)      # #1C2541
STEEL_BLUE = (58, 80, 107)    # #3A506B
TEAL_ACCENT = (91, 192, 190)  # #5BC0BE


def read_crest_path() -> str:
    with open(BRAND_MARK_JS, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(r'"(M[^"]+Z)"', text)
    if not m:
        raise RuntimeError(f"Could not extract AURA_SMILE_CREST_PATH from {BRAND_MARK_JS}")
    return m.group(1)


def load_font(size: int, bold: bool = False, rounded: bool = False):
    if rounded:
        for path in [r"C:\Windows\Fonts\ARLRDBD.TTF", r"C:\Windows\Fonts\segoeuib.ttf"]:
            if os.path.exists(path):
                return ImageFont.truetype(path, size)
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def render_crest_alpha(crest_d: str, size: int = 512, scale: float = 1.0) -> Image.Image:
    offset_vb = 50.0 * (1.0 - scale)
    mask_svg = (
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>"
        f"<g transform='translate({offset_vb:.2f}, {offset_vb:.2f}) scale({scale:.3f})'>"
        f"<path fill-rule='evenodd' d='{crest_d}' fill='#FFFFFF'/>"
        "</g>"
        "</svg>"
    ).encode("utf-8")
    doc = fitz.open(stream=mask_svg, filetype="svg")
    pix = doc[0].get_pixmap(matrix=fitz.Matrix(size / 100.0, size / 100.0), alpha=True)
    return Image.frombytes("RGBA", (pix.width, pix.height), pix.samples).split()[3]


def make_navy_gradient(size: int) -> Image.Image:
    xs = np.linspace(0.0, 1.0, size, dtype=np.float32)[None, :]
    ys = np.linspace(0.0, 1.0, size, dtype=np.float32)[:, None]
    t = 0.55 * xs + 0.45 * ys
    c0 = np.array(DEEP_NAVY, dtype=np.float32)
    c1 = np.array(CARD_NAVY, dtype=np.float32)
    rgb = np.clip(c0 * (1.0 - t[..., None]) + c1 * t[..., None], 0, 255).astype(np.uint8)
    alpha = np.full((size, size, 1), 255, dtype=np.uint8)
    return Image.fromarray(np.concatenate([rgb, alpha], axis=-1), mode="RGBA")


def make_tile(crest_d: str, size: int = 512, scale: float = 1.0, rounded: bool = True, crest_color: tuple = (255, 255, 255)) -> Image.Image:
    """Original Aura Smile tooth crest in white/teal over deep navy (#0B132B -> #1C2541)."""
    ss = 2 if size >= 120 else 4
    big = size * ss
    tile = make_navy_gradient(big)

    alpha = render_crest_alpha(crest_d, size=big, scale=scale)
    tile.paste(crest_color + (255,), (0, 0), alpha)

    if rounded:
        mask = Image.new("L", (big, big), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, big - 1, big - 1], radius=int(big * 0.20), fill=255)
        tile.putalpha(mask)

    return tile.resize((size, size), Image.Resampling.LANCZOS) if ss > 1 else tile


def write_vector_svgs(crest_d: str):
    """Write deep-navy Aura Smile crest favicon.svg and monochrome Safari pinned tab SVG."""
    favicon_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B132B"/>
      <stop offset="100%" stop-color="#1C2541"/>
    </linearGradient>
  </defs>
  <rect width="100" height="100" rx="20" fill="url(#bg)" />
  <path fill-rule="evenodd" d="{crest_d}" fill="#FFFFFF" />
</svg>
"""
    with open(os.path.join(PUBLIC_DIR, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(favicon_svg)

    safari_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path fill-rule="evenodd" d="{crest_d}" fill="#000000" />
</svg>
"""
    with open(os.path.join(PUBLIC_DIR, "safari-pinned-tab.svg"), "w", encoding="utf-8") as f:
        f.write(safari_svg)


def build_schema_brand_logo(crest_d: str):
    """512x512 Aura Smile emblem tile + DR. ABRORBEK wordmark lockup."""
    w, h = 512, 512
    card = Image.new("RGBA", (w, h), (0, 0, 0, 0))

    crest_size = 368
    crest = make_tile(crest_d, size=crest_size, scale=1.0, rounded=True)
    card.paste(crest, ((w - crest_size) // 2, 16), crest)

    draw = ImageDraw.Draw(card)
    f_title = load_font(56, rounded=True)
    title_text = "DR. ABRORBEK"
    tw = draw.textlength(title_text, font=f_title)
    draw.text(((w - tw) / 2, 408), title_text, font=f_title, fill=DEEP_NAVY + (255,))

    card.save(os.path.join(PUBLIC_DIR, "logo.png"), "PNG")
    card.save(os.path.join(PUBLIC_DIR, "logo.webp"), "WEBP", quality=92, method=6)

    svg_logo = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B132B"/>
      <stop offset="100%" stop-color="#1C2541"/>
    </linearGradient>
  </defs>
  <svg x="72" y="16" width="368" height="368" viewBox="0 0 100 100">
    <rect width="100" height="100" rx="20" fill="url(#bg)" />
    <path fill-rule="evenodd" d="{crest_d}" fill="#FFFFFF" />
  </svg>
  <text x="256" y="458" text-anchor="middle" font-family="'Arial Rounded MT Bold', Outfit, 'Segoe UI', sans-serif" font-weight="800" font-size="54" fill="#0B132B" letter-spacing="1.5">DR. ABRORBEK</text>
</svg>
"""
    with open(os.path.join(PUBLIC_DIR, "logo.svg"), "w", encoding="utf-8") as f:
        f.write(svg_logo)


def build_og_card(crest_d: str):
    w, h = 1200, 630
    xs = np.linspace(0.0, 1.0, w, dtype=np.float32)[None, :]
    ys = np.linspace(0.0, 1.0, h, dtype=np.float32)[:, None]
    t = 0.65 * xs + 0.35 * ys
    c0 = np.array(DEEP_NAVY, dtype=np.float32)
    c1 = np.array(CARD_NAVY, dtype=np.float32)
    rgb = np.clip(c0 * (1.0 - t[..., None]) + c1 * t[..., None], 0, 255).astype(np.uint8)
    card = Image.fromarray(rgb, mode="RGB")
    draw = ImageDraw.Draw(card)

    swatches = ["#0B132B", "#1C2541", "#3A506B", "#5BC0BE"]
    seg = w // len(swatches)
    for i, col in enumerate(swatches):
        draw.rectangle([(i * seg, 0), ((i + 1) * seg if i < len(swatches) - 1 else w, 10)], fill=col)

    tile = make_tile(crest_d, size=86, scale=1.0, rounded=True, crest_color=(255, 255, 255))
    card.paste(tile, (56, 48), tile)

    f_brand = load_font(30, bold=True)
    f_sub = load_font(17, bold=True)
    f_kicker = load_font(18, bold=True)
    f_h1 = load_font(50, bold=True)
    f_desc = load_font(22, bold=False)
    f_svc = load_font(21, bold=True)
    f_pill = load_font(21, bold=True)

    draw.text((158, 54), "DR. ABRORBEK USAROV", font=f_brand, fill="#FFFFFF")
    draw.text((158, 94), "ORTOPED  •  ORTODONT  •  EMU MAGISTR", font=f_sub, fill="#5BC0BE")

    draw.text((58, 174), "TOSHKENT  •  AURA SMILE  •  8+ YIL TAJRIBA", font=f_kicker, fill="#87D6D4")
    draw.text((58, 222), "Toshkentda ortoped", font=f_h1, fill="#FFFFFF")
    draw.text((58, 282), "va ortodont stomatolog", font=f_h1, fill="#5BC0BE")
    draw.text((58, 366), "Yevropa va Yaponiya standartlari asosida davolash", font=f_desc, fill="#CBD8E6")
    draw.text((58, 430), "Breket  •  Elayner  •  Vinir  •  Sirkon  •  Implant  •  Restavratsiya", font=f_svc, fill="#FFFFFF")

    draw.rounded_rectangle([(58, 504), (600, 568)], radius=32, fill="#5BC0BE")
    draw.text((88, 524), "+998 (95) 338-99-88   •   dr-abrorbek.uz", font=f_pill, fill="#0B132B")

    if os.path.exists(PORTRAIT_PATH):
        px, py, pw, ph = 720, 52, 424, 526
        draw.rounded_rectangle(
            [(px - 5, py - 5), (px + pw + 5, py + ph + 5)],
            radius=30,
            fill="#1C2541",
            outline="#5BC0BE",
            width=4,
        )
        portrait = Image.open(PORTRAIT_PATH).convert("RGB")
        src_ratio = portrait.width / portrait.height
        dst_ratio = pw / ph
        if src_ratio > dst_ratio:
            nh = ph
            nw = int(nh * src_ratio)
        else:
            nw = pw
            nh = int(nw / src_ratio)
        pr = portrait.resize((nw, nh), Image.Resampling.LANCZOS)
        cx = (nw - pw) // 2
        cy = max(0, (nh - ph) // 6)
        pc = pr.crop((cx, cy, cx + pw, cy + ph))

        mask_svg = f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {pw} {ph}'><rect width='{pw}' height='{ph}' rx='26' fill='#FFF'/></svg>"
        mpix = fitz.open(stream=mask_svg.encode(), filetype="svg")[0].get_pixmap(alpha=True)
        malpha = Image.frombytes("RGBA", (pw, ph), mpix.samples).split()[3]
        card.paste(pc, (px, py), malpha)

    card.save(os.path.join(PUBLIC_DIR, "dr_abrorbek_og.jpg"), "JPEG", quality=92, optimize=True)


def main():
    crest_d = read_crest_path()

    tile_512 = make_tile(crest_d, size=512, scale=1.0, rounded=True)
    tile_sq_512 = make_tile(crest_d, size=512, scale=1.0, rounded=False)
    apple_512 = make_tile(crest_d, size=512, scale=0.92, rounded=False)
    maskable_512 = make_tile(crest_d, size=512, scale=0.70, rounded=False)

    tile_512.save(os.path.join(ASSETS_DIR, "logo_emblem.webp"), "WEBP", quality=92, method=6)
    tile_512.save(os.path.join(PUBLIC_DIR, "logo_emblem.png"), "PNG")

    sizes = {
        "icon-512x512.png": (tile_512, 512),
        "icon-192x192.png": (tile_512, 192),
        "favicon-144x144.png": (tile_512, 144),
        "favicon-120x120.png": (tile_512, 120),
        "favicon-96x96.png": (tile_512, 96),
        "favicon-48x48.png": (tile_512, 48),
        "favicon-32x32.png": (tile_512, 32),
        "favicon-16x16.png": (tile_512, 16),
        "mstile-150x150.png": (tile_sq_512, 150),
        "apple-touch-icon.png": (apple_512, 180),
        "icon-maskable-512x512.png": (maskable_512, 512),
    }

    for fname, (src_img, dim) in sizes.items():
        resized = src_img if dim == src_img.width else src_img.resize((dim, dim), Image.Resampling.LANCZOS)
        resized.save(os.path.join(PUBLIC_DIR, fname), "PNG")

    tile_512.save(
        os.path.join(PUBLIC_DIR, "favicon.ico"),
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48), (96, 96)],
    )

    write_vector_svgs(crest_d)
    build_schema_brand_logo(crest_d)
    build_og_card(crest_d)
    print("Regenerated original Aura Smile tooth-profile logos, favicons, and OG card in Dr. Abrorbek colors.")


if __name__ == "__main__":
    main()
