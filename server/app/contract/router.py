"""Contract router — upload and AI review."""

from fastapi import APIRouter, HTTPException, UploadFile, File

from app.auth.dependencies import CurrentUser, DBSession
from app.contract import service as contract_service
from app.contract.schemas import ContractRead, ContractReviewRead, ContractListResponse

router = APIRouter()


@router.post("/upload", response_model=ContractRead, status_code=201)
async def upload_contract(
    file: UploadFile = File(...),
    project_id: int | None = None,
    user: CurrentUser = None,
    db: DBSession = None,
):
    from app.core.storage import save_upload
    file_url = await save_upload(file, "contracts")

    contract = await contract_service.create_contract(db, user.id, file_url, project_id)

    # Auto-trigger review
    await contract_service.create_review(db, contract.id, user.id)
    return contract


@router.get("/reviews/{review_id}", response_model=ContractReviewRead)
async def get_review(review_id: int, user: CurrentUser, db: DBSession):
    review = await contract_service.get_review(db, review_id, user.id)
    if not review:
        raise HTTPException(status_code=404, detail="合同审查结果不存在")
    return review


@router.get("/", response_model=ContractListResponse)
async def list_contracts(user: CurrentUser, db: DBSession, limit: int = 10, offset: int = 0):
    items, total = await contract_service.list_contracts(db, user.id, limit, offset)
    return ContractListResponse(items=items, total=total)
