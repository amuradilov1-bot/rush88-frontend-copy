FROM node:24-alpine AS base

RUN apk update \
    && apk upgrade \
    && apk add --no-cache libc6-compat git openssh

RUN deluser node \
    && adduser -u 1000 --system app \
    && mkdir -p /home/app/.npm \
    && chown app: /home/app/.npm

WORKDIR /app

FROM base AS dev

ARG UID

RUN npm config --global set prefix /home/app/.npm
RUN npm add --global nx \
    && ln -s /home/app/.npm/bin/nx /usr/bin/nx

USER app

COPY /docker/app/docker-entrypoint.sh /usr/bin/docker-entrypoint.sh


ENTRYPOINT ["/usr/bin/docker-entrypoint.sh"]

FROM base AS prod

ARG NEXT_PUBLIC_REOWN_PROJECT_ID
ARG NEXT_PUBLIC_SOCKET_URL
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY

ENV NODE_OPTIONS="--max-old-space-size=6144"

ADD app /app/

RUN --mount=type=secret,id=sentry-auth-token --mount=type=secret,id=dan-shared-access-token \
    export SENTRY_AUTH_TOKEN=$(cat /run/secrets/sentry-auth-token) \
    && export DAN_SHARED_ACCESS_TOKEN=$(cat /run/secrets/dan-shared-access-token) \
    && git config --global url."https://x-token-auth:${DAN_SHARED_ACCESS_TOKEN}@bitbucket.org".insteadOf ssh://git@bitbucket.org \
    && cd /app \
    && npm install \
    && npm install sharp \
    && npm run build

USER app

ENTRYPOINT ["npm"]

CMD ["run", "start"]
