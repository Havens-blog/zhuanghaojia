"""Construction progress — standard stages, milestones, payment nodes."""

from __future__ import annotations

STANDARD_STAGES: list[dict] = [
    {"order": 1, "name": "拆除", "key": "demolition", "payment_ratio": 0.05},
    {"order": 2, "name": "水电", "key": "plumbing_electrical", "payment_ratio": 0.20},
    {"order": 3, "name": "防水", "key": "waterproofing", "payment_ratio": 0.05},
    {"order": 4, "name": "泥瓦", "key": "masonry", "payment_ratio": 0.25},
    {"order": 5, "name": "木工", "key": "carpentry", "payment_ratio": 0.15},
    {"order": 6, "name": "油漆", "key": "painting", "payment_ratio": 0.15},
    {"order": 7, "name": "安装", "key": "installation", "payment_ratio": 0.15},
]


def get_payment_reminder(
    completed_stages: list[str], budget_total: float | None,
) -> dict | None:
    """Return payment reminder for the next unfinished stage."""
    if not budget_total:
        return None
    completed_keys = set(completed_stages)
    for stage in STANDARD_STAGES:
        if stage["key"] not in completed_keys:
            amount = int(budget_total * stage["payment_ratio"])
            return {
                "stage": stage["name"],
                "amount": amount,
                "ratio": stage["payment_ratio"],
                "message": f"即将进入【{stage['name']}】阶段，预计需支付 ¥{amount:,}",
            }
    return None


def get_progress_summary(stage_statuses: dict[str, str]) -> dict:
    """Build a progress summary from stage statuses.

    stage_statuses: {stage_key: "pending"|"in_progress"|"completed"}
    """
    total = len(STANDARD_STAGES)
    completed = sum(1 for s in stage_statuses.values() if s == "completed")
    in_progress = sum(1 for s in stage_statuses.values() if s == "in_progress")
    current_stage = None

    stages = []
    for stage in STANDARD_STAGES:
        status = stage_statuses.get(stage["key"], "pending")
        if status == "in_progress" and not current_stage:
            current_stage = stage["name"]
        stages.append({
            "order": stage["order"],
            "name": stage["name"],
            "key": stage["key"],
            "status": status,
            "payment_ratio": stage["payment_ratio"],
        })

    return {
        "total_stages": total,
        "completed": completed,
        "in_progress": in_progress,
        "progress_pct": int(completed / total * 100),
        "current_stage": current_stage,
        "stages": stages,
    }
