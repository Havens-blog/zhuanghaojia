"""Membership tier configuration — defines limits and feature gates."""

from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class TierConfig:
    name: str
    label: str
    monthly_render: int | None  # None = unlimited
    monthly_quote_review: int | None
    monthly_inspection: int | None
    contract_review: bool
    full_house_render: bool
    detailed_analysis: bool
    professional_inspection: bool


TIERS: dict[str, TierConfig] = {
    "free": TierConfig(
        name="free",
        label="免费版",
        monthly_render=3,
        monthly_quote_review=3,
        monthly_inspection=5,
        contract_review=False,
        full_house_render=False,
        detailed_analysis=False,
        professional_inspection=False,
    ),
    "pro": TierConfig(
        name="pro",
        label="Pro会员",
        monthly_render=None,
        monthly_quote_review=None,
        monthly_inspection=None,
        contract_review=True,
        full_house_render=True,
        detailed_analysis=True,
        professional_inspection=True,
    ),
}


PRO_PRICE_YEARLY = 299
INSPECTION_PRICE_SINGLE = 299
CONTRACT_REVIEW_PRICE_SINGLE = 99


def get_tier(membership: str) -> TierConfig:
    return TIERS.get(membership, TIERS["free"])


def can_access_feature(membership: str, feature: str) -> bool:
    tier = get_tier(membership)
    return getattr(tier, feature, False)


def get_feature_gate_message(feature: str) -> str:
    messages = {
        "contract_review": "合同审查为Pro功能，请升级Pro会员（¥299/年）",
        "full_house_render": "全屋效果图为Pro功能，请升级Pro会员",
        "detailed_analysis": "详细分析为Pro功能，请升级Pro会员",
        "professional_inspection": "专业验房为付费服务，¥299/次",
    }
    return messages.get(feature, "此功能需要升级Pro会员")


def get_upgrade_options() -> list[dict]:
    return [
        {"type": "subscription_pro", "price": PRO_PRICE_YEARLY, "period": "年", "label": "Pro会员"},
        {"type": "one_time_inspection", "price": INSPECTION_PRICE_SINGLE, "period": "次", "label": "专业验房"},
        {"type": "one_time_contract", "price": CONTRACT_REVIEW_PRICE_SINGLE, "period": "次", "label": "合同审查"},
    ]
