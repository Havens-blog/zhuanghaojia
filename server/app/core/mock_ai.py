"""Mock AI responses — realistic pre-generated data for development."""

import random
from datetime import datetime, timezone


def get_mock_quote_review(raw_text: str) -> dict:
    """Return a mock quote review analysis."""
    issues = [
        {"icon": "⚠", "title": "水电改造单价偏高", "desc": "报价 160元/m，市场均价 80-120元/m", "tag": "溢价 33%", "tagColor": "#ff385c"},
        {"icon": "⚠", "title": "瓷砖铺贴人工费翻倍", "desc": "报价 85元/㎡，市场均价 40-55元/㎡", "tag": "溢价 55%", "tagColor": "#ff385c"},
        {"icon": "⚠", "title": "防水工程漏项", "desc": "报价单未包含卫生间防水涂刷项目", "tag": "漏项", "tagColor": "#e07912"},
        {"icon": "⚠", "title": "垃圾清运费未标注", "desc": "装修垃圾清运费未在报价中体现", "tag": "漏项", "tagColor": "#e07912"},
        {"icon": "✓", "title": "乳胶漆项目合理", "desc": "立邦净味全效 35元/㎡，价格合理", "tag": "正常", "tagColor": "#008a05"},
    ]
    return {
        "health_score": 62,
        "total_issues": 4,
        "issues_data": issues,
        "suggested_total": 84000,
        "savings_estimate": 26000,
    }


def get_mock_contract_review(raw_text: str) -> dict:
    """Return a mock contract review analysis."""
    risks = [
        {"title": "预付款比例过高", "desc": "合同约定开工前支付60%，行业标准建议不超过30%", "tag": "霸王条款", "color": "#ff385c"},
        {"title": "材料替换无约定", "desc": '"或同等档次材料"表述模糊，施工方可随意替换', "tag": "风险条款", "color": "#ff385c"},
        {"title": "单方免责条款", "desc": '"因不可抗力导致的延期不承担责任"范围过宽', "tag": "霸王条款", "color": "#ff385c"},
        {"title": "质保期低于法定标准", "desc": "合同约定质保1年，法定最低保修期为2年", "tag": "保障缺失", "color": "#e07912"},
        {"title": "验收标准未约定", "desc": "合同未明确竣工验收的具体标准和流程", "tag": "保障缺失", "color": "#e07912"},
    ]
    return {
        "safety_score": 45,
        "unfair_clause_count": 2,
        "missing_guarantee_count": 2,
        "risk_items": risks,
    }


def get_mock_render_result(room_type: str, style: str) -> dict:
    """Return mock render results with placeholder image descriptions."""
    plans = [
        {"id": "A", "label": "暖调简约", "tags": ["暖灰+木色", "开放明亮"]},
        {"id": "B", "label": "冷调简约", "tags": ["灰白+金属", "利落线条"]},
        {"id": "C", "label": "木质感", "tags": ["原木+白", "自然温馨"]},
        {"id": "D", "label": "质感灰", "tags": ["微水泥+布艺", "高级质感"]},
    ]
    return {
        "result_image_urls": [],  # Placeholder — no real images
        "plans": plans,
        "budget_estimate": {
            "low": random.randint(600, 900) * 10,
            "high": random.randint(1200, 1800) * 10,
            "items": [
                {"name": "水电改造", "amount": random.randint(10000, 20000)},
                {"name": "瓷砖地板", "amount": random.randint(15000, 28000)},
                {"name": "墙面工程", "amount": random.randint(8000, 15000)},
                {"name": "全屋定制", "amount": random.randint(20000, 35000)},
            ],
        },
    }


def get_mock_inspection_result(node: str) -> dict:
    """Return mock inspection checklist results."""
    checks = [
        {"title": "瓷砖平整度", "desc": "已通过 · 2m靠尺偏差＜2mm", "status": "pass"},
        {"title": "缝隙均匀度", "desc": "已通过 · 缝宽均匀一致", "status": "pass"},
        {"title": "表面裂缝检测", "desc": "发现1处微裂纹（厨房墙砖转角）", "status": "alert"},
        {"title": "防水涂刷均匀度", "desc": "等待拍照检测", "status": "pending"},
        {"title": "地漏坡度方向", "desc": "等待拍照检测", "status": "pending"},
    ]
    return {"checks": checks, "node": node}
