"""Generate WebP derivatives from the catalogued JPEGs using Pillow."""

from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / "public" / "renders"

# Catalog ID, WhatsApp sequence number and center of the mobile crop.
RENDERS = (
    ("a01", None, 665),
    ("a03", 2, 755),
    ("a05", 4, 665),
    ("a06", 5, 1050),
    ("a07", 6, 1050),
)

DESTINATION.mkdir(parents=True, exist_ok=True)
for asset_id, sequence, center in RENDERS:
    suffix = "" if sequence is None else f" ({sequence})"
    source = ROOT / f"WhatsApp Image 2026-11-24 at 19.19.12{suffix}.jpeg"
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        image.save(DESTINATION / f"{asset_id}.webp", quality=86, method=6)
        mobile = image.crop((center - 320, 0, center + 320, image.height))
        mobile.save(DESTINATION / f"{asset_id}-mobile.webp", quality=86, method=6)
