"""Payment service — subscription and one-time payments (dev mode)."""

from datetime import datetime, timezone

from sqlalchemy.ext.asyncio import AsyncSession

from app.payment.models import Payment
from app.payment.schemas import PaymentCreate
from app.auth.models import User


async def create_payment(
    db: AsyncSession, user_id: int, data: PaymentCreate,
) -> Payment:
    payment = Payment(
        user_id=user_id,
        amount=data.amount,
        payment_type=data.payment_type,
        platform=data.platform,
        status="completed",
        completed_at=datetime.now(timezone.utc),
    )
    db.add(payment)

    # Auto-activate Pro membership for subscription payments
    if data.payment_type == "subscription_pro":
        user = await db.get(User, user_id)
        if user:
            from datetime import timedelta
            user.membership = "pro"
            user.membership_expires_at = datetime.now(timezone.utc) + timedelta(days=365)

    await db.commit()
    await db.refresh(payment)
    return payment


async def list_payments(db: AsyncSession, user_id: int) -> list[Payment]:
    from sqlalchemy import select
    result = await db.execute(
        select(Payment)
        .where(Payment.user_id == user_id)
        .order_by(Payment.created_at.desc())
    )
    return list(result.scalars().all())
