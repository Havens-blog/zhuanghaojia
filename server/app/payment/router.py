"""Payment router — subscription and one-time payments."""

from fastapi import APIRouter

from app.auth.dependencies import CurrentUser, DBSession
from app.payment import service as payment_service
from app.payment.schemas import PaymentCreate, PaymentRead, InspectionBookingRead

router = APIRouter()

INSPECTION_PRICE = 299


@router.post("/subscribe", response_model=PaymentRead, status_code=201)
async def create_subscription(data: PaymentCreate, user: CurrentUser, db: DBSession):
    return await payment_service.create_payment(db, user.id, data)


@router.post("/verify-receipt", response_model=PaymentRead)
async def verify_receipt(user: CurrentUser, db: DBSession):
    """Dev stub — always returns success."""
    data = PaymentCreate(payment_type="subscription_pro", platform="ios_iap", amount=299)
    return await payment_service.create_payment(db, user.id, data)


@router.post("/book-inspection", response_model=InspectionBookingRead, status_code=201)
async def book_inspection(user: CurrentUser, db: DBSession):
    """Book a professional inspection service (¥299/次)."""
    payment = await payment_service.create_payment(
        db, user.id,
        PaymentCreate(
            payment_type="one_time_inspection",
            platform="wechat",
            amount=INSPECTION_PRICE,
        ),
    )
    return InspectionBookingRead(
        id=payment.id,
        status="booked",
        amount=INSPECTION_PRICE,
        message=f"专业验房服务已预约，费用 ¥{INSPECTION_PRICE}",
        payment_id=payment.id,
    )


@router.get("/", response_model=list[PaymentRead])
async def list_payments(user: CurrentUser, db: DBSession):
    return await payment_service.list_payments(db, user.id)
