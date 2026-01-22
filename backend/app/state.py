from typing import Any
from fastapi import WebSocket

LATEST: dict[str, dict[str, dict[str, Any]]] = {}
WS_CLIENTS: set[WebSocket] = set()
mqtt_task = None