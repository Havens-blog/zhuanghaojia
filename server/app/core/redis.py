"""Redis client singleton — lazy connection."""

import redis.asyncio as redis

from app.config import get_settings

_client: redis.Redis | None = None


async def get_redis() -> redis.Redis:
    """Return shared Redis client. Created once, reused across requests."""
    global _client
    if _client is None:
        settings = get_settings()
        _client = redis.Redis.from_url(settings.redis_url, decode_responses=True)
    return _client


async def set_with_ttl(key: str, value: str, ttl: int = 300) -> None:
    """Set a key with TTL in seconds."""
    r = await get_redis()
    await r.setex(key, ttl, value)


async def get_key(key: str) -> str | None:
    """Get a key value. Returns None if missing."""
    r = await get_redis()
    return await r.get(key)


async def delete_key(key: str) -> None:
    """Delete a key."""
    r = await get_redis()
    await r.delete(key)
