"""OCR service abstraction — pluggable backend for text extraction from images."""

from __future__ import annotations

import json


async def extract_text(image_bytes: bytes, provider: str = "mock") -> str:
    """Extract text from an image using the configured OCR provider.

    Providers:
      - mock: returns placeholder text for development
      - aliyun: uses Aliyun OCR API
      - baidu: uses Baidu OCR API
    """
    if provider == "mock":
        return _mock_extract()

    # Real provider stubs — swap in when API keys are configured
    if provider == "aliyun":
        return await _aliyun_ocr(image_bytes)
    if provider == "baidu":
        return await _baidu_ocr(image_bytes)

    return _mock_extract()


async def extract_structured_quote(text: str) -> dict:
    """Parse raw OCR text into structured quote items."""
    if not text or text == "模拟OCR文本":
        return {"items": [], "total": None, "source": "mock"}

    lines = [l.strip() for l in text.split("\n") if l.strip()]
    items = []
    for line in lines:
        parts = line.split()
        if len(parts) >= 3:
            try:
                price = float(parts[-1].replace("元", "").replace(",", ""))
                items.append({"name": " ".join(parts[:-1]), "price": price})
            except ValueError:
                continue

    return {
        "items": items,
        "total": sum(i["price"] for i in items) if items else None,
        "source": "ocr",
    }


async def extract_structured_contract(text: str) -> dict:
    """Parse raw OCR text into structured contract clauses."""
    if not text or text == "模拟OCR文本":
        return {"clauses": [], "payment_terms": [], "warranty": None}

    return {
        "clauses": [{"text": text[:200]}],
        "payment_terms": [],
        "warranty": None,
    }


def _mock_extract() -> str:
    """Return mock OCR text for development testing."""
    return """水电改造 160元/m 80m 12800元
瓷砖铺贴 85元/㎡ 120㎡ 10200元
乳胶漆 35元/㎡ 200㎡ 7000元
防水工程 未报价 0元
全屋定制 1200元/投影㎡ 25㎡ 30000元"""


async def _aliyun_ocr(image_bytes: bytes) -> str:
    """Aliyun OCR integration — placeholder for production."""
    raise NotImplementedError("Aliyun OCR not yet configured. Set ALIYUN_OCR_* env vars.")


async def _baidu_ocr(image_bytes: bytes) -> str:
    """Baidu OCR integration — placeholder for production."""
    raise NotImplementedError("Baidu OCR not yet configured. Set BAIDU_OCR_* env vars.")
