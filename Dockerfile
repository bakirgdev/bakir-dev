# Next.js' official example, pnpm only: https://github.com/vercel/next.js/tree/canary/examples/with-docker
FROM node:26-slim AS base
WORKDIR /app

FROM base AS builder
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# Node.js 25+ ships without corepack, so npm installs the pnpm version from package.json
RUN --mount=type=cache,target=/root/.npm --mount=type=cache,target=/pnpm/store \
    npm install -g --allow-scripts=pnpm "$(node -p 'require("./package.json").packageManager')" && \
    pnpm install --frozen-lockfile --store-dir /pnpm/store
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN --mount=type=cache,target=/app/.next/cache pnpm build

FROM base AS runner
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
# Writable for the image optimizer cache
RUN mkdir .next && chown node:node .next
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
