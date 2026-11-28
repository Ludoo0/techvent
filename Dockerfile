# syntax=docker/dockerfile:1

# ---------- Build: Astro-Site mit Bun (Astro selbst läuft auf Node) ----------
FROM node:24-slim AS build
WORKDIR /app/site

RUN npm install -g bun@1.4.4

COPY site/package.json site/bun.lock ./
RUN bun install --frozen-lockfile

COPY site/ ./
# Öffentliche URL der Seite (für Sitemap und Canonical-Links), z. B. https://techvent.example.org
ARG SITE_URL=http://localhost:8080
ENV SITE_URL=${SITE_URL} BASE_PATH=/
RUN bun run build

# ---------- Runtime: statische Dateien mit nginx ----------
FROM nginx:1.29-alpine AS runtime
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/site/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/healthz || exit 1
