"""Protected checks for the in-process, successful-payment teaching example."""
import asyncio
import sys
from payment import Payments


async def check(concurrent):
    charges = []

    async def charge():
        receipt = f"receipt-{len(charges) + 1}"
        charges.append(receipt)
        await asyncio.sleep(0)  # Let the other request run while the gateway is pending.
        return receipt

    service = Payments(charge)
    if concurrent:
        first, second = await asyncio.gather(service.pay("same"), service.pay("same"))
    else:
        first, second = await service.pay("same"), await service.pay("same")
    assert first == second and len(charges) == 1, f"Same key created {len(charges)} charges"
    assert await service.pay("another") != first


if __name__ == "__main__":
    asyncio.run(check(concurrent="--concurrent" in sys.argv))
