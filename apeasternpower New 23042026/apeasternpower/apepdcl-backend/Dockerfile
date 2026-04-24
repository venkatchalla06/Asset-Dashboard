# Stage 1: Build & Dependencies
FROM node:20-bullseye-slim AS builder

WORKDIR /usr/src/app

# Install build dependencies
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci --only=production

# Stage 2: Runtime
FROM node:20-bullseye-slim

# Install system dependencies for Oracle 
RUN apt-get update && apt-get install -y --no-install-recommends \
    libaio1 \
    unzip \
    ca-certificates \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Setup Oracle Instant Client (Linux x64)
# Note: Version 23 is used here; in high-security air-gapped zones, 
# you would copy these from a local bundle Stage.
WORKDIR /opt/oracle
RUN curl -o instantclient.zip https://download.oracle.com/otn_software/linux/instantclient/2370000/instantclient-basic-linux.x64-23.7.0.25.01.zip && \
    unzip instantclient.zip && \
    rm instantclient.zip

# Set Oracle environment variables
ENV LD_LIBRARY_PATH=/opt/oracle/instantclient_23_7
ENV ORACLE_LIB_DIR=/opt/oracle/instantclient_23_7

WORKDIR /usr/src/app

# Copy dependencies and PM2
COPY --from=builder /usr/src/app/node_modules ./node_modules
RUN npm install pm2 -g

# Copy source code
COPY . .

# Set log format to JSON for Loki compatibility
ENV LOG_FORMAT=json

EXPOSE 4000

# Metadata and Labels
LABEL maintainer="APEPDCL IT Dept" \
      app="apepdcl-backend" \
      version="1.0.0"

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:4000/health || exit 1

CMD ["pm2-runtime", "ecosystem.config.js", "--env", "production"]
