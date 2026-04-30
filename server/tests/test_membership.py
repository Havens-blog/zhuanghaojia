"""Tests for membership tier configuration."""

from app.core.membership import (
    get_tier, can_access_feature, get_feature_gate_message,
    get_upgrade_options, TIERS, PRO_PRICE_YEARLY,
)


class TestTierConfig:
    def test_free_tier_has_limits(self):
        tier = get_tier("free")
        assert tier.monthly_render == 3
        assert tier.monthly_quote_review == 3
        assert tier.monthly_inspection == 5
        assert tier.contract_review is False

    def test_pro_tier_has_no_limits(self):
        tier = get_tier("pro")
        assert tier.monthly_render is None
        assert tier.monthly_quote_review is None
        assert tier.contract_review is True
        assert tier.full_house_render is True

    def test_unknown_tier_falls_back_to_free(self):
        tier = get_tier("unknown")
        assert tier.name == "free"


class TestFeatureGate:
    def test_free_cannot_access_contract_review(self):
        assert can_access_feature("free", "contract_review") is False

    def test_pro_can_access_contract_review(self):
        assert can_access_feature("pro", "contract_review") is True

    def test_free_cannot_access_full_house(self):
        assert can_access_feature("free", "full_house_render") is False


class TestFeatureGateMessage:
    def test_contract_review_message(self):
        msg = get_feature_gate_message("contract_review")
        assert "Pro" in msg

    def test_unknown_feature_message(self):
        msg = get_feature_gate_message("nonexistent")
        assert "升级Pro" in msg


class TestUpgradeOptions:
    def test_returns_three_options(self):
        options = get_upgrade_options()
        assert len(options) == 3
        types = [o["type"] for o in options]
        assert "subscription_pro" in types
        assert "one_time_inspection" in types

    def test_pro_price_correct(self):
        assert PRO_PRICE_YEARLY == 299
