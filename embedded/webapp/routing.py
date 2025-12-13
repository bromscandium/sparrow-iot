import time, machine

from embedded.boot import load_settings, save_settings
from embedded.webapp.helpers import render
from embedded.lib.microdot import Response, redirect
from embedded.webapp.state import get_wifi_status


def register_routes(app, mark_config_saved):
    # -------------------------------------------------------
    # Pages
    # -------------------------------------------------------

    @app.get("/")
    def home(request):
        return render("home.html", title="Smart Sensor Device")

    @app.get("/setup")
    def setup(request):
        settings = load_settings()
        return render("setup.html", title="Wi-Fi Setup", **settings)

    @app.post("/setup")
    def setup_post(request):
        data = load_settings()
        data["wifi_ssid"] = request.form.get("wifi_ssid")
        data["wifi_password"] = request.form.get("wifi_password")
        save_settings(data)
        mark_config_saved()
        # REDIRECT замість render!
        return redirect("/saved")

    @app.get("/saved")
    def saved(request):
        return render("saved.html", title="Settings Saved")

    @app.get("/sysinfo")
    def sysinfo(request):
        info = {
            "uptime": time.ticks_ms(),
            "cpu": machine.freq(),
            "reset": machine.reset_cause()
        }
        return render("sysinfo.html", title="System Information", **info)

    @app.get("/diagnostics")
    def diagnostics(request):
        return render("diagnostics.html", title="Diagnostics")

    # -------------------------------------------------------
    # API
    # -------------------------------------------------------

    @app.get("/api/reboot")
    def reboot(request):
        machine.reset()
        return "OK"

    @app.get("/api/diagnostics")
    def diagnostics_api(request):
        sensors = [
            {"name": "Temperature Sensor", "type": "DHT22/BME280", "working": True},
            {"name": "Humidity Sensor", "type": "DHT22/BME280", "working": True},
            {"name": "Light Sensor", "type": "BH1750/LDR", "working": True},
            {"name": "Pressure Sensor", "type": "BME280/BMP180", "working": True}
        ]

        return {
            "sensors": sensors,
            "last_button_press": None
        }

    # -------------------------------------------------------
    # Static files
    # -------------------------------------------------------

    @app.get("/static/<path:path>")
    def static_files(request, path):
        full = "embedded/webapp/static/" + path
        try:
            with open(full, "rb") as f:
                content = f.read()
            ext = path.split(".")[-1]
            types = {
                "css": "text/css",
                "js": "application/javascript",
                "png": "image/png",
                "jpg": "image/jpeg",
                "svg": "image/svg+xml",
                "html": "text/html"
            }
            content_type = types.get(ext, "text/plain")
            return Response(content, headers={"Content-Type": content_type})
        except Exception as e:
            print(f"[STATIC] File not found: {full}")
            return "404", 404
