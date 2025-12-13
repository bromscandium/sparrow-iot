import time, machine
from bp.boot import load_settings, save_settings
from bp.webapp.helpers import render
from bp.webapp.auth import require_login, USERNAME, PASSWORD, SESSION_COOKIE
from bp.lib.microdot import Response
from bp.webapp.state import get_wifi_status


def register_routes(app, mark_config_saved):

    @app.get("/")
    def home(request):
        return render("info.html", title="Smart Sensor")

    @app.get("/diagnostics")
    def diagnostics(request):
        return render("diagnostics.html", title="Diagnostics")

    @app.get("/sysinfo")
    @require_login
    def sysinfo(request):
        info = {
            "uptime": time.ticks_ms() // 1000,
            "cpu": machine.freq() // 1_000_000,
            "reset": machine.reset_cause()
        }
        return render("sysinfo.html", title="System Info", **info)

    # -------------------------------------------------------
    # LOGIN
    # -------------------------------------------------------
    @app.get("/login")
    def login(request):
        return render("login.html", title="Login")

    @app.post("/login")
    def login_post(request):
        username = request.form.get("username", "")
        password = request.form.get("password", "")

        if username == USERNAME and password == PASSWORD:
            resp = Response.redirect("/setup")
            resp.set_cookie(SESSION_COOKIE, "yes", path="/")
            return resp

        return render("login.html", title="Login", error="Неверный логин или пароль")

    # -------------------------------------------------------
    # SETUP FORM
    # -------------------------------------------------------
    @app.get("/setup")
    @require_login
    def setup(request):
        settings = load_settings()
        return render("setup.html", title="Setup", **settings)

    @app.post("/setup")
    @require_login
    def setup_post(request):
        data = load_settings()
        data["wifi_ssid"] = request.form.get("wifi_ssid")
        data["wifi_password"] = request.form.get("wifi_password")
        data["mqtt_server"] = request.form.get("mqtt_server")
        data["mqtt_topic"] = request.form.get("mqtt_topic")
        save_settings(data)

        mark_config_saved()

        return render("saved.html", title="Saved")

    # -------------------------------------------------------
    # WEB → FSM STATUS API
    # -------------------------------------------------------
    @app.get("/status")
    def status(request):
        return {"wifi": get_wifi_status()}

    @app.get("/reboot")
    def reboot(request):
        machine.reset()
        return "OK"

    # -------------------------------------------------------
    # Static files
    # -------------------------------------------------------
    @app.get("/static/<path>")
    def static_files(request, path):
        full = "bp/webapp/static/" + path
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

        except:
            return "404", 404
