FROM node:20-alpine

WORKDIR /app

# Install build dependencies if needed
RUN apk add --no-cache libc6-compat

# Copy dependency definitions and Prisma schema first (for fast Docker caching)
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies and generate Prisma Client
RUN npm install
RUN npx prisma generate

# Copy project files
COPY . .

# Build the Next.js production bundle
RUN npm run build

# Expose port 3000
EXPOSE 3000

# Push database schema (creates SQLite db if not present) and run Next.js
CMD ["sh", "-c", "npx prisma db push && npm start"]