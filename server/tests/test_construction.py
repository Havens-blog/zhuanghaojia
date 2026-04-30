"""Tests for construction progress management."""

from app.core.construction import (
    STANDARD_STAGES,
    get_payment_reminder,
    get_progress_summary,
)


class TestStandardStages:
    def test_seven_stages(self):
        assert len(STANDARD_STAGES) == 7

    def test_payment_ratios_sum_to_one(self):
        total = sum(s["payment_ratio"] for s in STANDARD_STAGES)
        assert abs(total - 1.0) < 0.01

    def test_ordered_sequentially(self):
        orders = [s["order"] for s in STANDARD_STAGES]
        assert orders == list(range(1, 8))


class TestPaymentReminder:
    def test_first_stage_reminder(self):
        result = get_payment_reminder([], 100000)
        assert result is not None
        assert result["stage"] == "拆除"
        assert result["amount"] == 5000

    def test_mid_progress_reminder(self):
        completed = ["demolition", "plumbing_electrical"]
        result = get_payment_reminder(completed, 100000)
        assert result["stage"] == "防水"

    def test_all_done_no_reminder(self):
        completed = [s["key"] for s in STANDARD_STAGES]
        result = get_payment_reminder(completed, 100000)
        assert result is None

    def test_no_budget_returns_none(self):
        result = get_payment_reminder([], None)
        assert result is None


class TestProgressSummary:
    def test_all_pending(self):
        result = get_progress_summary({})
        assert result["completed"] == 0
        assert result["progress_pct"] == 0
        assert result["current_stage"] is None

    def test_mid_progress(self):
        statuses = {
            "demolition": "completed",
            "plumbing_electrical": "completed",
            "waterproofing": "in_progress",
        }
        result = get_progress_summary(statuses)
        assert result["completed"] == 2
        assert result["in_progress"] == 1
        assert result["current_stage"] == "防水"
        assert result["progress_pct"] == 28

    def test_all_completed(self):
        statuses = {s["key"]: "completed" for s in STANDARD_STAGES}
        result = get_progress_summary(statuses)
        assert result["completed"] == 7
        assert result["progress_pct"] == 100

    def test_stages_include_all_fields(self):
        result = get_progress_summary({})
        for stage in result["stages"]:
            assert "order" in stage
            assert "name" in stage
            assert "key" in stage
            assert "status" in stage


class TestProgressAPI:
    async def test_create_project_and_get_progress(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "我的装修", "area": 90, "budget_total": 150000},
        )
        assert resp.status_code == 201
        pid = resp.json()["id"]

        resp = await auth_client.get(f"/api/projects/{pid}/progress")
        assert resp.status_code == 200
        data = resp.json()
        assert data["total_stages"] == 7
        assert data["completed"] == 0
        assert len(data["stages"]) == 7

    async def test_update_stage_status(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "我的装修2", "area": 80},
        )
        pid = resp.json()["id"]
        await auth_client.get(f"/api/projects/{pid}/progress")

        resp = await auth_client.put(
            f"/api/projects/{pid}/stages/demolition",
            json={"status": "completed", "notes": "拆除完成"},
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["completed"] == 1
        stage = next(s for s in data["stages"] if s["stage_key"] == "demolition")
        assert stage["status"] == "completed"
        assert stage["notes"] == "拆除完成"

    async def test_update_nonexistent_stage_returns_404(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "测试项目", "area": 60},
        )
        pid = resp.json()["id"]
        await auth_client.get(f"/api/projects/{pid}/progress")

        resp = await auth_client.put(
            f"/api/projects/{pid}/stages/nonexistent",
            json={"status": "completed"},
        )
        assert resp.status_code == 404

    async def test_add_room_to_project(self, auth_client):
        resp = await auth_client.post(
            "/api/projects/",
            json={"title": "RoomTest", "area": 100},
        )
        pid = resp.json()["id"]

        resp = await auth_client.post(
            f"/api/projects/{pid}/rooms",
            json={"room_type": "living_room", "name": "Living", "area": 30},
        )
        assert resp.status_code == 201
        data = resp.json()
        assert len(data["rooms"]) >= 1
        assert any(r["name"] == "Living" for r in data["rooms"])
