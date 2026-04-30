"""Contract service — upload and AI review."""

import json

from sqlalchemy.ext.asyncio import AsyncSession

from app.contract.models import Contract, ContractReview
from app.core.mock_ai import get_mock_contract_review


async def create_contract(
    db: AsyncSession, user_id: int, file_url: str, project_id: int | None = None,
) -> Contract:
    contract = Contract(user_id=user_id, file_url=file_url, project_id=project_id)
    db.add(contract)
    await db.commit()
    await db.refresh(contract)
    return contract


async def get_contract(
    db: AsyncSession, contract_id: int, user_id: int,
) -> Contract | None:
    from sqlalchemy import select
    result = await db.execute(
        select(Contract).where(Contract.id == contract_id, Contract.user_id == user_id)
    )
    return result.scalar_one_or_none()


async def create_review(
    db: AsyncSession, contract_id: int, user_id: int,
) -> ContractReview:
    """Create contract review using rule engine."""
    contract = await db.get(Contract, contract_id)
    from app.core.contract_rules import run_full_review
    result = run_full_review(contract.raw_ocr_text if contract else None)

    review = ContractReview(
        contract_id=contract_id,
        user_id=user_id,
        safety_score=result["safety_score"],
        unfair_clause_count=result["unfair_clause_count"],
        missing_guarantee_count=result["missing_guarantee_count"],
        risk_items=result["risk_items"],
        status="done",
    )
    db.add(review)
    await db.commit()
    await db.refresh(review)
    return review


async def get_review(
    db: AsyncSession, review_id: int, user_id: int,
) -> ContractReview | None:
    from sqlalchemy import select
    result = await db.execute(
        select(ContractReview).where(
            ContractReview.id == review_id, ContractReview.user_id == user_id
        )
    )
    return result.scalar_one_or_none()
