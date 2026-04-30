"""FastAPI application entry point."""

from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import get_settings

UPLOAD_DIR = Path("uploads")


def _init_sentry(settings) -> None:
    if not settings.sentry_dsn:
        return
    import sentry_sdk
    sentry_sdk.init(
        dsn=settings.sentry_dsn,
        traces_sample_rate=settings.sentry_traces_sample_rate,
    )


def create_app() -> FastAPI:
    settings = get_settings()
    _init_sentry(settings)
    app = FastAPI(title=settings.app_name, debug=settings.debug)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "DELETE"],
        allow_headers=["Authorization", "Content-Type"],
    )

    from app.auth.router import router as auth_router
    from app.quote.router import router as quote_router
    from app.render.router import router as render_router
    from app.material.router import router as material_router
    from app.case.router import router as case_router
    from app.project.router import router as project_router
    from app.contract.router import router as contract_router
    from app.enterprise.router import router as enterprise_router
    from app.payment.router import router as payment_router
    from app.inspection.router import router as inspection_router
    from app.correction.router import router as correction_router
    from app.budget.router import router as budget_router

    app.include_router(auth_router, prefix="/api/auth", tags=["auth"])
    app.include_router(render_router, prefix="/api/render", tags=["render"])
    app.include_router(quote_router, prefix="/api/quotes", tags=["quotes"])
    app.include_router(contract_router, prefix="/api/contracts", tags=["contracts"])
    app.include_router(material_router, prefix="/api/materials", tags=["materials"])
    app.include_router(case_router, prefix="/api/cases", tags=["cases"])
    app.include_router(project_router, prefix="/api/projects", tags=["projects"])
    app.include_router(enterprise_router, prefix="/api/enterprises", tags=["enterprises"])
    app.include_router(payment_router, prefix="/api/payments", tags=["payments"])
    app.include_router(inspection_router, prefix="/api/inspections", tags=["inspections"])
    app.include_router(correction_router, prefix="/api/materials", tags=["corrections"])
    app.include_router(budget_router, prefix="/api/projects/{project_id}/budget", tags=["budget"])

    from fastapi import WebSocket, WebSocketDisconnect
    import asyncio
    import json as _json

    @app.websocket("/ws/render/{task_id}")
    async def ws_render_progress(websocket: WebSocket, task_id: int):
        await websocket.accept()
        try:
            from app.database import async_session
            from app.render.models import RenderTask
            from sqlalchemy import select

            for _ in range(60):
                async with async_session() as db:
                    result = await db.execute(
                        select(RenderTask).where(RenderTask.id == task_id)
                    )
                    task = result.scalar_one_or_none()

                if not task:
                    await websocket.send_json({"error": "任务不存在"})
                    break

                await websocket.send_json({
                    "task_id": task.id,
                    "status": task.status,
                    "progress": task.progress,
                })

                if task.status in ("done", "failed"):
                    break

                await asyncio.sleep(2)
        except WebSocketDisconnect:
            pass

    @app.get("/health")
    async def health():
        return {"status": "ok"}

    # Serve uploaded files in dev mode
    UPLOAD_DIR.mkdir(exist_ok=True)
    app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

    return app


app = create_app()
