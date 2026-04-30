"""Tests for contract review rule engine."""

from app.core.contract_rules import (
    detect_unfair_clauses,
    detect_missing_guarantees,
    check_payment_ratio,
    check_warranty_period,
    compute_safety_score,
    run_full_review,
)


class TestUnfairClauses:
    def test_detects_vague_material_clause(self):
        text = "乙方有权使用或同等档次材料进行施工"
        issues = detect_unfair_clauses(text)
        assert any("材料替换" in i["title"] for i in issues)

    def test_detects_final_interpretation(self):
        text = "本合同最终解释权归乙方所有"
        issues = detect_unfair_clauses(text)
        assert any("解释权" in i["title"] for i in issues)

    def test_no_issues_in_clean_contract(self):
        text = "甲方委托乙方进行装修施工，工期90天"
        issues = detect_unfair_clauses(text)
        assert len(issues) == 0

    def test_empty_text_no_issues(self):
        issues = detect_unfair_clauses("")
        assert len(issues) == 0


class TestMissingGuarantees:
    def test_all_missing(self):
        issues = detect_missing_guarantees("")
        assert len(issues) == 5

    def test_partial_missing(self):
        text = "质保期为2年，验收标准参照国家标准"
        issues = detect_missing_guarantees(text)
        assert len(issues) < 5
        assert not any("质保" in i["title"] for i in issues)

    def test_complete_contract(self):
        text = "质保2年，验收标准按国标，违约金10%，工期90天，付款分三期"
        issues = detect_missing_guarantees(text)
        assert len(issues) == 0


class TestPaymentRatio:
    def test_high_prepayment_flagged(self):
        text = "开工前支付预付款60%"
        issues = check_payment_ratio(text)
        assert len(issues) == 1
        assert "预付款" in issues[0]["title"]

    def test_normal_prepayment_ok(self):
        text = "开工前支付预付款20%"
        issues = check_payment_ratio(text)
        assert len(issues) == 0

    def test_no_prepayment_in_text(self):
        issues = check_payment_ratio("分三期付款")
        assert len(issues) == 0


class TestWarrantyPeriod:
    def test_below_minimum_flagged(self):
        text = "质保期为1年"
        issues = check_warranty_period(text)
        assert len(issues) == 1

    def test_meets_minimum_ok(self):
        text = "质保期为2年"
        issues = check_warranty_period(text)
        assert len(issues) == 0

    def test_no_warranty_mentioned(self):
        issues = check_warranty_period("装修施工合同")
        assert len(issues) == 1


class TestSafetyScore:
    def test_perfect_score(self):
        assert compute_safety_score(0, 0) == 100

    def test_deducts_per_issue(self):
        score = compute_safety_score(2, 3)
        assert score == 100 - 2 * 15 - 3 * 10

    def test_minimum_zero(self):
        assert compute_safety_score(10, 10) == 0


class TestFullReview:
    def test_clean_contract_high_score(self):
        text = "质保2年，验收按国标，违约金5%，工期90天，付款分三期，不可抗力另行协商"
        result = run_full_review(text)
        assert result["safety_score"] >= 60

    def test_risky_contract_low_score(self):
        text = "最终解释权归乙方，或同等档次材料，预付款70%"
        result = run_full_review(text)
        assert result["safety_score"] < 60

    def test_empty_text(self):
        result = run_full_review(None)
        assert result["safety_score"] < 60
        assert result["missing_guarantee_count"] >= 3
