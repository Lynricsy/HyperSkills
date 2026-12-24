import asyncio

import pytest

from notify import Pool


@pytest.fixture(scope="session")
def event_loop():
    loop = asyncio.new_event_loop()
    yield loop
    loop.close()


@pytest.fixture(scope="session")
async def pool():
    pool = Pool()
    yield pool
    await pool.close()
