'use strict';

const { outboundRequestCounter } = require('./metrics');
const logger = require('./logger');

/**
 * Utility to wrap axios/http requests with Prometheus monitoring.
 */
function trackOutboundRequest(axiosInstance, targetName) {
  // Add a request interceptor
  axiosInstance.interceptors.request.use((config) => {
    config.metadata = { startTime: new Date() };
    return config;
  });

  // Add a response interceptor
  axiosInstance.interceptors.response.use(
    (response) => {
      const elapsed = new Date() - response.config.metadata.startTime;
      outboundRequestCounter.labels(targetName, response.status).inc();
      logger.debug(`Outbound request to ${targetName} succeeded in ${elapsed}ms`);
      return response;
    },
    (error) => {
      const status = error.response ? error.response.status : 'failed';
      outboundRequestCounter.labels(targetName, status).inc();
      logger.error(`Outbound request to ${targetName} failed: ${error.message}`);
      return Promise.reject(error);
    }
  );

  return axiosInstance;
}

module.exports = {
  trackOutboundRequest
};
