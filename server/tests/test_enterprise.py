"""Tests for enterprise module — search, detail."""

import pytest


class TestEnterpriseSearch:
    async def test_search_enterprises(self, client):
        resp = await client.get("/api/enterprises/search?q=装修")
        assert resp.status_code == 200

    async def test_search_empty_query(self, client):
        resp = await client.get("/api/enterprises/search")
        assert resp.status_code == 200


class TestEnterpriseDetail:
    async def test_get_enterprise_not_found(self, client):
        resp = await client.get("/api/enterprises/99999")
        assert resp.status_code == 404
