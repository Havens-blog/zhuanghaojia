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
