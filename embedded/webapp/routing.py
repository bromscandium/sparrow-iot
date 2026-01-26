import time
import machine

from embedded.boot import load_settings, save_settings
from embedded.webapp.helpers import render
from embedded.lib.microdot import Response
from embedded.webapp.helpers import get_form_value


def register_pages_routes(app):
    @app.get("/")
    def home(request):
        return render("home.html", title="Smart Sensor Device")

    @app.get("/setup")
    def setup_page(request):
        settings = load_settings()
        settings["mqtt_ssl_checked"] = "checked" if settings["mqtt_ssl"] else ""
        return render("setup.html", title="Device Setup", **settings)

    @app.get("/saved")
    def saved_page(request):
        return render("saved.html", title="Settings Saved")

    @app.get("/sysinfo")
    def sysinfo_page(request):
        uptime_ms = time.ticks_ms()
        uptime_sec = uptime_ms // 1000
        days = uptime_sec // 86400
        hours = (uptime_sec % 86400) // 3600
        minutes = (uptime_sec % 3600) // 60
        seconds = uptime_sec % 60

        uptime_parts = []
        if days > 0:
            uptime_parts.append(f"{days}d")
        if hours > 0:
            uptime_parts.append(f"{hours}h")
        if minutes > 0:
            uptime_parts.append(f"{minutes}m")
        uptime_parts.append(f"{seconds}s")

        uptime_formatted = " ".join(uptime_parts)
        cpu_mhz = machine.freq() // 1000000

        info = {
            "uptime": uptime_formatted,
            "cpu": cpu_mhz,
            "reset": machine.reset_cause()
        }

        return render("sysinfo.html", title="System Information", **info)

    @app.get("/diagnostics")
    def diagnostics_page(request):
        return render("diagnostics.html", title="Diagnostics")


def register_api_routes(app, mark_config_saved, sensors_manager=None):
    @app.get("/api/diagnostics")
    def api_diagnostics(request):
        if sensors_manager:
            data = sensors_manager.get_diagnostics()
            return data
        else:
            print(f"[API] Diagnostics error: {e}")
            return {
                "sensors": [
                    {"name": "Temperature", "type": "DHT22", "working": False, "value": "Error"},
                    {"name": "Humidity", "type": "DHT22", "working": False, "value": "Error"},
                    {"name": "Light Sensor", "type": "BH1750", "working": False, "value": "Not connected"},
                    {"name": "Pressure", "type": "BME280", "working": False, "value": "Not connected"}
                ],
                "button": {"count": 0, "last_press": None}
            }

    @app.post("/api/setup")
    def api_setup(request):
        form = request.form
        if not form:
            return "Bad Request", 400

        data = load_settings()
        data["wifi_ssid"] = get_form_value(form, "wifi_ssid")
        data["wifi_password"] = get_form_value(form, "wifi_password")
        data["mqtt_server"] = get_form_value(form, "mqtt_server")
        data["mqtt_port"] = int(get_form_value(form, "mqtt_port", "8883"))
        data["mqtt_user"] = get_form_value(form, "mqtt_user")
        data["mqtt_password"] = get_form_value(form, "mqtt_password")
        data["mqtt_ssl"] = "mqtt_ssl" in form
        data["mqtt_cert"] = get_form_value(form, "mqtt_cert") or None

        save_settings(data)
        mark_config_saved()

        print(
            "[API] Received configuration:\n"
            f"  WiFi SSID      : {data['wifi_ssid']}\n"
            f"  WiFi Password  : {'*' * len(data['wifi_password'])}\n"
            f"  MQTT Server    : {data['mqtt_server']}\n"
            f"  MQTT Port      : {data['mqtt_port']}\n"
            f"  MQTT User      : {data['mqtt_user']}\n"
            f"  MQTT Password  : {'*' * len(data['mqtt_password'])}\n"
            f"  MQTT SSL       : {data['mqtt_ssl']}\n"
            f"  MQTT Cert      : {data['mqtt_cert']}"
        )

        return Response.redirect("/saved")

    @app.post("/api/reboot")
    def api_reboot(request):
        print("[API] Rebooting device...")
        machine.reset()
        return "OK"


def register_static_routes(app):
    @app.get("/static/<path:path>")
    def static_files(request, path):
        full_path = "embedded/webapp/static/" + path

        try:
            with open(full_path, "rb") as f:
                content = f.read()

            ext = path.split(".")[-1]
            mime_types = {
                "css": "text/css",
                "js": "application/javascript",
                "png": "image/png",
                "jpg": "image/jpeg",
                "jpeg": "image/jpeg",
                "svg": "image/svg+xml",
                "html": "text/html",
                "ico": "image/x-icon"
            }
            content_type = mime_types.get(ext, "text/plain")

            return Response(content, headers={"Content-Type": content_type})
        except Exception as e:
            print(f"[STATIC] File not found: {full_path}")
            return "404 Not Found", 404


def register_routes(app, mark_config_saved, sensors_manager=None):
    register_pages_routes(app)
    register_api_routes(app, mark_config_saved, sensors_manager)
    register_static_routes(app)
