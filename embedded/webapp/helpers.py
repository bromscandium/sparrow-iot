def render(template_name, **params):
    base_path = "embedded/webapp/pages/base.html"
    content_path = "embedded/webapp/pages/" + template_name

    with open(content_path) as f:
        content = f.read()

    if params.get("mqtt_ssl"):
        content = content.replace("{{ mqtt_ssl_checked }}", "checked")
    else:
        content = content.replace("{{ mqtt_ssl_checked }}", "")

    for key, val in params.items():
        value = "" if val is None else str(val)

        content = content.replace("{{ " + key + " }}", value)
        content = content.replace("{{" + key + "}}", value)

    with open(base_path) as f:
        base = f.read()

    base = base.replace("{{content}}", content)
    base = base.replace("{{title}}", params.get("title", ""))

    return base


def get_form_value(form, key, default=""):
    value = form.get(key, default)
    return value[0] if isinstance(value, list) else value
