"""Auth router — login, SMS, profile endpoints."""

from fastapi import APIRouter, Depends, HTTPException, status

from app.auth import service as auth_service
from app.auth.dependencies import CurrentUser, DBSession, AppSettings
from app.auth.schemas import (
    SmsCodeRequest,
    LoginRequest,
    TokenResponse,
    UserRead,
    UserUpdate,
    UsageSummary,
    UsageItem,
)

router = APIRouter()


@router.post("/sms", status_code=200)
async def send_sms_code(data: SmsCodeRequest, settings: AppSettings):
    """Send SMS verification code. Dev: logs to console."""
    code = await auth_service.send_dev_sms(data.phone)
    return {"message": "验证码已发送", "hint": code if settings.debug else None}


@router.post("/login", response_model=TokenResponse)
async def login(data: LoginRequest, db: DBSession, settings: AppSettings):
    if not await auth_service.verify_sms_code(data.phone, data.code):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="验证码错误",
        )
    user = await auth_service.get_or_create_user(db, data.phone)
    token = auth_service.create_access_token(user.id, settings)
    return TokenResponse(access_token=token, user=UserRead.model_validate(user))


@router.get("/me", response_model=UserRead)
async def get_me(current_user: CurrentUser):
    return UserRead.model_validate(current_user)


@router.put("/me", response_model=UserRead)
async def update_me(data: UserUpdate, current_user: CurrentUser, db: DBSession):
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(current_user, key, value)
    await db.commit()
    await db.refresh(current_user)
    return UserRead.model_validate(current_user)


@router.get("/usage", response_model=UsageSummary)
async def get_usage(current_user: CurrentUser, db: DBSession):
    from app.core.usage import get_usage_counts
    counts = await get_usage_counts(db, current_user.id)
    is_pro = current_user.membership == "pro"
    limits = {"render": 3, "quote_review": 3, "inspection": 5}
    return UsageSummary(
        membership=current_user.membership,
        render=UsageItem(
            used=counts["render"],
            limit=None if is_pro else limits["render"],
        ),
        quote_review=UsageItem(
            used=counts["quote_review"],
            limit=None if is_pro else limits["quote_review"],
        ),
        inspection=UsageItem(
            used=counts["inspection"],
            limit=None if is_pro else limits["inspection"],
        ),
    )


@router.get("/membership")
async def get_membership_status(current_user: CurrentUser):
    from app.core.membership import get_tier, get_upgrade_options
    tier = get_tier(current_user.membership)
    return {
        "membership": current_user.membership,
        "label": tier.label,
        "expires_at": current_user.membership_expires_at.isoformat() if current_user.membership_expires_at else None,
        "features": {
            "contract_review": tier.contract_review,
            "full_house_render": tier.full_house_render,
            "detailed_analysis": tier.detailed_analysis,
            "professional_inspection": tier.professional_inspection,
        },
        "upgrade_options": get_upgrade_options(),
    }
