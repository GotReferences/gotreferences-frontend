# Stage 1: Build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Run
FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copy only what we need
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

RUN npm install --omit=dev --ignore-scripts

# Expose the port Next.js will run on
EXPOSE 3000

# Start Next.js directly
CMD ["npx", "next", "start", "-p", "3000", "-H", "0.0.0.0"]
