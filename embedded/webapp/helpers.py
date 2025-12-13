def render(template_name, **params):
    base_path = "bp/webapp/templates/base.html"
    content_path = "bp/webapp/templates/" + template_name

    # 1) читаем контент страницы
    with open(content_path) as f:
        content = f.read()

    # 2) подставляем параметры в контентный шаблон
    for key, val in params.items():
        placeholder = "{{" + key + "}}"
        content = content.replace(placeholder, str(val))

    # 3) читаем базовый шаблон
    with open(base_path) as f:
        base = f.read()

    # 4) вставляем контент и заголовок
    base = base.replace("{{content}}", content)
    base = base.replace("{{title}}", params.get("title", ""))

    return base
