# Install the official security release while the Docker Hub image catches up.
# Cloud Run uses linux/amd64. Verify the archive before extracting it.
FROM node:22-slim AS patched-node
ADD https://nodejs.org/dist/v22.23.4/node-v22.23.4-linux-x64.tar.gz /tmp/node.tar.gz
RUN echo 'b8492284c76a54baf58d61668dd0e41ee0fc98adabf9503d30f05d08f55b4406  /tmp/node.tar.gz' | sha256sum -c - \
    && mkdir /opt/patched-node \
    && tar -xzf /tmp/node.tar.gz -C /opt/patched-node --strip-components=1 \
    && /opt/patched-node/bin/node --version

FROM node:22-slim
COPY --from=patched-node /opt/patched-node/ /usr/local/

WORKDIR /app

COPY package.json package-lock.json ./
# Fail if the base image does not meet package.json's patched Node.js requirement.
RUN node --version && npm ci --omit=dev --engine-strict --omit=optional

COPY data/graph/kg/nikke_graph.db data/graph/kg/manifest.json ./data/graph/kg/
COPY public/search-index.json public/script-manifest.json ./public/
COPY lib/search.mjs lib/sourceLinks.mjs lib/pageRoutes.mjs ./lib/
COPY scripts/graph/kg-core.mjs scripts/graph/kg-query.mjs scripts/graph/kg-mcp.mjs ./scripts/graph/
COPY server/googleProxyRanges.json ./server/
COPY server/graphChat.mjs server/usageBudget.mjs server/contentFilter.mjs ./server/
COPY server/aiConfig.mjs server/askRecovery.mjs server/geminiFallback.mjs server/index.mjs ./server/

ENV PORT=8080

EXPOSE 8080

CMD ["node", "server/index.mjs"]
