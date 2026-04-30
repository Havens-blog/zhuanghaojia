"""Tests for price cache service."""

from datetime import timedelta

from app.core.price_cache import get_cached, set_cached, invalidate, clear_cache, cache_key


class TestPriceCache:
    def test_set_and_get(self):
        clear_cache()
        set_cached("test_key", {"price": 100})
        result = get_cached("test_key")
        assert result == {"price": 100}
        clear_cache()

    def test_get_missing_returns_none(self):
        clear_cache()
        assert get_cached("nonexistent") is None

    def test_invalidate_removes_key(self):
        clear_cache()
        set_cached("test_key", "value")
        invalidate("test_key")
        assert get_cached("test_key") is None

    def test_expired_entry_returns_none(self):
        clear_cache()
        set_cached("test_key", "value", ttl=timedelta(microseconds=-1))
        assert get_cached("test_key") is None
        clear_cache()

    def test_cache_key_format(self):
        assert cache_key("瓷砖") == "price:瓷砖"
        assert cache_key("瓷砖", "马可波罗") == "price:瓷砖:马可波罗"
