"""Reusable pagination parameters."""

from typing import Annotated

from fastapi import Query


class PaginationParams:
    """Dependency class for limit/offset pagination."""

    def __init__(
        self,
        limit: Annotated[int, Query(ge=1, le=100)] = 10,
        offset: Annotated[int, Query(ge=0)] = 0,
    ):
        self.limit = limit
        self.offset = offset
