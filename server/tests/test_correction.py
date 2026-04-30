"""Tests for price correction module."""


class TestPriceCorrection:
    async def test_submit_correction_material_not_found(self, auth_client):
        resp = await auth_client.post(
            "/api/materials/99999/corrections",
            json={"channel": "京东自营", "suggested_price": 55.0},
        )
        assert resp.status_code == 404

    async def test_submit_correction_for_material(self, auth_client, db):
        from app.material.models import Material, MaterialPrice
        from datetime import datetime, timezone

        mat = Material(
            name="Test Tile", brand="TestBrand", model="T001",
            category="瓷砖", specification="800x800", is_active=True,
        )
        db.add(mat)
        await db.commit()
        await db.refresh(mat)

        resp = await auth_client.post(
            f"/api/materials/{mat.id}/corrections",
            json={
                "channel": "京东自营",
                "suggested_price": 55.0,
                "notes": "实际购买价格比标价低",
            },
        )
        assert resp.status_code == 201
        data = resp.json()
        assert data["material_id"] == mat.id
        assert data["suggested_price"] == 55.0
        assert data["status"] == "pending"

    async def test_submit_correction_price_must_be_positive(self, auth_client, db):
        from app.material.models import Material

        mat = Material(
            name="Test Paint", brand="Test", model="P001",
            category="乳胶漆", is_active=True,
        )
        db.add(mat)
        await db.commit()
        await db.refresh(mat)

        resp = await auth_client.post(
            f"/api/materials/{mat.id}/corrections",
            json={"channel": "天猫", "suggested_price": -10},
        )
        assert resp.status_code == 422
