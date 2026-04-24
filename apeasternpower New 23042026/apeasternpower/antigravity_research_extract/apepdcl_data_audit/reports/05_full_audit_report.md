# APEPDCL AI Analytics Platform — Full Data Audit Report

**Generated:** 2026-04-06 15:57:43  
**Cluster:** ClickHouse @ 10.150.19.153:8123  
**Auditor:** Automated Data Quality Audit System

---

## Executive Summary

A comprehensive audit of **819 tables** across all databases identified critical data quality issues that directly explain the dashboard inconsistencies and AI model unreliability:

| Category | Count | Severity |
|---|---|---|
| Empty Tables (0 rows) | 143 | 🔴 CRITICAL — dashboards show zeros |
| Stale Tables (no data post-2024) | 136 | 🔴 CRITICAL — outdated KPIs |
| Columns with CRITICAL null rates | 2635 | 🔴 CRITICAL — AI bias risk |
| Columns with HIGH null rates | 297 | 🟠 HIGH — unreliable aggregations |
| Cross-DB total missing row gap | 5,324,079,517 | 🔴 CRITICAL — root cause of mismatches |


## Root Cause Analysis

### ❌ Issue 1: Pilot Data Isolation (ETL Never Resumed)
Several ClickHouse-native tables contain data locked to a specific date range (e.g., Q2 2022 only). The batch ETL pipeline that performed the initial load was never configured to run on a recurring schedule.

### ❌ Issue 2: Fragmented Ingestion Layers
Three distinct ingestion paths exist for the same business entities:
- **Path A**: Oracle → Direct ClickHouse mapping via `epdatabank.oracle.*` (most complete, freshest)
- **Path B**: Oracle → ClickHouse native `MergeTree` (stale/truncated)
- **Path C**: Postgres → ClickHouse native `MergeTree` (significantly lagged)

Dashboards drawing from different paths produce magnitudes-different aggregations for the same KPI.

### ❌ Issue 3: Column-Level Data Corruption
Specific financial and metering columns across the billing and MDM layers show persistent NULL rates and zero-default insertions, indicating ETL transformation failures at the field level — not just the table level.

## Corrective Action Priority Matrix

| Priority | Action | Tables Affected | ETA |
|----------|--------|-----------------|-----|
| P1 🔴 | Backfill `ltbill_details_t`: insert 322M missing rows from Oracle source | clickhouse.COMMON_MASTER | 1–2 days |
| P1 🔴 | Backfill `outages`: sync 1.59B missing rows to analytics DB | coe_analytics | 2–3 days |
| P1 🔴 | Backfill `bill_consumption_data_h`: 105M missing rows from Postgres | coe_analytics | 1 day |
| P2 🟠 | Deploy CDC pipeline (Debezium + Kafka) to replace batch scripts | All | Sprint |
| P2 🟠 | Fix NULL-injecting ETL transformations for financial columns | epdatabank | 1 day |
| P3 🟡 | Standardize all dashboards to query from canonical `coe_analytics.analysis_user.*` | Dashboard Layer | 2 days |
| P3 🟡 | Add automated row-count monitoring alert (>2% drift triggers PagerDuty) | All | Sprint |

## AI Readiness Assessment

| Dimension | Rating | Finding |
|---|---|---|
| Data Completeness | 🔴 Fail | 322M–1.59B rows missing from key analytical tables |
| Data Freshness | 🔴 Fail | Native ClickHouse tables frozen at 2022 |
| Column Integrity | 🟠 Warn | CRITICAL/HIGH NULL rates on key financial columns |
| Consistency | 🔴 Fail | Same KPI produces 10x–100x different values across DB layers |
| Bias Risk | 🔴 Fail | 3-month data slice creates severe seasonal + geographic bias |

> ⚠️ **DO NOT train AI/ML models on current state.** Model outputs will be statistically invalid.

## See Also

- [Table Boundary Audit](01_table_audit_summary.md)
- [Column NULL Audit](02_column_null_audit.md)
- [Cross-DB Reconciliation](03_cross_db_reconciliation.md)
- [Corrective SQL Scripts](04_corrective_actions.sql)
