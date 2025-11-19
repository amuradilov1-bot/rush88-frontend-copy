FROM mcr.microsoft.com/playwright:v1.50.1 AS base

RUN npx playwright install chromium

WORKDIR /e2e

FROM base AS dev

ARG UID
