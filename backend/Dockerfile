FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci

# ── Development — ts-node-dev with hot reload ──
FROM base AS development
COPY . .
RUN npx prisma generate
EXPOSE 4000
CMD ["npm", "run", "dev"]

# ── Build ──
FROM base AS builder
COPY . .
RUN npx prisma generate && npm run build

# ── Production — minimal image, compiled JS only ──
FROM node:20-alpine AS production
WORKDIR /app
COPY --from=builder /app/dist          ./dist
COPY --from=builder /app/node_modules  ./node_modules
COPY --from=builder /app/src/prisma    ./prisma
COPY package.json ./
EXPOSE 4000
CMD ["node", "dist/server.js"]
