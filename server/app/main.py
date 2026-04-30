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

    app.include_router(auth_router, prefix="/api/auth", tags=["auth"])
    app.include_router(render_router, prefix="/api/render", tags=["render"])
    app.include_router(quote_router, prefix="/api/quotes", tags=["quotes"])
    app.include_router(contract_router, prefix="/api/contracts", tags=["contracts"])
    app.include_router(material_router, prefix="/api/materials", tags=["materials"])
    app.include_router(case_router, prefix="/api/cases", tags=["cases"])
    app.include_router(project_router, prefix="/api/projects", tags=["projects"])
    app.include_router(enterprise_router, prefix="/api/enterprises", tags=["enterprises"])
    app.include_router(payment_router, prefix="/api/payments", tags=["payments"])

    @app.get("/health")
    async def health():
        return {"status": "ok"}

    # Serve uploaded files in dev mode
    UPLOAD_DIR.mkdir(exist_ok=True)
    app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

    return app


app = create_app()
