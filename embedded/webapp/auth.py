from bp.lib.microdot import Response

USERNAME = "admin"
PASSWORD = "1234"

SESSION_COOKIE = "session"


def is_logged(request):
    return request.cookies.get(SESSION_COOKIE) == "yes"


def require_login(handler):
    def wrapper(request, *args, **kwargs):
        if not is_logged(request):
            return Response.redirect("/login")
        return handler(request, *args, **kwargs)
    return wrapper
