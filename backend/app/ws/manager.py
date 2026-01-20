from typing import Dict, Any
from app.state import WS_CLIENTS

async def broadcast(message: Dict[str, Any]):
    dead = []
    for ws in list(WS_CLIENTS):
        try:
            await ws.send_json(message)
        except Exception:
            dead.append(ws)

    for ws in dead:
        WS_CLIENTS.discard(ws)
