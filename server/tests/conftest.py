"""Shared test fixtures — async DB, HTTP client, authenticated user."""

import os

# Force test DB before any app imports
os.environ["APP_DATABASE_URL"] = "sqlite+aiosqlite:///./test.db"
os.environ["APP_JWT_SECRET"] = "test-secret-key"
os.environ["APP_DEBUG"] = "true"

from collections.abc import AsyncGenerator

import pytest
import pytest_asyncio
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.auth import service as auth_service
from app.auth.models import User
from app.config import Settings, get_settings
from app.database import Base, get_db
from app.main import create_app

TEST_DB_URL = "sqlite+aiosqlite:///./test.db"

test_engine = create_async_engine(TEST_DB_URL, echo=False)
TestSessionLocal = async_sessionmaker(
    test_engine, class_=AsyncSession, expire_on_commit=False,
)

test_settings = Settings(
    jwt_secret="test-secret-key",
    jwt_algorithm="HS256",
    jwt_expire_minutes=60,
    debug=True,
    database_url=TEST_DB_URL,
)


@pytest.fixture(scope="session")
def settings():
    return test_settings


@pytest_asyncio.fixture(autouse=True)
async def setup_db():
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)


@pytest_asyncio.fixture
async def db() -> AsyncGenerator[AsyncSession, None]:
    async with TestSessionLocal() as session:
        yield session


@pytest_asyncio.fixture
async def client(db: AsyncSession) -> AsyncGenerator[AsyncClient, None]:
    app = create_app()

    async def override_db():
        yield db

    async def override_settings():
        return test_settings

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_settings] = override_settings

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as c:
        yield c

    app.dependency_overrides.clear()


@pytest_asyncio.fixture
async def auth_client(db: AsyncSession, client: AsyncClient) -> AsyncClient:
    user = User(phone="13800138000", nickname="TestUser")
    db.add(user)
    await db.commit()
    await db.refresh(user)

    token = auth_service.create_access_token(user.id, test_settings)
    client.headers["Authorization"] = f"Bearer {token}"
    client._test_user = user
    return client


@pytest_asyncio.fixture
async def pro_client(db: AsyncSession, auth_client: AsyncClient) -> AsyncClient:
    user = auth_client._test_user
    user.membership = "pro"
    await db.commit()
    return auth_client
