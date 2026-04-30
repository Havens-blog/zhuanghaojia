"""Tests for payment module."""

import pytest


class TestPaymentList:
    async def test_list_payments(self, auth_client):
        resp = await auth_client.get("/api/payments/")
        assert resp.status_code == 200
