from unittest.mock import AsyncMock

from notify import Pool, notify


async def test_fetch(pool):
    assert await pool.fetch(7) == "order-7"


async def test_notify_sends():
    sender = AsyncMock()
    await notify(Pool(), sender, 7)
    sender.send.assert_called_once_with("order-7")
