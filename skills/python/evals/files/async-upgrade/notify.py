import asyncio


class Pool:
    """Stand-in for a real connection pool: usable only on the loop that opened it."""

    def __init__(self) -> None:
        self._loop = asyncio.get_running_loop()

    async def fetch(self, order_id: int) -> str:
        if asyncio.get_running_loop() is not self._loop:
            raise RuntimeError("Pool is attached to a different loop")
        return f"order-{order_id}"

    async def close(self) -> None: ...


async def notify(pool: Pool, sender, order_id: int) -> None:
    body = await pool.fetch(order_id)
    sender.send(body)
