"""Usage limit middleware — enforce free-tier monthly limits."""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Annotated

from fastapi import Depends, HTTPException, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.auth.dependencies import CurrentUser
from app.auth.models import User
from app.database import get_db
from app.render.models import RenderTask
from app.quote.models import Quote
from app.inspection.models import Inspection

MONTHLY_LIMITS: dict[str, int] = {
    "render": 3,
    "quote_review": 3,
    "inspection": 5,
}


def _month_start() -> datetime:
    now = datetime.now(timezone.utc)
    return now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)


async def _count_renders(db: AsyncSession, user_id: int) -> int:
    month_start = _month_start()
    result = await db.execute(
        select(func.count()).select_from(RenderTask)
        .where(RenderTask.user_id == user_id, RenderTask.created_at >= month_start)
    )
    return result.scalar_one()


async def _count_quote_reviews(db: AsyncSession, user_id: int) -> int:
    month_start = _month_start()
    result = await db.execute(
        select(func.count()).select_from(Quote)
        .where(Quote.user_id == user_id, Quote.created_at >= month_start)
    )
    return result.scalar_one()


async def _count_inspections(db: AsyncSession, user_id: int) -> int:
    month_start = _month_start()
    result = await db.execute(
        select(func.count()).select_from(Inspection)
        .where(Inspection.user_id == user_id, Inspection.created_at >= month_start)
    )
    return result.scalar_one()


async def check_render_limit(
    user: CurrentUser, db: Annotated[AsyncSession, Depends(get_db)],
) -> User:
    if user.membership == "pro":
        return user
    count = await _count_renders(db, user.id)
    if count >= MONTHLY_LIMITS["render"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"本月免费渲染次数已用完（{MONTHLY_LIMITS['render']}次/月），请升级Pro",
        )
    return user


async def check_quote_limit(
    user: CurrentUser, db: Annotated[AsyncSession, Depends(get_db)],
) -> User:
    if user.membership == "pro":
        return user
    count = await _count_quote_reviews(db, user.id)
    if count >= MONTHLY_LIMITS["quote_review"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"本月免费审核次数已用完（{MONTHLY_LIMITS['quote_review']}次/月），请升级Pro",
        )
    return user


async def check_inspection_limit(
    user: CurrentUser, db: Annotated[AsyncSession, Depends(get_db)],
) -> User:
    if user.membership == "pro":
        return user
    count = await _count_inspections(db, user.id)
    if count >= MONTHLY_LIMITS["inspection"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"本月免费验收次数已用完（{MONTHLY_LIMITS['inspection']}次/月），请升级Pro",
        )
    return user


def get_usage_summary(
    user: User, render_count: int, quote_count: int, inspection_count: int,
) -> dict:
    is_pro = user.membership == "pro"
    return {
        "membership": user.membership,
        "render": {
            "used": render_count,
            "limit": None if is_pro else MONTHLY_LIMITS["render"],
        },
        "quote_review": {
            "used": quote_count,
            "limit": None if is_pro else MONTHLY_LIMITS["quote_review"],
        },
        "inspection": {
            "used": inspection_count,
            "limit": None if is_pro else MONTHLY_LIMITS["inspection"],
        },
    }


async def get_usage_counts(db: AsyncSession, user_id: int) -> dict[str, int]:
    month_start = _month_start()
    render_result = await db.execute(
        select(func.count()).select_from(RenderTask)
        .where(RenderTask.user_id == user_id, RenderTask.created_at >= month_start)
    )
    quote_result = await db.execute(
        select(func.count()).select_from(Quote)
        .where(Quote.user_id == user_id, Quote.created_at >= month_start)
    )
    inspection_result = await db.execute(
        select(func.count()).select_from(Inspection)
        .where(Inspection.user_id == user_id, Inspection.created_at >= month_start)
    )
    return {
        "render": render_result.scalar_one(),
        "quote_review": quote_result.scalar_one(),
        "inspection": inspection_result.scalar_one(),
    }
