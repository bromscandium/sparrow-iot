import network
from embedded.lib.microdot import Microdot, Response
from embedded.webapp.routing import register_routes

app = Microdot()
Response.default_content_type = "text/html"

_config_saved = False
_webapp_started = False

try:
    from embedded.sensors.sensors_manager import get_sensors_manager

    sensors_manager = get_sensors_manager()
    print("[SENSORS] Manager initialized")
except Exception as e:
    print(f"[SENSORS] Init failed: {e}")
    sensors_manager = None


@app.after_request
def add_cors_headers(request, response):
    if response is None:
        response = Response('')
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    return response


def mark_config_saved():
    global _config_saved
    _config_saved = True
    print("[WEB] ✓ Configuration saved")


def config_saved():
    return _config_saved


def start_webapp(host: str = "0.0.0.0", port: int = 80):
    global _webapp_started

    if _webapp_started:
        return

    _webapp_started = True
    register_routes(app, mark_config_saved, sensors_manager)

    try:
        ap = network.WLAN(network.AP_IF)
        if ap.active():
            ip = ap.ifconfig()[0]
            print(f"[WEB] Starting web server")
            print(f"[WEB] Access Point: http://{ip}:{port}")
            print(f"[WEB] Listening on all interfaces ({host}:{port})")
        else:
            print(f"[WEB] Starting web at http://{host}:{port}")
    except (OSError, AttributeError, IndexError) as e:
        print(f"[WEB] Could not get AP IP: {e}")
        print(f"[WEB] Starting web at http://{host}:{port}")

    import _thread
    _thread.start_new_thread(app.run, (host, port))
