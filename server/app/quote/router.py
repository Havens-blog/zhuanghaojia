"""Quote router — upload, review, and comparison."""

from typing import Annotated

from fastapi import APIRouter, HTTPException, UploadFile, File, Depends
from fastapi.responses import JSONResponse

from app.auth.dependencies import CurrentUser, DBSession
from app.auth.models import User
from app.quote import service as quote_service
from app.quote.schemas import (
    QuoteUpload, QuoteRead, QuoteReviewRead, QuoteListResponse,
    QuoteCompareRequest, QuoteCompareResponse,
)
from app.core.usage import check_quote_limit

router = APIRouter()


@router.post("/upload", response_model=QuoteRead, status_code=201)
async def upload_quote(
    source_name: str | None = None,
    total_amount: float | None = None,
    raw_text: str | None = None,
    project_id: int | None = None,
    file: UploadFile | None = File(default=None),
    user: Annotated[User, Depends(check_quote_limit)] = None,
    db: DBSession = None,
):
    file_url = None
    if file:
        from app.core.storage import save_upload
        file_url = await save_upload(file, "quotes")

    data = QuoteUpload(
        source_name=source_name, total_amount=total_amount,
        raw_text=raw_text, project_id=project_id,
    )
    quote = await quote_service.create_quote(db, user.id, data, file_url)

    # Auto-trigger review
    await quote_service.create_review(db, quote.id, user.id)
    return quote


@router.get("/reviews/{review_id}", response_model=QuoteReviewRead)
async def get_review(review_id: int, user: CurrentUser, db: DBSession):
    review = await quote_service.get_review(db, review_id, user.id)
    if not review:
        raise HTTPException(status_code=404, detail="审核结果不存在")
    return review


@router.get("/", response_model=QuoteListResponse)
async def list_user_quotes(user: CurrentUser, db: DBSession, limit: int = 10, offset: int = 0):
    items, total = await quote_service.list_user_quotes(db, user.id, limit, offset)
    return QuoteListResponse(items=items, total=total)


@router.post("/compare", response_model=QuoteCompareResponse)
async def compare_quotes(data: QuoteCompareRequest, user: CurrentUser, db: DBSession):
    items, recommended_id = await quote_service.compare_quotes(db, data.quote_ids, user.id)
    return QuoteCompareResponse(items=items, recommended_id=recommended_id)


@router.post("/compare/export")
async def export_comparison(
    data: QuoteCompareRequest, user: CurrentUser, db: DBSession,
):
    """Export comparison report as structured JSON (suitable for PDF/image generation on frontend)."""
    items, recommended_id = await quote_service.compare_quotes(db, data.quote_ids, user.id)
    if not items:
        raise HTTPException(status_code=400, detail="无法生成对比报告，请确保至少选择2份报价")

    report = {
        "title": "报价对比报告",
        "quotes": items,
        "recommended_quote_id": recommended_id,
        "summary": {
            "count": len(items),
            "lowest": min(i["total_amount"] for i in items if i["total_amount"]),
            "highest": max(i["total_amount"] for i in items if i["total_amount"]),
        },
    }
    return JSONResponse(content=report)
