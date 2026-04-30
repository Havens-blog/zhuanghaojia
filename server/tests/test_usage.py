"""Tests for usage limit middleware."""

import pytest

from app.core.usage import MONTHLY_LIMITS, get_usage_summary
from app.auth.models import User


class TestUsageSummary:
    def test_free_user_has_limits(self):
        user = User(phone="13800000000", nickname="test", membership="free")
        summary = get_usage_summary(user, render_count=1, quote_count=0)
        assert summary["membership"] == "free"
        assert summary["render"]["limit"] == MONTHLY_LIMITS["render"]
        assert summary["render"]["used"] == 1

    def test_pro_user_no_limits(self):
        user = User(phone="13800000000", nickname="test", membership="pro")
        summary = get_usage_summary(user, render_count=10, quote_count=5)
        assert summary["membership"] == "pro"
        assert summary["render"]["limit"] is None
        assert summary["quote_review"]["limit"] is None


class TestUsageLimitEnforcement:
    async def test_render_within_limit_succeeds(self, auth_client):
        resp = await auth_client.post(
            "/api/render/tasks",
            json={"room_type": "客厅", "style": "现代简约"},
        )
        assert resp.status_code == 201

    async def test_render_limit_blocked_for_exceeded(self, auth_client, db):
        for _ in range(3):
            await auth_client.post(
                "/api/render/tasks",
                json={"room_type": "客厅", "style": "现代简约"},
            )
        resp = await auth_client.post(
            "/api/render/tasks",
            json={"room_type": "卧室", "style": "日式"},
        )
        assert resp.status_code == 403
        assert "免费渲染次数已用完" in resp.json()["detail"]

    async def test_pro_user_bypasses_limit(self, pro_client):
        for _ in range(4):
            resp = await pro_client.post(
                "/api/render/tasks",
                json={"room_type": "客厅", "style": "现代简约"},
            )
            assert resp.status_code == 201
