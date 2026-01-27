from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Query
from app.state import WS_CLIENTS, LATEST
from app.utils.jwt import decode_token

router = APIRouter(tags=["WebSocket"])


@router.websocket("/ws")
async def websocket_endpoint(ws: WebSocket, token: str | None = Query(None)):
    if not token:
        token = ws.cookies.get("ACCESS_TOKEN")

    if not token:
        auth_header = ws.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header[7:]

    if not token:
        await ws.close(code=4001, reason="Token required")
        return

    payload = decode_token(token)
    if not payload:
        await ws.close(code=4001, reason="Invalid token")
        return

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
    except Exception as e:
        print(f"WebSocket error: {e}")
        WS_CLIENTS.discard(ws)