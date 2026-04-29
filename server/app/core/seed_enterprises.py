"""Seed enterprises — 22 renovation companies across Beijing."""

from datetime import datetime, timezone

from app.enterprise.models import Enterprise

NOW = datetime.now(timezone.utc)


def make_enterprises() -> list[Enterprise]:
    """Return enterprise list — call site adds them to the session."""
    # (name, type, capital, years, location, legal, anomaly, penalty, lawsuits, health, rating, projects)
    raw: list[tuple] = [
        ("北京宏图装饰工程有限公司", "有限责任公司", "500万元", 12, "朝阳区", "张宏", False, False, 0, 92, 4.8, 156),
        ("北京尚品之家装饰", "有限责任公司", "300万元", 8, "海淀区", "李明", False, False, 1, 85, 4.6, 98),
        ("王工长装修团队", "个体工商户", "50万元", 6, "朝阳区", "王建国", False, False, 0, 78, 4.5, 67),
        ("北京金螳螂装饰", "股份有限公司", "1000万元", 15, "西城区", "陈金", False, False, 2, 88, 4.7, 210),
        ("北京居然之家装饰", "有限责任公司", "800万元", 10, "丰台区", "刘伟", False, False, 0, 90, 4.8, 132),
        ("北京东易日盛装饰", "股份有限公司", "2000万元", 18, "朝阳区", "杨东", False, False, 1, 94, 4.9, 280),
        ("张师傅水电改造", "个体工商户", "10万元", 4, "通州区", "张伟", False, False, 0, 72, 4.3, 34),
        ("北京龙发装饰", "有限责任公司", "600万元", 11, "海淀区", "赵龙", False, False, 0, 86, 4.6, 120),
        ("北京业之峰装饰", "股份有限公司", "1500万元", 16, "朝阳区", "刘峰", False, False, 3, 82, 4.5, 195),
        ("北京生活家装饰", "有限责任公司", "400万元", 7, "丰台区", "孙亮", False, False, 0, 83, 4.5, 89),
        ("李工长装修队", "个体工商户", "5万元", 3, "东城区", "李强", True, False, 2, 45, 3.8, 12),
        ("北京博洛尼装饰", "有限责任公司", "700万元", 9, "西城区", "王博", False, False, 0, 87, 4.7, 105),
        ("北京圣点装饰", "有限责任公司", "350万元", 6, "通州区", "周圣", False, False, 0, 80, 4.4, 58),
        ("赵师傅防水工程", "个体工商户", "8万元", 5, "丰台区", "赵刚", False, False, 0, 75, 4.4, 45),
        ("北京轻舟装饰", "有限责任公司", "280万元", 5, "朝阳区", "马轻", False, False, 0, 79, 4.5, 52),
        ("北京今朝装饰", "有限责任公司", "450万元", 8, "海淀区", "何今", False, False, 1, 84, 4.6, 95),
        ("北京阔达装饰", "有限责任公司", "500万元", 10, "东城区", "田阔", False, False, 0, 88, 4.7, 110),
        ("北京元洲装饰", "有限责任公司", "380万元", 7, "西城区", "谢元", False, True, 1, 65, 4.1, 43),
        ("速美超级家装饰", "个体工商户", "15万元", 2, "通州区", "钱速", True, True, 4, 32, 3.2, 8),
        ("北京城市人家装饰", "有限责任公司", "600万元", 9, "朝阳区", "冯城", False, False, 0, 86, 4.6, 115),
        ("北京星艺装饰", "有限责任公司", "320万元", 6, "丰台区", "蔡星", False, False, 0, 81, 4.5, 68),
        ("北京名雕装饰", "有限责任公司", "260万元", 4, "海淀区", "黄名", False, False, 0, 77, 4.3, 38),
    ]

    enterprises: list[Enterprise] = []
    for name, btype, capital, years, loc, legal, anomaly, penalty, lawsuits, health, rating, projects in raw:
        enterprises.append(Enterprise(
            name=name, business_type=btype, registered_capital=capital,
            established_years=years, location=f"北京市{loc}区",
            legal_representative=legal,
            has_business_anomaly=anomaly, has_admin_penalty=penalty,
            lawsuit_count=lawsuits, health_score=health,
            rating=rating, completed_projects=projects,
            data_source="天眼查", data_updated_at=NOW,
        ))

    return enterprises
