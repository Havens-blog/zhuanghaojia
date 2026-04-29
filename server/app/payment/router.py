"""Payment router — subscription and one-time payments."""

from fastapi import APIRouter

from app.auth.dependencies import CurrentUser, DBSession
from app.payment import service as payment_service
from app.payment.schemas import PaymentCreate, PaymentRead

router = APIRouter()


@router.post("/subscribe", response_model=PaymentRead, status_code=201)
async def create_subscription(data: PaymentCreate, user: CurrentUser, db: DBSession):
    return await payment_service.create_payment(db, user.id, data)


@router.post("/verify-receipt", response_model=PaymentRead)
async def verify_receipt(user: CurrentUser, db: DBSession):
    """Dev stub — always returns success."""
    data = PaymentCreate(payment_type="subscription_pro", platform="ios_iap", amount=299)
    return await payment_service.create_payment(db, user.id, data)


@router.get("/", response_model=list[PaymentRead])
async def list_payments(user: CurrentUser, db: DBSession):
    return await payment_service.list_payments(db, user.id)
