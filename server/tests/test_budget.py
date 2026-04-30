"""Tests for budget estimation engine."""

import pytest

from app.core.budget import estimate_budget, STYLE_UNIT_PRICE, STYLE_MATERIALS


class TestEstimateBudget:
    def test_returns_low_and_high(self):
        result = estimate_budget("现代简约", 100)
        assert "low" in result
        assert "high" in result
        assert result["low"] > 0
        assert result["high"] > result["low"]

    def test_budget_scales_with_area(self):
        small = estimate_budget("现代简约", 50)
        large = estimate_budget("现代简约", 100)
        assert large["low"] == small["low"] * 2
        assert large["high"] == small["high"] * 2

    def test_items_sum_approximately(self):
        result = estimate_budget("现代简约", 100)
        total = sum(item["amount"] for item in result["items"])
        assert abs(total - (result["low"] + result["high"]) / 2) < result["high"] * 0.5

    def test_all_styles_have_unit_prices(self):
        for style in STYLE_MATERIALS:
            assert style in STYLE_UNIT_PRICE

    def test_unknown_style_uses_defaults(self):
        result = estimate_budget("未知风格", 100)
        assert result["low"] > 0

    def test_items_have_required_fields(self):
        result = estimate_budget("现代简约", 80)
        for item in result["items"]:
            assert "name" in item
            assert "amount" in item
            assert item["amount"] > 0
