FROM python:3.11-slim

WORKDIR /backend

RUN --mount=type=cache,target=/root/.cache/pip \
    pip install poetry && poetry config virtualenvs.in-project true

COPY pyproject.toml poetry.lock ./

RUN --mount=type=cache,target=/root/.cache/pypoetry \
    poetry lock && poetry install --no-root --only main

COPY . /backend

CMD ["poetry", "run", "python", "-m", "app.main"]
