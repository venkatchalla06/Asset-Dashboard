'use strict';

/** CLI entrypoint for just the auto-fix loop (no prod-gate enforcement). */

require('dotenv').config();
const path = require('path');
const fs = require('fs');
const autofix = require('../utils/autofix');
const { write: writeReport } = require('../utils/report-generator');

const CWD = path.resolve(__dirname, '..');
const MAX_CYCLES = Number(process.env.E2E_AUTOFIX_MAX_CYCLES || 3);

(async () => {
  const result = await autofix.loop({ cwd: CWD, maxCycles: MAX_CYCLES });
  fs.writeFileSync(path.join(CWD, 'reports', 'autofix.json'), JSON.stringify(result, null, 2));
  try { writeReport(path.join(CWD, 'reports')); } catch { /* ignore */ }
  process.exit(0);
})();
