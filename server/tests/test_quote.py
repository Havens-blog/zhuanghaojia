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
