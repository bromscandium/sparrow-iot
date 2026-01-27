from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Query
from app.state import WS_CLIENTS, LATEST
from app.utils.jwt import decode_token
from app.utils.logger import get_logger

logger = get_logger(__name__)

router = APIRouter(tags=["WebSocket"])


@router.websocket("/ws")
async def websocket_endpoint(ws: WebSocket, token: str | None = Query(None)):
    logger.info(f"WebSocket connection attempt from {ws.client}")

    if not token:
        token = ws.cookies.get("ACCESS_TOKEN")
        if token:
            logger.info("Token found in cookie")

    if not token:
        auth_header = ws.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header[7:]
            logger.info("Token found in Authorization header")

    if not token:
        logger.warning("WebSocket rejected: No token provided")
        await ws.close(code=4001, reason="Token required")
        return

    payload = decode_token(token)
    if not payload:
        logger.warning("WebSocket rejected: Invalid token")
        await ws.close(code=4001, reason="Invalid token")
        return

    await ws.accept()
    WS_CLIENTS.add(ws)
    logger.info(f"WebSocket connected. Total clients: {len(WS_CLIENTS)}")

    try:
        await ws.send_json({"type": "snapshot", "data": LATEST})

        while True:
            msg = await ws.receive_text()
            if msg == "ping":
                await ws.send_json({"type": "pong"})
    except WebSocketDisconnect:
        WS_CLIENTS.discard(ws)
        logger.info(f"WebSocket disconnected. Total clients: {len(WS_CLIENTS)}")
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
        WS_CLIENTS.discard(ws)