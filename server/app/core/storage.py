"""Local file storage for development — saves uploads to ./uploads/."""

import os
import uuid
from pathlib import Path

from fastapi import UploadFile

UPLOAD_DIR = Path("uploads")


def _ensure_dir(directory: str) -> Path:
    dest = UPLOAD_DIR / directory
    dest.mkdir(parents=True, exist_ok=True)
    return dest


async def save_upload(file: UploadFile, directory: str = "general") -> str:
    """Save an uploaded file and return its URL path."""
    ext = Path(file.filename or "file").suffix or ".bin"
    filename = f"{uuid.uuid4().hex}{ext}"
    dest_dir = _ensure_dir(directory)
    content = await file.read()
    (dest_dir / filename).write_bytes(content)
    return f"/uploads/{directory}/{filename}"


async def save_bytes(content: bytes, directory: str, ext: str = ".bin") -> str:
    """Save raw bytes and return its URL path."""
    filename = f"{uuid.uuid4().hex}{ext}"
    dest_dir = _ensure_dir(directory)
    (dest_dir / filename).write_bytes(content)
    return f"/uploads/{directory}/{filename}"
