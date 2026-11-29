import asyncio


class Payments:
    def __init__(self, charge):
        self.charge = charge
        self.pending = {}

    async def pay(self, key):
        if key not in self.pending:
            self.pending[key] = asyncio.create_task(self.charge())
        return await self.pending[key]
