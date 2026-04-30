"""Tests for budget management — CRUD, summary, overspending alerts."""


class TestBudgetCRUD:
    async def test_create_budget_item(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "Budget Project", "area": 90, "budget_total": 150000},
        )
        pid = resp.json()["id"]

        resp = await auth_client.post(
            f"/api/projects/{pid}/budget/",
            json={"category": "水电改造", "planned_amount": 18000},
        )
        assert resp.status_code == 201
        data = resp.json()
        assert data["category"] == "水电改造"
        assert data["planned_amount"] == 18000
        assert data["actual_amount"] == 0

    async def test_update_budget_actual(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "Budget Update", "area": 80},
        )
        pid = resp.json()["id"]

        create_resp = await auth_client.post(
            f"/api/projects/{pid}/budget/",
            json={"category": "瓷砖地板", "planned_amount": 25000},
        )
        item_id = create_resp.json()["id"]

        resp = await auth_client.put(
            f"/api/projects/{pid}/budget/{item_id}",
            json={"actual_amount": 28000},
        )
        assert resp.status_code == 200
        assert resp.json()["actual_amount"] == 28000


class TestBudgetSummary:
    async def test_summary_empty(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "Empty Budget", "area": 60},
        )
        pid = resp.json()["id"]

        resp = await auth_client.get(f"/api/projects/{pid}/budget/")
        assert resp.status_code == 200
        data = resp.json()
        assert data["total_planned"] == 0
        assert data["over_budget"] is False

    async def test_summary_with_overspending_alert(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "Over Budget", "area": 100},
        )
        pid = resp.json()["id"]

        r1 = await auth_client.post(
            f"/api/projects/{pid}/budget/",
            json={"category": "水电改造", "planned_amount": 15000},
        )
        r2 = await auth_client.post(
            f"/api/projects/{pid}/budget/",
            json={"category": "瓷砖地板", "planned_amount": 20000},
        )

        await auth_client.put(
            f"/api/projects/{pid}/budget/{r1.json()['id']}",
            json={"actual_amount": 18000},
        )
        await auth_client.put(
            f"/api/projects/{pid}/budget/{r2.json()['id']}",
            json={"actual_amount": 25000},
        )

        resp = await auth_client.get(f"/api/projects/{pid}/budget/")
        data = resp.json()
        assert data["total_planned"] == 35000
        assert data["total_actual"] == 43000
        assert data["over_budget"] is True
        assert len(data["alerts"]) >= 1

    async def test_budget_for_nonexistent_project(self, auth_client):
        resp = await auth_client.get("/api/projects/99999/budget/")
        assert resp.status_code == 404
