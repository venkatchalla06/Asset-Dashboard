'use strict';

/**
 * Runs once before the Playwright test run.
 *
 *   1. Attempt to connect to Oracle WEBSITE pool (live mode) or fall back to mock.
 *   2. Materialise `fixtures/runtime.json` with real rows pulled from the DB —
 *      consumer SCNOs, portal users, PFA tracking IDs, invalid inputs.
 *
 * Writing to disk makes fixtures usable by all parallel Playwright workers
 * without re-establishing Oracle pools per worker (each worker is a Node process).
 */

const fs   = require('fs');
const path = require('path');
const db   = require('../fixtures/db.fixtures');
const logger = require('./logger');

module.exports = async function globalSetup() {
  const connected = await db.tryConnectOracle();

  const [lt, ht, users, pfaIds] = await Promise.all([
    db.getLtConsumers(5),
    db.getHtConsumers(3),
    db.getTestUsers(),
    db.getPfaTrackingIds ? db.getPfaTrackingIds(3) : Promise.resolve([]),
  ]);

  const source = db.getSource();

  const runtime = {
    source,
    capturedAt: new Date().toISOString(),
    dbConnected: connected,
    ltConsumers:  lt,
    htConsumers:  ht,
    testUsers:    users,
    pfaTrackingIds: pfaIds,
    invalidScnos: db.getInvalidScnos(),
  };

  const outPath = path.join(__dirname, '..', 'fixtures', 'runtime.json');
  fs.writeFileSync(outPath, JSON.stringify(runtime, null, 2));

  logger.info(
    {
      source,
      lt:   lt.length,
      ht:   ht.length,
      users: users.length,
      pfa:  pfaIds.length,
    },
    `[global-setup] Runtime fixtures written (${source} mode) → ${outPath}`
  );

  await db.close();
};
