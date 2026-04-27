# Data Retention Policy

## Retention periods

| Data Type | Retention | Notes |
|-----------|-----------|-------|
| Open vulnerabilities | Indefinite | Never auto-deleted while open |
| Resolved vulnerabilities | 365 days | Archived after 1 year |
| Scan job raw exports (XML/CSV) | 90 days | Deleted from temp storage |
| Email audit log | 730 days (2 years) | Compliance requirement |
| Platform audit log | 2190 days (6 years) | Regulatory minimum |
| CVE metadata cache | 1 day | Refreshed daily by cron |

## Archival strategy

The `pruneOldData` cron job (runs every Sunday at 01:00 UTC) enforces these policies:
- **Resolved vulnerabilities**: rows older than 365 days are deleted from the `vulnerabilities` table
- **Email audit log**: entries older than 2 years are deleted
- **CVE metadata**: stale cache entries are cleared (refreshed by daily CVE enrichment job)

All deletion events are logged in the `audit_logs` table (which is itself retained for 6 years and is append-only via trigger enforcement).

## Configuring retention
Retention durations can be adjusted in `config/retention.js` (if externalized) or by modifying the `pruneOldData` function in `src/services/scanScheduler.js`.
