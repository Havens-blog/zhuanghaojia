"""Price correction router — user-submitted price fixes."""

from fastapi import APIRouter, HTTPException

from app.auth.dependencies import CurrentUser, DBSession
from app.material import service as material_service
from app.correction import service as correction_service
from app.correction.schemas import PriceCorrectionCreate, PriceCorrectionRead

router = APIRouter()


@router.post(
    "/{material_id}/corrections",
    response_model=PriceCorrectionRead,
    status_code=201,
)
async def submit_correction(
    material_id: int, data: PriceCorrectionCreate,
    user: CurrentUser, db: DBSession,
):
    material = await material_service.get_material(db, material_id)
    if not material:
        raise HTTPException(status_code=404, detail="材料不存在")
    return await correction_service.create_correction(db, material_id, user.id, data)
