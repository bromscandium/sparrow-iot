def render(template_name, **params):
    base_path = "embedded/webapp/pages/base.html"
    content_path = "embedded/webapp/pages/" + template_name

    with open(content_path) as f:
        content = f.read()

    for key, val in params.items():
        placeholder = "{{" + key + "}}"
        content = content.replace(placeholder, str(val))

    with open(base_path) as f:
        base = f.read()

    base = base.replace("{{content}}", content)
    base = base.replace("{{title}}", params.get("title", ""))

    return base
