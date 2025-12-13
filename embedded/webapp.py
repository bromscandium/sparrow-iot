from embedded.lib.microdot import Microdot, Response
from embedded.settings import load_settings, save_settings

Response.default_content_type = 'text/html'
app = Microdot()

# FSM signal
config_done = False


def render_form(settings):
    return f"""
    <html>
    <head><meta charset="utf-8"/><title>Setup</title></head>
    <body>
        <h1>WiFi Nastavenie</h1>
        <form method="POST">
            SSID:<br>
            <input name="ssid" value="{settings.get("wifi_ssid","")}"><br><br>
            Password:<br>
            <input name="password" type="password" value="{settings.get("wifi_password","")}"><br><br>
            <button type="submit">Uložiť</button>
        </form>
    </body>
    </html>
    """


@app.get("/")
def index(request):
    return render_form(load_settings())


@app.post("/")
def save(request):
    global config_done

    ssid = request.form.get("ssid", "")
    password = request.form.get("password", "")

    data = load_settings()
    data["wifi_ssid"] = ssid
    data["wifi_password"] = password
    save_settings(data)

    config_done = True
    app.shutdown()               # ← ОФИЦИАЛЬНЫЙ СПОСОБ ОСТАНОВИТЬ СЕРВЕР

    return "<h1>Uložené!</h1><p>Zariadenie pokračuje...</p>"


def start_webapp(host="0.0.0.0", port=80):
    global config_done
    config_done = False

    print(f"[WEB] Running on http://{host}:{port}")

    # Блокирующий сервер, НО shutdown() прервет его корректно
    app.run(host=host, port=port)

    return config_done
