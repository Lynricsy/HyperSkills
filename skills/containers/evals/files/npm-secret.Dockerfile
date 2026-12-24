# syntax=docker/dockerfile:1
FROM node:24-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=secret,id=npm_token \
    NPM_CONFIG_USERCONFIG=/tmp/npmrc \
    sh -c 'printf "//npm.corp.example/:_authToken=%s\n" "$(cat /run/secrets/npm_token)" > /tmp/npmrc \
      && npm ci --omit=dev'

FROM gcr.io/distroless/nodejs24-debian13:nonroot
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY dist ./dist
CMD ["dist/index.js"]
