from bp.lib.microdot import Microdot, Response
from bp.webapp.routing import register_routes

app = Microdot()
Response.default_content_type = "text/html"

_config_saved = False
_webapp_started = False


def mark_config_saved():
    global _config_saved
    _config_saved = True


def config_saved():
    return _config_saved


def start_webapp(host="0.0.0.0", port=80):
    global _webapp_started
    if _webapp_started:
        return

    _webapp_started = True
    print(f"[WEB] Starting web at http://{host}:{port}")

    import _thread
    _thread.start_new_thread(app.run, (host, port))


register_routes(app, mark_config_saved)



# def start_webapp(host="0.0.0.0", port=80):
#     global config_done
#     config_done = False
# 
#     print(f"[WEB] Running at http://{host}:{port}")
# 
#     # Передаём finish_config в routing.py
#     register_routes(app, finish_config)
# 
#     # Запускаем
#     app.run(host=host, port=port)
# 
#     return config_done