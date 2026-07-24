# syntax=docker/dockerfile:1
#
# Vercel is the deploy target, so CI does not build this image. It exists so the
# frontend can be run alongside the other Botanary services locally.

FROM node:22.14-alpine AS builder
WORKDIR /build
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime
ARG GIT_SHA=unknown
LABEL org.opencontainers.image.source="https://github.com/devsecops-playground-org/botanary-frontend" \
      org.opencontainers.image.revision="${GIT_SHA}"

COPY --from=builder /build/dist /usr/share/nginx/html

USER 101
EXPOSE 8080

HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1:8080/ || exit 1
