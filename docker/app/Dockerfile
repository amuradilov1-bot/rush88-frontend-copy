FROM node:24-alpine AS base

RUN apk update \
    && apk upgrade \
    && apk add --no-cache libc6-compat git openssh strace

RUN deluser node \
    && adduser -u 1000 --system app \
    && mkdir -p /home/app/.npm \
    && chown app: /home/app/.npm

RUN npm config --global set prefix /home/app/.npm
RUN npm add --global nx \
    && ln -s /home/app/.npm/bin/nx /usr/bin/nx

ENV NX_NO_CLOUD=true

WORKDIR /app

FROM base AS dev

ARG UID

USER app

COPY /docker/app/docker-entrypoint.sh /usr/bin/docker-entrypoint.sh

ENTRYPOINT ["/usr/bin/docker-entrypoint.sh"]

FROM base AS builder

ENV NODE_OPTIONS="--max-old-space-size=4096"
ENV CI=true
ENV NX_VERBOSE_LOGGING=true
ENV FORCE_COLOR=1
ENV NEXT_TELEMETRY_DISABLED=1
ENV ACCOUNT_APP_URL=http://account:3001
ENV PROFILE_APP_URL=http://profile:3002
ENV SKIP_TYPE_CHECK=true
ENV ESLINT_NO_DEV_ERRORS=true
ENV NEXT_IGNORE_TYPECHECK_ERRORS=true
ENV DISABLE_ESLINT_PLUGIN=true
ENV NEXT_SHARP_PATH=/app/node_modules/sharp
ARG NEXT_PUBLIC_AUTH_API_BASE_URL
ARG APP_THEMES
ARG NEXT_PUBLIC_API_BASE_URL

WORKDIR /app

RUN chown app: /app

USER app

COPY --chown=app:app app/ ./

RUN ls -la
RUN timeout 300 npm ci --no-audit
RUN nx run-many --target=build --all

FROM base AS prod

ENV NODE_ENV=production
ENV NODE_OPTIONS="--max-old-space-size=4096"

WORKDIR /app

RUN chown app: /app

USER app

COPY --chown=app:app app/package*.json ./
COPY --chown=app:app app/nx.json app/tsconfig.base.json app/tsconfig.json ./

RUN npm ci --omit=dev --ignore-scripts --no-audit \
    && npm cache clean --force

COPY --chown=app:app --from=builder /app/ /app/
COPY --chmod=755 docker/app/start-app.sh /usr/local/bin/start-app.sh

USER app

EXPOSE 3000 3001 3002

ENTRYPOINT ["/usr/local/bin/start-app.sh"]

CMD ["rush88"]
