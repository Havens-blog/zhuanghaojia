"""Tests for payment module."""

import pytest


class TestPaymentList:
    async def test_list_payments(self, auth_client):
        resp = await auth_client.get("/api/payments/")
        assert resp.status_code == 200


class TestInspectionBooking:
    async def test_book_inspection(self, auth_client):
        resp = await auth_client.post("/api/payments/book-inspection")
        assert resp.status_code == 201
        data = resp.json()
        assert data["status"] == "booked"
        assert data["amount"] == 299
        assert "payment_id" in data

    async def test_book_inspection_payment_recorded(self, auth_client):
        await auth_client.post("/api/payments/book-inspection")
        resp = await auth_client.get("/api/payments/")
        data = resp.json()
        assert any(p["payment_type"] == "one_time_inspection" for p in data)
