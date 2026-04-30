"""Tests for case module — list, detail, similar."""

import pytest


class TestCaseList:
    async def test_list_cases(self, client):
        resp = await client.get("/api/cases/")
        assert resp.status_code == 200

    async def test_list_cases_filter_style(self, client):
        resp = await client.get("/api/cases/?style=现代简约")
        assert resp.status_code == 200


class TestCaseDetail:
    async def test_get_case_not_found(self, client):
        resp = await client.get("/api/cases/99999")
        assert resp.status_code == 404


class TestCaseSimilar:
    async def test_similar_returns_empty_for_missing(self, client):
        resp = await client.get("/api/cases/99999/similar")
        assert resp.status_code == 200
        assert resp.json() == []
