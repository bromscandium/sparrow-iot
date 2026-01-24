FROM oven/bun:latest

WORKDIR /app

COPY package.json bun.lock ./

RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install

COPY . .

CMD ["sh", "-c", "bun run dev --hostname 0.0.0.0 --port ${FRONTEND_PORT:-3000}"]
