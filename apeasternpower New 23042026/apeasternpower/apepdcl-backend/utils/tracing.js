'use strict';

const { AsyncLocalStorage } = require('async_hooks');

/**
 * AsyncLocalStorage instance to preserve request context (like requestId)
 * across asynchronous operations without manual prop drilling.
 */
const tracingContext = new AsyncLocalStorage();

/**
 * Retrieves the current request ID from the tracing context.
 * @returns {string|null} The requestId or null if not in a request context.
 */
function getRequestId() {
  const store = tracingContext.getStore();
  return store ? store.requestId : null;
}

module.exports = {
  tracingContext,
  getRequestId,
};
