"""Tests for inspection module — create, get, list."""


class TestInspectionCreate:
    async def test_create_inspection(self, auth_client):
        resp = await auth_client.post(
            "/api/inspections/",
            json={"stage_key": "masonry", "photo_uris": ["photo1.jpg"]},
        )
        assert resp.status_code == 201
        data = resp.json()
        assert data["stage_key"] == "masonry"
        assert data["status"] == "done"
        assert data["checks"] is not None

    async def test_create_inspection_with_project(self, auth_client):
        project = await auth_client.post(
            "/api/projects/",
            json={"title": "Inspection Project", "area": 80},
        )
        pid = project.json()["id"]

        resp = await auth_client.post(
            "/api/inspections/",
            json={
                "stage_key": "plumbing_electrical",
                "photo_uris": ["img1.jpg", "img2.jpg"],
                "project_id": pid,
            },
        )
        assert resp.status_code == 201


class TestInspectionGet:
    async def test_get_inspection(self, auth_client):
        resp = await auth_client.post(
            "/api/inspections/",
            json={"stage_key": "painting", "photo_uris": ["p.jpg"]},
        )
        insp_id = resp.json()["id"]

        resp = await auth_client.get(f"/api/inspections/{insp_id}")
        assert resp.status_code == 200
        assert resp.json()["id"] == insp_id

    async def test_get_inspection_not_found(self, auth_client):
        resp = await auth_client.get("/api/inspections/99999")
        assert resp.status_code == 404


class TestInspectionList:
    async def test_list_inspections(self, auth_client):
        for stage in ["demolition", "masonry"]:
            await auth_client.post(
                "/api/inspections/",
                json={"stage_key": stage, "photo_uris": ["x.jpg"]},
            )
        resp = await auth_client.get("/api/inspections/")
        assert resp.status_code == 200
        assert resp.json()["total"] >= 2
