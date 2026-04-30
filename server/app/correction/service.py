"""Price correction service — user-submitted price fixes."""

from sqlalchemy.ext.asyncio import AsyncSession

from app.correction.models import PriceCorrection
from app.correction.schemas import PriceCorrectionCreate


async def create_correction(
    db: AsyncSession, material_id: int, user_id: int, data: PriceCorrectionCreate,
) -> PriceCorrection:
    correction = PriceCorrection(
        material_id=material_id,
        user_id=user_id,
        channel=data.channel,
        suggested_price=data.suggested_price,
        notes=data.notes,
        status="pending",
    )
    db.add(correction)
    await db.commit()
    await db.refresh(correction)
    return correction
