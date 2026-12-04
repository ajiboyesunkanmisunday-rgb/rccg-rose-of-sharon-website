# Build from cci-web/ root context:
#   docker build -f apps/media/Dockerfile -t ros-cci-media:latest .
FROM node:22-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/main/package.json ./apps/main/package.json
COPY apps/media/package.json ./apps/media/package.json
COPY apps/training/package.json ./apps/training/package.json
COPY apps/youth/package.json ./apps/youth/package.json
COPY packages/shared/package.json ./packages/shared/package.json

RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app

ARG NEXT_PUBLIC_URL_MAIN=https://www.rccgros.org
ARG NEXT_PUBLIC_URL_YOUTH=https://youth.rccgros.org
ARG NEXT_PUBLIC_URL_TRAINING=https://training.rccgros.org
ARG NEXT_PUBLIC_URL_MEDIA=https://media.rccgros.org
ARG ROS_API_ORIGIN=https://api-prod.rccgros.org

COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY scripts ./scripts
COPY packages/shared ./packages/shared
COPY apps/media ./apps/media

ENV NEXT_PUBLIC_URL_MAIN=${NEXT_PUBLIC_URL_MAIN}
ENV NEXT_PUBLIC_URL_YOUTH=${NEXT_PUBLIC_URL_YOUTH}
ENV NEXT_PUBLIC_URL_TRAINING=${NEXT_PUBLIC_URL_TRAINING}
ENV NEXT_PUBLIC_URL_MEDIA=${NEXT_PUBLIC_URL_MEDIA}
ENV ROS_API_ORIGIN=${ROS_API_ORIGIN}
ENV NEXT_STANDALONE=1
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build -w @ros/media \
    && cp -r apps/media/public apps/media/.next/standalone/apps/media/public \
    && cp -r apps/media/.next/static apps/media/.next/standalone/apps/media/.next/static

FROM node:22-alpine AS runner
WORKDIR /app

ARG ROS_API_ORIGIN=https://api-prod.rccgros.org
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV NEXT_TELEMETRY_DISABLED=1
ENV ROS_API_ORIGIN=${ROS_API_ORIGIN}

COPY --from=builder --chown=node:node /app/apps/media/.next/standalone ./
RUN printf "require('./apps/media/server.js');\n" > /app/start.cjs \
    && chown node:node /app/start.cjs

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:3000/ || exit 1

CMD ["node", "/app/start.cjs"]
