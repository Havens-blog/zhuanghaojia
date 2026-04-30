"""Tests for contract module — upload, review, list."""

import pytest


class TestContractUpload:
    async def test_upload_contract_unsupported(self, auth_client):
        resp = await auth_client.post(
            "/api/contracts/upload",
            json={"source_name": "test"},
        )
        assert resp.status_code in (405, 422)


class TestContractReview:
    async def test_get_review_not_found(self, auth_client):
        resp = await auth_client.get("/api/contracts/reviews/99999")
        assert resp.status_code == 404


class TestContractList:
    async def test_list_contracts_no_endpoint(self, auth_client):
        resp = await auth_client.get("/api/contracts/")
        assert resp.status_code == 404
