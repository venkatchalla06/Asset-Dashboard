# Report 01: Table-Level Audit Summary

Generated: 2026-04-06 15:50:45

## Database: `clickhouse`

- Tables scanned: **8** | ✅ OK: 8 | ⚠️ Empty: 0 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `tap_mssql__mdm_t_blp_sp` | MergeTree | 1,693,565,044 | 41.513 | `entry_ts` | 2025-01-01 00:03:19 | 2025-12-07 23:55:00 | ✅ OK |
| `tap_mssql__mdm_t_blp_tp` | MergeTree | 640,228,317 | 26.901 | `entry_ts` | 2025-01-01 00:02:56 | 2025-11-07 10:47:43 | ✅ OK |
| `tap_mssql__mdm_t_event_tp` | MergeTree | 120,979,331 | 4.376 | `entry_ts` | 2025-01-01 01:02:50 | 2025-12-07 23:52:12 | ✅ OK |
| `COMMON_MASTER.LTBILL_DETAILS_T` | ReplacingMergeTree | 17,900,000 | 2.316 | `BLISSUE_DT` | 2022-04-01 | 2022-06-30 | ✅ OK |
| `tap_oracle_cmtconsumer_m` | MergeTree | 8,433,515 | 1.373 | `supp_release_date` | 1970-01-01 00:00:00 | 2025-10-23 00:00:00 | ✅ OK |
| `sp_day_night_consumption` | MergeTree | 2,578,471 | 0.012 | `reading_date` | 2025-01-01 | 2025-12-07 | ✅ OK |
| `tap_oracle_office_master` | MergeTree | 339 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `common_master.nctcategory_m` | ReplacingMergeTree | 146 | 0.0 | `CREATE_DATE` | 2003-01-07 00:00:00.000 | 2021-04-01 11:32:36.000 | ✅ OK |

## Database: `coe_analytics`

- Tables scanned: **82** | ✅ OK: 80 | ⚠️ Empty: 2 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `analysis_user.outages` | ReplacingMergeTree | 1,595,470,772 | 3.289 | `outage_start_time` | 2025-06-01 00:00:00.000 | 2026-04-06 07:43:53.000 | ✅ OK |
| `analysis_user.final_dtr_demand_block_model_data_p` | ReplacingMergeTree | 1,341,639,540 | 9.555 | `ts_date` | 2025-06-30 18:30:00.000 | 2026-04-05 18:00:00.000 | ✅ OK |
| `analysis_user.fact_rg_consumption_daily` | ReplacingMergeTree | 147,274,491 | 2.504 | `timeid` | 2024-10-04 00:00:00.000 | 2026-04-06 00:00:00.000 | ✅ OK |
| `analysis_user.bill_consumption_data_h` | ReplacingMergeTree | 106,768,348 | 8.704 | `read_date` | 2025-01-01 | 2026-03-31 | ✅ OK |
| `pgsql.final_dtr_demand_block_model_data_p` | MergeTree | 85,786,362 | 1.733 | `ts_date` | 2025-08-01 00:00:00.000 | 2026-03-05 23:30:00.000 | ✅ OK |
| `analysis_user.billing_details_bkp` | ReplacingMergeTree | 85,262,303 | 3.339 | `reading_date` | 2025-01-01 | 2025-12-19 | ✅ OK |
| `pgsql.fact_rg_consumption_daily` | MergeTree | 75,209,511 | 1.817 | `timeid` | 2025-01-01 00:00:00.000 | 2026-01-23 00:00:00.000 | ✅ OK |
| `analysis_user.billing_details` | ReplacingMergeTree | 52,904,300 | 3.509 | `reading_date` | 2025-09-01 | 2026-04-06 | ✅ OK |
| `analysis_user.fact_event_abst_data` | ReplacingMergeTree | 33,381,326 | 0.288 | `event_time` | 2026-01-01 00:00:00.000 | 2026-04-04 00:00:00.000 | ✅ OK |
| `analysis_user.dtr_peakdemand_model_data` | ReplacingMergeTree | 28,132,261 | 0.139 | `day` | 2025-07-01 | 2026-04-05 | ✅ OK |
| `analysis_user.dtr_peakdemand_model_data_old` | ReplacingMergeTree | 27,107,972 | 0.283 | `day` | 2025-07-01 | 2026-03-26 | ✅ OK |
| `analysis_user.dtr_peakdemand_model_data_old1` | ReplacingMergeTree | 25,238,646 | 0.112 | `day` | 2025-07-01 | 2026-03-09 | ✅ OK |
| `analysis_user.dtr_load_forecast` | ReplacingMergeTree | 22,152,152 | 0.086 | `date` | 2026-03-18 18:00:00.000 | 2026-04-11 17:30:00.000 | ⚠️ Count mismatch (delta 6,416,098) |
| `analysis_user.fact_rg_consumption_daily_temp` | ReplacingMergeTree | 18,727,614 | 0.318 | `timeid` | 2024-11-30 18:30:00.000 | 2025-12-06 18:30:00.000 | ✅ OK |
| `pgsql.dtr_load_forecast` | MergeTree | 17,139,358 | 0.034 | `date` | 2025-10-26 00:00:00.000 | 2026-03-03 00:00:00.000 | ✅ OK |
| `analysis_user.parent_info` | ReplacingMergeTree | 7,445,568 | 0.61 | `supp_dt` | 1900-01-01 00:00:00.000 | 2026-03-16 00:00:00.000 | ✅ OK |
| `analysis_user.mdm_event_details_temp` | ReplacingMergeTree | 6,050,198 | 0.174 | `event_date` | 2026-02-01 00:00:00.000 | 2026-02-01 23:59:59.000 | ✅ OK |
| `pgsql.outages` | MergeTree | 4,669,958 | 0.131 | `outage_start_time` | 01-01-2022 00:01 | 31-12-2024 23:58 | ✅ OK |
| `pgsql.dtr_load_mape` | MergeTree | 2,883,966 | 0.017 | `date` | 2025-08-15 00:00:00.000 | 2026-01-23 23:30:00.000 | ✅ OK |
| `analysis_user.bill_consumption_data` | ReplacingMergeTree | 2,687,875 | 0.266 | `read_date` | 2026-04-01 | 2026-04-06 | ✅ OK |
| `analysis_user.dtr_load_mape` | ReplacingMergeTree | 1,980,122 | 0.014 | `date` | 2025-08-15 00:00:00.000 | 2026-01-23 23:30:00.000 | ✅ OK |
| `analysis_user.billing_details_old` | ReplacingMergeTree | 1,703,978 | 0.063 | `reading_date` | 2025-06-01 | 2026-01-24 | ✅ OK |
| `pgsql.billing_details` | MergeTree | 1,703,978 | 0.066 | `reading_date` | 2025-06-01 | 2026-01-24 | ✅ OK |
| `analysis_user.disconnection_details` | ReplacingMergeTree | 1,520,757 | 0.129 | `dno_date` | None | None | ✅ OK |
| `pgsql.bill_consumption_data_h` | MergeTree | 1,424,822 | 0.03 | `blissue_dt` | 2025-07-01 | 2026-01-24 | ✅ OK |
| `pgsql.dtr_peakdemand_model_data` | MergeTree | 1,242,402 | 0.006 | `day` | 2025-08-01 | 2026-03-05 | ✅ OK |
| `pgsql.dtr_peakdemand_forecast` | MergeTree | 1,038,642 | 0.005 | `date` | 2025-11-21 00:00:00.000 | 2026-01-27 00:00:00.000 | ✅ OK |
| `pgsql.fact_event_abst_data` | MergeTree | 1,019,417 | 0.02 | `event_time` | 2025-10-01 00:00:00.000 | 2026-01-29 00:00:00.000 | ✅ OK |
| `analysis_user.parent_info_old` | ReplacingMergeTree | 1,017,187 | 0.085 | `supp_dt` | 1900-01-01 | 2025-10-21 | ✅ OK |
| `analysis_user.parent_info_target` | ReplacingMergeTree | 1,017,187 | 0.103 | `supp_dt` | 1900-01-01 | 2025-10-21 | ✅ OK |
| `pgsql.parent_info` | MergeTree | 1,017,187 | 0.127 | `supp_dt` | 1900-01-01 | 2025-10-21 | ✅ OK |
| `analysis_user.dtr_peakdemand_model_data_bkp` | ReplacingMergeTree | 810,629 | 0.003 | `day` | 2025-08-01 | 2026-03-05 | ✅ OK |
| `pgsql.compliant_details_t` | MergeTree | 745,907 | 0.052 | `com_dt` | 2024-01-01 00:07:00.000 | 2026-01-31 16:01:55.000 | ✅ OK |
| `analysis_user.meter_master` | ReplacingMergeTree | 745,811 | 0.039 | `inst_dt` | 2024-08-09 00:00:00.000 | 2026-04-05 00:00:00.000 | ✅ OK |
| `analysis_user.dtr_peakdemand_forecast` | ReplacingMergeTree | 665,110 | 0.006 | `date` | 2026-03-01 00:00:00.000 | 2026-04-11 00:00:00.000 | ⚠️ Count mismatch (delta 123,566) |
| `analysis_user.compliant_details_t_old` | ReplacingMergeTree | 606,813 | 0.052 | `com_dt` | 2024-01-01 00:07:00.000 | 2026-01-31 16:01:55.000 | ✅ OK |
| `pgsql.meter_master` | MergeTree | 532,112 | 0.048 | `mdm_reading_time` | None | None | ✅ OK |
| `analysis_user.meter_master_old` | ReplacingMergeTree | 532,102 | 0.042 | `mdm_reading_time` | None | None | ✅ OK |
| `analysis_user.compliant_details_t` | ReplacingMergeTree | 478,494 | 0.056 | `com_dt` | 2014-07-19 00:00:00.000 | 2026-04-05 12:30:25.000 | ✅ OK |
| `pgsql.fdr_dtr_m` | MergeTree | 336,062 | 0.018 | `dtr_structure_code` | 0022402324 | 2230120102 | ✅ OK |
| `analysis_user.fdr_dtr_m` | ReplacingMergeTree | 335,958 | 0.013 | `dtr_structure_code` | 0022402324 | 2230120102 | ✅ OK |
| `analysis_user.dtr` | ReplacingMergeTree | 335,876 | 0.015 | `dtr_structure_code` | 0022402324 | 2230120102 | ✅ OK |
| `pgsql.dtr` | MergeTree | 335,876 | 0.015 | `dtr_structure_code` | 0022402324 | 2230120102 | ✅ OK |
| `analysis_user.dtr_capacity` | ReplacingMergeTree | 332,465 | 0.015 | `dtr_structure_code` | 0022402324 | 2230120102 | ✅ OK |
| `analysis_user.fact_event_abst_data_old` | ReplacingMergeTree | 319,566 | 0.004 | `event_time` | 2025-10-01 00:00:00.000 | 2026-01-29 00:00:00.000 | ✅ OK |
| `analysis_user.nsc_compliant_details_t` | ReplacingMergeTree | 274,361 | 0.016 | `application_date` | 1970-01-01 | 2026-04-06 | ✅ OK |
| `analysis_user.nsc_compliant_details_t_old2` | ReplacingMergeTree | 208,767 | 0.011 | `application_date` | 2025-01-01 | 2026-03-17 | ✅ OK |
| `analysis_user.outages_bkp` | ReplacingMergeTree | 134,112 | 0.004 | `outage_start_time` | 2022-01-01 03:48:00 | 2025-10-24 17:00:00 | ✅ OK |
| `temp.feeder_data` | MergeTree | 133,651 | 0.001 | `meter_reading_timestamp` | 2025-12-01 00:00:05.000 | 2025-12-31 23:02:35.000 | ✅ OK |
| `temp.dtr_data` | MergeTree | 121,441 | 0.001 | `meter_reading_timestamp` | 2025-12-01 00:00:09.000 | 2025-12-31 23:04:32.000 | ✅ OK |
| `analysis_user.service_request` | ReplacingMergeTree | 99,429 | 0.007 | `open_time` | 2024-11-08 00:00:00.000 | 2026-04-04 00:00:00.000 | ✅ OK |
| `pgsql.dtr_demand_mape` | MergeTree | 92,087 | 0.001 | `date` | 2025-08-01 | 2025-10-30 | ✅ OK |
| `analysis_user.dtr_demand_mape` | ReplacingMergeTree | 54,216 | 0.001 | `date` | 2025-08-01 | 2025-10-30 | ✅ OK |
| `analysis_user.nsc_compliant_details_t_old` | ReplacingMergeTree | 41,481 | 0.002 | `application_date` | 2025-08-02 | 2025-10-31 | ✅ OK |
| `pgsql.nsc_compliant_details_t` | MergeTree | 41,481 | 0.002 | `application_date` | 2025-08-02 | 2025-10-31 | ✅ OK |
| `pgsql.twitter` | MergeTree | 38,675 | 0.007 | `date` | 2020-12-19 09:05:29.000 | 2026-01-29 05:00:01.000 | ✅ OK |
| `pgsql.service_request` | MergeTree | 34,855 | 0.001 | `open_time` | 2024-11-08 00:00:00.000 | 2025-10-17 00:00:00.000 | ✅ OK |
| `analysis_user.service_request_old` | ReplacingMergeTree | 34,837 | 0.001 | `open_time` | 2024-11-08 00:00:00.000 | 2025-10-17 00:00:00.000 | ✅ OK |
| `analysis_user.twitter` | ReplacingMergeTree | 31,348 | 0.007 | `date` | 1970-01-01 00:00:00.000 | 2026-01-29 05:00:01.000 | ✅ OK |
| `pgsql.energy_audit` | MergeTree | 30,831 | 0.001 | `start_period` | 2025-01-01 | 2025-01-01 | ✅ OK |
| `analysis_user.weather_data_blockwise` | ReplacingMergeTree | 23,623 | 0.001 | `datetime` | 2025-01-01 00:00:00.000 | 2026-04-21 23:00:00.000 | ✅ OK |
| `pgsql.bill_consumption_data` | MergeTree | 22,293 | 0.001 | `read_date` | 2025-07-01 | 2025-07-24 | ✅ OK |
| `pgsql.fct_meter_events` | MergeTree | 18,634 | 0.0 | `time_id` | 2025-09-30 18:30:00.000 | 2026-01-28 18:30:00.000 | ✅ OK |
| `analysis_user.energy_audit_old` | ReplacingMergeTree | 11,624 | 0.0 | `timeid` | 2025-01-01 | 2025-07-01 | ✅ OK |
| `pgsql.weather_data_blockwise` | MergeTree | 7,677 | 0.0 | `datetime` | 2025-10-01 00:00:00.000 | 2026-03-09 23:00:00.000 | ✅ OK |
| `pgsql.office_master` | MergeTree | 5,734 | 0.0 | `create_date` | 2019-08-30 12:25:34.654 | 2025-08-20 11:57:28.276 | ✅ OK |
| `analysis_user.office_master` | ReplacingMergeTree | 5,731 | 0.0 | `create_date` | 2019-08-30 12:25:34.654 | 2025-08-20 11:57:28.276 | ✅ OK |
| `pgsql.disconnection_details` | MergeTree | 5,043 | 0.0 | `dno_date` | None | None | ✅ OK |
| `pgsql.dtr_asset_data` | MergeTree | 3,200 | 0.0 | `commissioning_date` | 2018-06-05 | 2025-08-14 | ✅ OK |
| `analysis_user.dtr_asset_data` | ReplacingMergeTree | 3,189 | 0.0 | `commissioning_date` | 2018-06-05 | 2025-08-14 | ✅ OK |
| `analysis_user.weather_data_daywise` | ReplacingMergeTree | 491 | 0.0 | `date` | 2025-01-01 | 2026-04-21 | ✅ OK |
| `pgsql.weather_data_daywise` | MergeTree | 436 | 0.0 | `date` | 2025-01-01 | 2026-03-12 | ✅ OK |
| `analysis_user.holiday_master` | ReplacingMergeTree | 167 | 0.0 | `from_date` | 2025-01-05 00:00:00 | 2026-12-27 00:00:00 | ✅ OK |
| `pgsql.dtr_failure_details` | MergeTree | 150 | 0.0 | `failure_date` | 01/02/2020 19:19:25 | 31/03/2021 17:42:53 | ✅ OK |
| `analysis_user.dtr_failure_details` | ReplacingMergeTree | 149 | 0.0 | `failure_date` | 2017-11-17 17:28:51.000 | 2025-07-21 10:18:59.000 | ✅ OK |
| `pgsql.dim_event_names` | MergeTree | 67 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `analysis_user.dim_event_names` | ReplacingMergeTree | 65 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `twitter` | MergeTree | 44 | 0.0 | `date` | 2026-01-17 08:57:01 | 2026-01-28 23:30:01 | ✅ OK |
| `analysis_user.feeder_master` | ReplacingMergeTree | 16 | 0.0 | `create_date` | 2017-04-05 00:00:00.000 | 2017-04-05 00:00:00.000 | ✅ OK |
| `pgsql.feeder_master` | MergeTree | 16 | 0.0 | `create_date` | 2017-04-05 00:00:00.000 | 2017-04-05 00:00:00.000 | ✅ OK |
| `analysis_user.disconnection_details_error` | ReplacingMergeTree | 0 | 0.0 | `dno_date` | N/A | N/A | ⚠️ Empty Table |
| `analysis_user.fct_meter_events` | ReplacingMergeTree | 0 | 0.0 | `time_id` | N/A | N/A | ⚠️ Empty Table |

## Database: `default`

- Tables scanned: **3** | ✅ OK: 3 | ⚠️ Empty: 0 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `test_table` | MergeTree | 1,960,700 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.dtr_remarks_entries_new` | MergeTree | 38,128 | 0.0 | `CREATED_DATE` | 2025-10-07 15:47:13.000 | 2026-02-10 02:00:13.000 | ✅ OK |
| `oracle.dtr_remarks_entries_old_01` | ReplacingMergeTree | 38,128 | 0.0 | `CREATED_DATE` | 2025-10-07 15:47:13.000 | 2026-02-10 02:00:13.000 | ✅ OK |

## Database: `epdatabank`

- Tables scanned: **264** | ✅ OK: 251 | ⚠️ Empty: 13 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `smdata.t_blp_sp` | ReplacingMergeTree | 9,227,938,727 | 307.237 | `entry_ts` | 2024-03-22 11:31:50.247 | 2026-04-06 15:18:44.000 | ✅ OK |
| `smdata.t_ip_sp` | ReplacingMergeTree | 2,614,530,800 | 166.727 | `entry_ts` | 2024-04-03 12:41:58.553 | 2026-04-06 15:24:10.153 | ✅ OK |
| `smdata.t_blp_tp` | ReplacingMergeTree | 1,554,700,711 | 69.923 | `entry_ts` | 1900-01-01 00:00:00.000 | 2026-04-06 15:18:11.000 | ✅ OK |
| `smdata.t_alarm_outage` | ReplacingMergeTree | 1,350,236,904 | 45.846 | `entry_ts` | 2024-07-25 14:46:41.000 | 2026-04-06 15:33:43.000 | ✅ OK |
| `smdata.t_event_sp` | ReplacingMergeTree | 1,224,257,022 | 28.141 | `entry_ts` | 2024-03-22 11:31:51.253 | 2026-04-06 13:22:08.000 | ✅ OK |
| `oracle.overvoltage_sc_tp` | ReplacingMergeTree | 604,013,225 | 10.332 | `TS` | 2025-08-01 00:00:00.000 | 2026-04-04 23:00:00.000 | ✅ OK |
| `smdata.t_event_sp_snapshot` | ReplacingMergeTree | 433,700,363 | 11.517 | `occ_ts` | 2024-03-20 19:01:26.000 | 2026-02-02 18:14:00.000 | ✅ OK |
| `smdata.t_ip_tp` | ReplacingMergeTree | 381,931,391 | 33.418 | `entry_ts` | 2024-09-27 11:00:31.383 | 2026-04-06 15:18:06.000 | ✅ OK |
| `smdata.t_alarm` | ReplacingMergeTree | 359,055,655 | 10.137 | `entry_ts` | 2024-07-29 13:19:40.847 | 2026-04-06 15:36:47.000 | ✅ OK |
| `oracle.ltconsledger_t` | ReplacingMergeTree | 358,433,716 | 94.072 | `LEDGER_DATE` | 2022-04-30 00:00:00.000 | 2025-11-30 00:00:00.000 | ✅ OK |
| `oracle.ltmtr_rdg_t` | ReplacingMergeTree | 343,652,390 | 46.956 | `PREV_MTRRDDATE` | 1900-01-01 00:00:00.000 | 2299-12-31 23:00:00.000 | ✅ OK |
| `oracle.ltbill_details_t` | ReplacingMergeTree | 340,033,894 | 74.44 | `BLISSUE_DT` | 2022-04-01 00:00:00.000 | 2026-04-24 00:00:00.000 | ✅ OK |
| `smdata.t_nw_blp` | ReplacingMergeTree | 305,422,124 | 17.092 | `entry_ts` | 2024-07-06 15:08:31.817 | 2026-04-06 15:17:44.000 | ✅ OK |
| `oracle.overvoltage_sc_tp_old` | ReplacingMergeTree | 304,310,203 | 18.254 | `TS` | 2025-08-01 00:00:00.000 | 2025-12-30 23:30:00.000 | ✅ OK |
| `oracle.fdr_dtr_loadsurvey` | ReplacingMergeTree | 256,719,556 | 11.629 | `METER_READING_TIMESTAMP` | 2024-06-28 00:00:00.000 | 2026-04-06 10:00:00.000 | ✅ OK |
| `smdata.t_cnsr_datacoverage` | ReplacingMergeTree | 249,656,744 | 1.803 | `ts` | 2024-01-01 | 2025-12-09 | ✅ OK |
| `oracle.ltbcrc_entries` | ReplacingMergeTree | 238,477,442 | 21.884 | `COLLECTION_DATE` | 1970-01-01 00:00:30.000 | 2025-12-19 17:29:00.000 | ✅ OK |
| `oracle.consumer_events` | ReplacingMergeTree | 237,136,107 | 5.709 | `METER_READING_TIMESTAMP` | 2026-01-01 00:00:00.000 | 2026-04-06 16:15:08.000 | ✅ OK |
| `smdata.t_dlp` | ReplacingMergeTree | 223,158,994 | 8.211 | `entry_ts` | 2024-03-22 11:31:51.020 | 2026-04-06 15:16:54.000 | ⚠️ Count mismatch (delta 1,326) |
| `smdata.t_event_tp` | ReplacingMergeTree | 205,765,607 | 9.096 | `entry_ts` | 2024-03-22 11:31:51.853 | 2026-04-06 13:20:44.000 | ⚠️ Count mismatch (delta 378,045) |
| `oracle.loadsurvey_cellabs` | MergeTree | 182,398,826 | 6.859 | `REALTIMECLOCK` | 1989-04-15 09:00:00.000 | 2026-04-30 23:30:00.000 | ✅ OK |
| `smdata.t_dlp_agg` | ReplacingMergeTree | 148,150,886 | 3.688 | `ts` | 2024-01-16 | 2025-12-16 | ✅ OK |
| `oracle.loadsurvey_cellabs_new` | ReplacingMergeTree | 125,621,184 | 4.461 | `REALTIMECLOCK` | 1989-04-15 09:00:00.000 | 2026-05-18 23:45:00.000 | ⚠️ Count mismatch (delta 5) |
| `smdata.t_cbpp_sp` | ReplacingMergeTree | 104,028,029 | 13.389 | `entry_ts` | 2025-09-08 14:05:24.000 | 2026-04-06 14:43:11.000 | ✅ OK |
| `smdata.t_nw_ip` | ReplacingMergeTree | 94,499,001 | 10.184 | `entry_ts` | 2024-07-08 17:16:58.663 | 2026-04-06 15:17:36.000 | ✅ OK |
| `smdata.t_nw_alarm` | ReplacingMergeTree | 83,871,650 | 2.179 | `entry_ts` | 2024-07-29 13:19:39.770 | 2026-04-06 15:38:20.000 | ✅ OK |
| `smdata.t_event_tp_snapshot` | ReplacingMergeTree | 65,442,533 | 3.878 | `occ_ts` | 2024-03-20 19:03:00.000 | 2026-02-02 12:58:11.000 | ✅ OK |
| `oracle.fdr_dtr_events` | MergeTree | 63,207,667 | 1.713 | `METER_READING_TIMESTAMP` | 2024-07-06 10:38:37.000 | 2026-02-25 17:33:58.000 | ✅ OK |
| `smdata.t_nw_alarm_outage` | ReplacingMergeTree | 51,717,577 | 1.911 | `entry_ts` | 2024-08-08 16:32:04.950 | 2026-04-06 15:20:16.000 | ✅ OK |
| `SAIDI_SAIFI_SMARTSCS` | MergeTree | 47,064,167 | 0.696 | `EVENT_OCCUR` | 2026-01-01 00:00:00 | 2026-02-28 23:58:53 | ✅ OK |
| `oracle.loadsurvey_rapdrp_new` | MergeTree | 46,034,991 | 2.262 | `REALTIMECLOCK` | 1988-02-09 23:00:00.000 | 2026-04-06 23:30:00.000 | ✅ OK |
| `oracle.loadsurvey_rapdrp` | MergeTree | 45,889,285 | 1.926 | `REALTIMECLOCK` | 1988-02-09 23:00:00.000 | 2026-03-13 23:45:00.000 | ✅ OK |
| `smdata.t_nw_event` | ReplacingMergeTree | 45,859,209 | 2.35 | `entry_ts` | 2024-07-06 15:09:19.667 | 2026-04-06 13:20:44.000 | ⚠️ Count mismatch (delta 113,210) |
| `oracle.lowvoltage_sc_tp` | ReplacingMergeTree | 45,300,430 | 0.799 | `TS` | 2025-08-01 00:00:00.000 | 2026-04-04 23:00:00.000 | ⚠️ Count mismatch (delta 360,282) |
| `oracle.instant_api_transco_33kv` | ReplacingMergeTree | 44,842,638 | 3.322 | `REQ_DATE` | 2023-12-01 00:00:00.000 | 2026-04-06 00:00:00.000 | ✅ OK |
| `smdata.t_ea_dtr_wise_cnsr_cons_dp` | ReplacingMergeTree | 44,403,677 | 0.571 | `logdate` | 2024-08-01 | 2026-03-10 | ✅ OK |
| `smdata.s_hes_rtc_drift` | MergeTree | 35,079,204 | 0.82 | `entry_ts` | 2025-05-12 11:00:01.807 | 2026-02-25 17:10:31.063 | ✅ OK |
| `smdata.dtr_loads_t_inpcmv` | ReplacingMergeTree | 34,132,218 | 1.786 | `ts` | 2024-11-12 11:00:00 | 2026-04-02 11:30:00 | ✅ OK |
| `oracle.transco_events_33kvjwt` | ReplacingMergeTree | 30,458,774 | 1.402 | `EVENT_DATE_TIME` | 2023-12-29 00:00:00.000 | 2026-04-06 15:30:00.000 | ⚠️ Count mismatch (delta 1,182) |
| `oracle.current_missing_lt` | ReplacingMergeTree | 28,924,168 | 0.546 | `TS` | 2024-11-16 21:00:00.000 | 2026-04-04 23:00:00.000 | ⚠️ Count mismatch (delta 3,080,940) |
| `oracle.transco_events_33kv` | MergeTree | 26,485,517 | 1.131 | `EVENT_DATE_TIME` | 2023-12-29 00:00:00.000 | 2025-12-30 10:15:00.000 | ✅ OK |
| `smdata.t_sla_outage` | ReplacingMergeTree | 26,103,989 | 0.373 | `ts` | 2025-03-01 | 2025-05-31 | ✅ OK |
| `oracle.lowvoltage_sc_tp_old` | ReplacingMergeTree | 23,915,625 | 1.31 | `TS` | 2025-08-01 00:00:00.000 | 2025-12-30 23:30:00.000 | ✅ OK |
| `oracle.bmsdlist_operated_data_t` | ReplacingMergeTree | 23,830,899 | 2.815 | `CREATE_DATE` | 2005-06-07 18:37:56.000 | 2026-04-06 11:11:49.000 | ✅ OK |
| `oracle.dms_migration` | MergeTree | 20,890,394 | 1.236 | `UPDATE_DATE` | 2020-10-22 16:33:40.000 | 2026-02-27 18:46:36.000 | ✅ OK |
| `oracle.mt_meterstock` | MergeTree | 18,895,246 | 1.786 | `MTR_MFG_DATE` | 1900-01-01 00:00:00.000 | 2026-03-26 00:00:00.000 | ✅ OK |
| `oracle.dtr_loads_t_inpcmview` | ReplacingMergeTree | 17,139,534 | 2.002 | `TS` | 2025-01-01 00:00:00.000 | 2025-12-26 23:30:00.000 | ✅ OK |
| `oracle.sm_api_request` | ReplacingMergeTree | 16,523,859 | 0.757 | `REQUEST_DATETIME` | 2024-11-08 18:45:05.000 | 2026-03-06 18:31:04.000 | ✅ OK |
| `smdata.t_cbpp_tp` | ReplacingMergeTree | 16,229,529 | 2.373 | `entry_ts` | 2025-09-08 14:05:20.000 | 2026-04-06 14:40:08.000 | ✅ OK |
| `oracle.volt_missing_dtr` | ReplacingMergeTree | 15,905,718 | 0.158 | `TS` | 2025-06-01 00:00:00.000 | 2026-04-05 18:00:00.000 | ⚠️ Count mismatch (delta 114,442) |
| `oracle.sm_ht_loadsurvey` | ReplacingMergeTree | 15,530,705 | 1.421 | `METER_READING_TIMESTAMP` | 2025-02-11 00:30:00.000 | 2025-12-26 11:30:00.000 | ✅ OK |
| `oracle.current_missing_lt_old` | ReplacingMergeTree | 12,246,049 | 0.594 | `TS` | 2025-06-01 00:00:00.000 | 2025-12-30 23:30:00.000 | ✅ OK |
| `smdata.t_nw_event_snapshot` | ReplacingMergeTree | 11,638,772 | 0.76 | `occ_ts` | 2024-07-06 12:51:46.000 | 2026-02-02 13:00:00.000 | ✅ OK |
| `oracle.loadsurvey_ht` | ReplacingMergeTree | 10,988,617 | 0.577 | `REALTIMECLOCK` | 2026-01-01 00:00:00.000 | 2026-04-04 23:30:00.000 | ✅ OK |
| `oracle.events_daywise_h` | ReplacingMergeTree | 10,905,583 | 0.447 | `EVENT_OCCUR` | 2022-01-01 00:00:00.000 | 2026-04-06 19:51:11.000 | ✅ OK |
| `oracle.mt_meter_monitor` | ReplacingMergeTree | 10,000,152 | 1.716 | `REPLACE_DATE` | 1900-01-01 00:00:00.000 | 2299-12-31 23:00:00.000 | ✅ OK |
| `oracle.smart_meter_validation` | ReplacingMergeTree | 9,501,806 | 0.213 | `INST_DT` | 2024-08-09 17:39:29.000 | 2026-02-28 18:07:42.000 | ✅ OK |
| `oracle.smart_meters_billdata_daily` | ReplacingMergeTree | 8,989,623 | 0.364 | `BILLING_DATE` | 2025-01-01 00:00:00.000 | 2025-06-01 00:00:00.000 | ✅ OK |
| `oracle.lowvoltage_dtr` | ReplacingMergeTree | 8,532,991 | 0.17 | `TS` | 2025-06-01 00:00:00.000 | 2026-04-05 18:00:00.000 | ✅ OK |
| `oracle.cmtdeposite_t` | ReplacingMergeTree | 8,514,653 | 0.371 | `DTPYT` | 1900-01-01 00:00:00.000 | 2026-12-12 00:00:00.000 | ✅ OK |
| `oracle.cmtconsumer_m` | ReplacingMergeTree | 8,514,530 | 1.403 | `SUPP_RELEASE_DATE` | 1900-01-01 00:00:00.000 | 2026-04-06 00:00:00.000 | ✅ OK |
| `smdata.t_bpp_sp` | ReplacingMergeTree | 8,478,523 | 1.821 | `entry_ts` | 2024-03-22 11:31:51.447 | 2026-04-06 15:26:49.000 | ✅ OK |
| `oracle.consumer_mapping` | ReplacingMergeTree | 7,878,077 | 0.767 | `CREATED_DATE` | 2017-01-07 16:28:14.000 | 2026-04-05 07:45:07.000 | ✅ OK |
| `oracle.smart_meters_billdata` | ReplacingMergeTree | 7,604,424 | 1.14 | `BILLING_DATE` | 2024-04-01 00:00:00.000 | 2026-04-05 18:32:35.000 | ✅ OK |
| `oracle.mob_ir_lat_lang` | MergeTree | 7,292,715 | 0.481 | `none` | N/A | N/A | ✅ OK |
| `oracle.master_lat_lang_m` | MergeTree | 7,014,245 | 0.572 | `none` | N/A | N/A | ✅ OK |
| `oracle.mt_cons_mtr_rel` | ReplacingMergeTree | 6,920,000 | 0.391 | `MTROPNRDGDT` | 1900-01-01 00:00:00.000 | 2026-10-25 00:00:00.000 | ✅ OK |
| `oracle.volt_missing_dtr_old` | ReplacingMergeTree | 6,830,177 | 0.127 | `TS` | 2025-06-01 00:00:00.000 | 2025-12-31 08:30:00.000 | ✅ OK |
| `smdata.t_consumerlastcommunication` | ReplacingMergeTree | 6,623,492 | 0.149 | `entry_ts` | 2024-03-22 11:31:50.437 | 2026-04-07 03:59:53.000 | ✅ OK |
| `smdata.t_sat_bpp` | ReplacingMergeTree | 6,599,868 | 0.028 | `logdate` | 2024-10-01 | 2026-03-01 | ✅ OK |
| `smdata.t_nw_dlp` | ReplacingMergeTree | 6,406,494 | 0.305 | `entry_ts` | 2024-07-06 15:09:03.700 | 2026-04-06 15:07:17.000 | ⚠️ Count mismatch (delta 19) |
| `oracle.newconnection_register` | ReplacingMergeTree | 5,492,699 | 2.246 | `REGISTERED_ON` | 1989-10-25 00:00:00.000 | 2026-04-06 11:16:32.000 | ✅ OK |
| `smdata.t_nw_cbpp` | ReplacingMergeTree | 5,037,471 | 0.817 | `entry_ts` | 2025-09-08 14:05:21.000 | 2026-04-06 15:14:11.000 | ⚠️ Count mismatch (delta 27) |
| `smdata.t_nw_dlp_agg` | ReplacingMergeTree | 4,848,754 | 0.185 | `ts` | 2024-07-06 | 2026-02-20 | ✅ OK |
| `smdata.t_bpp_cons` | ReplacingMergeTree | 4,388,042 | 0.519 | `fr_ts` | 2024-02-01 00:00:00.000 | 2025-12-01 00:00:00.000 | ✅ OK |
| `oracle.complaint_details` | ReplacingMergeTree | 3,504,196 | 1.164 | `COMPLAINT_GIVEN_ON` | 1999-02-13 00:52:00.000 | 2026-04-06 12:31:25.000 | ✅ OK |
| `oracle.lowvoltage_dtr_old` | ReplacingMergeTree | 3,339,314 | 0.089 | `TS` | 2025-06-01 00:00:00.000 | 2025-12-31 00:00:00.000 | ✅ OK |
| `smdata.s_dtr_master` | ReplacingMergeTree | 3,132,792 | 0.269 | `entrydatetime` | 2024-06-28 12:33:08.003 | 2026-02-25 16:36:01.223 | ✅ OK |
| `smdata.t_bpp_tp` | ReplacingMergeTree | 3,070,578 | 0.525 | `entry_ts` | 2024-03-22 11:31:50.690 | 2026-04-06 15:12:50.000 | ✅ OK |
| `oracle.events_daywise_hdtr` | ReplacingMergeTree | 2,935,292 | 0.06 | `EVENT_OCCUR` | 2025-04-14 15:35:24.000 | 2026-04-05 23:59:00.000 | ✅ OK |
| `oracle.sm_invoice_quantity` | ReplacingMergeTree | 2,831,483 | 0.053 | `CREATE_DT` | 2026-02-06 21:46:45.000 | 2026-02-06 23:54:46.000 | ✅ OK |
| `oracle.dau_inspection_scs` | MergeTree | 2,740,004 | 0.114 | `CREATE_DATE` | 2024-06-03 16:23:52.000 | 2025-05-17 19:38:14.000 | ✅ OK |
| `smdata.t_nw_datacoverage` | ReplacingMergeTree | 2,570,810 | 0.007 | `ts` | 2024-06-17 | 2025-12-10 | ✅ OK |
| `oracle.ht_events` | ReplacingMergeTree | 2,255,383 | 0.079 | `METER_READING_TIMESTAMP` | 2025-02-27 23:11:39.000 | 2026-03-06 14:46:12.000 | ✅ OK |
| `oracle.adani_sm` | ReplacingMergeTree | 1,880,210 | 0.154 | `DATA_SENT_DT` | 2024-08-22 22:30:04.000 | 2026-04-05 18:21:09.000 | ✅ OK |
| `oracle.gis_survey_11kv` | ReplacingMergeTree | 1,871,454 | 0.221 | `CREATED_DATE` | 2020-06-25 17:45:35.000 | 2026-04-06 15:39:12.000 | ✅ OK |
| `smdata.t_ea_fdr_wise_cnsr_cons_dp` | ReplacingMergeTree | 1,870,132 | 0.023 | `logdate` | 2024-08-01 | 2026-03-05 | ✅ OK |
| `oracle.gis_survey_lt` | ReplacingMergeTree | 1,833,593 | 0.198 | `CREATED_DATE` | 2023-08-04 13:20:56.000 | 2026-04-06 15:21:38.000 | ✅ OK |
| `smdata.t_first_communication` | ReplacingMergeTree | 1,399,255 | 0.017 | `ts` | 2024-01-01 00:00:00.000 | 2026-03-06 13:02:00.000 | ✅ OK |
| `smdata.t_ea_dtr_wise_cnsr_cons_monthly` | ReplacingMergeTree | 1,287,007 | 0.017 | `entry_ts` | None | None | ✅ OK |
| `smdata.m_sat_meters` | ReplacingMergeTree | 1,277,782 | 0.035 | `startdate` | 2024-10-01 | 2026-01-01 | ✅ OK |
| `oracle.ht_meter_status` | ReplacingMergeTree | 1,146,068 | 0.02 | `TIME_STAMP` | 2025-03-06 09:05:09.000 | 2026-03-05 17:30:02.000 | ✅ OK |
| `oracle.mis_fct_mats_rmdcmd` | MergeTree | 1,125,760 | 0.062 | `DT_INSP` | None | None | ✅ OK |
| `smdata.t_nw_bpp` | ReplacingMergeTree | 1,035,704 | 0.177 | `entry_ts` | 2024-07-06 15:08:47.787 | 2026-04-06 14:40:20.000 | ✅ OK |
| `smdata.t_event_sp_unmapped` | ReplacingMergeTree | 847,052 | 0.032 | `entry_ts` | 2025-12-02 12:08:36.000 | 2026-03-06 14:01:19.000 | ✅ OK |
| `oracle.htbpbillprocess_t` | ReplacingMergeTree | 831,098 | 0.118 | `CREATE_DATE` | 2008-01-16 11:06:50.000 | 2026-02-09 16:58:54.000 | ✅ OK |
| `oracle.smart_meters_install_m` | ReplacingMergeTree | 801,314 | 0.227 | `INST_DT` | 2015-06-09 00:00:00.000 | 2026-04-06 00:00:00.000 | ✅ OK |
| `oracle.meter_inst_approval` | ReplacingMergeTree | 787,205 | 0.081 | `INST_DT` | 2024-08-09 17:39:29.000 | 2026-03-06 15:11:35.000 | ✅ OK |
| `oracle.sm_sat_offered_data` | ReplacingMergeTree | 761,402 | 0.013 | `SAT_OFFER_DATE` | 2024-10-29 00:00:00.000 | 2026-03-18 00:00:00.000 | ✅ OK |
| `oracle.smart_meters_bba` | ReplacingMergeTree | 752,312 | 0.164 | `INST_DT` | 2015-06-09 00:00:00.000 | 2025-12-25 00:00:00.000 | ✅ OK |
| `smdata.s_consumer_all` | ReplacingMergeTree | 741,225 | 0.116 | `ServiceDate` | 2024-08-09 17:39:29.887 | 2026-04-05 11:56:43.307 | ✅ OK |
| `smdata.r_consumer_all` | ReplacingMergeTree | 704,101 | 0.11 | `ServiceDate` | 2024-08-09 17:39:29.887 | 2026-03-05 18:43:41.010 | ✅ OK |
| `oracle.sm_vip_consumers` | ReplacingMergeTree | 694,628 | 0.034 | `INST_DT` | 2024-08-09 00:00:00.000 | 2026-03-06 00:00:00.000 | ✅ OK |
| `smdata.t_daywise_cnsr_cnt_summary` | ReplacingMergeTree | 680,897 | 0.005 | `logdate` | 2024-03-09 | 2026-03-05 | ✅ OK |
| `smdata.t_oldmeter_to_sm` | ReplacingMergeTree | 616,438 | 0.309 | `entry_ts` | 2024-08-09 17:39:29.887 | 2026-01-29 19:21:29.370 | ✅ OK |
| `oracle.phase_reversal_events` | MergeTree | 587,091 | 0.017 | `inst_dt` | 2024-10-07 00:00:00.000 | 2025-12-27 00:00:00.000 | ✅ OK |
| `smdata.t_reportfilter_consumer` | ReplacingMergeTree | 580,542 | 0.006 | `logdate` | 2025-12-05 | 2025-12-07 | ✅ OK |
| `oracle.sm_cons_consent` | ReplacingMergeTree | 548,590 | 0.046 | `CREATE_DATE` | 2024-11-28 20:17:33.000 | 2026-03-06 14:44:35.000 | ✅ OK |
| `smdata.r_network` | ReplacingMergeTree | 522,076 | 0.024 | `DTRRating_TblRefID` | 1 | 27 | ✅ OK |
| `oracle.fdr_dtr_energy_tod` | ReplacingMergeTree | 499,008 | 0.022 | `KW_MD_OCCTIME` | 2025-01-01 00:00:00.000 | 2026-03-01 00:00:00.000 | ✅ OK |
| `oracle.smart_meter_status` | ReplacingMergeTree | 491,994 | 0.034 | `MTR_STATUS_DT` | 01-01-2026 | 31-01-2026 | ✅ OK |
| `smdata.s_network` | ReplacingMergeTree | 474,952 | 0.023 | `DTRRating_TblRefID` | 1 | 27 | ✅ OK |
| `oracle.sm_capex_processed` | ReplacingMergeTree | 426,983 | 0.004 | `CREATED_DT` | 2025-07-16 15:43:53.000 | 2025-07-16 15:43:53.000 | ✅ OK |
| `oracle.fdr_meter_status` | ReplacingMergeTree | 413,644 | 0.006 | `TIME_STAMP` | 2025-04-09 03:16:09.000 | 2026-03-05 17:30:31.000 | ✅ OK |
| `oracle.smart_dc_rc_details` | ReplacingMergeTree | 364,067 | 0.042 | `DC_REQUEST_DT` | 1900-01-01 00:00:00.000 | 2026-03-06 12:50:32.000 | ✅ OK |
| `oracle.total_feeder_m` | ReplacingMergeTree | 351,944 | 0.038 | `COMMISIONING_DATE` | 1900-01-01 00:00:00.000 | 2026-03-06 17:06:00.000 | ✅ OK |
| `oracle.sm_opex_processed` | ReplacingMergeTree | 348,738 | 0.004 | `CREATED_DT` | 2025-07-16 15:21:10.000 | 2025-07-16 15:21:10.000 | ✅ OK |
| `oracle.dtr_mapping_m` | ReplacingMergeTree | 343,331 | 0.03 | `CREATE_DATE` | 2010-05-05 00:00:00.000 | 2026-04-06 13:28:00.000 | ✅ OK |
| `oracle.inspection_scs` | MergeTree | 339,895 | 0.037 | `INSPECTION_DT` | 1900-01-01 00:00:00.000 | 2026-02-27 00:00:00.000 | ✅ OK |
| `oracle.overload_dtr` | ReplacingMergeTree | 326,258 | 0.011 | `TS` | 2025-06-01 00:00:00.000 | 2026-04-05 18:00:00.000 | ⚠️ Count mismatch (delta 1,794) |
| `oracle.dtr_cat_scs_cl` | MergeTree | 323,014 | 0.022 | `DTR_STRUC_CODE` | 0022402324 | 2230120102 | ✅ OK |
| `oracle.smart_meters_ip` | ReplacingMergeTree | 303,602 | 0.037 | `ENTRY_TS` | 2025-02-21 18:04:31.000 | 2025-10-23 23:47:40.000 | ✅ OK |
| `smdata.t_sla_dp` | ReplacingMergeTree | 278,306 | 0.005 | `logdate` | 2024-08-01 | 2026-03-02 | ✅ OK |
| `smdata.t_ea_fdr_wise_dt_ht_cons_dp` | ReplacingMergeTree | 276,986 | 0.004 | `logdate` | 2024-10-28 | 2026-03-05 | ✅ OK |
| `smdata.t_reportgeneration` | ReplacingMergeTree | 267,056 | 0.024 | `EntryDateTime` | 2024-02-10 17:34:31.617 | 2026-03-06 15:17:31.657 | ✅ OK |
| `oracle.volt_missing_lt` | ReplacingMergeTree | 260,935 | 0.005 | `TS` | 2025-06-01 00:00:00.000 | 2026-04-04 23:00:00.000 | ✅ OK |
| `oracle.agl_free_master` | MergeTree | 257,451 | 0.04 | `SUPP_RELEASE_DATE` | 1900-01-01 00:00:00.000 | 2026-01-30 00:00:00.000 | ✅ OK |
| `oracle.smtr_bill_status` | ReplacingMergeTree | 256,834 | 0.017 | `SUPP_RELEASE_DATE` | 1900-01-01 00:00:00.000 | 2025-02-01 00:00:00.000 | ✅ OK |
| `oracle.gis_ltckt_map` | ReplacingMergeTree | 253,338 | 0.037 | `CREATE_DATE` | 2023-08-04 12:25:57.000 | 2026-04-06 14:51:09.000 | ✅ OK |
| `smdata.t_nw_lastcommunication` | ReplacingMergeTree | 231,062 | 0.004 | `ts` | 2024-11-25 16:00:00.000 | 2026-03-06 13:42:53.000 | ✅ OK |
| `oracle.mats_insp_services_list` | MergeTree | 218,696 | 0.004 | `CREATED_DT` | 2025-08-06 12:38:43.000 | 2026-02-04 10:19:47.000 | ✅ OK |
| `oracle.feederwise_ea` | MergeTree | 210,855 | 0.004 | `MONTH_OF` | APR-2025 | SEP-2025 | ✅ OK |
| `oracle.gis_survey_33kv` | ReplacingMergeTree | 199,717 | 0.018 | `CREATED_DATE` | 2020-06-10 18:38:02.000 | 2026-03-31 16:54:25.000 | ✅ OK |
| `oracle.dtr_saidisaifi_allscs` | ReplacingMergeTree | 197,414 | 0.002 | `CREATE_DATE` | 2025-07-10 11:36:51.000 | 2026-04-01 00:00:15.000 | ✅ OK |
| `oracle.tcmcomplaint_details` | ReplacingMergeTree | 178,916 | 0.027 | `REG_DATE` | 2017-04-12 00:00:00.000 | 2026-02-07 11:57:03.000 | ✅ OK |
| `oracle.redings_amr` | MergeTree | 163,256 | 0.031 | `PRST_RDG_DATE` | 2022-06-01 00:00:00.000 | 2026-04-01 00:00:00.000 | ✅ OK |
| `oracle.volt_missing_lt_old` | ReplacingMergeTree | 146,383 | 0.006 | `TS` | 2025-06-01 00:00:00.000 | 2025-12-30 23:30:00.000 | ✅ OK |
| `oracle.dtr_remarks_entries` | MergeTree | 144,712 | 0.001 | `CREATED_DATE` | 2025-10-07 15:47:13.000 | 2026-04-06 02:00:12.000 | ✅ OK |
| `oracle.overload_dtr_old` | ReplacingMergeTree | 142,234 | 0.006 | `TS` | 2025-06-01 00:00:00.000 | 2025-12-31 23:30:00.000 | ✅ OK |
| `oracle.saidi_saifi_smartscs_daywise` | MergeTree | 113,002 | 0.003 | `EVENT_OCCUR` | 2025-04-01 00:00:00.000 | 2026-02-28 00:00:00.000 | ⚠️ Count mismatch (delta 9,520) |
| `oracle.dtr_saidissaifi_daywise` | ReplacingMergeTree | 112,760 | 0.002 | `EVENT_OCCUR` | 2025-04-01 00:00:00.000 | 2026-02-28 00:00:00.000 | ✅ OK |
| `oracle.saidi_saifi_daywise11kv` | ReplacingMergeTree | 112,209 | 0.003 | `DATEOF` | 2025-04-01 00:00:00.000 | 2026-02-28 00:00:00.000 | ✅ OK |
| `smdata.t_nw_bpp_cons` | ReplacingMergeTree | 110,112 | 0.016 | `fr_ts` | 2024-08-01 00:00:00.000 | 2026-01-01 00:00:00.000 | ✅ OK |
| `smdata.t_job_error` | ReplacingMergeTree | 109,551 | 0.005 | `entrydt` | 2024-07-06 14:43:20.597 | 2026-02-16 17:35:39.167 | ✅ OK |
| `oracle.mob_lc_request_m` | MergeTree | 103,989 | 0.019 | `REQ_DATE` | 2023-10-20 11:18:56.000 | 2026-04-06 10:38:20.000 | ✅ OK |
| `smdata.t_nw_first_communication` | ReplacingMergeTree | 102,880 | 0.002 | `ts` | 2024-06-17 16:33:40.000 | 2026-03-06 00:00:00.000 | ✅ OK |
| `oracle.smart_sse_survey` | ReplacingMergeTree | 97,223 | 0.008 | `CREATE_DT` | 2024-05-07 16:54:23.000 | 2025-07-17 02:00:19.000 | ✅ OK |
| `oracle.sm_dtr_survey_details` | ReplacingMergeTree | 96,823 | 0.02 | `SURVEY_DT` | 2024-05-04 09:52:49.000 | 2026-03-06 14:13:11.000 | ✅ OK |
| `oracle.fdr_dtr_energy` | ReplacingMergeTree | 93,370 | 0.006 | `KW_MD_OCCTIME` | 2024-01-01 00:00:00.000 | 2026-03-01 00:00:00.000 | ✅ OK |
| `oracle.feeders_low_voltage` | MergeTree | 88,606 | 0.001 | `RTC` | 2025-07-01 00:00:00.000 | 2026-02-28 00:00:00.000 | ✅ OK |
| `oracle.amisp_sm_requests` | ReplacingMergeTree | 88,490 | 0.003 | `SENT_DT` | 2024-11-08 00:00:00.000 | 2026-04-06 00:00:00.000 | ✅ OK |
| `smdata.t_nw_lod_mangmt` | ReplacingMergeTree | 84,106 | 0.001 | `entry_ts` | 2025-11-19 23:16:34.270 | 2026-02-12 16:55:10.580 | ✅ OK |
| `volt_missing_dtr_N` | MergeTree | 82,920 | 0.001 | `TS` | 2025-12-26 00:00:00 | 2025-12-26 23:30:00 | ✅ OK |
| `oracle.section_profiling` | ReplacingMergeTree | 82,589 | 0.002 | `EVENT_DT` | 2025-07-01 00:00:00.000 | 2026-02-28 00:00:00.000 | ✅ OK |
| `oracle.section_profilingN` | ReplacingMergeTree | 82,589 | 0.002 | `EVENT_DT` | 2025-07-01 00:00:00.000 | 2026-02-28 00:00:00.000 | ✅ OK |
| `smdata.t_ondemand_nameplate` | ReplacingMergeTree | 81,761 | 0.002 | `entry_ts` | 2024-12-18 18:16:40.673 | 2026-02-28 11:31:39.333 | ✅ OK |
| `oracle.cmtuser_office_rel_t` | ReplacingMergeTree | 66,174 | 0.001 | `CREATE_DATE` | 2009-04-04 15:29:29.000 | 2026-02-25 16:11:58.000 | ✅ OK |
| `smdata.t_ea_fdr_wise_cnsr_cons_monthly` | ReplacingMergeTree | 61,230 | 0.001 | `entry_ts` | 2024-10-09 22:29:11.290 | 2026-03-06 06:00:35.880 | ✅ OK |
| `oracle.fdr_dtr_newcharge_raw` | ReplacingMergeTree | 60,746 | 0.006 | `NEW_MTR_INSTALLATION_DATETIME` | 2024-07-23 16:13:52.000 | 2026-03-06 14:38:59.000 | ✅ OK |
| `oracle.sm_complaint_request` | ReplacingMergeTree | 57,653 | 0.005 | `COMPLAINT_DATE` | 2021-07-02 00:00:00.000 | 2026-03-06 12:01:39.000 | ✅ OK |
| `oracle.interruptions_33kvdaywise` | ReplacingMergeTree | 45,485 | 0.0 | `EVENT_DT` | 2025-04-01 00:00:00.000 | 2026-02-28 00:00:00.000 | ✅ OK |
| `oracle.smart_oth_relay_operations` | ReplacingMergeTree | 45,104 | 0.002 | `REQ_DT` | 2025-09-24 13:09:40.000 | 2026-01-08 12:56:30.000 | ✅ OK |
| `oracle.fdr_dtr_newcharge` | ReplacingMergeTree | 40,310 | 0.006 | `NEW_MTR_INSTALLATION_DATETIME` | 2024-07-06 13:32:18.000 | 2026-04-04 19:03:29.000 | ✅ OK |
| `oracle.sm_stl_outlier_scs` | ReplacingMergeTree | 37,742 | 0.001 | `UPDATED_DATE` | 2025-11-20 19:20:03.000 | 2026-03-06 07:07:37.000 | ✅ OK |
| `oracle.dtr_remarks_entries_old` | ReplacingMergeTree | 35,876 | 0.0 | `CREATED_DATE` | 2025-10-07 15:47:13.000 | 2025-12-31 08:51:20.000 | ✅ OK |
| `oracle.cmtarea_m` | ReplacingMergeTree | 35,697 | 0.001 | `CREATE_DATE` | 2002-04-15 00:00:00.000 | 2026-04-04 19:44:55.000 | ✅ OK |
| `smdata.t_dtr_mi` | ReplacingMergeTree | 29,069 | 0.012 | `entry_ts` | 2024-11-07 17:18:00.110 | 2026-01-29 19:11:15.370 | ✅ OK |
| `smdata.t_cnsr_nsc` | ReplacingMergeTree | 19,522 | 0.006 | `entry_ts` | 2024-12-11 13:29:03.197 | 2026-01-29 18:59:19.633 | ✅ OK |
| `oracle.feeder_technical_losses` | ReplacingMergeTree | 18,459 | 0.002 | `MONTH_YEAR` | 2025-08-01 00:00:00.000 | 2026-01-01 00:00:00.000 | ✅ OK |
| `smdata.s_feeder_master` | ReplacingMergeTree | 17,260 | 0.001 | `entrydatetime` | 2024-07-05 18:38:50.833 | 2026-02-24 18:00:03.376 | ✅ OK |
| `oracle.ht_energy_tod` | ReplacingMergeTree | 16,560 | 0.001 | `KW_MD_OCCTIME` | 2025-01-01 00:00:00.000 | 2025-05-01 00:00:00.000 | ✅ OK |
| `oracle.meterid_changes_track` | ReplacingMergeTree | 15,926 | 0.0 | `CHANGE_DATE` | None | None | ✅ OK |
| `smdata.t_event_tp_unmapped` | ReplacingMergeTree | 13,068 | 0.001 | `entry_ts` | 2025-12-02 18:05:20.000 | 2026-03-06 13:43:08.000 | ✅ OK |
| `oracle.emrt_ptr_history` | ReplacingMergeTree | 11,982 | 0.001 | `INSP_DT` | 1900-01-01 00:00:00.000 | 2026-03-30 00:00:00.000 | ✅ OK |
| `smdata.t_ea_fdr_wise_dt_ht_cons_monthly` | ReplacingMergeTree | 10,167 | 0.0 | `entry_ts` | None | None | ✅ OK |
| `oracle.cm_complaint` | MergeTree | 10,000 | 0.002 | `COMPLAINT_REG_DT` | 2022-04-01 00:00:19.000 | 2022-04-07 19:05:23.000 | ✅ OK |
| `oracle.cmtfeeder_m` | MergeTree | 8,283 | 0.0 | `CREATE_DATE` | 2007-10-22 13:24:34.000 | 2026-02-28 18:06:00.000 | ✅ OK |
| `oracle.feeder_fld_m` | ReplacingMergeTree | 8,277 | 0.001 | `UPDATE_DATE` | 2010-06-30 12:28:24.000 | 2025-12-17 14:06:42.000 | ✅ OK |
| `oracle.gis_epccb_users` | ReplacingMergeTree | 8,098 | 0.0 | `CREATED_DATE` | 2009-02-01 14:29:20.000 | 2026-04-02 11:59:26.000 | ✅ OK |
| `oracle.htcmtconsumer_m` | ReplacingMergeTree | 7,415 | 0.002 | `AGREEMENT_DATE` | 1951-09-09 00:00:00.000 | 2026-03-30 20:22:35.000 | ✅ OK |
| `oracle.htconsumer_m` | MergeTree | 7,335 | 0.001 | `RDG_DATE` | 2007-08-22 00:00:00.000 | 2026-03-31 17:19:16.000 | ✅ OK |
| `oracle.sm_abnormal_low` | ReplacingMergeTree | 6,265 | 0.0 | `INST_DT` | 2023-10-28 00:00:00.000 | 2025-06-25 00:00:00.000 | ✅ OK |
| `oracle.mobno_validity` | ReplacingMergeTree | 5,848 | 0.0 | `CREATE_DT` | 2024-10-31 11:41:10.000 | 2026-03-04 17:42:59.000 | ✅ OK |
| `smdata.t_smtosm_cnsr` | ReplacingMergeTree | 5,763 | 0.003 | `entry_ts` | 2024-09-27 00:00:00.000 | 2026-02-03 19:05:01.070 | ✅ OK |
| `oracle.htconsumer_m_cellabs` | MergeTree | 5,399 | 0.001 | `RDG_DATE` | 2018-05-01 10:42:54.000 | 2026-01-30 14:21:38.000 | ✅ OK |
| `oracle.htscs_mapping` | ReplacingMergeTree | 5,290 | 0.0 | `CREATED_DATE` | 2017-01-21 07:27:08.000 | 2026-04-05 03:01:27.000 | ✅ OK |
| `smdata.t_fdr_bpp_collection` | ReplacingMergeTree | 5,249 | 0.0 | `entry_ts` | 2025-11-19 18:19:15.093 | 2026-02-19 15:48:03.750 | ✅ OK |
| `oracle.smart_dtr_ea` | MergeTree | 5,061 | 0.0 | `TS` | 2025-06-01 00:00:00.000 | 2026-04-05 00:00:00.000 | ✅ OK |
| `oracle.sm_api_request_cancel` | ReplacingMergeTree | 4,968 | 0.0 | `REQUEST_DATETIME` | 2025-10-18 18:45:45.000 | 2025-10-28 17:35:33.000 | ✅ OK |
| `oracle.gis_feeder_master` | ReplacingMergeTree | 4,720 | 0.0 | `UPDATED_DATE` | 2024-03-15 13:48:29.000 | 2026-04-05 15:09:17.000 | ✅ OK |
| `oracle.feeder_master` | MergeTree | 4,714 | 0.0 | `NO_DTRS` | 0 | 487 | ✅ OK |
| `oracle.gis_11kvfdr_map` | ReplacingMergeTree | 4,601 | 0.001 | `ASSIGN_DT` | 2020-06-26 22:07:02.000 | 2026-04-04 13:11:51.000 | ✅ OK |
| `oracle.abstract_for_ltscs_report` | MergeTree | 4,365 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.dedicated_dtr_report` | MergeTree | 4,058 | 0.0 | `TOT_DTR` | 0 | 0 | ✅ OK |
| `oracle.abstract_for_smart_scs` | MergeTree | 4,005 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `smdata.t_sat_dp` | ReplacingMergeTree | 3,637 | 0.0 | `logdate` | 2025-07-01 | 2025-12-29 | ✅ OK |
| `oracle.sm_ht_analytics_new` | MergeTree | 3,485 | 0.001 | `INST_DT` | 2025-02-11 00:00:00.000 | 2025-12-31 00:00:00.000 | ✅ OK |
| `oracle.invoice_test_update` | ReplacingMergeTree | 3,474 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.dtr_asset_information` | ReplacingMergeTree | 3,195 | 0.0 | `COMMISSIONING_DATE` | 2018-06-05 00:00:00.000 | 2025-08-14 00:00:00.000 | ✅ OK |
| `oracle.feeder_details_33kv` | MergeTree | 2,305 | 0.0 | `UPDATED_DATE` | 2017-10-24 11:03:39.000 | 2026-03-18 12:33:58.000 | ✅ OK |
| `smdata.t_nw_event_unmapped` | ReplacingMergeTree | 2,000 | 0.0 | `entry_ts` | 2025-12-02 18:45:26.000 | 2026-03-06 13:19:56.000 | ✅ OK |
| `oracle.ht_energy` | ReplacingMergeTree | 1,978 | 0.0 | `KW_MD_OCCTIME` | 2025-03-01 00:30:00.000 | 2025-05-01 00:00:00.000 | ✅ OK |
| `oracle.sap_ptr_master` | MergeTree | 1,465 | 0.0 | `CREATE_DT` | 2025-01-21 13:12:47.000 | 2025-01-21 13:12:47.000 | ✅ OK |
| `oracle.holiday_master` | ReplacingMergeTree | 1,086 | 0.0 | `FROM_DATE` | 2013-01-06 00:00:00.000 | 2026-12-27 00:00:00.000 | ✅ OK |
| `smdata.t_lastcommunication_summary` | ReplacingMergeTree | 1,071 | 0.0 | `Entry_ts` | 2025-03-12 23:45:04.537 | 2026-03-05 23:55:06.727 | ✅ OK |
| `oracle.substation_m` | ReplacingMergeTree | 1,020 | 0.0 | `UPDATE_DATE` | 2010-12-13 09:30:34.000 | 2020-06-20 19:39:42.000 | ✅ OK |
| `oracle.ht_monthly_billing` | ReplacingMergeTree | 1,003 | 0.0 | `INSTALLATION_DATE` | 2025-02-20 00:00:00.000 | 2025-10-07 00:00:00.000 | ✅ OK |
| `smdata.r_opex_sla_penalty` | ReplacingMergeTree | 954 | 0.0 | `sla_month_year` | 2025-04-01 | 2026-01-01 | ✅ OK |
| `oracle.eht_feeder_data` | MergeTree | 683 | 0.0 | `CHARGED_DATE` | 01-03-1989 | 31-12-2025 | ✅ OK |
| `oracle.gis_ehtss_fld_mapping` | ReplacingMergeTree | 675 | 0.0 | `COMPLETED_DATE` | 2024-05-22 18:20:56.000 | 2026-02-21 16:38:42.000 | ✅ OK |
| `oracle.sm_ht_nscreq` | ReplacingMergeTree | 506 | 0.0 | `REQUEST_DATE` | None | None | ✅ OK |
| `oracle.emrt_ptr_complaints` | MergeTree | 456 | 0.0 | `COMP_DT` | 01-02-2025 | 31-10-2025 | ✅ OK |
| `smdata.R_Organisation` | ReplacingMergeTree | 341 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `smdata.r_organisation` | ReplacingMergeTree | 341 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `smdata.s_organisation` | ReplacingMergeTree | 341 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.epccb_oh` | ReplacingMergeTree | 340 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.office_master` | MergeTree | 340 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.sm_billing_status_t` | ReplacingMergeTree | 339 | 0.0 | `TIME_ID` | 2026-03-06 13:00:01.000 | 2026-03-06 13:51:00.000 | ✅ OK |
| `oracle.sm_manual_complaint` | ReplacingMergeTree | 332 | 0.0 | `COMPLAINT_DATE` | None | None | ✅ OK |
| `oracle.smart_feeder_ea` | MergeTree | 309 | 0.0 | `TS` | 2025-06-01 00:00:00.000 | 2026-04-05 00:00:00.000 | ✅ OK |
| `oracle.feeder_technical_losses_daywise` | ReplacingMergeTree | 250 | 0.0 | `DAYOF` | 2025-06-06 00:00:00.000 | 2026-04-05 00:00:00.000 | ✅ OK |
| `oracle.complaint_nature` | ReplacingMergeTree | 181 | 0.0 | `CREATE_DATE` | 2002-10-04 16:22:41.000 | 2026-02-10 18:34:52.000 | ✅ OK |
| `oracle.activity_status_m` | ReplacingMergeTree | 178 | 0.0 | `CREATE_DATE` | 2013-12-26 17:54:00.000 | 2025-12-22 12:56:41.000 | ✅ OK |
| `oracle.sm_installers` | ReplacingMergeTree | 172 | 0.0 | `CREATED_DT` | None | None | ✅ OK |
| `oracle.htcmttypeofsupply_m` | ReplacingMergeTree | 166 | 0.0 | `CREATE_DATE` | 2002-11-28 00:00:00.000 | 2024-08-23 13:21:26.000 | ✅ OK |
| `oracle.ht_scs_element_tech` | MergeTree | 150 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.transformer_failure_details` | MergeTree | 150 | 0.0 | `FAILURE_DATE` | 01/02/2020 19:19:25 | 31/03/2021 17:42:53 | ✅ OK |
| `oracle.cmtcategory_m` | ReplacingMergeTree | 146 | 0.0 | `CREATE_DATE` | 2003-01-07 00:00:00.000 | 2021-04-01 11:32:36.000 | ✅ OK |
| `oracle.sm_billstop_requests` | ReplacingMergeTree | 112 | 0.0 | `BS_REQUEST_DT` | 2015-11-13 00:00:00.000 | 2025-03-26 14:55:44.000 | ✅ OK |
| `oracle.ibot_event_codes` | ReplacingMergeTree | 67 | 0.0 | `CREATE_DT` | 2024-05-18 11:13:00.000 | 2025-09-22 16:46:08.000 | ✅ OK |
| `oracle.sm_sat_offered_mth` | ReplacingMergeTree | 60 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.sm_sla_penalty` | ReplacingMergeTree | 55 | 0.0 | `CREATE_DT` | 1970-01-01 00:00:00.000 | 2026-01-20 10:44:25.000 | ✅ OK |
| `oracle.nctcategory_m` | ReplacingMergeTree | 41 | 0.0 | `CREATE_DATE` | 2006-09-30 00:00:00.000 | 2022-04-01 00:00:00.000 | ✅ OK |
| `oracle.sm_invoice_master` | ReplacingMergeTree | 39 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.critical_events` | MergeTree | 37 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.sm_invoice_processed` | ReplacingMergeTree | 33 | 0.0 | `INVOICE_DT` | 1970-01-04 00:00:00.000 | 2026-02-17 00:00:00.000 | ✅ OK |
| `oracle.sm_stl_off_rcdc` | ReplacingMergeTree | 30 | 0.0 | `CREATE_DT` | 2025-11-20 18:53:24.000 | 2025-11-20 18:53:24.000 | ✅ OK |
| `oracle.smart_meters_seals` | ReplacingMergeTree | 28 | 0.0 | `METER_SNO_ALLOT_DT` | - | 9/5/2024 | ✅ OK |
| `oracle.sm_rejection_remarks` | ReplacingMergeTree | 25 | 0.0 | `CREATE_DT` | 2025-06-24 12:41:38.000 | 2025-06-24 12:41:38.000 | ✅ OK |
| `oracle.sm_request_master` | ReplacingMergeTree | 25 | 0.0 | `CREATE_DATE` | 2025-06-24 12:41:38.000 | 2025-06-24 12:41:38.000 | ✅ OK |
| `oracle.ltmtrstatus_m` | ReplacingMergeTree | 21 | 0.0 | `CREATE_DATE` | 2003-01-08 00:00:00.000 | 2025-02-15 00:00:00.000 | ✅ OK |
| `oracle.sm_master_datapush` | ReplacingMergeTree | 18 | 0.0 | `CREATE_DT` | 2025-06-04 16:47:40.000 | 2025-06-04 16:48:32.000 | ✅ OK |
| `oracle.complaint_type` | ReplacingMergeTree | 16 | 0.0 | `CREATE_DATE` | 2002-09-29 11:13:34.000 | 2017-09-14 12:24:38.000 | ✅ OK |
| `oracle.sm_sla_penalty_master` | ReplacingMergeTree | 13 | 0.0 | `CREATE_DT` | 2025-12-24 15:34:11.000 | 2025-12-24 15:34:11.000 | ✅ OK |
| `oracle.sm_meter_unit_rate` | ReplacingMergeTree | 12 | 0.0 | `CREATED_DT` | None | None | ✅ OK |
| `oracle.cmtofficetype_m` | ReplacingMergeTree | 9 | 0.0 | `CREATE_DATE` | 2002-04-15 00:00:00.000 | 2013-12-04 10:07:44.000 | ✅ OK |
| `oracle.sm_utility_req_rej` | ReplacingMergeTree | 9 | 0.0 | `REJ_DATE` | 2025-07-02 00:00:00.000 | 2025-07-18 00:00:00.000 | ✅ OK |
| `oracle.sm_xlpe_cabletypes` | ReplacingMergeTree | 7 | 0.0 | `CREATE_DATE` | 2025-01-02 11:59:53.000 | 2025-01-02 12:02:03.000 | ✅ OK |
| `smdata.m_rawdata` | ReplacingMergeTree | 6 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `smdata.m_report_column_master` | ReplacingMergeTree | 3 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `dashboard_navigation_settings` | MergeTree | 1 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `oracle.fdr_dtr_msn_chng` | ReplacingMergeTree | 0 | 0.0 | `NEW_MTR_INSTALLATION_DATETIME` | N/A | N/A | ⚠️ Empty Table |
| `oracle.invoice_test` | MergeTree | 0 | 0.0 | `BILL_MONTH` | N/A | N/A | ⚠️ Empty Table |
| `oracle.sm_dtr_materials_utilised` | ReplacingMergeTree | 0 | 0.0 | `UPDATE_DT` | N/A | N/A | ⚠️ Empty Table |
| `smdata.dtr_loads_t_inpcmview` | MergeTree | 0 | 0.0 | `ts` | N/A | N/A | ⚠️ Empty Table |
| `smdata.r_consumermeterlot_details` | ReplacingMergeTree | 0 | 0.0 | `MeterLatestCommDate` | N/A | N/A | ⚠️ Empty Table |
| `smdata.sm_invoice_master` | MergeTree | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `smdata.t_error_data` | MergeTree | 0 | 0.0 | `entrydatetime` | N/A | N/A | ⚠️ Empty Table |
| `smdata.t_ht_monthlyconsumption` | ReplacingMergeTree | 0 | 0.0 | `entry_ts` | N/A | N/A | ⚠️ Empty Table |
| `smdata.t_nameplate` | ReplacingMergeTree | 0 | 0.0 | `entry_ts` | N/A | N/A | ⚠️ Empty Table |
| `smdata.t_nw_nameplate` | ReplacingMergeTree | 0 | 0.0 | `entry_ts` | N/A | N/A | ⚠️ Empty Table |
| `smdata.t_nw_ondemand_nameplate` | ReplacingMergeTree | 0 | 0.0 | `entry_ts` | N/A | N/A | ⚠️ Empty Table |
| `smdata.t_nw_outage_report` | ReplacingMergeTree | 0 | 0.0 | `entry_time` | N/A | N/A | ⚠️ Empty Table |
| `smdata.t_sla_bpp` | ReplacingMergeTree | 0 | 0.0 | `entry_ts` | N/A | N/A | ⚠️ Empty Table |

## Database: `epdatabank2`

- Tables scanned: **26** | ✅ OK: 25 | ⚠️ Empty: 1 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `smdata.t_blp_sp` | ReplacingMergeTree | 7,474,040,804 | 212.599 | `entry_ts` | 1900-01-01 00:00:00.997 | 2299-12-31 23:30:02.610 | ✅ OK |
| `smdata.t_ip_sp` | ReplacingMergeTree | 1,675,783,757 | 101.726 | `entry_ts` | 1900-01-01 00:00:01.027 | 2299-12-31 23:00:00.000 | ✅ OK |
| `smdata.t_alarm_outage` | ReplacingMergeTree | 934,438,185 | 29.697 | `entry_ts` | 1900-01-01 00:02:34.357 | 2299-12-31 23:00:00.000 | ✅ OK |
| `smdata.t_blp_tp` | ReplacingMergeTree | 866,427,409 | 35.259 | `entry_ts` | 1900-01-01 00:00:07.827 | 2299-12-31 23:54:22.747 | ✅ OK |
| `smdata.t_event_sp` | ReplacingMergeTree | 793,506,343 | 16.826 | `entry_ts` | 1900-01-01 00:00:00.000 | 2299-12-31 23:00:42.160 | ✅ OK |
| `smdata.t_alarm` | ReplacingMergeTree | 327,402,154 | 8.928 | `entry_ts` | 1900-01-01 00:02:34.357 | 2026-04-03 23:58:17.000 | ✅ OK |
| `smdata.t_event_sp_snapshot` | ReplacingMergeTree | 322,147,861 | 8.393 | `occ_ts` | 2024-08-14 18:01:36.000 | 2025-10-08 18:27:38.000 | ✅ OK |
| `smdata.t_ip_tp` | ReplacingMergeTree | 241,002,771 | 20.703 | `entry_ts` | 1900-01-01 00:00:01.027 | 2299-12-31 23:00:00.000 | ✅ OK |
| `smdata.t_dlp` | ReplacingMergeTree | 159,622,749 | 5.775 | `entry_ts` | 1900-01-01 00:00:00.000 | 2299-12-31 23:54:28.720 | ✅ OK |
| `smdata.t_nw_blp` | ReplacingMergeTree | 154,442,509 | 7.429 | `entry_ts` | 1900-01-01 00:02:34.357 | 2299-12-31 23:00:07.040 | ✅ OK |
| `smdata.t_event_tp` | ReplacingMergeTree | 128,764,332 | 5.259 | `entry_ts` | 1900-01-01 00:00:00.000 | 2299-12-31 23:00:00.000 | ✅ OK |
| `smdata.t_nw_alarm` | ReplacingMergeTree | 56,229,100 | 1.418 | `entry_ts` | 1900-01-01 00:02:34.357 | 2026-04-03 23:58:17.000 | ✅ OK |
| `smdata.t_nw_ip` | ReplacingMergeTree | 46,777,824 | 4.823 | `entry_ts` | 1900-01-01 00:00:07.827 | 2299-12-31 23:00:00.000 | ✅ OK |
| `smdata.t_event_tp_snapshot` | ReplacingMergeTree | 44,615,086 | 2.561 | `occ_ts` | 2024-09-14 14:27:46.000 | 2025-10-09 00:44:00.000 | ✅ OK |
| `smdata.t_nw_alarm_outage` | ReplacingMergeTree | 27,096,811 | 0.862 | `entry_ts` | 1900-01-01 00:02:34.357 | 2299-12-31 23:00:00.000 | ⚠️ Count mismatch (delta 1) |
| `smdata.t_nw_event` | ReplacingMergeTree | 22,727,095 | 1.035 | `entry_ts` | 1900-01-01 00:00:00.000 | 2299-12-31 23:32:04.053 | ✅ OK |
| `smdata.t_nw_dlp` | ReplacingMergeTree | 5,832,667 | 0.241 | `entry_ts` | 2025-01-01 00:03:52.850 | 2026-04-03 23:51:57.000 | ✅ OK |
| `smdata.t_nw_event_snapshot` | ReplacingMergeTree | 5,721,566 | 0.371 | `occ_ts` | 2024-08-17 22:40:14.000 | 2025-10-08 11:43:00.000 | ✅ OK |
| `smdata.t_cbpp_sp` | ReplacingMergeTree | 4,931,123 | 0.609 | `entry_ts` | 2025-09-08 14:05:24.000 | 2025-09-19 00:39:03.000 | ✅ OK |
| `smdata.t_bpp_sp` | ReplacingMergeTree | 4,573,955 | 0.998 | `entry_ts` | 1900-01-01 00:00:00.000 | 2299-12-31 23:00:00.000 | ✅ OK |
| `smdata.t_cbpp_tp` | ReplacingMergeTree | 1,902,412 | 0.272 | `entry_ts` | 2025-09-08 14:05:20.000 | 2025-10-08 17:19:13.000 | ✅ OK |
| `smdata.t_nw_bpp` | ReplacingMergeTree | 816,511 | 0.129 | `entry_ts` | 2025-01-01 00:03:48.627 | 2026-04-03 23:36:46.000 | ✅ OK |
| `smdata.t_bpp_tp` | ReplacingMergeTree | 594,057 | 0.14 | `entry_ts` | 1900-01-01 00:00:00.720 | 2299-12-31 23:00:00.000 | ✅ OK |
| `smdata.t_nw_cbpp` | ReplacingMergeTree | 437,993 | 0.065 | `entry_ts` | 2025-09-08 14:05:21.000 | 2025-10-08 17:20:01.000 | ✅ OK |
| `oracle.htconsumer_m_cellabs` | MergeTree | 5,429 | 0.001 | `RDG_DATE` | 2018-05-01 10:42:54.000 | 2026-03-31 13:52:09.000 | ✅ OK |
| `smdata.t_error_data` | MergeTree | 0 | 0.0 | `entrydatetime` | N/A | N/A | ⚠️ Empty Table |

## Database: `eplogs`

- Tables scanned: **10** | ✅ OK: 5 | ⚠️ Empty: 5 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `otel_logs` | MergeTree | 9,449,668 | 0.1 | `Timestamp` | 2026-03-07 00:00:00.126899200 | 2026-04-06 10:16:17.888249856 | ✅ OK |
| `hyperdx_sessions` | MergeTree | 75,504 | 0.118 | `Timestamp` | 2026-03-07 11:37:04.780999936 | 2026-04-06 10:13:33.294000128 | ✅ OK |
| `otel_traces` | MergeTree | 50,828 | 0.003 | `Timestamp` | 2026-03-07 11:36:59.446799902 | 2026-04-06 10:13:33.298000000 | ✅ OK |
| `otel_traces_trace_id_ts` | MergeTree | 33,412 | 0.001 | `Start` | 2026-03-07 11:36:59 | 2026-04-06 10:13:33 | ✅ OK |
| `otel_traces_trace_id_ts_mv` | MaterializedView | 33,412 | 0.0 | `Start` | 2026-03-07 11:36:59.000000000 | 2026-04-06 10:13:33.000000000 | ✅ OK |
| `otel_metrics_exponential_histogram` | MergeTree | 0 | 0.0 | `StartTimeUnix` | N/A | N/A | ⚠️ Empty Table |
| `otel_metrics_gauge` | MergeTree | 0 | 0.0 | `StartTimeUnix` | N/A | N/A | ⚠️ Empty Table |
| `otel_metrics_histogram` | MergeTree | 0 | 0.0 | `StartTimeUnix` | N/A | N/A | ⚠️ Empty Table |
| `otel_metrics_sum` | MergeTree | 0 | 0.0 | `StartTimeUnix` | N/A | N/A | ⚠️ Empty Table |
| `otel_metrics_summary` | MergeTree | 0 | 0.0 | `StartTimeUnix` | N/A | N/A | ⚠️ Empty Table |

## Database: `epreports`

- Tables scanned: **15** | ✅ OK: 15 | ⚠️ Empty: 0 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `oracle.t_ip_sp_data` | MergeTree | 2,516,416,486 | 204.501 | `entry_ts` | 2024-08-12 14:00:09.857 | 2026-04-06 10:47:15.227 | ✅ OK |
| `oracle.t_ip_tp_data` | MergeTree | 376,276,551 | 40.194 | `entry_ts` | 2024-09-27 11:00:31.383 | 2026-04-06 11:12:34.000 | ✅ OK |
| `oracle.t_nw_ip_dtr_data` | MergeTree | 81,735,399 | 13.407 | `entry_ts` | 2024-11-08 18:02:00.990 | 2026-04-06 10:44:18.000 | ⚠️ Count mismatch (delta 14,018,793) |
| `oracle.street_lights_scs_outliers` | MergeTree | 16,926,999 | 0.326 | `ts_dd` | 2024-08-15 | 2026-04-05 | ✅ OK |
| `oracle.daily_consumption` | MergeTree | 11,551,398 | 3.943 | `inst_dt` | 2024-08-09 00:00:00 | 2026-04-06 00:00:00 | ✅ OK |
| `oracle.t_nw_ip_fdr_data` | MergeTree | 4,924,263 | 0.757 | `entry_ts` | 2024-07-08 17:16:58.663 | 2026-04-06 10:40:48.000 | ✅ OK |
| `oracle.sm_profile_data` | MergeTree | 4,299,843 | 0.055 | `ts` | 2024-08-14 16:00:33 | 2026-04-07 03:59:53 | ✅ OK |
| `oracle.phase_reversal_events` | MergeTree | 953,400 | 0.027 | `inst_dt` | 2024-09-30 00:00:00.000 | 2026-04-04 00:00:00.000 | ✅ OK |
| `oracle.sm_panchayatraj_data` | MergeTree | 823,188 | 0.006 | `ts_dd` | 2025-12-01 05:30:00 | 2025-12-31 05:30:00 | ✅ OK |
| `oracle.monthly_consumption_2026` | MergeTree | 742,092 | 0.036 | `inst_dt` | 2024-08-09 00:00:00 | 2026-02-26 00:00:00 | ✅ OK |
| `oracle.monthly_consumption_2025` | MergeTree | 725,809 | 0.095 | `inst_dt` | 2024-08-09 00:00:00 | 2026-02-26 00:00:00 | ✅ OK |
| `smart_dtr_communication` | MergeTree | 144,227 | 0.001 | `ts` | 2024-12-02 16:11:32 | 2026-04-06 07:47:51 | ✅ OK |
| `smart_fdr_communication` | MergeTree | 9,725 | 0.0 | `ts` | 2024-08-01 14:19:07 | 2026-04-06 06:59:49 | ✅ OK |
| `oracle.feeder_dtr_smart_summary_total` | MergeTree | 4,715 | 0.0 | `tot_dtr` | 0 | 487 | ✅ OK |
| `oracle.daily_consumption_negcount` | MergeTree | 3,334 | 0.001 | `inst_dt` | 2024-08-17 | 2026-02-05 | ✅ OK |

## Database: `pg_ccc_user`

- Tables scanned: **381** | ✅ OK: 263 | ⚠️ Empty: 118 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `mdm_event_details_inc_p` | PostgreSQL | 253,341,998 | 0.0 | `event_date` | N/A | N/A | ✅ OK |
| `mdm_event_details_inc_p_10` | PostgreSQL | 94,949,563 | 0.0 | `event_date` | 2025-10-01 00:00:00.000000 | 2025-10-30 23:44:49.000000 | ✅ OK |
| `service_point` | PostgreSQL | 7,389,880 | 0.0 | `create_date` | None | None | ✅ OK |
| `outages` | PostgreSQL | 4,669,958 | 0.0 | `outage_start_time` | 01-01-2022 00:01 | 31-12-2024 23:58 | ✅ OK |
| `air_quality_index` | PostgreSQL | 4,085,353 | 0.0 | `curr_date` | 2019-06-01 00:02:45.734000 | 2024-12-29 23:30:00.000000 | ✅ OK |
| `collection_details_t` | PostgreSQL | 3,174,520 | 0.0 | `collection_dt` | 2022-01-01 00:00:00.000000 | 2024-12-26 00:00:00.000000 | ✅ OK |
| `bincollection_status` | PostgreSQL | 1,973,190 | 0.0 | `date_time` | 2018-03-20 18:02:28.000000 | 2024-01-30 23:28:22.000000 | ✅ OK |
| `register_reads` | PostgreSQL | 1,645,492 | 0.0 | `ts_date` | 2025-06-01 00:00:00.000000 | 2025-08-22 00:00:00.000000 | ✅ OK |
| `sg_prediction` | PostgreSQL | 1,584,871 | 0.0 | `sg_date` | 2023-11-28 | 2025-03-31 | ✅ OK |
| `outage_data` | PostgreSQL | 1,400,000 | 0.0 | `outage_start_time` | 01-01-2025 00:01 | 31-12-2024 23:58 | ✅ OK |
| `buc8idfanavg` | PostgreSQL | 1,048,348 | 0.0 | `TIMESTAMP` | 2024-03-29 00:00:00.000000 | 2024-03-31 00:00:00.000000 | ✅ OK |
| `parent_info` | PostgreSQL | 1,017,187 | 0.0 | `supp_dt` | 1970-01-01 | 2149-06-06 | ✅ OK |
| `parent_info_f` | PostgreSQL | 1,017,187 | 0.0 | `supp_dt` | 1970-01-01 | 2149-06-06 | ✅ OK |
| `traffic_congestion` | PostgreSQL | 970,080 | 0.0 | `time_id` | 2020-01-01 00:00:00.000000 | 2023-12-28 23:00:00.000000 | ✅ OK |
| `vehicle_track_t_h_0103` | PostgreSQL | 908,414 | 0.0 | `prev_locdt` | None | None | ✅ OK |
| `vehicle_routecoverage_0603` | PostgreSQL | 907,302 | 0.0 | `vr_date` | 2023-07-04 00:00:00.000000 | 2023-09-19 00:00:00.000000 | ✅ OK |
| `vehiclevoilation_det` | PostgreSQL | 888,227 | 0.0 | `timestamp` | 1900-01-01 11:09:16.000000 | 2023-12-22 15:04:19.000000 | ✅ OK |
| `Stage CRTCL_EQP_HIST` | PostgreSQL | 823,177 | 0.0 | `createdon` | 2023-07-18 20:53:51.830000 | 2024-05-27 04:04:42.367000 | ✅ OK |
| `revenue_det_t` | PostgreSQL | 765,573 | 0.0 | `trans_date` | 2017-04-01 00:00:00.000000 | 2023-07-12 00:00:00.000000 | ✅ OK |
| `compliant_details_t` | PostgreSQL | 745,907 | 0.0 | `com_dt` | 2024-01-01 00:07:00.000000 | 2026-01-31 16:01:55.000000 | ✅ OK |
| `adaptive_traffic` | PostgreSQL | 661,387 | 0.0 | `create_date` | 2018-12-13 13:55:50.000000 | 2023-11-01 21:41:36.409198 | ✅ OK |
| `streetlight_h` | PostgreSQL | 585,722 | 0.0 | `statusupdate_date` | None | None | ✅ OK |
| `vehicle_track_t` | PostgreSQL | 565,278 | 0.0 | `prev_locdt` | None | None | ✅ OK |
| `bulk_mtr_rdg` | PostgreSQL | 532,550 | 0.0 | `reported_dt` | 2018-06-30 20:35:00.000000 | 2024-12-30 23:30:00.000000 | ✅ OK |
| `meter_master` | PostgreSQL | 532,112 | 0.0 | `mdm_reading_time` | None | None | ✅ OK |
| `water_quality_parameters` | PostgreSQL | 468,000 | 0.0 | `reported_date` | 2021-01-01 00:00:00.000000 | 2024-12-29 23:00:00.000000 | ✅ OK |
| `atcs_traffic_signal_static` | PostgreSQL | 459,003 | 0.0 | `configurationdate` | 2018-11-12 16:53:27.000000 | 2019-01-14 12:05:47.000000 | ✅ OK |
| `buc_3_final_history_year_140624` | PostgreSQL | 449,861 | 0.0 | `Date` | 2023-11-01 | 2025-03-31 | ✅ OK |
| `air_pollution` | PostgreSQL | 436,037 | 0.0 | `taken_dt` | 2019-11-21 22:30:00.000000 | 2024-12-30 23:30:00.000000 | ✅ OK |
| `air_pollution_280624` | PostgreSQL | 436,037 | 0.0 | `taken_dt` | 2019-11-21 22:30:00.000000 | 2023-12-30 23:30:00.000000 | ✅ OK |
| `route_details` | PostgreSQL | 419,869 | 0.0 | `create_date` | 2018-04-05 15:31:06.724000 | 2018-06-27 17:31:16.097000 | ✅ OK |
| `buc_3_final_history_year` | PostgreSQL | 417,718 | 0.0 | `Date` | 2023-11-01 | 2025-03-31 | ✅ OK |
| `pbs_ridetransactiondata` | PostgreSQL | 381,236 | 0.0 | `lend_time` | 2019-10-25 16:59:40.000000 | 2023-10-30 18:24:31.000000 | ✅ OK |
| `streetlight_uptime` | PostgreSQL | 333,174 | 0.0 | `timeid` | 2019-09-01 00:00:00.000000 | 2024-12-31 00:00:00.000000 | ✅ OK |
| `over_head_tank` | PostgreSQL | 313,971 | 0.0 | `create_date` | 2018-10-31 18:54:48.000000 | 2022-12-30 23:00:00.000000 | ✅ OK |
| `atcs_transport_dynamic_data` | PostgreSQL | 313,043 | 0.0 | `creationdate` | None | None | ✅ OK |
| `buc8fdfanavg` | PostgreSQL | 305,851 | 0.0 | `TIMESTAMP` | 2024-03-29 00:00:00.000000 | 2024-03-31 00:00:00.000000 | ✅ OK |
| `fuel_theft_filling_t` | PostgreSQL | 300,962 | 0.0 | `startdatetime` | 2022-07-14 09:48:10.000000 | 2022-11-14 11:44:19.000000 | ✅ OK |
| `consumer_master` | PostgreSQL | 284,854 | 0.0 | `supp_dt` | 01/01/1900 | 31/12/2024 | ✅ OK |
| `bill_consumption_data_h_bck` | PostgreSQL | 283,868 | 0.0 | `01/2025_BLISSUE_DT` | 2025-01-01 | 2025-01-31 | ✅ OK |
| `ltbill_details_t` | PostgreSQL | 283,594 | 0.0 | `reading_date` | 2025-07-01 00:00:00.000000 | 2025-07-28 00:00:00.000000 | ✅ OK |
| `pump_station` | PostgreSQL | 276,772 | 0.0 | `create_date` | 2018-10-31 18:51:28.000000 | 2023-12-28 23:00:00.000000 | ✅ OK |
| `smartmeter_loadprofile` | PostgreSQL | 270,648 | 0.0 | `loadtime` | 2020-05-14 05:30:00.000000 | 2021-04-19 11:00:00.000000 | ✅ OK |
| `ucc_consumer_t` | PostgreSQL | 258,661 | 0.0 | `transaction_date` | 2023-11-09 18:06:03.277000 | 2024-01-24 17:18:06.339000 | ✅ OK |
| `wifi_clients` | PostgreSQL | 245,394 | 0.0 | `connected_time` | None | None | ✅ OK |
| `pgrs_complaint_details_t` | PostgreSQL | 226,184 | 0.0 | `com_date` | 2013-12-30 00:00:00.000000 | 2019-09-13 00:00:00.000000 | ✅ OK |
| `slr_invgen_energy` | PostgreSQL | 225,596 | 0.0 | `maker_dttm` | None | None | ✅ OK |
| `device_details_t_0603` | PostgreSQL | 222,235 | 0.0 | `date_time` | 1999-12-26 00:00:44.000000 | 2021-12-19 11:20:49.000000 | ✅ OK |
| `buc8pafanavg` | PostgreSQL | 220,847 | 0.0 | `TIMESTAMP` | 2024-03-29 00:00:00.000000 | 2024-03-31 00:00:00.000000 | ✅ OK |
| `segment_cfg` | PostgreSQL | 182,567 | 0.0 | `create_date` | 2025-11-13 14:48:49.825478 | 2026-04-02 11:22:27.600819 | ✅ OK |
| `tripdetails_t` | PostgreSQL | 171,428 | 0.0 | `create_date` | 2022-01-01 19:11:02.948000 | 2024-04-01 23:00:14.305000 | ✅ OK |
| `plant_solar_block_wise_prediction` | PostgreSQL | 158,887 | 0.0 | `date` | 2023-11-01 00:00:00.000000 | 2024-06-03 00:00:00.000000 | ✅ OK |
| `regression_metrics` | PostgreSQL | 158,058 | 0.0 | `date` | 2022-10-03 | 2024-05-25 | ✅ OK |
| `state_wind_prediction` | PostgreSQL | 124,671 | 0.0 | `date` | 2023-11-01 00:00:00.000000 | 2025-04-14 00:00:00.000000 | ✅ OK |
| `pbsuserpaymentdata` | PostgreSQL | 122,984 | 0.0 | `pay_time` | 2019-10-24 11:34:37.444000 | 2023-12-05 09:55:07.000000 | ✅ OK |
| `itms_request_t` | PostgreSQL | 117,995 | 0.0 | `allocated_on` | None | None | ✅ OK |
| `roadsweeping_vehicles_t` | PostgreSQL | 116,127 | 0.0 | `create_date` | 2023-09-01 00:00:03.958000 | 2023-12-31 23:30:02.772000 | ✅ OK |
| `roadsweeping_vehicles_t_0103_b` | PostgreSQL | 116,127 | 0.0 | `create_date` | 2023-09-01 00:00:03.958000 | 2023-12-31 23:30:02.772000 | ✅ OK |
| `state_solar_prediction` | PostgreSQL | 108,407 | 0.0 | `date` | 2023-11-01 00:00:00.000000 | 2025-04-14 00:00:00.000000 | ✅ OK |
| `re_isgs_stations` | PostgreSQL | 104,696 | 0.0 | `inserteddate` | 2024-04-04 13:17:02.660000 | 2024-04-30 15:06:51.447000 | ✅ OK |
| `ibts_buses` | PostgreSQL | 94,536 | 0.0 | `create_date` | 2020-01-21 14:50:56.192000 | 2020-02-14 23:23:09.384000 | ✅ OK |
| `smart_air_quality` | PostgreSQL | 86,483 | 0.0 | `taken_dt` | 2017-10-17 12:03:11.770000 | 2018-05-09 18:35:26.660000 | ✅ OK |
| `statedemandpredicted_year` | PostgreSQL | 82,896 | 0.0 | `date` | 2023-11-01 00:00:00.000000 | 2025-04-14 00:00:00.000000 | ✅ OK |
| `atcs_transaction_data` | PostgreSQL | 82,676 | 0.0 | `transactiondate` | 2019-04-22 11:22:34.000000 | 2019-11-23 12:59:33.000000 | ✅ OK |
| `statedemandpredicted_year_maxdemand` | PostgreSQL | 64,765 | 0.0 | `date` | 2023-11-01 00:00:00.000000 | 2025-04-14 00:00:00.000000 | ✅ OK |
| `rapid_survey_aquaculture` | PostgreSQL | 57,073 | 0.0 | `transaction_date` | 2025-01-03 12:10:00.053000 | 2025-01-20 12:14:50.071000 | ✅ OK |
| `compliant_details_t_test` | PostgreSQL | 54,932 | 0.0 | `com_dt` | 2025-01-01 00:10:11.000000 | 2025-01-31 13:10:59.000000 | ✅ OK |
| `excep_message` | PostgreSQL | 49,996 | 0.0 | `process_date` | 2019-11-28 15:11:16.203000 | 2026-03-31 11:07:15.188000 | ✅ OK |
| `convex_hhtag_t_0103` | PostgreSQL | 49,753 | 0.0 | `cleanedtime` | None | None | ✅ OK |
| `fuel_theft_filling_t_0103` | PostgreSQL | 47,230 | 0.0 | `startdatetime` | 2023-09-01 00:09:06.000000 | 2023-12-31 18:39:21.000000 | ✅ OK |
| `sap_bw_coal_report` | PostgreSQL | 45,136 | 0.0 | `Created On` | 2024-01-05 08:17:01.463000 | 2024-05-27 09:53:31.793000 | ✅ OK |
| `compliant_details_t_0103_b` | PostgreSQL | 44,502 | 0.0 | `com_dt` | 2023-09-01 00:00:00.000000 | 2023-12-31 00:00:00.000000 | ✅ OK |
| `expenditure_details_t` | PostgreSQL | 44,203 | 0.0 | `collection_dt` | 2013-01-01 00:00:00.000000 | 2023-07-11 00:00:00.000000 | ✅ OK |
| `segment_cfg_13_11_25` | PostgreSQL | 40,136 | 0.0 | `create_date` | 2018-02-14 14:14:01.576000 | 2025-09-04 16:20:57.275567 | ✅ OK |
| `vehicle_fuel_details_0603` | PostgreSQL | 39,024 | 0.0 | `purchase_date` | 2019-11-19 08:40:00.000000 | 2021-12-11 11:50:00.000000 | ✅ OK |
| `twitter` | PostgreSQL | 38,701 | 0.0 | `date` | 2020-12-19 09:05:29.000000 | 2026-03-29 20:51:44.000000 | ✅ OK |
| `area_master` | PostgreSQL | 34,889 | 0.0 | `create_date` | 2002-04-15 00:00:00.000000 | 2025-09-03 11:15:10.000000 | ✅ OK |
| `service_request` | PostgreSQL | 34,855 | 0.0 | `open_time` | 2024-11-08 00:00:00.000000 | 2025-10-17 00:00:00.000000 | ✅ OK |
| `dc_cal_forecast` | PostgreSQL | 34,725 | 0.0 | `createddate` | 2024-02-07 14:12:38.640000 | 2024-05-27 10:34:46.177000 | ✅ OK |
| `dim_time_hr` | PostgreSQL | 33,432 | 0.0 | `time_id` | 2018-01-01 00:00:00.000000 | 2020-12-31 23:00:00.000000 | ✅ OK |
| `abb_plact_rep` | PostgreSQL | 33,383 | 0.0 | `Created On` | 2023-03-05 22:19:35.190000 | 2024-05-21 17:21:20.387000 | ✅ OK |
| `feederwise_ea` | PostgreSQL | 30,831 | 0.0 | `month_of` | APR-2025 | MAY-2025 | ✅ OK |
| `segmentwisemastercount` | PostgreSQL | 29,353 | 0.0 | `create_date` | 2019-11-12 19:41:13.868000 | 2020-06-07 23:54:06.289000 | ✅ OK |
| `waste_container` | PostgreSQL | 25,920 | 0.0 | `dateservice_started` | None | None | ✅ OK |
| `vw_buc_6_history_year` | PostgreSQL | 24,989 | 0.0 | `dtime` | 2023-11-01 00:00:00.000000 | 2024-05-27 12:15:00.000000 | ✅ OK |
| `household_propertytax` | PostgreSQL | 23,357 | 0.0 | `transactiondate` | 2023-01-01 10:06:49.000000 | 2023-05-29 14:38:08.000000 | ✅ OK |
| `buc_2_final_history` | PostgreSQL | 22,720 | 0.0 | `updated_date` | 2024-05-21 11:31:57.713000 | 2024-05-21 11:31:57.713000 | ✅ OK |
| `demand_details_t` | PostgreSQL | 21,714 | 0.0 | `demand_dt` | 2018-06-08 00:00:00.000000 | 2024-06-26 00:00:00.000000 | ✅ OK |
| `buc_1_final_ds_history_year` | PostgreSQL | 21,432 | 0.0 | `updated_date` | 2024-05-17 13:08:37.067000 | 2024-05-17 13:08:37.067000 | ✅ OK |
| `smartmeter_billdata` | PostgreSQL | 20,635 | 0.0 | `billingtime` | 2020-09-01 00:00:00.000000 | 2021-08-18 05:07:59.000000 | ✅ OK |
| `ucc_consumer_m_0103` | PostgreSQL | 19,039 | 0.0 | `last_transaction_date` | 1900-01-01 00:00:00.000000 | 1900-01-01 00:00:00.000000 | ✅ OK |
| `dim_datetime` | PostgreSQL | 18,992 | 0.0 | `DATE` | 2010-01-01 | 2035-12-31 | ✅ OK |
| `segment_wise_downtime` | PostgreSQL | 18,294 | 0.0 | `uptime` | 2020-06-18 19:25:54.315000 | 2021-08-03 11:44:05.340000 | ✅ OK |
| `garbage_collection_details` | PostgreSQL | 18,006 | 0.0 | `in_date` | 2019-05-31 23:48:29.000000 | 2024-12-31 21:54:15.000000 | ✅ OK |
| `water_source_m` | PostgreSQL | 17,360 | 0.0 | `report_date` | 2021-01-01 00:00:00.000000 | 2024-12-31 00:00:00.000000 | ✅ OK |
| `vw_criticalequipmenthistory` | PostgreSQL | 16,902 | 0.0 | `Notification Dt#` | 2022-04-01 | 2024-05-28 | ✅ OK |
| `alert_t` | PostgreSQL | 12,574 | 0.0 | `alert_timestamp` | 1900-01-01 01:35:00.000000 | 2026-03-31 11:07:05.000000 | ✅ OK |
| `compliant_chtr_details_t` | PostgreSQL | 12,339 | 0.0 | `com_dt` | 2018-01-06 00:00:00.000000 | 2024-12-30 00:00:00.000000 | ✅ OK |
| `crime_abs_data` | PostgreSQL | 12,264 | 0.0 | `create_date` | 2018-09-19 15:11:41.000000 | 2022-12-05 19:44:52.000000 | ✅ OK |
| `itiget_route_0103` | PostgreSQL | 12,109 | 0.0 | `create_date` | 2019-12-05 21:00:02.691000 | 2022-03-11 13:00:13.613000 | ✅ OK |
| `coal_consumption_predict` | PostgreSQL | 12,020 | 0.0 | `predict_date` | 2023-12-01 | 2025-03-31 | ✅ OK |
| `regression_metrics_solar_wind` | PostgreSQL | 11,924 | 0.0 | `date` | 2023-11-06 | 2024-05-23 | ✅ OK |
| `staff_attendance` | PostgreSQL | 11,250 | 0.0 | `login_time` | None | None | ✅ OK |
| `itigettrip_details_0103` | PostgreSQL | 11,203 | 0.0 | `scheduledate` | 2019-05-31 10:00:10.000000 | 2021-06-19 06:00:10.000000 | ✅ OK |
| `flood_info` | PostgreSQL | 10,988 | 0.0 | `recorded_time` | 2018-06-28 12:00:00.000000 | 2018-06-28 12:00:00.000000 | ✅ OK |
| `rain_info` | PostgreSQL | 10,954 | 0.0 | `recorded_time` | 2019-01-06 16:00:00.000000 | 2019-11-29 14:00:00.000000 | ✅ OK |
| `demand_taxdetails_t` | PostgreSQL | 10,761 | 0.0 | `assessmentdate` | 2002-01-01 00:00:00.000000 | 2023-01-12 00:00:00.000000 | ✅ OK |
| `swm_alerts_t_0103` | PostgreSQL | 9,736 | 0.0 | `date_time` | None | None | ✅ OK |
| `swm_alerts_t_0603` | PostgreSQL | 9,736 | 0.0 | `date_time` | None | None | ✅ OK |
| `fct_intra_state_dailyre` | PostgreSQL | 8,405 | 0.0 | `f_reportdate` | 2023-11-01 | 2024-05-23 | ✅ OK |
| `shift_based_delay` | PostgreSQL | 8,240 | 0.0 | `create_date` | 2018-06-12 20:20:47.661000 | 2018-06-27 17:02:03.177000 | ✅ OK |
| `criticalequipmenthistory` | PostgreSQL | 8,199 | 0.0 | `Notification Dt#` | 2022-04-01 | 2023-04-28 | ✅ OK |
| `weather_details_t` | PostgreSQL | 7,432 | 0.0 | `meta_lastupdate` | 2019-10-30 01:03:26.000000 | 2021-05-07 06:33:00.000000 | ✅ OK |
| `attend_details_t` | PostgreSQL | 7,392 | 0.0 | `attended_on` | None | None | ✅ OK |
| `weather_data` | PostgreSQL | 7,316 | 0.0 | `from_date` | 2018-04-01 01:30:00.000000 | 2021-12-31 23:30:00.000000 | ✅ OK |
| `alert_incident_role_m` | PostgreSQL | 7,196 | 0.0 | `create_date` | 2021-08-26 17:33:50.508000 | 2025-11-10 15:49:08.028000 | ✅ OK |
| `seg_role_t` | PostgreSQL | 7,083 | 0.0 | `create_date` | 2021-08-25 14:53:37.213000 | 2026-03-10 13:58:02.671000 | ✅ OK |
| `staff_master` | PostgreSQL | 6,815 | 0.0 | `create_date` | 2018-06-07 15:10:08.024000 | 2024-03-08 13:41:55.860929 | ✅ OK |
| `garbage_collection_details_0103` | PostgreSQL | 6,566 | 0.0 | `in_date` | 2022-12-31 15:09:24.000000 | 2023-04-20 10:20:32.000000 | ✅ OK |
| `pbs_usermaster` | PostgreSQL | 6,352 | 0.0 | `registerdate` | 2019-10-21 05:32:06.000000 | 2020-09-26 16:12:13.000000 | ✅ OK |
| `convex_hhtag_t` | PostgreSQL | 6,164 | 0.0 | `cleanedtime` | None | None | ✅ OK |
| `segment_cfg_0103_b` | PostgreSQL | 6,063 | 0.0 | `create_date` | 2022-08-08 21:26:45.880000 | 2022-12-28 18:14:27.025000 | ✅ OK |
| `request_t` | PostgreSQL | 5,742 | 0.0 | `registration_on` | 2021-09-23 12:30:39.106000 | 2025-11-13 17:16:50.270000 | ✅ OK |
| `ucc_consumer_m` | PostgreSQL | 5,293 | 0.0 | `last_transaction_date` | 1900-01-01 00:00:00.000000 | 1900-01-01 00:00:00.000000 | ✅ OK |
| `activity_m` | PostgreSQL | 5,239 | 0.0 | `create_date` | 2021-09-22 15:19:12.423000 | 2025-11-11 18:13:06.150000 | ✅ OK |
| `feeder_master` | PostgreSQL | 4,544 | 0.0 | `no_dtrs` | 0 | 471 | ✅ OK |
| `atcs_transport_static_data` | PostgreSQL | 4,454 | 0.0 | `creationdate` | 2018-10-23 16:07:17.000000 | 2018-12-13 16:07:41.000000 | ✅ OK |
| `smart_parking` | PostgreSQL | 4,386 | 0.0 | `create_date` | 2018-07-16 12:04:02.267000 | 2023-12-31 00:00:00.000000 | ✅ OK |
| `dim_time` | PostgreSQL | 4,018 | 0.0 | `time_id` | 2010-01-01 00:00:00.000000 | 2020-12-31 00:00:00.000000 | ✅ OK |
| `budget_details_t` | PostgreSQL | 3,890 | 0.0 | `create_date` | 2016-06-23 16:40:01.548000 | 2023-07-11 23:47:10.040000 | ✅ OK |
| `rlvd_echallan` | PostgreSQL | 3,588 | 0.0 | `create_date` | 2019-05-13 20:50:12.925000 | 2022-05-18 23:50:01.555000 | ✅ OK |
| `dtr_asset_data` | PostgreSQL | 3,195 | 0.0 | `commissioning_date` | 2018-06-05 00:00:00.000000 | 2025-08-14 00:00:00.000000 | ✅ OK |
| `viral_diseases` | PostgreSQL | 2,927 | 0.0 | `symptomatic_at` | None | None | ✅ OK |
| `fact_posoco_demand_meet` | PostgreSQL | 2,859 | 0.0 | `reporting_date` | 2023-10-31 | 2024-05-20 | ✅ OK |
| `itigettrip_details` | PostgreSQL | 2,766 | 0.0 | `scheduledate` | 2019-06-28 06:30:10.000000 | 2019-09-26 14:45:10.000000 | ✅ OK |
| `modelmetrics` | PostgreSQL | 2,760 | 0.0 | `lastupdated` | 2022-03-15 16:10:53.257000 | 2022-09-16 11:32:09.403000 | ✅ OK |
| `scheduleprocess_det` | PostgreSQL | 2,689 | 0.0 | `sch_date` | 2019-09-30 14:27:00.000000 | 2026-03-30 18:25:39.219000 | ✅ OK |
| `device_details_t` | PostgreSQL | 2,647 | 0.0 | `date_time` | 2023-09-01 17:53:41.000000 | 2024-03-31 19:07:21.000000 | ✅ OK |
| `activity_m_temp` | PostgreSQL | 2,309 | 0.0 | `create_date` | 2021-09-24 08:17:48.987000 | 2025-11-11 18:12:52.016000 | ✅ OK |
| `com_abs_t` | PostgreSQL | 2,040 | 0.0 | `cdate` | 2018-09-05 08:14:45.012000 | 2024-09-08 14:55:14.476232 | ✅ OK |
| `pm10_prediction` | PostgreSQL | 1,854 | 0.0 | `timestamp` | 2023-10-01 00:00:00.000000 | 2023-12-26 23:00:00.000000 | ✅ OK |
| `smartpole_wifi_t` | PostgreSQL | 1,854 | 0.0 | `create_date` | 2018-07-17 00:06:50.000000 | 2018-07-24 23:45:10.000000 | ✅ OK |
| `reservoir_water` | PostgreSQL | 1,697 | 0.0 | `reportdate` | None | None | ✅ OK |
| `vehicle_routecoverage` | PostgreSQL | 1,534 | 0.0 | `vr_date` | 2023-07-04 00:00:00.000000 | 2023-09-18 00:00:00.000000 | ✅ OK |
| `flood_service_request` | PostgreSQL | 1,452 | 0.0 | `create_date` | 2024-09-06 16:48:09.660000 | 2024-09-13 15:43:31.391000 | ✅ OK |
| `segment_city_mapping` | PostgreSQL | 1,396 | 0.0 | `create_date` | 2021-08-25 14:53:37.189000 | 2026-03-10 13:55:25.461000 | ✅ OK |
| `alert_m` | PostgreSQL | 1,259 | 0.0 | `create_date` | 2018-03-11 15:20:26.247000 | 2025-11-10 15:41:17.801000 | ✅ OK |
| `vehicle_dashboard_data` | PostgreSQL | 1,125 | 0.0 | `create_date` | 2023-07-02 21:25:50.704000 | 2023-09-19 15:02:05.755000 | ✅ OK |
| `vehicle_dashboard_data_0603` | PostgreSQL | 1,125 | 0.0 | `create_date` | 2023-07-02 21:25:50.704000 | 2023-09-19 15:02:05.755000 | ✅ OK |
| `sop_m` | PostgreSQL | 1,001 | 0.0 | `create_date` | 2018-05-03 07:50:10.330000 | 2025-07-29 15:09:11.284000 | ✅ OK |
| `alt_to_inc` | PostgreSQL | 758 | 0.0 | `raised_on` | None | None | ✅ OK |
| `layers_m` | PostgreSQL | 693 | 0.0 | `create_date` | 2018-06-27 17:29:11.853000 | 2025-11-21 12:51:27.722000 | ✅ OK |
| `abb_plact_rep_apr_2016` | PostgreSQL | 626 | 0.0 | `createdon` | 2023-07-18 22:54:07.660000 | 2023-07-18 22:54:07.660000 | ✅ OK |
| `layer_role_t` | PostgreSQL | 605 | 0.0 | `create_date` | 2024-11-08 14:36:38.342000 | 2025-11-21 12:51:27.765000 | ✅ OK |
| `dim_office_master` | PostgreSQL | 557 | 0.0 | `createon` | 2022-06-03 16:03:28.977000 | 2024-04-29 12:33:49.420000 | ✅ OK |
| `birth_death_records_t` | PostgreSQL | 525 | 0.0 | `create_date` | 2019-06-01 00:04:02.948000 | 2019-09-13 03:03:00.131000 | ✅ OK |
| `device_access_track` | PostgreSQL | 515 | 0.0 | `access_time` | 2020-04-22 18:05:17.000000 | 2025-11-25 18:25:43.000000 | ✅ OK |
| `itiget_vehicles_0603` | PostgreSQL | 500 | 0.0 | `iticreated_at` | 2018-11-28 00:00:00.000000 | 2022-02-16 00:00:00.000000 | ✅ OK |
| `covid_data` | PostgreSQL | 471 | 0.0 | `DATE` | 2020-01-23 00:00:00.000000 | 2021-05-19 00:00:00.000000 | ✅ OK |
| `sop_m_temp` | PostgreSQL | 430 | 0.0 | `create_date` | 2022-07-01 12:23:47.660000 | 2025-07-24 13:25:11.336000 | ✅ OK |
| `itigettrip_alerts_0103` | PostgreSQL | 427 | 0.0 | `log_time` | None | None | ✅ OK |
| `samples_tested` | PostgreSQL | 404 | 0.0 | `tdate` | 2020-04-01 00:00:00.000000 | 2021-05-02 19:16:00.000000 | ✅ OK |
| `compliant_details_t_bkp` | PostgreSQL | 385 | 0.0 | `com_dt` | 2019-03-11 16:16:33.000000 | 2019-04-04 12:00:17.393000 | ✅ OK |
| `segment_m` | PostgreSQL | 376 | 0.0 | `create_date` | 2021-08-25 14:53:37.130000 | 2026-03-10 13:55:25.444000 | ✅ OK |
| `alert_details_t` | PostgreSQL | 366 | 0.0 | `attended_on` | None | None | ✅ OK |
| `itigettrip_alerts` | PostgreSQL | 366 | 0.0 | `log_time` | None | None | ✅ OK |
| `activity_m_history` | PostgreSQL | 351 | 0.0 | `create_date` | 2021-09-24 08:26:45.873000 | 2025-07-29 15:09:10.921000 | ✅ OK |
| `layer_city_mapping` | PostgreSQL | 350 | 0.0 | `create_date` | 2024-11-08 14:36:38.374000 | 2025-11-21 12:51:27.737000 | ✅ OK |
| `office_master` | PostgreSQL | 339 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `reliefcampdetails` | PostgreSQL | 328 | 0.0 | `occupancydate` | None | None | ✅ OK |
| `vw_office_master_commercial_stage` | PostgreSQL | 306 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `dim_fantagsinfo` | PostgreSQL | 297 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `secretariat_m` | PostgreSQL | 286 | 0.0 | `create_date` | 2024-09-05 20:05:14.873000 | 2024-09-05 20:05:14.987000 | ✅ OK |
| `chat_box` | PostgreSQL | 254 | 0.0 | `create_date` | 2018-06-04 15:50:31.611000 | 2026-01-21 18:51:15.401000 | ✅ OK |
| `vehicle_fuel_details` | PostgreSQL | 224 | 0.0 | `purchase_date` | 2020-06-17 20:12:00.000000 | 2021-12-11 11:43:00.000000 | ✅ OK |
| `segmentwiseanalysisalerts` | PostgreSQL | 218 | 0.0 | `create_date` | 2020-03-16 16:36:00.331000 | 2020-12-29 09:41:03.697000 | ✅ OK |
| `vmd_livemessage` | PostgreSQL | 152 | 0.0 | `create_date` | 2019-10-21 04:26:08.278000 | 2020-06-05 21:35:06.622000 | ✅ OK |
| `ward_mapping` | PostgreSQL | 149 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `cmtcategory_m` | PostgreSQL | 146 | 0.0 | `create_date` | 2003-01-07 00:00:00.000000 | 2021-04-01 11:32:36.000000 | ✅ OK |
| `category_m` | PostgreSQL | 145 | 0.0 | `create_date` | 2021-08-25 14:48:14.960000 | 2025-11-21 12:20:53.143000 | ✅ OK |
| `group_alert` | PostgreSQL | 137 | 0.0 | `alert_timestamp` | 2018-06-28 14:08:08.000000 | 2021-04-03 16:15:10.000000 | ✅ OK |
| `stationcapacities` | PostgreSQL | 130 | 0.0 | `Year` | 2019 | 2023 | ✅ OK |
| `stationcapacities_new` | PostgreSQL | 130 | 0.0 | `Year` | 2019 | 2023 | ✅ OK |
| `challan_transaction_t` | PostgreSQL | 126 | 0.0 | `duedate` | 1900-01-01 16:00:00.000000 | 2019-02-28 16:00:00.000000 | ✅ OK |
| `drool_entity` | PostgreSQL | 126 | 0.0 | `create_date` | 2019-09-30 14:24:55.149000 | 2026-03-30 18:25:38.884000 | ✅ OK |
| `entity_master` | PostgreSQL | 126 | 0.0 | `create_date` | 2019-09-24 15:13:20.634000 | 2026-03-30 17:15:21.181000 | ✅ OK |
| `otp_t` | PostgreSQL | 111 | 0.0 | `otp_send_date_time` | 2024-02-02 16:08:11.603000 | 2026-01-21 18:46:05.917000 | ✅ OK |
| `req_status_m` | PostgreSQL | 111 | 0.0 | `create_date` | 2021-08-26 11:49:40.582000 | 2025-09-04 06:27:20.514000 | ✅ OK |
| `activity_m_bkp` | PostgreSQL | 110 | 0.0 | `create_date` | 2021-09-25 21:42:41.458000 | 2021-12-15 10:21:57.117000 | ✅ OK |
| `grievances_sla` | PostgreSQL | 102 | 0.0 | `create_date` | 2021-01-20 10:20:04.243060 | 2021-01-20 10:24:14.426331 | ✅ OK |
| `smart_bin_details` | PostgreSQL | 100 | 0.0 | `reported_date` | None | None | ✅ OK |
| `smartmeter_m` | PostgreSQL | 100 | 0.0 | `modifiedtime` | 2022-05-26 05:15:26.521000 | 2022-05-26 09:01:39.849000 | ✅ OK |
| `sla_hours` | PostgreSQL | 97 | 0.0 | `create_date` | 2018-05-15 16:08:50.000000 | 2018-05-15 16:09:03.000000 | ✅ OK |
| `dim_time_blocks` | PostgreSQL | 96 | 0.0 | `timeblock` | 1 | 96 | ✅ OK |
| `smartparking_t` | PostgreSQL | 95 | 0.0 | `in_time` | 2019-02-26 15:30:00.000000 | 2019-04-13 17:42:00.000000 | ✅ OK |
| `segmentewiseeventdetails` | PostgreSQL | 90 | 0.0 | `event_time` | 2021-08-11 12:07:54.590000 | 2022-07-12 12:07:54.000000 | ✅ OK |
| `severity_m` | PostgreSQL | 90 | 0.0 | `create_date` | 2021-08-26 11:41:26.628000 | 2025-09-04 06:17:55.505000 | ✅ OK |
| `guard_tour_log` | PostgreSQL | 85 | 0.0 | `start_time` | 2018-10-17 12:56:30.000000 | 2023-10-23 13:41:51.000000 | ✅ OK |
| `smartparking_t_bkp` | PostgreSQL | 83 | 0.0 | `in_time` | 2019-02-26 15:30:38.000000 | 2019-04-16 14:22:57.000000 | ✅ OK |
| `smartmetertemplates` | PostgreSQL | 82 | 0.0 | `create_date` | 2020-05-11 11:38:28.224000 | 2020-11-16 21:11:34.045000 | ✅ OK |
| `cercallowablecosts` | PostgreSQL | 80 | 0.0 | `Year` | 2014 | 2023 | ✅ OK |
| `o_mcost` | PostgreSQL | 78 | 0.0 | `Financial year` | 2022-2023 | 2023-2024 | ✅ OK |
| `holiday_master` | PostgreSQL | 72 | 0.0 | `from_date` | 2020-01-26 00:00:00.000000 | 2021-11-04 00:00:00.000000 | ✅ OK |
| `test08102024` | PostgreSQL | 70 | 0.0 | `DATE_OF_ACTIVITY` | 2024-10-08 00:00:00.000000 | 2024-10-08 00:00:00.000000 | ✅ OK |
| `facebook_t` | PostgreSQL | 69 | 0.0 | `create_date` | 2023-04-07 00:00:00.000000 | 2023-04-07 00:00:00.000000 | ✅ OK |
| `mdm_event_master` | PostgreSQL | 67 | 0.0 | `create_date` | 2024-05-18 11:13:00.000000 | 2025-09-22 16:46:08.000000 | ✅ OK |
| `authorization_tokens` | PostgreSQL | 63 | 0.0 | `access_time` | 2018-09-18 15:39:16.000000 | 2018-09-25 13:55:24.000000 | ✅ OK |
| `tradelicence_t_0103_b` | PostgreSQL | 61 | 0.0 | `create_date` | 2022-06-21 16:45:19.753000 | 2023-02-01 11:39:54.676000 | ✅ OK |
| `sop_m_history` | PostgreSQL | 56 | 0.0 | `create_date` | 2021-09-24 08:26:45.948000 | 2025-07-29 15:09:10.962000 | ✅ OK |
| `com_sla_delay` | PostgreSQL | 55 | 0.0 | `status_date` | 2020-12-01 10:50:32.000000 | 2021-04-28 15:30:38.000000 | ✅ OK |
| `segment_cfg_0103` | PostgreSQL | 54 | 0.0 | `create_date` | 2020-07-06 17:38:20.349000 | 2021-03-14 23:09:22.467000 | ✅ OK |
| `vendor_info` | PostgreSQL | 52 | 0.0 | `create_date` | 2019-09-26 23:32:54.792000 | 2025-09-04 06:27:50.374000 | ✅ OK |
| `streetlight` | PostgreSQL | 49 | 0.0 | `statusupdate_date` | None | None | ✅ OK |
| `smart_street_light` | PostgreSQL | 48 | 0.0 | `received_dt` | 2023-10-10 09:55:39.000000 | 2023-10-10 09:55:39.000000 | ✅ OK |
| `smartmetermetatags` | PostgreSQL | 46 | 0.0 | `create_date` | 2021-08-10 14:50:29.000000 | 2021-08-10 14:50:29.000000 | ✅ OK |
| `swm_bin_dummy` | PostgreSQL | 39 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `guard_tour_role_t` | PostgreSQL | 38 | 0.0 | `create_date` | 2018-09-17 13:00:47.582000 | 2023-10-05 18:13:11.469000 | ✅ OK |
| `card_master` | PostgreSQL | 32 | 0.0 | `expiry_date` | 2026-01-01 | 2026-02-01 | ✅ OK |
| `customer` | PostgreSQL | 32 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `com_department_role` | PostgreSQL | 30 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `slr_plantgen_enrgy` | PostgreSQL | 30 | 0.0 | `maker_dttm` | 2021-03-20 00:00:00.000000 | 2021-04-11 00:00:00.000000 | ✅ OK |
| `health_nlp` | PostgreSQL | 27 | 0.0 | `create_date` | 2025-03-17 | 2025-03-17 | ✅ OK |
| `health_nlp1` | PostgreSQL | 27 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `swm_alerts_t` | PostgreSQL | 24 | 0.0 | `date_time` | None | None | ✅ OK |
| `vmd_prerecorded_msgs` | PostgreSQL | 24 | 0.0 | `create_date` | 2019-11-01 12:37:22.426000 | 2020-06-19 17:44:59.341000 | ✅ OK |
| `resource_type_m` | PostgreSQL | 22 | 0.0 | `create_date` | 2018-08-10 14:33:30.547000 | 2025-08-18 12:06:44.258000 | ✅ OK |
| `health_nlp_pr` | PostgreSQL | 20 | 0.0 | `register_date` | 2025-03-10 | 2025-03-19 | ✅ OK |
| `holiday_type_m` | PostgreSQL | 20 | 0.0 | `create_date` | 2018-07-27 15:11:39.005000 | 2020-12-11 14:48:41.984000 | ✅ OK |
| `smoc_region_kpi` | PostgreSQL | 20 | 0.0 | `avg_installation_per_month` | 38.18181818 | 77.14285714 | ✅ OK |
| `citydashboard_m` | PostgreSQL | 19 | 0.0 | `create_date` | 2021-03-03 11:07:36.216000 | 2021-04-12 14:15:17.313000 | ✅ OK |
| `env_hours_login` | PostgreSQL | 19 | 0.0 | `login_date` | 2019-04-23 05:02:15.998000 | 2019-09-13 11:00:00.564000 | ✅ OK |
| `smoc_kpi_test` | PostgreSQL | 16 | 0.0 | `network_uptime_per` | 94.44 | 99.58 | ✅ OK |
| `card_transaction` | PostgreSQL | 15 | 0.0 | `transaction_date` | 2024-03-01 10:00:00.000000 | 2024-03-07 14:00:00.000000 | ✅ OK |
| `kpi_config` | PostgreSQL | 15 | 0.0 | `create_date` | 2021-08-25 14:54:48.060000 | 2023-10-31 12:59:45.711000 | ✅ OK |
| `root_cause` | PostgreSQL | 14 | 0.0 | `create_date` | 2024-09-05 15:43:57.329000 | 2025-07-09 12:21:28.887000 | ✅ OK |
| `rule_property_eff` | PostgreSQL | 12 | 0.0 | `month` | April | September | ✅ OK |
| `dim_fanloadtags` | PostgreSQL | 11 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `email_template_t` | PostgreSQL | 11 | 0.0 | `effective_date` | None | None | ✅ OK |
| `kpi_sla_config` | PostgreSQL | 11 | 0.0 | `create_date` | 2023-07-27 16:28:37.797000 | 2025-08-18 12:31:04.760000 | ✅ OK |
| `situational_dashboard_m` | PostgreSQL | 11 | 0.0 | `create_date` | 2026-01-20 14:20:07.505000 | 2026-01-20 14:47:05.951000 | ✅ OK |
| `dim_station_type` | PostgreSQL | 10 | 0.0 | `none` | N/A | N/A | ✅ OK |
| `guard_tour_m` | PostgreSQL | 10 | 0.0 | `create_date` | 2018-09-17 13:00:32.637000 | 2023-09-27 13:03:01.491000 | ✅ OK |
| `tradelicence_t` | PostgreSQL | 10 | 0.0 | `create_date` | 2023-02-01 11:37:40.904000 | 2023-02-01 11:39:54.676000 | ✅ OK |
| `cmtofficetype_m` | PostgreSQL | 9 | 0.0 | `create_date` | 2002-04-15 00:00:00.000000 | 2013-12-04 10:07:44.000000 | ✅ OK |
| `resource_m` | PostgreSQL | 9 | 0.0 | `create_date` | 2025-06-04 10:56:24.090000 | 2025-08-18 12:08:02.390000 | ✅ OK |
| `smartmeterdevicegroup` | PostgreSQL | 8 | 0.0 | `create_date` | 2020-05-04 21:27:21.659000 | 2020-11-16 20:36:59.442000 | ✅ OK |
| `sms_template_t` | PostgreSQL | 6 | 0.0 | `effective_date` | None | None | ✅ OK |
| `vehiclevoilation_alerts` | PostgreSQL | 6 | 0.0 | `trans_dt` | None | None | ✅ OK |
| `email_sms_config` | PostgreSQL | 5 | 0.0 | `create_date` | 2021-08-25 16:43:22.245000 | 2023-10-31 12:57:18.050000 | ✅ OK |
| `fg_dictionary_elements` | PostgreSQL | 5 | 0.0 | `create_date` | 2020-04-14 12:13:52.422000 | 2020-04-24 19:49:15.357000 | ✅ OK |
| `health_nlp_170325` | PostgreSQL | 5 | 0.0 | `create_date` | 2025-03-13 | 2025-03-13 | ✅ OK |
| `smoc_kpi` | PostgreSQL | 5 | 0.0 | `avgerage_installation_time` | 40 | 60 | ✅ OK |
| `smoc_kpis` | PostgreSQL | 5 | 0.0 | `average_installation_time` | 40 | 60 | ✅ OK |
| `ibts_bus_stops` | PostgreSQL | 4 | 0.0 | `create_date` | 2018-07-16 12:38:04.352000 | 2018-07-17 12:50:02.477000 | ✅ OK |
| `click_to_call` | PostgreSQL | 3 | 0.0 | `create_date` | 2023-08-30 16:05:04.833000 | 2023-10-19 14:38:40.810000 | ✅ OK |
| `device_specifications` | PostgreSQL | 3 | 0.0 | `date_provisioned` | 2017-05-03 20:32:44.000000 | 2017-08-10 05:30:00.000000 | ✅ OK |
| `pas_ecb_vmd` | PostgreSQL | 3 | 0.0 | `create_date` | 2019-07-25 14:21:12.902000 | 2019-07-26 10:35:23.278000 | ✅ OK |
| `event_details` | PostgreSQL | 2 | 0.0 | `start_time` | 2017-12-01 09:00:00.000000 | 2017-12-17 00:00:00.000000 | ✅ OK |
| `vmd_device_status` | PostgreSQL | 2 | 0.0 | `last_connected` | 2023-10-18 10:28:01.000000 | 2023-10-18 10:28:01.000000 | ✅ OK |
| `ccc_property` | PostgreSQL | 1 | 0.0 | `create_date` | 2017-11-01 18:15:28.064000 | 2017-11-01 18:15:28.064000 | ✅ OK |
| `disease_outbreak` | PostgreSQL | 1 | 0.0 | `create_date` | 2020-06-02 17:47:00.278000 | 2020-06-02 17:47:00.278000 | ✅ OK |
| `disease_outbreak_track` | PostgreSQL | 1 | 0.0 | `create_date` | 2020-06-02 17:47:01.753000 | 2020-06-02 17:47:01.753000 | ✅ OK |
| `segmentwisecontrolledstatus` | PostgreSQL | 1 | 0.0 | `eventtime` | 2020-12-07 09:53:56.357000 | 2020-12-07 09:53:56.357000 | ✅ OK |
| `air_dummy` | PostgreSQL | 0 | 0.0 | `time_zone` | N/A | N/A | ⚠️ Empty Table |
| `air_pollution_json` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `air_quality` | PostgreSQL | 0 | 0.0 | `taken_dt` | N/A | N/A | ⚠️ Empty Table |
| `air_quality_index_json` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `air_quality_mq` | PostgreSQL | 0 | 0.0 | `time_zone` | N/A | N/A | ⚠️ Empty Table |
| `airquality_observed` | PostgreSQL | 0 | 0.0 | `date_modified` | N/A | N/A | ⚠️ Empty Table |
| `alert_t_bkp` | PostgreSQL | 0 | 0.0 | `raised_on` | N/A | N/A | ⚠️ Empty Table |
| `app_version_info` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `atcs_traffic_alerts` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `bin_demographic` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `bininfo` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `binmaster` | PostgreSQL | 0 | 0.0 | `scheduledtime` | N/A | N/A | ⚠️ Empty Table |
| `bus_tracking` | PostgreSQL | 0 | 0.0 | `devicetime` | N/A | N/A | ⚠️ Empty Table |
| `ccms_test` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `cg_req_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `com_abs_eff` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `compliant_details_tt` | PostgreSQL | 0 | 0.0 | `com_dt` | N/A | N/A | ⚠️ Empty Table |
| `compliant_sla` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `covid_details_m` | PostgreSQL | 0 | 0.0 | `last_updated_date` | N/A | N/A | ⚠️ Empty Table |
| `crime_information` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `curr_play_msg_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `customer_m` | PostgreSQL | 0 | 0.0 | `start_date` | N/A | N/A | ⚠️ Empty Table |
| `daily_weather` | PostgreSQL | 0 | 0.0 | `timeid` | N/A | N/A | ⚠️ Empty Table |
| `device_details` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `dim_airpollution` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `dim_bindetails` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `dim_datetime1` | PostgreSQL | 0 | 0.0 | `DATE` | N/A | N/A | ⚠️ Empty Table |
| `dim_nature` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `dim_revenue` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `dim_section` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `dim_swm_vehicle` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `dim_swm_vendor` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `document_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `dorscon_t` | PostgreSQL | 0 | 0.0 | `last_updated_at_apify` | N/A | N/A | ⚠️ Empty Table |
| `drool_airquality` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `dummy_cg_sla` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `ecb_details` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `emp_master` | PostgreSQL | 0 | 0.0 | `date_of_birth` | N/A | N/A | ⚠️ Empty Table |
| `employee_device_details` | PostgreSQL | 0 | 0.0 | `issued_date` | N/A | N/A | ⚠️ Empty Table |
| `emr_call_box` | PostgreSQL | 0 | 0.0 | `call_dt` | N/A | N/A | ⚠️ Empty Table |
| `env_downtime_t` | PostgreSQL | 0 | 0.0 | `last_updated` | N/A | N/A | ⚠️ Empty Table |
| `etoilet_feedback` | PostgreSQL | 0 | 0.0 | `time_stamp` | N/A | N/A | ⚠️ Empty Table |
| `fb1` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `fct_airpollution` | PostgreSQL | 0 | 0.0 | `time_id` | N/A | N/A | ⚠️ Empty Table |
| `fct_bincollection` | PostgreSQL | 0 | 0.0 | `time_id` | N/A | N/A | ⚠️ Empty Table |
| `fct_compliants` | PostgreSQL | 0 | 0.0 | `timeid` | N/A | N/A | ⚠️ Empty Table |
| `fct_pi_trans_data` | PostgreSQL | 0 | 0.0 | `f_time` | N/A | N/A | ⚠️ Empty Table |
| `fct_revenue` | PostgreSQL | 0 | 0.0 | `timeid` | N/A | N/A | ⚠️ Empty Table |
| `fct_smartbin` | PostgreSQL | 0 | 0.0 | `time_id` | N/A | N/A | ⚠️ Empty Table |
| `fct_swm_vehicle` | PostgreSQL | 0 | 0.0 | `time_id` | N/A | N/A | ⚠️ Empty Table |
| `garbage_collection_details_l` | PostgreSQL | 0 | 0.0 | `in_date` | N/A | N/A | ⚠️ Empty Table |
| `garbagepointinfo` | PostgreSQL | 0 | 0.0 | `none` | N/A | N/A | ⚠️ Empty Table |
| `grivencecelldata` | PostgreSQL | 0 | 0.0 | `date` | N/A | N/A | ⚠️ Empty Table |
| `grivencecelldata_bkp` | PostgreSQL | 0 | 0.0 | `date` | N/A | N/A | ⚠️ Empty Table |
| `ibts_assign_details` | PostgreSQL | 0 | 0.0 | `from_depot_start_time` | N/A | N/A | ⚠️ Empty Table |
| `ibts_buses_h` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `ibts_route_details` | PostgreSQL | 0 | 0.0 | `time_stamp` | N/A | N/A | ⚠️ Empty Table |
| `ibts_routes` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `inc_category_m` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `itiget_fuelalerts` | PostgreSQL | 0 | 0.0 | `in_date` | N/A | N/A | ⚠️ Empty Table |
| `itiget_location` | PostgreSQL | 0 | 0.0 | `updateddate` | N/A | N/A | ⚠️ Empty Table |
| `itiget_route` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `itiget_vehicles` | PostgreSQL | 0 | 0.0 | `iticreated_at` | N/A | N/A | ⚠️ Empty Table |
| `lake_water_quality` | PostgreSQL | 0 | 0.0 | `timestamp` | N/A | N/A | ⚠️ Empty Table |
| `location` | PostgreSQL | 0 | 0.0 | `rftdate` | N/A | N/A | ⚠️ Empty Table |
| `mobile_colldetails_t` | PostgreSQL | 0 | 0.0 | `transactiondate` | N/A | N/A | ⚠️ Empty Table |
| `mode_type_m` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `notification_history` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `paecb_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `pas_call_log` | PostgreSQL | 0 | 0.0 | `date_time` | N/A | N/A | ⚠️ Empty Table |
| `pas_status_log` | PostgreSQL | 0 | 0.0 | `date_time` | N/A | N/A | ⚠️ Empty Table |
| `patrol_vehicles_t` | PostgreSQL | 0 | 0.0 | `livedatetime` | N/A | N/A | ⚠️ Empty Table |
| `pbs_utilisation_alerts` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `policecrimedata` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `population` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `power_outage_details` | PostgreSQL | 0 | 0.0 | `outage_start_time` | N/A | N/A | ⚠️ Empty Table |
| `property_tax_efficiency` | PostgreSQL | 0 | 0.0 | `trans_date` | N/A | N/A | ⚠️ Empty Table |
| `propertytax_pay_details` | PostgreSQL | 0 | 0.0 | `payment_date` | N/A | N/A | ⚠️ Empty Table |
| `push_notifications_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `quarantine_tracker` | PostgreSQL | 0 | 0.0 | `arrival_date` | N/A | N/A | ⚠️ Empty Table |
| `registeredlocations` | PostgreSQL | 0 | 0.0 | `rftdate` | N/A | N/A | ⚠️ Empty Table |
| `resource_tour_log` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `resource_tour_m` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `resource_tour_role_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `revenue_recommendations` | PostgreSQL | 0 | 0.0 | `fin_year` | N/A | N/A | ⚠️ Empty Table |
| `rfinfo` | PostgreSQL | 0 | 0.0 | `tdate` | N/A | N/A | ⚠️ Empty Table |
| `segment_test` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `smart_bin_abstract` | PostgreSQL | 0 | 0.0 | `received_date` | N/A | N/A | ⚠️ Empty Table |
| `smart_vehicle_m` | PostgreSQL | 0 | 0.0 | `received_date` | N/A | N/A | ⚠️ Empty Table |
| `smart_vehicle_status` | PostgreSQL | 0 | 0.0 | `reported_date` | N/A | N/A | ⚠️ Empty Table |
| `smart_water_meter` | PostgreSQL | 0 | 0.0 | `meterdate` | N/A | N/A | ⚠️ Empty Table |
| `sms_email_track` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `social_media` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `sop_act_config` | PostgreSQL | 0 | 0.0 | `draft_date` | N/A | N/A | ⚠️ Empty Table |
| `streetlight_alerts` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `streetlight_control_cabinet` | PostgreSQL | 0 | 0.0 | `date_modified` | N/A | N/A | ⚠️ Empty Table |
| `streetlight_group` | PostgreSQL | 0 | 0.0 | `datelast_switchingon` | N/A | N/A | ⚠️ Empty Table |
| `streetlight_model` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `sub_segment_cfg_test` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `sub_segment_cfg_test_2024_01` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `sub_segment_cfg_test_default` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `swm_dashboard_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `swm_user_collection_charges` | PostgreSQL | 0 | 0.0 | `payment_date` | N/A | N/A | ⚠️ Empty Table |
| `swm_vehicle_distance` | PostgreSQL | 0 | 0.0 | `vehicle_date` | N/A | N/A | ⚠️ Empty Table |
| `twitter_analysis` | PostgreSQL | 0 | 0.0 | `posted_date` | N/A | N/A | ⚠️ Empty Table |
| `vehicle_fuel_track_t` | PostgreSQL | 0 | 0.0 | `lastdate` | N/A | N/A | ⚠️ Empty Table |
| `vehicle_location_details_0603` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `vehicle_master` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `vehicle_model` | PostgreSQL | 0 | 0.0 | `datemodified` | N/A | N/A | ⚠️ Empty Table |
| `vehicle_track_t_h` | PostgreSQL | 0 | 0.0 | `prev_locdt` | N/A | N/A | ⚠️ Empty Table |
| `vehiclestop_det_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `vmd_prerecorded_video` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `waste_container_h` | PostgreSQL | 0 | 0.0 | `dateservice_started` | N/A | N/A | ⚠️ Empty Table |
| `waste_container_isle` | PostgreSQL | 0 | 0.0 | `datemodified` | N/A | N/A | ⚠️ Empty Table |
| `waste_container_model` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `water_scada_t` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `water_tax_efficiency` | PostgreSQL | 0 | 0.0 | `bill_date` | N/A | N/A | ⚠️ Empty Table |
| `wifi_interface` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |

## Database: `pg_common_user`

- Tables scanned: **30** | ✅ OK: 26 | ⚠️ Empty: 4 | ❌ Errors: 0

| Table | Engine | Live Rows | Size GB | Date Column | Min Date | Max Date | Status |
|-------|--------|-----------|---------|-------------|----------|----------|--------|
| `rbac_user_role` | PostgreSQL | 143,976 | 0.0 | `create_date` | 2011-07-01 13:11:08.000000 | 2026-01-31 15:27:24.406000 | ✅ OK |
| `office_master` | PostgreSQL | 5,775 | 0.0 | `create_date` | 2019-08-30 12:25:34.654000 | 2026-03-09 15:18:38.243000 | ✅ OK |
| `group_area_mapping` | PostgreSQL | 2,235 | 0.0 | `create_date` | 2019-12-09 13:14:44.177000 | 2020-04-21 11:57:56.068000 | ✅ OK |
| `employee_master` | PostgreSQL | 2,212 | 0.0 | `birth_date` | None | None | ✅ OK |
| `rbac_resource_role_t` | PostgreSQL | 2,192 | 0.0 | `create_date` | 2016-07-22 13:59:28.832000 | 2026-03-19 15:08:59.601000 | ✅ OK |
| `user_master` | PostgreSQL | 2,192 | 0.0 | `login_time` | 2010-07-06 12:03:05.000000 | 2010-07-06 12:03:05.000000 | ✅ OK |
| `rbac_role_m` | PostgreSQL | 1,119 | 0.0 | `create_date` | 2010-09-15 15:37:21.000000 | 2026-01-31 15:26:26.586000 | ✅ OK |
| `rbac_dept_role` | PostgreSQL | 917 | 0.0 | `create_date` | 2019-10-19 18:07:48.104000 | 2026-01-31 15:26:42.137000 | ✅ OK |
| `department_m` | PostgreSQL | 423 | 0.0 | `create_date` | 2019-11-25 06:44:00.716000 | 2025-11-29 13:36:53.710000 | ✅ OK |
| `dtr_master` | PostgreSQL | 328 | 0.0 | `create_date` | 2017-04-05 00:00:00.000000 | 2017-04-05 00:00:00.000000 | ✅ OK |
| `rbac_resource_m` | PostgreSQL | 264 | 0.0 | `create_date` | 2017-03-04 12:39:21.598000 | 2026-01-29 16:22:42.482000 | ✅ OK |
| `office_type_m` | PostgreSQL | 82 | 0.0 | `create_date` | 2017-09-28 15:32:02.020000 | 2025-08-20 11:41:50.864000 | ✅ OK |
| `rbac_role_type` | PostgreSQL | 79 | 0.0 | `create_date` | 2021-08-24 17:40:59.250000 | 2025-08-20 12:01:07.084000 | ✅ OK |
| `entity_type_master` | PostgreSQL | 77 | 0.0 | `create_date` | 2021-08-24 17:59:50.847000 | 2025-08-20 12:00:32.044000 | ✅ OK |
| `project_group_m` | PostgreSQL | 74 | 0.0 | `create_date` | 2019-07-01 13:13:38.178000 | 2020-04-21 11:56:40.211000 | ✅ OK |
| `map_type` | PostgreSQL | 55 | 0.0 | `create_date` | 2021-07-27 15:37:08.842000 | 2025-09-04 13:29:21.527000 | ✅ OK |
| `consumer_master` | PostgreSQL | 43 | 0.0 | `supp_release_date` | None | None | ✅ OK |
| `business_hours` | PostgreSQL | 28 | 0.0 | `create_date` | 2018-10-31 15:35:48.729000 | 2018-11-02 17:48:24.413000 | ✅ OK |
| `feeder_master` | PostgreSQL | 16 | 0.0 | `create_date` | 2017-04-05 00:00:00.000000 | 2017-04-05 00:00:00.000000 | ✅ OK |
| `rbac_general_config` | PostgreSQL | 9 | 0.0 | `create_date` | 2024-01-22 15:12:19.725000 | 2025-08-20 12:50:15.704000 | ✅ OK |
| `global_param_m` | PostgreSQL | 7 | 0.0 | `create_date` | 2017-09-19 12:39:16.745000 | 2017-09-19 12:44:36.101000 | ✅ OK |
| `fin_yr_m` | PostgreSQL | 6 | 0.0 | `create_date` | 2017-04-28 12:47:15.000000 | 2017-04-28 12:47:45.000000 | ✅ OK |
| `rbac_object_m` | PostgreSQL | 4 | 0.0 | `create_date` | 2016-07-21 10:52:36.305000 | 2018-04-09 13:00:00.000000 | ✅ OK |
| `rbac_object_type_m` | PostgreSQL | 4 | 0.0 | `create_date` | 2010-09-07 16:13:52.000000 | 2019-10-23 14:44:36.889000 | ✅ OK |
| `cons_category_m` | PostgreSQL | 3 | 0.0 | `create_date` | 2017-04-05 00:00:00.000000 | 2017-04-05 00:00:00.000000 | ✅ OK |
| `substation_master` | PostgreSQL | 3 | 0.0 | `create_date` | 2017-04-05 00:00:00.000000 | 2017-04-05 00:00:00.000000 | ✅ OK |
| `category_master` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `designation_master` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `rbac_resource_authentication` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |
| `rbac_resource_permission` | PostgreSQL | 0 | 0.0 | `create_date` | N/A | N/A | ⚠️ Empty Table |

