"""Redis Stream task queue — async render task processing."""

from __future__ import annotations

import json
import asyncio

from app.core.redis import get_redis

STREAM_NAME = "render_tasks"
CONSUMER_GROUP = "render_workers"
CONSUMER_NAME = "worker-1"


async def enqueue_task(task_id: int, room_type: str, style: str) -> None:
    """Push a render task onto the Redis Stream."""
    r = await get_redis()
    try:
        await r.xgroup_create(STREAM_NAME, CONSUMER_GROUP, id="0", mkstream=True)
    except Exception:
        pass  # Group already exists
    await r.xadd(STREAM_NAME, {
        "task_id": str(task_id),
        "room_type": room_type,
        "style": style,
    })


async def read_tasks(count: int = 1, block_ms: int = 5000) -> list[dict]:
    """Read pending tasks from the stream."""
    r = await get_redis()
    results = await r.xreadgroup(
        CONSUMER_GROUP, CONSUMER_NAME,
        {STREAM_NAME: ">"},
        count=count,
        block=block_ms,
    )
    tasks = []
    for stream_name, messages in results:
        for msg_id, data in messages:
            tasks.append({"id": msg_id, **data})
    return tasks


async def ack_task(msg_id: str) -> None:
    """Acknowledge a processed task."""
    r = await get_redis()
    await r.xack(STREAM_NAME, CONSUMER_GROUP, msg_id)


async def get_queue_depth() -> int:
    """Return number of pending tasks in the stream."""
    r = await get_redis()
    info = await r.xinfo_stream(STREAM_NAME)
    return info.get("length", 0)


async def process_queue_loop(db_factory) -> None:
    """Long-running worker that processes tasks from the queue."""
    from app.render import service as render_service

    while True:
        try:
            tasks = await read_tasks(count=1, block_ms=5000)
        except Exception:
            await asyncio.sleep(5)
            continue

        for task in tasks:
            task_id = int(task.get("task_id", 0))
            try:
                async with db_factory() as db:
                    await render_service.process_task(db, task_id)
            except Exception:
                pass
            await ack_task(task["id"])
