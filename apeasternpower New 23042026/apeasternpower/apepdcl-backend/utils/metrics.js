'use strict';

const client = require('prom-client');
const logger = require('./logger');

// Create a Registry which registers the metrics
const register = new client.Registry();

// Add a default label which is added to all metrics
register.setDefaultLabels({
  app: 'apepdcl-backend'
});

// Enable the collection of default metrics (cpu, memory, etc.)
client.collectDefaultMetrics({ register });

// Custom Metrics
const httpRequestDurationMicroseconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5, 7, 10]
});
register.registerMetric(httpRequestDurationMicroseconds);

const outboundRequestCounter = new client.Counter({
  name: 'outbound_requests_total',
  help: 'Total number of outbound API requests',
  labelNames: ['target', 'status']
});
register.registerMetric(outboundRequestCounter);

const dbQueryDurationSeconds = new client.Histogram({
  name: 'db_query_duration_seconds',
  help: 'Duration of Database queries in seconds',
  labelNames: ['pool', 'query_type'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 2, 5]
});
register.registerMetric(dbQueryDurationSeconds);

module.exports = {
  register,
  httpRequestDurationMicroseconds,
  outboundRequestCounter,
  dbQueryDurationSeconds
};
