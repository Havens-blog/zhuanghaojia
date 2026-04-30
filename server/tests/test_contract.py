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
    async def test_list_contracts_empty(self, auth_client):
        resp = await auth_client.get("/api/contracts/")
        assert resp.status_code == 200
        data = resp.json()
        assert data["total"] == 0
        assert data["items"] == []

    async def test_list_contracts_after_upload(self, auth_client):
        import io
        file_content = b"fake contract content for testing"
        resp = await auth_client.post(
            "/api/contracts/upload",
            files={"file": ("contract.pdf", io.BytesIO(file_content), "application/pdf")},
        )
        assert resp.status_code == 201

        resp = await auth_client.get("/api/contracts/")
        assert resp.status_code == 200
        data = resp.json()
        assert data["total"] >= 1
        assert data["items"][0]["file_url"] is not None
