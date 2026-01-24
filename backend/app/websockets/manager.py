from app.state import WS_CLIENTS
from app.utils import get_logger

logger = get_logger("websockets.manager")


async def broadcast(message: dict):
    logger.debug(f"Broadcasting to {len(WS_CLIENTS)} clients: {message}")
    dead = []
    for ws in list(WS_CLIENTS):
        try:
            await ws.send_json(message)
        except Exception as e:
            logger.debug(f"Send failed, removing client: {e}")
            dead.append(ws)

    for ws in dead:
        WS_CLIENTS.discard(ws)
