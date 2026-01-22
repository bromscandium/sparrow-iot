FROM oven/bun:latest

WORKDIR /app

COPY package.json bun.lock ./

RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install

COPY . .

CMD ["sh", "-c", "bun run dev --port ${FRONTEND_PORT}"]
