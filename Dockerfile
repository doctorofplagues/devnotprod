FROM node:20-alpine AS base

WORKDIR /app

# Install OpenSSL so Prisma can run
RUN apk add --no-cache openssl

# Copy configs first
COPY package.json pnpm-lock.yaml* .npmrc* ./

# Install deps
RUN npm install -g pnpm && pnpm install

# Copy source (this brings in prisma/schema.prisma)
COPY . .

# Generate Prisma client
RUN pnpm prisma generate

# Build TS
RUN pnpm run build

CMD ["node", "dist/index.js"]