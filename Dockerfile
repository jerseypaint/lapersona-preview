# Multi-stage Dockerfile for PERSONA Fashion Platform
# Stage 1: Dependencies
FROM node:24-alpine AS deps
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY drizzle.config.ts ./

# Install dependencies with npm ci for reproducible builds
RUN npm ci --only=production && \
    npm cache clean --force

# Stage 2: Build Dependencies
FROM node:24-alpine AS build-deps
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install all dependencies including devDependencies
RUN npm ci && \
    npm cache clean --force

# Stage 3: Builder
FROM node:24-alpine AS builder
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy dependencies from build-deps stage
COPY --from=build-deps /app/node_modules ./node_modules

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Stage 4: Production Runner
FROM node:24-alpine AS runner
WORKDIR /app

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Copy production dependencies
COPY --from=deps /app/node_modules ./node_modules

# Copy built application
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/client/public ./client/public

# Copy necessary configuration files
COPY package.json ./
COPY drizzle.config.ts ./
COPY tsconfig.json ./
COPY vite.config.ts ./
COPY postcss.config.js ./
COPY tailwind.config.ts ./
COPY components.json ./

# Copy shared and server directories (needed for runtime)
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/server ./server

# Copy attached assets if they exist
COPY --from=builder /app/attached_assets ./attached_assets

# Set NODE_ENV to production
ENV NODE_ENV=production

# Expose port 5000
EXPOSE 5000

# Health check configuration
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:5000/api', (r) => {if (r.statusCode !== 200) process.exit(1); r.on('data', () => {}); r.on('end', () => process.exit(0));}).on('error', () => process.exit(1));"

# Switch to non-root user
USER nodejs

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start the application
CMD ["node", "dist/index.js"]