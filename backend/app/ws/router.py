from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.state import WS_CLIENTS, LATEST

router = APIRouter()

@router.websocket("/ws")
async def websocket_endpoint(ws: WebSocket):
    await ws.accept()
    WS_CLIENTS.add(ws)

    try:
        await ws.send_json({"type": "snapshot", "data": LATEST})

        while True:
            msg = await ws.receive_text()
            if msg == "ping":
                await ws.send_json({"type": "pong"})
    except WebSocketDisconnect:
        WS_CLIENTS.discard(ws)
    except Exception:
        WS_CLIENTS.discard(ws)
