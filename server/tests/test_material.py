"""Tests for material module — search, categories, detail."""

import pytest


class TestMaterialSearch:
    async def test_search_materials(self, client):
        resp = await client.get("/api/materials/search?q=瓷砖")
        assert resp.status_code == 200

    async def test_search_empty_query(self, client):
        resp = await client.get("/api/materials/search")
        assert resp.status_code == 200


class TestMaterialCategories:
    async def test_get_categories(self, client):
        resp = await client.get("/api/materials/categories")
        assert resp.status_code == 200


class TestMaterialDetail:
    async def test_get_material_not_found(self, client):
        resp = await client.get("/api/materials/99999")
        assert resp.status_code == 404
