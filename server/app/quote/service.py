"""Quote service — upload, review, and comparison."""

import json

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.quote.models import Quote, QuoteReview
from app.quote.schemas import QuoteUpload
from app.core.mock_ai import get_mock_quote_review


async def create_quote(
    db: AsyncSession, user_id: int, data: QuoteUpload, file_url: str | None = None,
) -> Quote:
    quote = Quote(
        user_id=user_id,
        source_name=data.source_name,
        total_amount=data.total_amount,
        file_url=file_url,
        raw_ocr_text=data.raw_text,
        project_id=data.project_id,
    )
    db.add(quote)
    await db.commit()
    await db.refresh(quote)
    return quote


async def get_quote(db: AsyncSession, quote_id: int, user_id: int) -> Quote | None:
    result = await db.execute(
        select(Quote).where(Quote.id == quote_id, Quote.user_id == user_id)
    )
    return result.scalar_one_or_none()


async def list_user_quotes(
    db: AsyncSession, user_id: int, limit: int = 10, offset: int = 0,
) -> tuple[list[Quote], int]:
    count_result = await db.execute(
        select(func.count()).select_from(Quote).where(Quote.user_id == user_id)
    )
    total = count_result.scalar_one()
    result = await db.execute(
        select(Quote)
        .where(Quote.user_id == user_id)
        .order_by(Quote.created_at.desc())
        .limit(limit).offset(offset)
    )
    return list(result.scalars().all()), total


async def create_review(db: AsyncSession, quote_id: int, user_id: int) -> QuoteReview:
    """Create an AI review for a quote — uses mock AI in dev mode."""
    quote = await db.get(Quote, quote_id)
    raw_text = quote.raw_ocr_text if quote else ""
    mock = get_mock_quote_review(raw_text)

    review = QuoteReview(
        quote_id=quote_id,
        user_id=user_id,
        health_score=mock["health_score"],
        total_issues=mock["total_issues"],
        issues_data=json.dumps(mock["issues_data"], ensure_ascii=False),
        suggested_total=mock["suggested_total"],
        savings_estimate=mock["savings_estimate"],
        status="done",
    )
    db.add(review)
    await db.commit()
    await db.refresh(review)
    return review


async def get_review(db: AsyncSession, review_id: int, user_id: int) -> QuoteReview | None:
    result = await db.execute(
        select(QuoteReview).where(QuoteReview.id == review_id, QuoteReview.user_id == user_id)
    )
    return result.scalar_one_or_none()
