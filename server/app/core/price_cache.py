"""Price cache service — in-memory + Redis caching for material prices."""

from __future__ import annotations

from datetime import datetime, timezone, timedelta
from typing import Any


_cache: dict[str, tuple[Any, datetime]] = {}
DEFAULT_TTL = timedelta(hours=24)


def get_cached(key: str) -> Any | None:
    """Get a cached value if it hasn't expired."""
    if key in _cache:
        value, expiry = _cache[key]
        if datetime.now(timezone.utc) < expiry:
            return value
        del _cache[key]
    return None


def set_cached(key: str, value: Any, ttl: timedelta | None = None) -> None:
    """Store a value in cache with optional TTL."""
    ttl = ttl or DEFAULT_TTL
    _cache[key] = (value, datetime.now(timezone.utc) + ttl)


def invalidate(key: str) -> None:
    """Remove a cached value."""
    _cache.pop(key, None)


def clear_cache() -> None:
    """Clear all cached values."""
    _cache.clear()


def cache_key(category: str, brand: str | None = None) -> str:
    """Generate a cache key for material prices."""
    if brand:
        return f"price:{category}:{brand}"
    return f"price:{category}"
