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
    """Create a review for a quote using the rule engine."""
    quote = await db.get(Quote, quote_id)
    from app.core.quote_rules import run_full_review
    result = run_full_review(
        structured_data=quote.structured_data if quote else None,
        source_name=quote.source_name if quote else None,
        total_amount=quote.total_amount if quote else None,
    )

    review = QuoteReview(
        quote_id=quote_id,
        user_id=user_id,
        health_score=result["health_score"],
        total_issues=result["total_issues"],
        issues_data=result["issues_data"],
        suggested_total=result["suggested_total"],
        savings_estimate=result["savings_estimate"],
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


async def compare_quotes(
    db: AsyncSession, quote_ids: list[int], user_id: int,
) -> tuple[list[dict], int | None]:
    items = []
    best_id = None
    best_score = -1

    for qid in quote_ids:
        quote = await db.get(Quote, qid)
        if not quote or quote.user_id != user_id:
            continue
        review_result = await db.execute(
            select(QuoteReview).where(QuoteReview.quote_id == qid)
            .order_by(QuoteReview.created_at.desc()).limit(1)
        )
        review = review_result.scalar_one_or_none()

        item = {
            "quote_id": qid,
            "source_name": quote.source_name,
            "total_amount": quote.total_amount,
            "health_score": review.health_score if review else None,
            "total_issues": review.total_issues if review else None,
            "suggested_total": review.suggested_total if review else None,
            "savings_estimate": review.savings_estimate if review else None,
        }
        items.append(item)

        score = review.health_score if review else 0
        if score > best_score:
            best_score = score
            best_id = qid

    return items, best_id
