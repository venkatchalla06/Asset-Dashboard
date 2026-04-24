# Report 03: Cross-Database Entity Reconciliation

Generated: 2026-04-06 15:57:43

## `bill_consumption_data` — Total pipeline gap: 2,665,582 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.bill_consumption_data` | ReplacingMergeTree | 2,687,875 | 2,687,875 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.bill_consumption_data` | MergeTree | 22,293 | 22,293 | ⚠️ Missing 2,665,582 rows (99.2%) |

## `bill_consumption_data_h` — Total pipeline gap: 105,343,526 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.bill_consumption_data_h` | ReplacingMergeTree | 106,768,348 | 106,768,348 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.bill_consumption_data_h` | MergeTree | 1,424,822 | 1,424,822 | ⚠️ Missing 105,343,526 rows (98.7%) |

## `billing_details` — Total pipeline gap: 51,200,322 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.billing_details` | ReplacingMergeTree | 52,904,300 | 52,904,300 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.billing_details` | MergeTree | 1,703,978 | 1,703,978 | ⚠️ Missing 51,200,322 rows (96.8%) |

## `disconnection_details` — Total pipeline gap: 1,515,714 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.disconnection_details` | ReplacingMergeTree | 1,520,757 | 1,520,757 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.disconnection_details` | MergeTree | 5,043 | 5,043 | ⚠️ Missing 1,515,714 rows (99.7%) |

## `dtr` — Total pipeline gap: 0 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.dtr` | ReplacingMergeTree | 335,876 | 335,876 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.dtr` | MergeTree | 335,876 | 335,876 | ✅ Source Truth 🏆 |

## `dtr_asset_data` — Total pipeline gap: 16 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `pgsql.dtr_asset_data` | MergeTree | 3,200 | 3,200 | ✅ Source Truth 🏆 |
| `pg_ccc_user` | `dtr_asset_data` | PostgreSQL | 3,195 | 0 | ⚠️ Missing 5 rows (0.2%) |
| `coe_analytics` | `analysis_user.dtr_asset_data` | ReplacingMergeTree | 3,189 | 3,189 | ⚠️ Missing 11 rows (0.3%) |

## `dtr_demand_mape` — Total pipeline gap: 37,871 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `pgsql.dtr_demand_mape` | MergeTree | 92,087 | 92,087 | ✅ Source Truth 🏆 |
| `coe_analytics` | `analysis_user.dtr_demand_mape` | ReplacingMergeTree | 54,216 | 54,216 | ⚠️ Missing 37,871 rows (41.1%) |

## `dtr_failure_details` — Total pipeline gap: 1 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `pgsql.dtr_failure_details` | MergeTree | 150 | 150 | ✅ Source Truth 🏆 |
| `coe_analytics` | `analysis_user.dtr_failure_details` | ReplacingMergeTree | 149 | 149 | ⚠️ Missing 1 rows (0.7%) |

## `dtr_load_forecast` — Total pipeline gap: 5,012,794 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.dtr_load_forecast` | ReplacingMergeTree | 22,152,152 | 28,568,250 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.dtr_load_forecast` | MergeTree | 17,139,358 | 17,139,358 | ⚠️ Missing 5,012,794 rows (22.6%) |

## `dtr_load_mape` — Total pipeline gap: 903,844 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `pgsql.dtr_load_mape` | MergeTree | 2,883,966 | 2,883,966 | ✅ Source Truth 🏆 |
| `coe_analytics` | `analysis_user.dtr_load_mape` | ReplacingMergeTree | 1,980,122 | 1,980,122 | ⚠️ Missing 903,844 rows (31.3%) |

## `dtr_loads_t_inpcmview` — Total pipeline gap: 17,139,534 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatabank` | `oracle.dtr_loads_t_inpcmview` | ReplacingMergeTree | 17,139,534 | 17,139,534 | ✅ Source Truth 🏆 |
| `epdatabank` | `smdata.dtr_loads_t_inpcmview` | MergeTree | 0 | 0 | ⚠️ Missing 17,139,534 rows (100.0%) |

## `dtr_master` — Total pipeline gap: 343,003 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatalake` | `dtr_master` | View | 343,331 | 0 | ✅ Source Truth 🏆 |
| `pg_common_user` | `dtr_master` | PostgreSQL | 328 | 0 | ⚠️ Missing 343,003 rows (99.9%) |

## `dtr_peakdemand_forecast` — Total pipeline gap: 373,532 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `pgsql.dtr_peakdemand_forecast` | MergeTree | 1,038,642 | 1,038,642 | ✅ Source Truth 🏆 |
| `coe_analytics` | `analysis_user.dtr_peakdemand_forecast` | ReplacingMergeTree | 665,110 | 788,676 | ⚠️ Missing 373,532 rows (36.0%) |

## `dtr_peakdemand_model_data` — Total pipeline gap: 26,889,859 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.dtr_peakdemand_model_data` | ReplacingMergeTree | 28,132,261 | 28,132,261 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.dtr_peakdemand_model_data` | MergeTree | 1,242,402 | 1,242,402 | ⚠️ Missing 26,889,859 rows (95.6%) |

## `dtr_saidisaifi_allscs` — Total pipeline gap: 0 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatabank` | `oracle.dtr_saidisaifi_allscs` | ReplacingMergeTree | 197,414 | 197,414 | ✅ Source Truth 🏆 |
| `epdatalake` | `dtr_saidisaifi_allscs` | View | 197,414 | 0 | ✅ Source Truth 🏆 |

## `fdr_dtr_events` — Total pipeline gap: 0 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatabank` | `oracle.fdr_dtr_events` | MergeTree | 63,207,667 | 63,207,667 | ✅ Source Truth 🏆 |
| `epdatalake` | `fdr_dtr_events` | View | 63,207,667 | 0 | ✅ Source Truth 🏆 |

## `fdr_dtr_m` — Total pipeline gap: 104 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `pgsql.fdr_dtr_m` | MergeTree | 336,062 | 336,062 | ✅ Source Truth 🏆 |
| `coe_analytics` | `analysis_user.fdr_dtr_m` | ReplacingMergeTree | 335,958 | 335,958 | ⚠️ Missing 104 rows (0.0%) |

## `fdr_dtr_newcharge` — Total pipeline gap: 0 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatabank` | `oracle.fdr_dtr_newcharge` | ReplacingMergeTree | 40,310 | 40,310 | ✅ Source Truth 🏆 |
| `epdatalake` | `fdr_dtr_newcharge` | View | 40,310 | 0 | ✅ Source Truth 🏆 |

## `fdr_dtr_newcharge_raw` — Total pipeline gap: 0 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatabank` | `oracle.fdr_dtr_newcharge_raw` | ReplacingMergeTree | 60,746 | 60,746 | ✅ Source Truth 🏆 |
| `epdatalake` | `fdr_dtr_newcharge_raw` | View | 60,746 | 0 | ✅ Source Truth 🏆 |

## `feeder_dtr_smart_summary_total` — Total pipeline gap: 0 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatalake` | `feeder_dtr_smart_summary_total` | View | 4,715 | 0 | ✅ Source Truth 🏆 |
| `epreports` | `oracle.feeder_dtr_smart_summary_total` | MergeTree | 4,715 | 4,715 | ✅ Source Truth 🏆 |

## `feeder_master` — Total pipeline gap: 14,264 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatabank` | `oracle.feeder_master` | MergeTree | 4,714 | 4,714 | ✅ Source Truth 🏆 |
| `epdatalake` | `feeder_master` | View | 4,714 | 0 | ✅ Source Truth 🏆 |
| `pg_ccc_user` | `feeder_master` | PostgreSQL | 4,544 | 0 | ⚠️ Missing 170 rows (3.6%) |
| `coe_analytics` | `analysis_user.feeder_master` | ReplacingMergeTree | 16 | 16 | ⚠️ Missing 4,698 rows (99.7%) |
| `coe_analytics` | `pgsql.feeder_master` | MergeTree | 16 | 16 | ⚠️ Missing 4,698 rows (99.7%) |
| `pg_common_user` | `feeder_master` | PostgreSQL | 16 | 0 | ⚠️ Missing 4,698 rows (99.7%) |

## `final_dtr_demand_block_model_data_p` — Total pipeline gap: 1,255,853,178 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.final_dtr_demand_block_model_data_p` | ReplacingMergeTree | 1,341,639,540 | 1,341,639,540 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.final_dtr_demand_block_model_data_p` | MergeTree | 85,786,362 | 85,786,362 | ⚠️ Missing 1,255,853,178 rows (93.6%) |

## `gis_feeder_master` — Total pipeline gap: 0 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatabank` | `oracle.gis_feeder_master` | ReplacingMergeTree | 4,720 | 4,720 | ✅ Source Truth 🏆 |
| `epdatalake` | `gis_feeder_master` | View | 4,720 | 0 | ✅ Source Truth 🏆 |

## `ltbill_details_t` — Total pipeline gap: 661,884,194 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `epdatabank` | `oracle.ltbill_details_t` | ReplacingMergeTree | 340,033,894 | 340,033,894 | ✅ Source Truth 🏆 |
| `clickhouse` | `COMMON_MASTER.LTBILL_DETAILS_T` | ReplacingMergeTree | 17,900,000 | 17,900,000 | ⚠️ Missing 322,133,894 rows (94.7%) |
| `pg_ccc_user` | `ltbill_details_t` | PostgreSQL | 283,594 | 0 | ⚠️ Missing 339,750,300 rows (99.9%) |

## `meter_master` — Total pipeline gap: 427,398 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.meter_master` | ReplacingMergeTree | 745,811 | 745,811 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.meter_master` | MergeTree | 532,112 | 532,112 | ⚠️ Missing 213,699 rows (28.7%) |
| `pg_ccc_user` | `meter_master` | PostgreSQL | 532,112 | 0 | ⚠️ Missing 213,699 rows (28.7%) |

## `office_master` — Total pipeline gap: 16,391 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `pg_common_user` | `office_master` | PostgreSQL | 5,775 | 0 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.office_master` | MergeTree | 5,734 | 5,734 | ⚠️ Missing 41 rows (0.7%) |
| `coe_analytics` | `analysis_user.office_master` | ReplacingMergeTree | 5,731 | 5,731 | ⚠️ Missing 44 rows (0.8%) |
| `epdatabank` | `oracle.office_master` | MergeTree | 340 | 340 | ⚠️ Missing 5,435 rows (94.1%) |
| `epdatalake` | `office_master` | View | 340 | 0 | ⚠️ Missing 5,435 rows (94.1%) |
| `pg_ccc_user` | `office_master` | PostgreSQL | 339 | 0 | ⚠️ Missing 5,436 rows (94.1%) |

## `outages` — Total pipeline gap: 3,181,601,628 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.outages` | ReplacingMergeTree | 1,595,470,772 | 1,595,470,772 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.outages` | MergeTree | 4,669,958 | 4,669,958 | ⚠️ Missing 1,590,800,814 rows (99.7%) |
| `pg_ccc_user` | `outages` | PostgreSQL | 4,669,958 | 0 | ⚠️ Missing 1,590,800,814 rows (99.7%) |

## `parent_info` — Total pipeline gap: 12,856,762 missing rows

| Database | Table | Engine | Live Rows | Reported | Status |
|----------|-------|--------|-----------|----------|--------|
| `coe_analytics` | `analysis_user.parent_info` | ReplacingMergeTree | 7,445,568 | 7,445,568 | ✅ Source Truth 🏆 |
| `coe_analytics` | `pgsql.parent_info` | MergeTree | 1,017,187 | 1,017,187 | ⚠️ Missing 6,428,381 rows (86.3%) |
| `pg_ccc_user` | `parent_info` | PostgreSQL | 1,017,187 | 0 | ⚠️ Missing 6,428,381 rows (86.3%) |

