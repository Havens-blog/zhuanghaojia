"""Seed materials — 50+ materials with multi-channel prices."""

from datetime import datetime, timezone

from app.material.models import Material, MaterialPrice

NOW = datetime.now(timezone.utc)


def make_materials() -> tuple[list[Material], list[MaterialPrice]]:
    """Return (materials, prices) — call site adds them to the session."""
    # (name, brand, model, category, spec)
    raw_materials: list[tuple[str, ...]] = [
        # 瓷砖 (10)
        ("马可波罗抛釉砖", "马可波罗", "CZ8080", "瓷砖", "800×800mm"),
        ("东鹏全抛釉瓷砖", "东鹏", "YG80801", "瓷砖", "800×800mm"),
        ("诺贝尔瓷片", "诺贝尔", "CN30090", "瓷砖", "300×600mm"),
        ("冠珠微晶石", "冠珠", "GQ8801", "瓷砖", "800×800mm"),
        ("蒙娜丽莎仿古砖", "蒙娜丽莎", "FG6002", "瓷砖", "600×600mm"),
        ("金意陶木纹砖", "金意陶", "KZ8052", "瓷砖", "200×1000mm"),
        ("简一大理石瓷砖", "简一", "GDT88010", "瓷砖", "800×800mm"),
        ("新中源全抛釉", "新中源", "XZ8096", "瓷砖", "800×800mm"),
        ("鹰牌防滑地砖", "鹰牌", "YP60601", "瓷砖", "600×600mm"),
        ("罗马利奥通体大理石", "罗马利奥", "LML8001", "瓷砖", "800×800mm"),
        # 地板 (6)
        ("圣象强化复合地板", "圣象", "PY4179", "地板", "1215×195×8mm"),
        ("大自然实木复合地板", "大自然", "DZR003", "地板", "910×125×15mm"),
        ("德尔强化地板", "德尔", "DE6201", "地板", "1215×195×12mm"),
        ("生活家实木地板", "生活家", "SJ1003", "地板", "910×122×18mm"),
        ("扬子多层实木复合", "扬子", "YZ6021", "地板", "1210×165×15mm"),
        ("肯帝亚超级地板", "肯帝亚", "KD5303", "地板", "1220×200×12mm"),
        # 乳胶漆 (6)
        ("立邦净味全效5合1", "立邦", "NT-7020", "乳胶漆", "18L/桶"),
        ("多乐士致悦无添加", "多乐士", "A991", "乳胶漆", "18L/桶"),
        ("三棵树鲜呼吸净味", "三棵树", "SQT-5001", "乳胶漆", "20L/桶"),
        ("华润漆净味抗甲醛", "华润", "HR-308", "乳胶漆", "18L/桶"),
        ("嘉宝莉海藻泥净味", "嘉宝莉", "C-3110", "乳胶漆", "20L/桶"),
        ("芬琳内墙涂料", "芬琳", "FL-3G", "乳胶漆", "10L/桶"),
        # 卫浴 (8)
        ("TOTO智能马桶", "TOTO", "TCF4911CS", "卫浴", "一体式"),
        ("九牧智能马桶", "九牧", "S600", "卫浴", "一体式"),
        ("箭牌花洒套装", "箭牌", "AE4504", "卫浴", "恒温款"),
        ("科勒洗手盆", "科勒", "K-2241T", "卫浴", "台下盆"),
        ("汉斯格雅花洒", "汉斯格雅", "26512007", "卫浴", "三功能"),
        ("摩恩水槽", "摩恩", "CW2031", "卫浴", "手工槽"),
        ("恒浴花洒", "恒浴", "HY-8801", "卫浴", "增压款"),
        ("法恩莎马桶", "法恩莎", "FB1651", "卫浴", "虹吸式"),
        # 五金 (5)
        ("海蒂诗铰链", "海蒂诗", "8655i", "五金", "全盖"),
        ("百隆阻尼导轨", "百隆", "563H", "五金", "400mm"),
        ("雅洁门锁", "雅洁", "A-6031", "五金", "锌合金"),
        ("顶固合页", "顶固", "DG-201", "五金", "4寸不锈钢"),
        ("汇泰龙门吸", "汇泰龙", "HTL-6088", "五金", "不锈钢"),
        # 灯具 (5)
        ("欧普LED吸顶灯", "欧普", "MX775-Y", "灯具", "圆形60cm"),
        ("雷士客厅灯", "雷士", "NVC-C9025", "灯具", "方形80cm"),
        ("飞利浦筒灯", "飞利浦", "31066", "灯具", "3W开孔75mm"),
        ("松下厨卫灯", "松下", "HHLA1030", "灯具", "集成吊顶300×600"),
        ("Yeelight智能灯带", "Yeelight", "YLXD05YL", "灯具", "5米RGBW"),
        # 橱柜 (5)
        ("索菲亚定制橱柜", "索菲亚", "SF-YC01", "橱柜", "3m地柜+1.5m吊柜"),
        ("尚品宅配整体厨房", "尚品宅配", "SP-KF02", "橱柜", "4m地柜+2m吊柜"),
        ("欧派橱柜", "欧派", "OP-CF06", "橱柜", "3.5m地柜+1.8m吊柜"),
        ("志邦厨柜", "志邦", "ZB-UK03", "橱柜", "3m地柜+1.5m吊柜"),
        ("好莱客全屋定制", "好莱客", "HLK-2024", "橱柜", "按投影面积计价"),
        # 门 (5)
        ("TATA静音木门", "TATA", "TATA-@系列", "门", "2100×900mm"),
        ("梦天木门", "梦天", "MT-W001", "门", "实木复合烤漆"),
        ("尚佰木门", "尚佰", "SB-Y006", "门", "实木复合免漆"),
        ("美心防盗门", "美心", "MX-F01", "门", "950×2050mm"),
        ("王力安全门", "王力", "WL-S603", "门", "乙级防盗"),
    ]

    # (channel, price_multiplier relative to base)
    channel_pcts = [
        ("京东自营", 1.0),
        ("天猫旗舰店", 1.05),
        ("红星美凯龙", 1.15),
        ("建材市场", 1.10),
    ]

    # base_prices by category (rough per-unit price in CNY)
    base_prices: dict[str, float] = {
        "瓷砖": 58, "地板": 168, "乳胶漆": 498, "卫浴": 2800,
        "五金": 45, "灯具": 258, "橱柜": 3800, "门": 1580,
    }

    materials: list[Material] = []
    prices: list[MaterialPrice] = []

    for name, brand, model, category, spec in raw_materials:
        mat = Material(
            name=name, brand=brand, model=model,
            category=category, specification=spec, is_active=True,
        )
        materials.append(mat)

        base = base_prices.get(category, 100)
        # Vary base price per item using model hash
        offset = (hash(model) % 40 - 20) / 100  # ±20%
        adj_base = round(base * (1 + offset), 2)

        units: dict[str, str] = {
            "瓷砖": "片", "地板": "㎡", "乳胶漆": "桶",
            "卫浴": "件", "五金": "个", "灯具": "件",
            "橱柜": "套", "门": "樘",
        }
        unit = units.get(category, "件")

        for ch, mult in channel_pcts:
            price_val = round(adj_base * mult, 2)
            prices.append(MaterialPrice(
                material=mat, channel=ch, price=price_val,
                unit=unit, collected_at=NOW,
            ))

    return materials, prices
