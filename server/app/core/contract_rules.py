"""Contract review rules — unfair clauses, missing guarantees, payment ratios."""

from __future__ import annotations

import json

# Unfair clause patterns to detect
UNFAIR_PATTERNS: list[dict] = [
    {
        "keyword": "或同等档次材料",
        "title": "材料替换无约定",
        "desc": '"或同等档次材料"表述模糊，施工方可随意替换',
        "tag": "风险条款",
    },
    {
        "keyword": "不可抗力",
        "title": "不可抗力范围过宽",
        "desc": '"因不可抗力导致的延期不承担责任"范围过宽，可能包含天气等常见情况',
        "tag": "霸王条款",
    },
    {
        "keyword": "最终解释权",
        "title": "单方解释权条款",
        "desc": "最终解释权归乙方所有的条款不具法律效力",
        "tag": "霸王条款",
    },
    {
        "keyword": "不予退换",
        "title": "不予退换条款",
        "desc": "材料或施工问题不予退换，违反消费者权益保护法",
        "tag": "霸王条款",
    },
    {
        "keyword": "一次性付清",
        "title": "要求一次性付清",
        "desc": "要求开工前一次性付清全款，风险极高",
        "tag": "霸王条款",
    },
]

# Required guarantee items that should appear in a contract
REQUIRED_GUARANTEES: list[dict] = [
    {"keyword": "质保", "title": "质保期未约定", "desc": "法定最低保修期为2年，合同应明确质保期限"},
    {"keyword": "验收", "title": "验收标准未约定", "desc": "合同未明确竣工验收的具体标准和流程"},
    {"keyword": "违约", "title": "违约责任未约定", "desc": "合同应约定双方违约责任和赔偿方式"},
    {"keyword": "工期", "title": "工期约定缺失", "desc": "合同应明确开工日期、竣工日期和延期责任"},
    {"keyword": "付款", "title": "付款节点未约定", "desc": "合同应明确分阶段付款比例和时间节点"},
]

# Standard payment milestone ratios
PAYMENT_MILESTONES = {
    "预付款": 0.30,
    "中期款": 0.30,
    "尾款": 0.40,
}

PREPAYMENT_MAX_RATIO = 0.30
MIN_WARRANTY_YEARS = 2


def detect_unfair_clauses(text: str) -> list[dict]:
    """Find unfair clause patterns in contract text."""
    if not text:
        return []
    issues = []
    for pattern in UNFAIR_PATTERNS:
        if pattern["keyword"] in text:
            issues.append({
                "title": pattern["title"],
                "desc": pattern["desc"],
                "tag": pattern["tag"],
                "color": "#ff385c" if pattern["tag"] == "霸王条款" else "#e07912",
            })
    return issues


def detect_missing_guarantees(text: str) -> list[dict]:
    """Check for required guarantee provisions."""
    if not text:
        return REQUIRED_GUARANTEES.copy()
    issues = []
    for req in REQUIRED_GUARANTEES:
        if req["keyword"] not in text:
            issues.append({
                "title": req["title"],
                "desc": req["desc"],
                "tag": "保障缺失",
                "color": "#e07912",
            })
    return issues


def check_payment_ratio(text: str) -> list[dict]:
    """Flag if prepayment ratio exceeds 30%."""
    issues = []
    if not text:
        return issues
    import re
    prepays = re.findall(r"预付.*?(\d+)[%％]", text)
    for pct_str in prepays:
        pct = int(pct_str) / 100
        if pct > PREPAYMENT_MAX_RATIO:
            issues.append({
                "title": "预付款比例过高",
                "desc": f"合同约定开工前支付{pct_str}%，行业标准建议不超过{int(PREPAYMENT_MAX_RATIO*100)}%",
                "tag": "霸王条款",
                "color": "#ff385c",
            })
    return issues


def check_warranty_period(text: str) -> list[dict]:
    """Check if warranty period meets legal minimum."""
    if not text:
        return []
    import re
    matches = re.findall(r"质保.*?(\d+)\s*年", text)
    if not matches:
        return [{
            "title": "质保期低于法定标准",
            "desc": f"合同未明确质保期，法定最低保修期为{MIN_WARRANTY_YEARS}年",
            "tag": "保障缺失",
            "color": "#e07912",
        }]
    issues = []
    for years in matches:
        if int(years) < MIN_WARRANTY_YEARS:
            issues.append({
                "title": "质保期低于法定标准",
                "desc": f"合同约定质保{years}年，法定最低保修期为{MIN_WARRANTY_YEARS}年",
                "tag": "保障缺失",
                "color": "#e07912",
            })
    return issues


def compute_safety_score(unfair_count: int, missing_count: int) -> int:
    """Score from 0-100, deducted per issue."""
    return max(0, 100 - unfair_count * 15 - missing_count * 10)


def run_full_review(raw_text: str | None) -> dict:
    """Run all contract review rules."""
    text = raw_text or ""

    unfair = detect_unfair_clauses(text)
    missing = detect_missing_guarantees(text)
    payment = check_payment_ratio(text)
    warranty = check_warranty_period(text)

    all_risks = unfair + missing + payment + warranty
    unfair_count = len(unfair) + len(payment)
    missing_count = len(missing) + len(warranty)

    return {
        "safety_score": compute_safety_score(unfair_count, missing_count),
        "unfair_clause_count": unfair_count,
        "missing_guarantee_count": missing_count,
        "risk_items": json.dumps(all_risks, ensure_ascii=False),
    }
