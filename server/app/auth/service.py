"""Auth service — business logic for authentication."""

from datetime import datetime, timedelta, timezone

from jose import jwt
from passlib.context import CryptContext
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth.models import User
from app.auth.schemas import LoginRequest
from app.config import Settings

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def create_access_token(user_id: int, settings: Settings) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.jwt_expire_minutes)
    payload = {"sub": str(user_id), "exp": expire}
    return jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm)


async def get_or_create_user(db: AsyncSession, phone: str) -> User:
    from sqlalchemy import select

    result = await db.execute(select(User).where(User.phone == phone))
    user = result.scalar_one_or_none()
    if user is None:
        user = User(phone=phone, nickname=f"用户{phone[-4:]}")
        db.add(user)
        await db.commit()
        await db.refresh(user)
    return user


def verify_sms_code(phone: str, code: str) -> bool:
    """Verify SMS code. Stub implementation — always accepts '123456'."""
    # TODO: Integrate Aliyun SMS verification
    return code == "123456"
