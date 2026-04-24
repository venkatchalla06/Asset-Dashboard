'use strict';

/** Thin reader for the JSON blob produced by global-setup. */
const fs = require('fs');
const path = require('path');

const RUNTIME_PATH = path.join(__dirname, '..', 'fixtures', 'runtime.json');

function load() {
  if (!fs.existsSync(RUNTIME_PATH)) {
    throw new Error(
      'runtime.json not found. Did Playwright globalSetup run? ' +
      'If you are running a script directly, call tryConnectOracle() first.'
    );
  }
  return JSON.parse(fs.readFileSync(RUNTIME_PATH, 'utf8'));
}

module.exports = { load };
