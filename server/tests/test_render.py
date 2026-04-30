"""Tests for render module — task CRUD and processing."""

import pytest


class TestRenderCreate:
    async def test_create_render_task(self, auth_client):
        resp = await auth_client.post(
            "/api/render/tasks",
            json={"room_type": "客厅", "style": "现代简约", "render_count": 4},
        )
        assert resp.status_code == 201
        data = resp.json()
        assert data["room_type"] == "客厅"
        assert data["style"] == "现代简约"
        assert data["status"] == "done"
        assert data["progress"] == 100

    async def test_create_task_unauthenticated(self, client):
        resp = await client.post(
            "/api/render/tasks",
            json={"room_type": "客厅", "style": "现代简约"},
        )
        assert resp.status_code == 401

    async def test_create_task_empty_room_type(self, auth_client):
        resp = await auth_client.post(
            "/api/render/tasks",
            json={"room_type": "", "style": "现代简约"},
        )
        assert resp.status_code == 422


class TestRenderGet:
    async def test_get_render_task(self, auth_client):
        create = await auth_client.post(
            "/api/render/tasks",
            json={"room_type": "卧室", "style": "日式"},
        )
        task_id = create.json()["id"]
        resp = await auth_client.get(f"/api/render/tasks/{task_id}")
        assert resp.status_code == 200
        assert resp.json()["id"] == task_id

    async def test_get_nonexistent_task(self, auth_client):
        resp = await auth_client.get("/api/render/tasks/99999")
        assert resp.status_code == 404


class TestRenderList:
    async def test_list_render_tasks(self, auth_client):
        await auth_client.post(
            "/api/render/tasks",
            json={"room_type": "厨房", "style": "北欧"},
        )
        resp = await auth_client.get("/api/render/tasks")
        assert resp.status_code == 200
        data = resp.json()
        assert data["total"] >= 1
        assert len(data["items"]) >= 1

    async def test_list_tasks_filter_project(self, auth_client):
        resp = await auth_client.get("/api/render/tasks?project_id=999")
        assert resp.status_code == 200
        assert resp.json()["total"] == 0
