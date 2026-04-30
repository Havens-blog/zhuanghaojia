"""Quote review rule engine — price deviation, missing items, health score."""

from __future__ import annotations

import json

# Market reference prices (CNY) — low/high range per unit
MARKET_PRICES: dict[str, dict] = {
    "水电改造": {"unit": "m", "low": 80, "high": 120, "category": "水电"},
    "瓷砖铺贴": {"unit": "㎡", "low": 40, "high": 55, "category": "泥瓦"},
    "乳胶漆": {"unit": "㎡", "low": 25, "high": 45, "category": "油漆"},
    "防水工程": {"unit": "㎡", "low": 35, "high": 55, "category": "防水"},
    "吊顶": {"unit": "㎡", "low": 80, "high": 150, "category": "木工"},
    "全屋定制柜": {"unit": "㎡", "low": 600, "high": 1200, "category": "定制"},
    "木地板": {"unit": "㎡", "low": 80, "high": 200, "category": "地板"},
    "墙布壁纸": {"unit": "㎡", "low": 30, "high": 80, "category": "墙面"},
    "垃圾清运": {"unit": "项", "low": 300, "high": 800, "category": "杂项"},
    "成品保护": {"unit": "项", "low": 200, "high": 500, "category": "杂项"},
}

# Items that must appear in a complete renovation quote
REQUIRED_CATEGORIES = ["水电改造", "瓷砖铺贴", "乳胶漆", "防水工程"]

# Package trap patterns
PACKAGE_TRAPS = [
    {"pattern": "全包", "warn_below": 800, "desc": "全包单价低于800元/㎡，可能存在后期增项"},
    {"pattern": "一口价", "warn_below": 0, "desc": "一口价报价模式，需核实是否包含所有项目"},
    {"pattern": "套餐", "warn_below": 0, "desc": "套餐报价需仔细核对包含项目和材料品牌"},
]

DEVIATION_THRESHOLD = 0.30
LABOR_RATIO_MAX = 0.55


def _parse_structured_items(raw: str | None) -> list[dict]:
    if not raw:
        return []
    try:
        data = json.loads(raw)
        return data if isinstance(data, list) else []
    except (json.JSONDecodeError, TypeError):
        return []


def check_price_deviation(items: list[dict]) -> list[dict]:
    """Flag items with unit prices >30% above market high."""
    issues = []
    for item in items:
        name = item.get("name", "")
        unit_price = item.get("unit_price") or item.get("price", 0)
        ref = MARKET_PRICES.get(name)
        if not ref or not unit_price:
            continue
        if unit_price > ref["high"] * (1 + DEVIATION_THRESHOLD):
            deviation = round((unit_price - ref["high"]) / ref["high"] * 100)
            issues.append({
                "icon": "⚠",
                "title": f"{name}单价偏高",
                "desc": f"报价 {unit_price}元/{ref['unit']}，市场均价 {ref['low']}-{ref['high']}元/{ref['unit']}",
                "tag": f"溢价 {deviation}%",
                "tagColor": "#ff385c",
            })
        elif unit_price < ref["low"] * (1 - DEVIATION_THRESHOLD):
            issues.append({
                "icon": "⚠",
                "title": f"{name}单价偏低",
                "desc": f"报价 {unit_price}元/{ref['unit']}，市场均价 {ref['low']}-{ref['high']}元/{ref['unit']}，可能存在材料降级",
                "tag": "低价风险",
                "tagColor": "#e07912",
            })
    return issues


def check_missing_items(items: list[dict]) -> list[dict]:
    """Detect required categories missing from the quote."""
    found = {item.get("name", "") for item in items}
    issues = []
    for cat in REQUIRED_CATEGORIES:
        matched = any(cat in name for name in found)
        if not matched:
            issues.append({
                "icon": "⚠",
                "title": f"{cat}未包含",
                "desc": f"报价单未包含{cat}项目",
                "tag": "漏项",
                "tagColor": "#e07912",
            })
    return issues


def check_labor_ratio(items: list[dict]) -> list[dict]:
    """Flag if labor cost ratio exceeds threshold."""
    total = sum(item.get("amount", 0) for item in items)
    labor = sum(
        item.get("amount", 0)
        for item in items
        if "人工" in item.get("name", "") or "工费" in item.get("name", "")
    )
    if total > 0 and labor / total > LABOR_RATIO_MAX:
        return [{
            "icon": "⚠",
            "title": "人工费占比偏高",
            "desc": f"人工费占比 {labor/total*100:.0f}%，建议不超过{LABOR_RATIO_MAX*100:.0f}%",
            "tag": "比例异常",
            "tagColor": "#ff385c",
        }]
    return []


def check_package_traps(source_name: str | None) -> list[dict]:
    """Detect common package pricing traps."""
    if not source_name:
        return []
    issues = []
    for trap in PACKAGE_TRAPS:
        if trap["pattern"] in source_name:
            issues.append({
                "icon": "⚠",
                "title": f"套餐陷阱识别：{trap['pattern']}",
                "desc": trap["desc"],
                "tag": "套餐风险",
                "tagColor": "#e07912",
            })
    return issues


def compute_health_score(total_issues: int) -> int:
    """Score from 0-100, deducted per issue found."""
    return max(0, 100 - total_issues * 12)


def run_full_review(
    structured_data: str | None,
    source_name: str | None,
    total_amount: float | None,
) -> dict:
    """Run all review rules and return the combined result."""
    items = _parse_structured_items(structured_data)

    all_issues = []
    all_issues.extend(check_price_deviation(items))
    all_issues.extend(check_missing_items(items))
    all_issues.extend(check_labor_ratio(items))
    all_issues.extend(check_package_traps(source_name))

    suggested_total = None
    if total_amount and all_issues:
        savings = sum(
            int(total_amount * 0.05)
            for _ in range(len(all_issues))
        )
        suggested_total = int(total_amount * 0.85)

    health_score = compute_health_score(len(all_issues))

    return {
        "health_score": health_score,
        "total_issues": len(all_issues),
        "issues_data": json.dumps(all_issues, ensure_ascii=False),
        "suggested_total": suggested_total,
        "savings_estimate": suggested_total and int(total_amount - suggested_total) if total_amount else None,
    }
