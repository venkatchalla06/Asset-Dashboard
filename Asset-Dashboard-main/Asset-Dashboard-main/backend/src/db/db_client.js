const fs = require('fs');
const path = require('path');

const { pool } = require('../config/db');

const query = (text, params = []) => pool.query(text, params);

const withTransaction = async (fn) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

const readSqlFile = (fileName) => {
  const filePath = path.join(__dirname, fileName);
  return fs.readFileSync(filePath, 'utf8');
};

module.exports = {
  pool,
  query,
  withTransaction,
  readSqlFile,
};
