"""Material brand/model name standardization — unify naming variations."""

from __future__ import annotations

# Mapping of common aliases to canonical names
BRAND_ALIASES: dict[str, str] = {
    "马可波罗瓷砖": "马可波罗",
    "马可波罗": "马可波罗",
    "MARCO POLO": "马可波罗",
    "诺贝尔瓷砖": "诺贝尔",
    "诺贝尔": "诺贝尔",
    "Nabel": "诺贝尔",
    "东鹏瓷砖": "东鹏",
    "东鹏": "东鹏",
    "DONGPENG": "东鹏",
    "蒙娜丽莎瓷砖": "蒙娜丽莎",
    "蒙娜丽莎": "蒙娜丽莎",
    "冠珠瓷砖": "冠珠",
    "冠珠": "冠珠",
    "圣象地板": "圣象",
    "圣象": "圣象",
    "Power Dekor": "圣象",
    "大自然地板": "大自然",
    "大自然": "大自然",
    "Nature": "大自然",
    "立邦漆": "立邦",
    "立邦": "立邦",
    "Nippon Paint": "立邦",
    "多乐士": "多乐士",
    "Dulux": "多乐士",
    "索菲亚衣柜": "索菲亚",
    "索菲亚": "索菲亚",
    "Sophie": "索菲亚",
    "欧派家居": "欧派",
    "欧派": "欧派",
    "OPPEIN": "欧派",
    "尚品宅配": "尚品宅配",
    "好莱客": "好莱客",
    "Holike": "好莱客",
    "TOTO": "TOTO",
    "东陶": "TOTO",
    "科勒": "科勒",
    "Kohler": "科勒",
    "摩恩": "摩恩",
    "Moen": "摩恩",
    "汉斯格雅": "汉斯格雅",
    "Hansgrohe": "汉斯格雅",
    "雷士照明": "雷士",
    "雷士": "雷士",
    "NVC": "雷士",
    "欧普照明": "欧普",
    "欧普": "欧普",
    "OPPLE": "欧普",
    "飞利浦照明": "飞利浦",
    "飞利浦": "飞利浦",
    "Philips": "飞利浦",
    "方太": "方太",
    "FOTILE": "方太",
    "老板电器": "老板",
    "老板": "老板",
    "ROBAM": "老板",
}

# Category name standardization
CATEGORY_ALIASES: dict[str, str] = {
    "瓷砖": "瓷砖地板",
    "地砖": "瓷砖地板",
    "墙砖": "瓷砖地板",
    "地板": "木地板",
    "木地板": "木地板",
    "实木地板": "木地板",
    "复合地板": "木地板",
    "涂料": "墙面工程",
    "乳胶漆": "墙面工程",
    "油漆": "墙面工程",
    "壁纸": "墙面工程",
    "墙布": "墙面工程",
    "橱柜": "全屋定制",
    "衣柜": "全屋定制",
    "书柜": "全屋定制",
    "鞋柜": "全屋定制",
    "卫浴": "厨卫",
    "洁具": "厨卫",
    "马桶": "厨卫",
    "花洒": "厨卫",
    "龙头": "厨卫",
    "水槽": "厨卫",
    "开关": "电工",
    "插座": "电工",
    "灯具": "灯具",
    "吊灯": "灯具",
    "射灯": "灯具",
    "筒灯": "灯具",
}


def standardize_brand(raw: str) -> str:
    """Normalize a brand name to its canonical form."""
    stripped = raw.strip()
    return BRAND_ALIASES.get(stripped, BRAND_ALIASES.get(stripped.upper(), stripped))


def standardize_category(raw: str) -> str:
    """Normalize a category name to its canonical form."""
    stripped = raw.strip()
    return CATEGORY_ALIASES.get(stripped, stripped)


def match_material_name(query: str, target: str) -> bool:
    """Check if two material names refer to the same product."""
    q = query.strip().lower()
    t = target.strip().lower()
    if q == t or q in t or t in q:
        return True
    q_brand = standardize_brand(q)
    t_brand = standardize_brand(t)
    if q_brand != q and q_brand == t_brand:
        return True
    return False
