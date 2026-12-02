# syntax=docker/dockerfile:1.7
ARG NODE_VERSION=24-alpine

FROM node:${NODE_VERSION} AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

FROM node:${NODE_VERSION} AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Build-tijd: de meta-robots-tag wordt in de statische pagina gebakken.
ARG SITE_INDEXABLE=false
ENV SITE_INDEXABLE=${SITE_INDEXABLE}
# Build-tijd: het absolute adres van de deelafbeelding wordt in de statische pagina gebakken.
ARG SITE_URL=
ENV SITE_URL=${SITE_URL}
# Build-tijd: kleurthema (leeg = FOW-demo, "fitterforlife" = licht palet van fitterforlife.nl).
ARG THEMA=
ENV THEMA=${THEMA}
RUN npm run build

FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV TZ=Europe/Amsterdam
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
