from app.state import WS_CLIENTS


async def broadcast(message: dict):
    print(f"[WS] Broadcasting to {len(WS_CLIENTS)} clients: {message}")
    dead = []
    for ws in list(WS_CLIENTS):
        try:
            await ws.send_json(message)
        except Exception as e:
            print(f"[WS] Send failed: {e}")
            dead.append(ws)

    for ws in dead:
        WS_CLIENTS.discard(ws)
