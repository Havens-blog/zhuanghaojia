"""Tests for OCR service abstraction."""

import pytest

from app.core.ocr import extract_text, extract_structured_quote, extract_structured_contract


class TestExtractText:
    @pytest.mark.asyncio
    async def test_mock_provider_returns_text(self):
        result = await extract_text(b"fake-image-bytes", provider="mock")
        assert isinstance(result, str)
        assert len(result) > 0
        assert "元" in result

    @pytest.mark.asyncio
    async def test_unknown_provider_falls_back_to_mock(self):
        result = await extract_text(b"fake-image-bytes", provider="nonexistent")
        assert isinstance(result, str)


class TestExtractStructuredQuote:
    @pytest.mark.asyncio
    async def test_mock_text_returns_empty(self):
        result = await extract_structured_quote("模拟OCR文本")
        assert result["items"] == []
        assert result["source"] == "mock"

    @pytest.mark.asyncio
    async def test_none_text_returns_empty(self):
        result = await extract_structured_quote(None)
        assert result["items"] == []

    @pytest.mark.asyncio
    async def test_real_text_parses_items(self):
        text = "水电改造 160元/m 12800元\n瓷砖 85元/㎡ 10200元"
        result = await extract_structured_quote(text)
        assert result["source"] == "ocr"
        assert len(result["items"]) >= 1


class TestExtractStructuredContract:
    @pytest.mark.asyncio
    async def test_mock_text_returns_empty(self):
        result = await extract_structured_contract("模拟OCR文本")
        assert result["clauses"] == []

    @pytest.mark.asyncio
    async def test_real_text_extracts_clauses(self):
        result = await extract_structured_contract("甲方应在30日内完成施工")
        assert len(result["clauses"]) >= 1
