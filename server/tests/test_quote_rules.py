"""Tests for quote review rule engine."""

import json

from app.core.quote_rules import (
    check_price_deviation,
    check_missing_items,
    check_labor_ratio,
    check_package_traps,
    compute_health_score,
    run_full_review,
)


class TestPriceDeviation:
    def test_high_price_flagged(self):
        items = [{"name": "水电改造", "unit_price": 200, "amount": 10000}]
        issues = check_price_deviation(items)
        assert len(issues) == 1
        assert "溢价" in issues[0]["tag"]

    def test_reasonable_price_ok(self):
        items = [{"name": "水电改造", "unit_price": 100, "amount": 5000}]
        issues = check_price_deviation(items)
        assert len(issues) == 0

    def test_low_price_flagged(self):
        items = [{"name": "乳胶漆", "unit_price": 10, "amount": 1000}]
        issues = check_price_deviation(items)
        assert len(issues) == 1
        assert "低价" in issues[0]["tag"]

    def test_unknown_item_ignored(self):
        items = [{"name": "未知项目", "unit_price": 99999, "amount": 99999}]
        issues = check_price_deviation(items)
        assert len(issues) == 0


class TestMissingItems:
    def test_missing_waterproofing(self):
        items = [{"name": "水电改造"}, {"name": "瓷砖铺贴"}, {"name": "乳胶漆"}]
        issues = check_missing_items(items)
        assert any("防水" in i["title"] for i in issues)

    def test_all_present_no_issues(self):
        items = [
            {"name": "水电改造"}, {"name": "瓷砖铺贴"},
            {"name": "乳胶漆"}, {"name": "防水工程"},
        ]
        issues = check_missing_items(items)
        assert len(issues) == 0

    def test_empty_items_flags_all(self):
        issues = check_missing_items([])
        assert len(issues) == 4


class TestLaborRatio:
    def test_high_ratio_flagged(self):
        items = [
            {"name": "人工费", "amount": 60000},
            {"name": "材料费", "amount": 40000},
        ]
        issues = check_labor_ratio(items)
        assert len(issues) == 1
        assert "人工费占比" in issues[0]["title"]

    def test_normal_ratio_ok(self):
        items = [
            {"name": "人工费", "amount": 30000},
            {"name": "材料费", "amount": 70000},
        ]
        issues = check_labor_ratio(items)
        assert len(issues) == 0


class TestPackageTraps:
    def test_detects_full_package(self):
        issues = check_package_traps("699元/㎡全包装修")
        assert len(issues) >= 1

    def test_no_traps_in_normal_name(self):
        issues = check_package_traps("张工长报价单")
        assert len(issues) == 0

    def test_null_name_no_crash(self):
        issues = check_package_traps(None)
        assert len(issues) == 0


class TestHealthScore:
    def test_perfect_score(self):
        assert compute_health_score(0) == 100

    def test_deduction_per_issue(self):
        score = compute_health_score(3)
        assert score == 100 - 3 * 12

    def test_minimum_zero(self):
        assert compute_health_score(20) == 0


class TestFullReview:
    def test_clean_quote_high_score(self):
        items = [
            {"name": "水电改造", "unit_price": 100, "amount": 10000},
            {"name": "瓷砖铺贴", "unit_price": 50, "amount": 8000},
            {"name": "乳胶漆", "unit_price": 35, "amount": 5000},
            {"name": "防水工程", "unit_price": 45, "amount": 4000},
        ]
        result = run_full_review(
            json.dumps(items), "正常报价", 30000,
        )
        assert result["health_score"] >= 80

    def test_problematic_quote_low_score(self):
        items = [
            {"name": "水电改造", "unit_price": 200, "amount": 20000},
            {"name": "瓷砖铺贴", "unit_price": 90, "amount": 15000},
        ]
        result = run_full_review(
            json.dumps(items), "699元/㎡全包", 50000,
        )
        assert result["health_score"] < 80
        assert result["total_issues"] >= 1

    def test_null_data_returns_issues(self):
        result = run_full_review(None, None, None)
        assert result["total_issues"] >= 4  # All missing items
