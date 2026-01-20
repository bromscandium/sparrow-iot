from typing import Dict, Any, Set
from fastapi import WebSocket

LATEST: Dict[str, Dict[str, Dict[str, Any]]] = {}
WS_CLIENTS: Set[WebSocket] = set()
mqtt_task = None