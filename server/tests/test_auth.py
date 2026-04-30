"""Tests for auth module — SMS, login, profile."""

import pytest
from sqlalchemy import select

from app.auth import service as auth_service
from app.auth.models import User


class TestSmsCode:
    async def test_send_sms_returns_code(self, db):
        code = await auth_service.send_dev_sms("13800138000")
        assert len(code) == 6
        assert code.isdigit()

    async def test_verify_fallback_code(self, db):
        result = await auth_service.verify_sms_code("13800138000", "123456")
        assert result is True

    async def test_verify_wrong_code(self, db):
        result = await auth_service.verify_sms_code("13800138000", "000000")
        assert result is False


class TestJwtToken:
    async def test_create_token_contains_user_id(self, settings):
        token = auth_service.create_access_token(42, settings)
        from jose import jwt
        payload = jwt.decode(token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])
        assert payload["sub"] == "42"
        assert "exp" in payload


class TestGetOrCreateUser:
    async def test_create_new_user(self, db):
        user = await auth_service.get_or_create_user(db, "13900139000")
        assert user.phone == "13900139000"
        assert "用户" in user.nickname

    async def test_return_existing_user(self, db):
        first = await auth_service.get_or_create_user(db, "13900139001")
        second = await auth_service.get_or_create_user(db, "13900139001")
        assert first.id == second.id


class TestAuthRoutes:
    async def test_send_sms_endpoint(self, client):
        resp = await client.post("/api/auth/sms", json={"phone": "13800138000"})
        assert resp.status_code == 200
        assert "验证码已发送" in resp.json()["message"]

    async def test_send_sms_invalid_phone(self, client):
        resp = await client.post("/api/auth/sms", json={"phone": "123"})
        assert resp.status_code == 422

    async def test_login_with_dev_code(self, client):
        resp = await client.post(
            "/api/auth/login",
            json={"phone": "13800138001", "code": "123456"},
        )
        assert resp.status_code == 200
        data = resp.json()
        assert "access_token" in data
        assert data["user"]["phone"] == "13800138001"

    async def test_login_wrong_code(self, client):
        resp = await client.post(
            "/api/auth/login",
            json={"phone": "13800138001", "code": "000000"},
        )
        assert resp.status_code == 401

    async def test_get_me_authenticated(self, auth_client):
        resp = await auth_client.get("/api/auth/me")
        assert resp.status_code == 200
        assert resp.json()["phone"] == "13800138000"

    async def test_get_me_unauthenticated(self, client):
        resp = await client.get("/api/auth/me")
        assert resp.status_code == 401

    async def test_update_me(self, auth_client):
        resp = await auth_client.put(
            "/api/auth/me",
            json={"nickname": "NewName"},
        )
        assert resp.status_code == 200
        assert resp.json()["nickname"] == "NewName"
