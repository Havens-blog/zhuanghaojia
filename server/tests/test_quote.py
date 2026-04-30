"""Tests for quote module — upload, review, list."""

import pytest


class TestQuoteUpload:
    async def test_upload_quote_with_text(self, auth_client):
        resp = await auth_client.post(
            "/api/quotes/upload?source_name=test",
        )
        assert resp.status_code == 201


class TestQuoteReview:
    async def test_get_review_not_found(self, auth_client):
        resp = await auth_client.get("/api/quotes/reviews/99999")
        assert resp.status_code == 404


class TestQuoteList:
    async def test_list_quotes_empty(self, auth_client):
        resp = await auth_client.get("/api/quotes/")
        assert resp.status_code == 200


class TestQuoteCompare:
    async def test_compare_two_quotes(self, auth_client):
        r1 = await auth_client.post(
            "/api/quotes/upload?source_name=A&total_amount=100000",
        )
        r2 = await auth_client.post(
            "/api/quotes/upload?source_name=B&total_amount=90000",
        )
        id1, id2 = r1.json()["id"], r2.json()["id"]

        resp = await auth_client.post(
            "/api/quotes/compare",
            json={"quote_ids": [id1, id2]},
        )
        assert resp.status_code == 200
        data = resp.json()
        assert len(data["items"]) == 2
        assert data["recommended_id"] is not None
        ids = [i["quote_id"] for i in data["items"]]
        assert id1 in ids and id2 in ids

    async def test_compare_needs_at_least_two(self, auth_client):
        resp = await auth_client.post(
            "/api/quotes/compare",
            json={"quote_ids": [1]},
        )
        assert resp.status_code == 422


class TestQuoteCompareExport:
    async def test_export_comparison_report(self, auth_client):
        r1 = await auth_client.post(
            "/api/quotes/upload?source_name=CompanyA&total_amount=100000",
        )
        r2 = await auth_client.post(
            "/api/quotes/upload?source_name=CompanyB&total_amount=80000",
        )
        id1, id2 = r1.json()["id"], r2.json()["id"]

        resp = await auth_client.post(
            "/api/quotes/compare/export",
            json={"quote_ids": [id1, id2]},
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["title"] == "报价对比报告"
        assert data["recommended_quote_id"] is not None
        assert data["summary"]["count"] == 2
        assert data["summary"]["lowest"] == 80000
        assert data["summary"]["highest"] == 100000
