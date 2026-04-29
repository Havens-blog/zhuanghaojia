"""CLI runner: python -m app.core.seed_cli"""

import asyncio

from app.database import async_session
from app.core.seed import seed_all


async def main() -> None:
    print("Seeding database...")
    async with async_session() as db:
        await seed_all(db)


if __name__ == "__main__":
    asyncio.run(main())
