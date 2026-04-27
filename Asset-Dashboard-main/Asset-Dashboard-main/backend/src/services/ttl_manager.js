const { query } = require('../db/db_client');

const expireStaleIocs = async () => {
  const result = await query(
    `
    UPDATE threat_iocs
    SET is_active = FALSE, updated_at = NOW()
    WHERE is_active = TRUE
      AND ttl_at IS NOT NULL
      AND ttl_at < NOW()
    RETURNING id
    `
  );
  return { expired: result.rows.length };
};

module.exports = {
  expireStaleIocs,
};
