FROM node:24-alpine AS base
RUN npm install -g pnpm@11.10.0
WORKDIR /app

FROM base AS deps
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY packages/theme/package.json ./packages/theme/package.json
COPY apps/showcase/package.json ./apps/showcase/package.json
RUN pnpm install --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/packages/theme/node_modules ./packages/theme/node_modules
COPY --from=deps /app/apps/showcase/node_modules ./apps/showcase/node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @nack/theme-next-pelagic build && pnpm --filter @nack/showcase build

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/showcase/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/showcase/.next/static ./apps/showcase/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/showcase/public ./apps/showcase/public

USER nextjs
EXPOSE 3000

CMD ["node", "apps/showcase/server.js"]
