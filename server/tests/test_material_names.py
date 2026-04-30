"""Tests for material brand name standardization."""

from app.core.material_names import standardize_brand, standardize_category, match_material_name


class TestStandardizeBrand:
    def test_exact_match(self):
        assert standardize_brand("马可波罗") == "马可波罗"

    def test_alias_match(self):
        assert standardize_brand("马可波罗瓷砖") == "马可波罗"
        assert standardize_brand("诺贝尔瓷砖") == "诺贝尔"
        assert standardize_brand("圣象地板") == "圣象"

    def test_english_alias(self):
        assert standardize_brand("Nippon Paint") == "立邦"
        assert standardize_brand("Kohler") == "科勒"

    def test_unknown_brand_passthrough(self):
        assert standardize_brand("未知品牌") == "未知品牌"

    def test_whitespace_stripped(self):
        assert standardize_brand("  立邦  ") == "立邦"


class TestStandardizeCategory:
    def test_alias_match(self):
        assert standardize_category("瓷砖") == "瓷砖地板"
        assert standardize_category("地砖") == "瓷砖地板"
        assert standardize_category("乳胶漆") == "墙面工程"

    def test_unknown_category_passthrough(self):
        assert standardize_category("未知分类") == "未知分类"


class TestMatchMaterialName:
    def test_exact_match(self):
        assert match_material_name("立邦净味全效", "立邦净味全效") is True

    def test_partial_match(self):
        assert match_material_name("立邦", "立邦净味全效") is True

    def test_no_match(self):
        assert match_material_name("立邦", "多乐士") is False
