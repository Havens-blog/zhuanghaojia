"""Budget estimation engine — style→material→price pipeline."""

from __future__ import annotations

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.material.models import MaterialPrice, Material
from app.case.models import Case, CaseCost

# Standard material categories per room renovation
STYLE_MATERIALS: dict[str, dict[str, float]] = {
    "现代简约": {
        "水电改造": 0.12, "瓷砖地板": 0.22, "墙面工程": 0.10,
        "全屋定制": 0.28, "厨卫": 0.15, "其他": 0.13,
    },
    "日式原木": {
        "水电改造": 0.12, "木地板": 0.20, "墙面工程": 0.08,
        "全屋定制": 0.32, "厨卫": 0.15, "其他": 0.13,
    },
    "新中式": {
        "水电改造": 0.10, "瓷砖地板": 0.18, "墙面工程": 0.10,
        "全屋定制": 0.30, "厨卫": 0.17, "其他": 0.15,
    },
    "轻奢": {
        "水电改造": 0.10, "瓷砖地板": 0.25, "墙面工程": 0.12,
        "全屋定制": 0.28, "厨卫": 0.15, "其他": 0.10,
    },
    "北欧": {
        "水电改造": 0.13, "木地板": 0.20, "墙面工程": 0.10,
        "全屋定制": 0.27, "厨卫": 0.15, "其他": 0.15,
    },
    "法式": {
        "水电改造": 0.10, "瓷砖地板": 0.22, "墙面工程": 0.15,
        "全屋定制": 0.25, "厨卫": 0.15, "其他": 0.13,
    },
    "工业风": {
        "水电改造": 0.13, "瓷砖地板": 0.15, "墙面工程": 0.10,
        "全屋定制": 0.25, "厨卫": 0.20, "其他": 0.17,
    },
    "极简": {
        "水电改造": 0.14, "瓷砖地板": 0.22, "墙面工程": 0.12,
        "全屋定制": 0.25, "厨卫": 0.15, "其他": 0.12,
    },
}

# Price per sqm by style (low/high range in CNY)
STYLE_UNIT_PRICE: dict[str, tuple[int, int]] = {
    "现代简约": (800, 1500), "日式原木": (900, 1600), "新中式": (1000, 1800),
    "轻奢": (1200, 2200), "北欧": (800, 1400), "法式": (1100, 2000),
    "工业风": (700, 1300), "极简": (900, 1700),
}

# Detailed material specifications per style
STYLE_MATERIAL_LIST: dict[str, list[dict]] = {
    "现代简约": [
        {"category": "地面", "material": "800×800抛釉砖", "brand_range": "马可波罗/诺贝尔", "unit": "㎡", "price": [80, 150]},
        {"category": "地面", "material": "三层实木复合地板", "brand_range": "圣象/大自然", "unit": "㎡", "price": [150, 280]},
        {"category": "墙面", "material": "乳胶漆（白色系）", "brand_range": "立邦/多乐士", "unit": "桶(18L)", "price": [400, 800]},
        {"category": "定制", "material": "颗粒板衣柜", "brand_range": "索菲亚/好莱客", "unit": "投影㎡", "price": [600, 1000]},
        {"category": "厨卫", "material": "石英石台面", "brand_range": "赛凯隆/戈兰迪", "unit": "延米", "price": [800, 1500]},
        {"category": "五金", "material": "不锈钢龙头花洒套装", "brand_range": "摩恩/汉斯格雅", "unit": "套", "price": [800, 2500]},
    ],
    "日式原木": [
        {"category": "地面", "material": "橡木实木地板", "brand_range": "大自然/圣象", "unit": "㎡", "price": [250, 450]},
        {"category": "墙面", "material": "硅藻泥（米色系）", "brand_range": "大津/兰舍", "unit": "㎡", "price": [80, 180]},
        {"category": "定制", "material": "实木多层板收纳柜", "brand_range": "索菲亚/维意", "unit": "投影㎡", "price": [800, 1400]},
        {"category": "门窗", "material": "原木推拉门（樟子松）", "brand_range": "TATA/展志天华", "unit": "㎡", "price": [600, 1200]},
        {"category": "厨卫", "material": "整体浴室（日式深浴缸）", "brand_range": "TOTO/骊住", "unit": "套", "price": [5000, 12000]},
    ],
    "新中式": [
        {"category": "地面", "material": "仿古砖/大理石纹砖", "brand_range": "马可波罗/东鹏", "unit": "㎡", "price": [100, 220]},
        {"category": "墙面", "material": "壁布/硬包背景墙", "brand_range": "玉兰/欧雅", "unit": "㎡", "price": [120, 300]},
        {"category": "定制", "material": "实木新中式家具", "brand_range": "南洋迪克/赖氏", "unit": "套", "price": [15000, 40000]},
        {"category": "门窗", "material": "中式花格隔断", "brand_range": "定制", "unit": "㎡", "price": [300, 800]},
        {"category": "灯具", "material": "新中式铜灯", "brand_range": "月影凯顿/雷士", "unit": "套", "price": [2000, 6000]},
    ],
    "轻奢": [
        {"category": "地面", "material": "大理石瓷砖/微水泥", "brand_range": "简一/诺贝尔", "unit": "㎡", "price": [150, 350]},
        {"category": "墙面", "material": "护墙板+金属线条", "brand_range": "尚品/索菲亚", "unit": "㎡", "price": [200, 500]},
        {"category": "定制", "material": "烤漆板+玻璃门衣柜", "brand_range": "欧派/尚品宅配", "unit": "投影㎡", "price": [1000, 2000]},
        {"category": "灯具", "material": "水晶/黄铜轻奢吊灯", "brand_range": "飞利浦/欧普", "unit": "套", "price": [3000, 8000]},
        {"category": "厨卫", "material": "岩板台面+嵌入式电器", "brand_range": "老板/方太", "unit": "套", "price": [8000, 20000]},
    ],
    "北欧": [
        {"category": "地面", "material": "强化复合地板（浅色）", "brand_range": "圣象/德尔", "unit": "㎡", "price": [80, 180]},
        {"category": "墙面", "material": "乳胶漆（莫兰迪色）", "brand_range": "立邦/多乐士", "unit": "桶(18L)", "price": [400, 800]},
        {"category": "定制", "material": "白色哑光板衣柜", "brand_range": "宜家/维意", "unit": "投影㎡", "price": [500, 900]},
        {"category": "灯具", "material": "北欧简约灯具套装", "brand_range": "宜家/飞利浦", "unit": "套", "price": [1000, 3000]},
        {"category": "软装", "material": "棉麻窗帘+地毯", "brand_range": "如鱼得水/摩力克", "unit": "套", "price": [2000, 5000]},
    ],
    "法式": [
        {"category": "地面", "material": "鱼骨拼/人字拼地板", "brand_range": "大自然/书香门地", "unit": "㎡", "price": [200, 400]},
        {"category": "墙面", "material": "PU线条+艺术漆", "brand_range": "瓦帕茵特/塔萨尼", "unit": "㎡", "price": [150, 400]},
        {"category": "定制", "material": "法式雕花石膏线+护墙板", "brand_range": "圣戈班/可耐福", "unit": "延米", "price": [300, 800]},
        {"category": "灯具", "material": "法式水晶吊灯", "brand_range": "月影凯顿/开元", "unit": "套", "price": [3000, 10000]},
        {"category": "五金", "material": "复古铜五金套装", "brand_range": "海蒂诗/百隆", "unit": "套", "price": [1500, 4000]},
    ],
    "工业风": [
        {"category": "地面", "material": "水泥自流平/仿水泥砖", "brand_range": "马贝/德高", "unit": "㎡", "price": [60, 150]},
        {"category": "墙面", "material": "清水混凝土漆/红砖文化石", "brand_range": "立邦/福司盾", "unit": "㎡", "price": [50, 200]},
        {"category": "定制", "material": "铁艺+实木层板架", "brand_range": "定制/源氏木语", "unit": "组", "price": [500, 2000]},
        {"category": "灯具", "material": "爱迪生灯泡+轨道灯", "brand_range": "飞利浦/宜家", "unit": "套", "price": [800, 2500]},
        {"category": "管道", "material": "明装铜管/铁管装饰", "brand_range": "定制", "unit": "延米", "price": [100, 300]},
    ],
    "极简": [
        {"category": "地面", "material": "大板瓷砖（750×1500）", "brand_range": "蒙娜丽莎/冠珠", "unit": "㎡", "price": [100, 250]},
        {"category": "墙面", "material": "白色微水泥/艺术涂料", "brand_range": "瓦帕茵特/德高", "unit": "㎡", "price": [100, 300]},
        {"category": "定制", "material": "无把手哑光白衣柜", "brand_range": "欧派/尚品宅配", "unit": "投影㎡", "price": [800, 1500]},
        {"category": "灯具", "material": "嵌入式无主灯设计", "brand_range": "雷士/飞利浦", "unit": "套", "price": [2000, 5000]},
        {"category": "厨卫", "material": "隐形门+一体盆", "brand_range": "唯宝/杜拉维特", "unit": "套", "price": [3000, 8000]},
    ],
}


def estimate_budget(style: str, area: float) -> dict:
    """Calculate budget estimate for a given style and area."""
    low_unit, high_unit = STYLE_UNIT_PRICE.get(style, (800, 1500))
    low_total = int(low_unit * area)
    high_total = int(high_unit * area)

    ratios = STYLE_MATERIALS.get(style, STYLE_MATERIALS["现代简约"])
    items = [
        {"name": cat, "amount": int(low_total * ratio + (high_total - low_total) * ratio / 2)}
        for cat, ratio in ratios.items()
    ]

    materials = STYLE_MATERIAL_LIST.get(style, [])
    return {"low": low_total, "high": high_total, "items": items, "materials": materials}


async def get_material_prices(
    db: AsyncSession, category: str,
) -> list[dict]:
    """Fetch material prices for a category."""
    result = await db.execute(
        select(Material.name, Material.brand, MaterialPrice.channel, MaterialPrice.price)
        .join(MaterialPrice, Material.id == MaterialPrice.material_id)
        .where(Material.category == category, Material.is_active == True)
        .order_by(MaterialPrice.price)
    )
    return [
        {"name": r[0], "brand": r[1], "channel": r[2], "price": r[3]}
        for r in result.all()
    ]


async def match_cases(
    db: AsyncSession, style: str, area: float, limit: int = 5,
) -> list[dict]:
    """Find similar real cases by style and area range."""
    area_low, area_high = area * 0.7, area * 1.3
    result = await db.execute(
        select(Case)
        .where(Case.style == style, Case.area.between(area_low, area_high))
        .order_by(Case.created_at.desc())
        .limit(limit)
    )
    cases = result.scalars().all()
    return [
        {"id": c.id, "title": c.title, "area": c.area, "total_cost": c.total_cost}
        for c in cases
    ]
