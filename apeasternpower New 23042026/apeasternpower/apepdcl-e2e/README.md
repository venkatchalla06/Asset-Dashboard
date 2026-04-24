# apepdcl-e2e — Antigravity End-to-End Testing Harness

Playwright-driven E2E suite for the APEPDCL (Antigravity) portal covering
**UI + API + DB** layers with **auto-fix retry** and a **production-readiness gate**.

---

## Directory layout

```
apepdcl-e2e/
├─ playwright.config.js      # Projects: api, ui-chromium, cross-layer
├─ .env.example              # Copy to .env and fill in
├─ fixtures/
│  ├─ db.fixtures.js         # Live Oracle reader w/ mock fallback
│  ├─ mock-data.json         # Offline-safe seed data
│  └─ runtime.json           # Generated per-run (gitignored)
├─ utils/
│  ├─ global-setup.js        # Runs once; materialises runtime.json
│  ├─ runtime-fixtures.js    # Synchronous reader for specs
│  ├─ api-client.js          # Timing-instrumented request wrapper
│  ├─ logger.js              # pino structured logger
│  ├─ autofix.js             # Pattern-matching remediation engine
│  └─ report-generator.js    # Consolidated summary.md / summary.json
├─ tests/
│  ├─ api/                   # Pure HTTP contract tests
│  ├─ ui/                    # Playwright browser flows
│  └─ cross-layer/           # UI ↔ API ↔ DB consistency
├─ scripts/
│  ├─ fetch-seed-data.js     # Populate runtime fixtures standalone
│  ├─ autofix-runner.js      # Run only the auto-fix loop
│  └─ run-prod-gate.js       # Full pipeline + gate enforcement
└─ reports/                  # Generated artifacts (gitignored)
   ├─ results.json           # Raw Playwright output
   ├─ autofix.json           # Per-cycle fix log
   ├─ summary.json           # Machine-readable gate input
   ├─ summary.md             # Human summary
   ├─ html/                  # Playwright HTML report
   └─ junit.xml              # For CI consumption
```

---

## Getting started

```bash
cd apepdcl-e2e
cp .env.example .env         # then edit
npm install
npm run install:browsers     # Chromium only; ~170 MB
npm run seed                 # sanity-check fixture generation
```

### Start the app stack (in separate terminals)

```bash
# terminal 1 — backend
cd ../apepdcl-backend && npm run dev

# terminal 2 — frontend
cd ../apepdcl-frontend && npm run dev
```

Ensure `E2E_BASE_URL` and `E2E_API_URL` in `.env` point at those servers.

### Run

```bash
npm test                    # full suite
npm run test:api            # API layer
npm run test:ui             # browser layer
npm run test:cross          # cross-layer consistency
npm run report              # open last HTML report
```

### Production readiness gate

```bash
npm run prod-gate
```

Exit codes:

| Code | Meaning |
|-----:|---------|
| 0    | Gate passed — promote build |
| 10   | Critical / high severity failures |
| 11   | p95 latency budget exceeded |
| 12   | Pass rate below threshold |
| 20   | Harness error |

---

## Data modes

- **`E2E_DB_MODE=mock`** (default) — uses `fixtures/mock-data.json`. No VPN / Oracle required. Ideal for local dev and PR builds.
- **`E2E_DB_MODE=live`** — queries `MBC_MASTER` / `HT_BILL_VIEW` via `oracledb` using the `ORACLE_EPCCB_*` credentials. Required for cross-layer DB assertions.

When live mode is requested but Oracle is unreachable, the harness **falls back to mock automatically** and annotates the report so the gate sees that DB-layer assertions were skipped rather than silently passing.

---

## Auto-fix loop

`utils/autofix.js` classifies failures by pattern-matching error text against a rule set:

| Rule id | Triggered by | Attempt |
|---|---|---|
| `backend-unreachable` | `ECONNREFUSED` on API URL | Manual action required (suggestion in report) |
| `frontend-unreachable` | `ERR_CONNECTION_REFUSED` from browser | Manual action required |
| `oracle-unavailable` | `ORA-`, `NJS-`, `TNS:` | Switch `E2E_DB_MODE=mock` and re-seed |
| `scno-not-found` | Expected SCNO missing | Re-run seed to pick a different SCNO |
| `ui-selector-miss` | Locator timeout | Surface suggestion only |
| `csrf-required` | `EBADCSRFTOKEN` | Surface suggestion only |

The loop runs up to `E2E_AUTOFIX_MAX_CYCLES` cycles (default 3). Each cycle reruns **only the previously failed files**, so green tests aren't re-executed. All fixes applied (or suggested) are written to `reports/autofix.json` and rolled into `summary.md`.

> ⚠️ The orchestrator **never rewrites production source code automatically**. Code-level fixes are recommended in the report and left to an engineer to apply.

---

## Severity classification

Each spec file is tagged in `report-generator.js` → `SEVERITY_MAP`:

- **critical** — health, auth, cross-layer bill consistency
- **high** — bill fetch, static content, login UI
- **medium** (default) — everything else

The production gate blocks by default on any failure above `medium`.

---

## CI integration

See `.github/workflows/e2e.yml` at the repo root. The pipeline:

1. Boots the Node services via `docker compose up -d`.
2. Waits for `/health` to return 200.
3. Runs `npm run prod-gate` inside `apepdcl-e2e/`.
4. Uploads `reports/` as a build artifact regardless of pass/fail.
5. Fails the build on non-zero exit.

---

## Adding a new spec

1. Drop a file under `tests/api/`, `tests/ui/`, or `tests/cross-layer/`.
2. Import `runtime-fixtures` for SCNOs, not hardcoded constants.
3. Use the `@critical` / `@high` prefix in the top-level `describe` title so the severity map picks it up.
4. Re-run `npm test` to validate.
