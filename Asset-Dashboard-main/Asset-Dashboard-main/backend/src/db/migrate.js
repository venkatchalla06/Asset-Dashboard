const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const MIGRATION_NAME = 'threat_intel_schema_v1';

const ensureMigrationsTable = async (client) => {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL UNIQUE,
      checksum TEXT NOT NULL,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
};

const getMigrationByName = async (client, name) => {
  const { rows } = await client.query(
    `SELECT id, name, checksum, applied_at FROM schema_migrations WHERE name = $1 LIMIT 1`,
    [name]
  );
  return rows[0] || null;
};

const runThreatIntelMigration = async (pool) => {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  const checksum = crypto.createHash('sha256').update(sql).digest('hex');

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await ensureMigrationsTable(client);

    const existing = await getMigrationByName(client, MIGRATION_NAME);
    if (existing) {
      if (existing.checksum !== checksum) {
        // Keep idempotent behavior while flagging drift.
        console.warn(
          `[DB] Migration "${MIGRATION_NAME}" checksum changed. Re-applying schema.sql (safe/idempotent).`
        );
      } else {
        console.log(`[DB] Migration "${MIGRATION_NAME}" already applied.`);
        await client.query('COMMIT');
        return { applied: false };
      }
    }

    await client.query(sql);

    await client.query(
      `
      INSERT INTO schema_migrations (name, checksum)
      VALUES ($1, $2)
      ON CONFLICT (name)
      DO UPDATE SET checksum = EXCLUDED.checksum, applied_at = NOW();
      `,
      [MIGRATION_NAME, checksum]
    );

    console.log(`[DB] Migration "${MIGRATION_NAME}" applied.`);
    await client.query('COMMIT');
    return { applied: true };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

module.exports = {
  runThreatIntelMigration,
};
