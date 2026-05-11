import os
from datetime import datetime, timezone

import barcode
from barcode.writer import ImageWriter
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.config import settings
from app.models import Registration


def generate_unique_code(db: Session) -> str:
    year = datetime.now(timezone.utc).year
    max_id = db.query(func.max(Registration.id)).scalar() or 0
    sequence = max_id + 1
    return f"REG-{year}-{sequence:06d}"


def create_barcode_image(code: str) -> str:
    """Save a Code128 PNG and return the relative path (e.g. barcodes/REG-2026-000001.png)."""
    barcodes_dir = os.path.join(settings.static_dir, "barcodes")
    os.makedirs(barcodes_dir, exist_ok=True)

    # python-barcode appends .png automatically; pass filename without extension
    filename_stem = os.path.join(barcodes_dir, code)
    code128 = barcode.get("code128", code, writer=ImageWriter())
    saved_path = code128.save(filename_stem)  # returns full path with extension

    # Return relative path for storage in DB
    return os.path.relpath(saved_path, start=settings.static_dir)
