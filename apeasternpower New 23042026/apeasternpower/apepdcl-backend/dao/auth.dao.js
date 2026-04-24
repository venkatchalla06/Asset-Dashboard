'use strict';

const { executeQuery, executeDML } = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

/**
 * Auth DAO — WSS_USER table operations
 */

async function getWssUserLT(username) {
  const result = await executeQuery('website', QUERIES.GET_WSS_USER_LT, {
    username: username.trim(),
  });
  return result.rows?.[0] || null;
}

async function getWssUserAny(username) {
  const result = await executeQuery('website', QUERIES.GET_WSS_USER_ANY, {
    username: username.trim(),
  });
  return result.rows?.[0] || null;
}

async function updateLoginTimeAndCount(userId) {
  return executeDML('website', QUERIES.UPDATE_LOGIN_COUNT, { userId });
}

async function updatePassword(userId, newHashedPassword) {
  return executeDML('website', QUERIES.UPDATE_USER_PASSWORD, {
    userId,
    password: newHashedPassword,
  });
}

async function findUserByUsername(username) {
  const result = await executeQuery('website', QUERIES.GET_USER_BY_USERNAME, {
    username: username.trim(),
  });
  return result.rows?.[0] || null;
}

async function getUserById(userId) {
  const result = await executeQuery('website', QUERIES.GET_USER_BY_ID, {
    userId,
  });
  return result.rows?.[0] || null;
}

async function getUserScnoMap(userId) {
  const result = await executeQuery('website', QUERIES.GET_WSS_USER_SCNOMAP, { userId });
  return result.rows || [];
}

module.exports = {
  getWssUserLT,
  getWssUserAny,
  updateLoginTimeAndCount,
  updatePassword,
  findUserByUsername,
  getUserById,
  getUserScnoMap,
};
