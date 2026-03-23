# Phase 7: Docker & Deployment

## Priority: High | Effort: Small | Status: Complete
## Blocked by: Phase 5

## Overview
Containerize the app with multi-stage Dockerfile and docker-compose for easy deployment. Prepare for Cloudflare Tunnel.

## Implementation Steps

1. **Dockerfile** (multi-stage)
   ```dockerfile
   # Stage 1: Dependencies
   FROM node:20-alpine AS deps
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci

   # Stage 2: Build
   FROM node:20-alpine AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   RUN npm run build

   # Stage 3: Runtime
   FROM node:20-alpine AS runner
   WORKDIR /app
   ENV NODE_ENV=production
   COPY --from=builder /app/.next/standalone ./
   COPY --from=builder /app/.next/static ./.next/static
   COPY --from=builder /app/public ./public
   EXPOSE 3000
   CMD ["node", "server.js"]
   ```

2. **Enable standalone output** in `next.config.ts`
   ```typescript
   const nextConfig = { output: 'standalone' };
   ```

3. **docker-compose.yml**
   ```yaml
   services:
     phim:
       build: .
       ports:
         - "3000:3000"
       env_file:
         - .env.local
       restart: unless-stopped
   ```

4. **.dockerignore** — exclude `node_modules`, `.next`, `.git`, `.env.local`

5. **Cloudflare Tunnel** (documentation only, user sets up later)
   - Install `cloudflared` on host
   - `cloudflared tunnel create phim`
   - Point tunnel to `localhost:3000`
   - Configure DNS in Cloudflare dashboard

## Related Code Files
- Create: `Dockerfile`, `docker-compose.yml`, `.dockerignore`
- Modify: `next.config.ts` (add `output: 'standalone'`)

## Todo
- [ ] Create Dockerfile (multi-stage)
- [ ] Enable standalone output in next.config
- [ ] Create docker-compose.yml
- [ ] Create .dockerignore
- [ ] Test `docker compose up --build`
- [ ] Document Cloudflare Tunnel setup

## Success Criteria
- `docker compose up --build` runs successfully
- App accessible at `localhost:3000` from container
- Image size < 200MB
- App works identically to dev mode
