"""Tests for project module — CRUD operations."""

import pytest


class TestProjectCreate:
    async def test_create_project(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "我的新家", "area": 120, "style": "现代简约"},
        )
        assert resp.status_code in (200, 201)

    async def test_create_project_unauthenticated(self, client):
        resp = await client.post(
            "/api/projects/",
            json={"title": "test"},
        )
        assert resp.status_code == 401


class TestProjectList:
    async def test_list_projects(self, auth_client):
        resp = await auth_client.get("/api/projects/")
        assert resp.status_code == 200
