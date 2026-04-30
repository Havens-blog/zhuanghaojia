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
