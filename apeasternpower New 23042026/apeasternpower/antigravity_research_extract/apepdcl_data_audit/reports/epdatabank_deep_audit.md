# Deep Data Audit Report: `epdatabank` Database

Generated: 2026-04-06 16:56:33

## Summary Results

- **Total Tables Audited**: 264
- **Aggregate Row Gap**: 4,027,568 rows
- **Total Columns Scanned**: 5685

## Table Quality Breakdown
> Issues reported where NULL/Empty > 0% or Zeros > 10%

### `epdatabank.smdata.t_blp_sp`

**Engine**: ReplacingMergeTree | **Live Rows**: 9,229,025,967
**Date Range**: 2024-03-22 11:31:50.247 to 2026-04-06 15:18:44.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_ip_sp`

**Engine**: ReplacingMergeTree | **Live Rows**: 2,615,623,658
**Date Range**: 2024-04-03 12:41:58.553 to 2026-04-06 16:39:35.740 (via `entry_ts`)


---

### `epdatabank.smdata.t_blp_tp`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,554,470,634
**Date Range**: 1900-01-01 00:00:00.000 to 2026-04-06 16:08:23.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_alarm_outage`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,350,972,708
**Date Range**: 2024-07-25 14:46:41.000 to 2026-04-06 16:36:00.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_event_sp`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,224,117,022
**Date Range**: 2024-03-22 11:31:51.253 to 2026-04-06 13:22:08.000 (via `entry_ts`)


---

### `epdatabank.oracle.overvoltage_sc_tp`

**Engine**: ReplacingMergeTree | **Live Rows**: 604,013,225
**Date Range**: 2025-08-01 00:00:00.000 to 2026-04-04 23:00:00.000 (via `TS`)


---

### `epdatabank.smdata.t_event_sp_snapshot`

**Engine**: ReplacingMergeTree | **Live Rows**: 433,700,363
**Date Range**: 2024-03-20 19:01:26.000 to 2026-02-02 18:14:00.000 (via `occ_ts`)


---

### `epdatabank.smdata.t_ip_tp`

**Engine**: ReplacingMergeTree | **Live Rows**: 382,048,488
**Date Range**: 2024-09-27 11:00:31.383 to 2026-04-06 16:20:49.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_alarm`

**Engine**: ReplacingMergeTree | **Live Rows**: 358,921,142
**Date Range**: 2024-07-29 13:19:40.847 to 2026-04-06 16:37:51.000 (via `entry_ts`)


---

### `epdatabank.oracle.ltconsledger_t`

**Engine**: ReplacingMergeTree | **Live Rows**: 358,433,716
**Date Range**: 2022-04-30 00:00:00.000 to 2025-11-30 00:00:00.000 (via `LEDGER_DATE`)


---

### `epdatabank.oracle.ltmtr_rdg_t`

**Engine**: ReplacingMergeTree | **Live Rows**: 343,652,390
**Date Range**: 1900-01-01 00:00:00.000 to 2299-12-31 23:00:00.000 (via `PREV_MTRRDDATE`)


---

### `epdatabank.oracle.ltbill_details_t`

**Engine**: ReplacingMergeTree | **Live Rows**: 340,033,894
**Date Range**: 2022-04-01 00:00:00.000 to 2026-04-24 00:00:00.000 (via `BLISSUE_DT`)


---

### `epdatabank.smdata.t_nw_blp`

**Engine**: ReplacingMergeTree | **Live Rows**: 305,518,694
**Date Range**: 2024-07-06 15:08:31.817 to 2026-04-06 16:19:22.000 (via `entry_ts`)


---

### `epdatabank.oracle.overvoltage_sc_tp_old`

**Engine**: ReplacingMergeTree | **Live Rows**: 304,310,203
**Date Range**: 2025-08-01 00:00:00.000 to 2025-12-30 23:30:00.000 (via `TS`)


---

### `epdatabank.oracle.fdr_dtr_loadsurvey`

**Engine**: ReplacingMergeTree | **Live Rows**: 257,207,602
**Date Range**: 2024-06-28 00:00:00.000 to 2026-04-06 16:00:00.000 (via `METER_READING_TIMESTAMP`)


---

### `epdatabank.smdata.t_cnsr_datacoverage`

**Engine**: ReplacingMergeTree | **Live Rows**: 249,656,744
**Date Range**: 2024-01-01 to 2025-12-09 (via `ts`)


---

### `epdatabank.oracle.ltbcrc_entries`

**Engine**: ReplacingMergeTree | **Live Rows**: 238,477,442
**Date Range**: 1970-01-01 00:00:30.000 to 2025-12-19 17:29:00.000 (via `COLLECTION_DATE`)


---

### `epdatabank.oracle.consumer_events`

**Engine**: ReplacingMergeTree | **Live Rows**: 237,136,107
**Date Range**: 2026-01-01 00:00:00.000 to 2026-04-06 16:15:08.000 (via `METER_READING_TIMESTAMP`)


---

### `epdatabank.smdata.t_dlp`

**Engine**: ReplacingMergeTree | **Live Rows**: 223,159,884
**Date Range**: 2024-03-22 11:31:51.020 to 2026-04-06 16:16:31.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_event_tp`

**Engine**: ReplacingMergeTree | **Live Rows**: 205,825,607
**Date Range**: 2024-03-22 11:31:51.853 to 2026-04-06 13:20:44.000 (via `entry_ts`)


---

### `epdatabank.oracle.loadsurvey_cellabs`

**Engine**: MergeTree | **Live Rows**: 182,398,826
**Date Range**: 1989-04-15 09:00:00.000 to 2026-04-30 23:30:00.000 (via `REALTIMECLOCK`)


---

### `epdatabank.smdata.t_dlp_agg`

**Engine**: ReplacingMergeTree | **Live Rows**: 148,150,886
**Date Range**: 2024-01-16 to 2025-12-16 (via `ts`)


---

### `epdatabank.oracle.loadsurvey_cellabs_new`

**Engine**: ReplacingMergeTree | **Live Rows**: 125,621,194
**Date Range**: 1989-04-15 09:00:00.000 to 2026-05-18 23:45:00.000 (via `REALTIMECLOCK`)


---

### `epdatabank.smdata.t_cbpp_sp`

**Engine**: ReplacingMergeTree | **Live Rows**: 104,028,922
**Date Range**: 2025-09-08 14:05:24.000 to 2026-04-06 16:10:47.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_nw_ip`

**Engine**: ReplacingMergeTree | **Live Rows**: 94,511,515
**Date Range**: 2024-07-08 17:16:58.663 to 2026-04-06 16:18:48.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_nw_alarm`

**Engine**: ReplacingMergeTree | **Live Rows**: 83,848,379
**Date Range**: 2024-07-29 13:19:39.770 to 2026-04-06 16:37:33.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_event_tp_snapshot`

**Engine**: ReplacingMergeTree | **Live Rows**: 65,442,533
**Date Range**: 2024-03-20 19:03:00.000 to 2026-02-02 12:58:11.000 (via `occ_ts`)


---

### `epdatabank.oracle.fdr_dtr_events`

**Engine**: MergeTree | **Live Rows**: 63,207,667
**Date Range**: 2024-07-06 10:38:37.000 to 2026-02-25 17:33:58.000 (via `METER_READING_TIMESTAMP`)


---

### `epdatabank.smdata.t_nw_alarm_outage`

**Engine**: ReplacingMergeTree | **Live Rows**: 51,758,602
**Date Range**: 2024-08-08 16:32:04.950 to 2026-04-06 16:51:08.000 (via `entry_ts`)


---

### `epdatabank.SAIDI_SAIFI_SMARTSCS`

**Engine**: MergeTree | **Live Rows**: 47,064,167
**Date Range**: 2026-01-01 00:00:00 to 2026-02-28 23:58:53 (via `EVENT_OCCUR`)


---

### `epdatabank.oracle.loadsurvey_rapdrp_new`

**Engine**: MergeTree | **Live Rows**: 46,035,009
**Date Range**: 1988-02-09 23:00:00.000 to 2026-04-06 23:30:00.000 (via `REALTIMECLOCK`)


---

### `epdatabank.smdata.t_nw_event`

**Engine**: ReplacingMergeTree | **Live Rows**: 45,923,709
**Date Range**: 2024-07-06 15:09:19.667 to 2026-04-06 13:20:44.000 (via `entry_ts`)


---

### `epdatabank.oracle.loadsurvey_rapdrp`

**Engine**: MergeTree | **Live Rows**: 45,889,285
**Date Range**: 1988-02-09 23:00:00.000 to 2026-03-13 23:45:00.000 (via `REALTIMECLOCK`)


---

### `epdatabank.oracle.lowvoltage_sc_tp`

**Engine**: ReplacingMergeTree | **Live Rows**: 45,300,430
**Date Range**: 2025-08-01 00:00:00.000 to 2026-04-04 23:00:00.000 (via `TS`)


---

### `epdatabank.oracle.instant_api_transco_33kv`

**Engine**: ReplacingMergeTree | **Live Rows**: 44,836,140
**Date Range**: 2023-12-01 00:00:00.000 to 2026-04-06 00:00:00.000 (via `REQ_DATE`)


---

### `epdatabank.smdata.t_ea_dtr_wise_cnsr_cons_dp`

**Engine**: ReplacingMergeTree | **Live Rows**: 44,403,677
**Date Range**: 2024-08-01 to 2026-03-10 (via `logdate`)


---

### `epdatabank.smdata.s_hes_rtc_drift`

**Engine**: MergeTree | **Live Rows**: 35,079,204
**Date Range**: 2025-05-12 11:00:01.807 to 2026-02-25 17:10:31.063 (via `entry_ts`)


---

### `epdatabank.smdata.dtr_loads_t_inpcmv`

**Engine**: ReplacingMergeTree | **Live Rows**: 34,132,218
**Date Range**: 2024-11-12 11:00:00 to 2026-04-02 11:30:00 (via `ts`)


---

### `epdatabank.oracle.transco_events_33kvjwt`

**Engine**: ReplacingMergeTree | **Live Rows**: 30,464,030
**Date Range**: 2023-12-29 00:00:00.000 to 2026-04-06 15:30:00.000 (via `EVENT_DATE_TIME`)


---

### `epdatabank.oracle.current_missing_lt`

**Engine**: ReplacingMergeTree | **Live Rows**: 28,924,168
**Date Range**: 2024-11-16 21:00:00.000 to 2026-04-04 23:00:00.000 (via `TS`)


---

### `epdatabank.oracle.transco_events_33kv`

**Engine**: MergeTree | **Live Rows**: 26,485,517
**Date Range**: 2023-12-29 00:00:00.000 to 2025-12-30 10:15:00.000 (via `EVENT_DATE_TIME`)


---

### `epdatabank.smdata.t_sla_outage`

**Engine**: ReplacingMergeTree | **Live Rows**: 26,103,989
**Date Range**: 2025-03-01 to 2025-05-31 (via `ts`)


---

### `epdatabank.oracle.lowvoltage_sc_tp_old`

**Engine**: ReplacingMergeTree | **Live Rows**: 23,915,625
**Date Range**: 2025-08-01 00:00:00.000 to 2025-12-30 23:30:00.000 (via `TS`)


---

### `epdatabank.oracle.bmsdlist_operated_data_t`

**Engine**: ReplacingMergeTree | **Live Rows**: 23,830,899
**Date Range**: 2005-06-07 18:37:56.000 to 2026-04-06 11:11:49.000 (via `CREATE_DATE`)


---

### `epdatabank.oracle.dms_migration`

**Engine**: MergeTree | **Live Rows**: 20,890,394
**Date Range**: 2020-10-22 16:33:40.000 to 2026-02-27 18:46:36.000 (via `UPDATE_DATE`)


---

### `epdatabank.oracle.mt_meterstock`

**Engine**: MergeTree | **Live Rows**: 18,895,246
**Date Range**: 1900-01-01 00:00:00.000 to 2026-03-26 00:00:00.000 (via `MTR_MFG_DATE`)


---

### `epdatabank.oracle.dtr_loads_t_inpcmview`

**Engine**: ReplacingMergeTree | **Live Rows**: 17,139,534
**Date Range**: 2025-01-01 00:00:00.000 to 2025-12-26 23:30:00.000 (via `TS`)


---

### `epdatabank.oracle.sm_api_request`

**Engine**: ReplacingMergeTree | **Live Rows**: 16,523,859
**Date Range**: 2024-11-08 18:45:05.000 to 2026-03-06 18:31:04.000 (via `REQUEST_DATETIME`)


---

### `epdatabank.smdata.t_cbpp_tp`

**Engine**: ReplacingMergeTree | **Live Rows**: 16,229,857
**Date Range**: 2025-09-08 14:05:20.000 to 2026-04-06 16:07:27.000 (via `entry_ts`)


---

### `epdatabank.oracle.volt_missing_dtr`

**Engine**: ReplacingMergeTree | **Live Rows**: 15,905,718
**Date Range**: 2025-06-01 00:00:00.000 to 2026-04-05 18:00:00.000 (via `TS`)


---

### `epdatabank.oracle.sm_ht_loadsurvey`

**Engine**: ReplacingMergeTree | **Live Rows**: 15,530,705
**Date Range**: 2025-02-11 00:30:00.000 to 2025-12-26 11:30:00.000 (via `METER_READING_TIMESTAMP`)


---

### `epdatabank.oracle.current_missing_lt_old`

**Engine**: ReplacingMergeTree | **Live Rows**: 12,246,049
**Date Range**: 2025-06-01 00:00:00.000 to 2025-12-30 23:30:00.000 (via `TS`)


---

### `epdatabank.smdata.t_nw_event_snapshot`

**Engine**: ReplacingMergeTree | **Live Rows**: 11,638,772
**Date Range**: 2024-07-06 12:51:46.000 to 2026-02-02 13:00:00.000 (via `occ_ts`)


---

### `epdatabank.oracle.loadsurvey_ht`

**Engine**: ReplacingMergeTree | **Live Rows**: 10,988,617
**Date Range**: 2026-01-01 00:00:00.000 to 2026-04-04 23:30:00.000 (via `REALTIMECLOCK`)


---

### `epdatabank.oracle.events_daywise_h`

**Engine**: ReplacingMergeTree | **Live Rows**: 10,905,583
**Date Range**: 2022-01-01 00:00:00.000 to 2026-04-06 19:51:11.000 (via `EVENT_OCCUR`)


---

### `epdatabank.oracle.mt_meter_monitor`

**Engine**: ReplacingMergeTree | **Live Rows**: 10,000,152
**Date Range**: 1900-01-01 00:00:00.000 to 2299-12-31 23:00:00.000 (via `REPLACE_DATE`)


---

### `epdatabank.oracle.smart_meter_validation`

**Engine**: ReplacingMergeTree | **Live Rows**: 9,501,806
**Date Range**: 2024-08-09 17:39:29.000 to 2026-02-28 18:07:42.000 (via `INST_DT`)


---

### `epdatabank.oracle.smart_meters_billdata_daily`

**Engine**: ReplacingMergeTree | **Live Rows**: 8,989,623
**Date Range**: 2025-01-01 00:00:00.000 to 2025-06-01 00:00:00.000 (via `BILLING_DATE`)


---

### `epdatabank.oracle.lowvoltage_dtr`

**Engine**: ReplacingMergeTree | **Live Rows**: 8,532,991
**Date Range**: 2025-06-01 00:00:00.000 to 2026-04-05 18:00:00.000 (via `TS`)


---

### `epdatabank.oracle.cmtdeposite_t`

**Engine**: ReplacingMergeTree | **Live Rows**: 8,514,653
**Date Range**: 1900-01-01 00:00:00.000 to 2026-12-12 00:00:00.000 (via `DTPYT`)


---

### `epdatabank.oracle.cmtconsumer_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 8,514,530
**Date Range**: 1900-01-01 00:00:00.000 to 2026-04-06 00:00:00.000 (via `SUPP_RELEASE_DATE`)


---

### `epdatabank.smdata.t_bpp_sp`

**Engine**: ReplacingMergeTree | **Live Rows**: 8,478,636
**Date Range**: 2024-03-22 11:31:51.447 to 2026-04-06 16:40:26.000 (via `entry_ts`)


---

### `epdatabank.oracle.consumer_mapping`

**Engine**: ReplacingMergeTree | **Live Rows**: 7,878,077
**Date Range**: 2017-01-07 16:28:14.000 to 2026-04-05 07:45:07.000 (via `CREATED_DATE`)


---

### `epdatabank.oracle.smart_meters_billdata`

**Engine**: ReplacingMergeTree | **Live Rows**: 7,604,424
**Date Range**: 2024-04-01 00:00:00.000 to 2026-04-05 18:32:35.000 (via `BILLING_DATE`)


---

### `epdatabank.oracle.mob_ir_lat_lang`

**Engine**: MergeTree | **Live Rows**: 7,292,715
**Date Range**: N/A to N/A (via `None`)


---

### `epdatabank.oracle.master_lat_lang_m`

**Engine**: MergeTree | **Live Rows**: 7,014,245
**Date Range**: N/A to N/A (via `None`)


---

### `epdatabank.oracle.mt_cons_mtr_rel`

**Engine**: ReplacingMergeTree | **Live Rows**: 6,920,000
**Date Range**: 1900-01-01 00:00:00.000 to 2026-10-25 00:00:00.000 (via `MTROPNRDGDT`)


---

### `epdatabank.oracle.volt_missing_dtr_old`

**Engine**: ReplacingMergeTree | **Live Rows**: 6,830,177
**Date Range**: 2025-06-01 00:00:00.000 to 2025-12-31 08:30:00.000 (via `TS`)


---

### `epdatabank.smdata.t_consumerlastcommunication`

**Engine**: ReplacingMergeTree | **Live Rows**: 6,623,494
**Date Range**: 2024-03-22 11:31:50.437 to 2026-04-07 04:38:54.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_sat_bpp`

**Engine**: ReplacingMergeTree | **Live Rows**: 6,599,868
**Date Range**: 2024-10-01 to 2026-03-01 (via `logdate`)


---

### `epdatabank.smdata.t_nw_dlp`

**Engine**: ReplacingMergeTree | **Live Rows**: 6,406,489
**Date Range**: 2024-07-06 15:09:03.700 to 2026-04-06 16:21:23.000 (via `entry_ts`)


---

### `epdatabank.oracle.newconnection_register`

**Engine**: ReplacingMergeTree | **Live Rows**: 5,492,699
**Date Range**: 1989-10-25 00:00:00.000 to 2026-04-06 11:16:32.000 (via `REGISTERED_ON`)


---

### `epdatabank.smdata.t_nw_cbpp`

**Engine**: ReplacingMergeTree | **Live Rows**: 5,037,614
**Date Range**: 2025-09-08 14:05:21.000 to 2026-04-06 16:15:00.000 (via `entry_ts`)


---

### `epdatabank.smdata.t_nw_dlp_agg`

**Engine**: ReplacingMergeTree | **Live Rows**: 4,848,754
**Date Range**: 2024-07-06 to 2026-02-20 (via `ts`)


---

### `epdatabank.smdata.t_bpp_cons`

**Engine**: ReplacingMergeTree | **Live Rows**: 4,388,042
**Date Range**: 2024-02-01 00:00:00.000 to 2025-12-01 00:00:00.000 (via `fr_ts`)


---

### `epdatabank.oracle.complaint_details`

**Engine**: ReplacingMergeTree | **Live Rows**: 3,504,196
**Date Range**: 1999-02-13 00:52:00.000 to 2026-04-06 12:31:25.000 (via `COMPLAINT_GIVEN_ON`)


---

### `epdatabank.oracle.lowvoltage_dtr_old`

**Engine**: ReplacingMergeTree | **Live Rows**: 3,339,314
**Date Range**: 2025-06-01 00:00:00.000 to 2025-12-31 00:00:00.000 (via `TS`)


---

### `epdatabank.smdata.s_dtr_master`

**Engine**: ReplacingMergeTree | **Live Rows**: 3,132,792
**Date Range**: 2024-06-28 12:33:08.003 to 2026-02-25 16:36:01.223 (via `entrydatetime`)


---

### `epdatabank.smdata.t_bpp_tp`

**Engine**: ReplacingMergeTree | **Live Rows**: 3,070,566
**Date Range**: 2024-03-22 11:31:50.690 to 2026-04-06 16:23:24.000 (via `entry_ts`)


---

### `epdatabank.oracle.events_daywise_hdtr`

**Engine**: ReplacingMergeTree | **Live Rows**: 2,935,292
**Date Range**: 2025-04-14 15:35:24.000 to 2026-04-05 23:59:00.000 (via `EVENT_OCCUR`)


---

### `epdatabank.oracle.sm_invoice_quantity`

**Engine**: ReplacingMergeTree | **Live Rows**: 2,831,483
**Date Range**: 2026-02-06 21:46:45.000 to 2026-02-06 23:54:46.000 (via `CREATE_DT`)


---

### `epdatabank.oracle.dau_inspection_scs`

**Engine**: MergeTree | **Live Rows**: 2,740,004
**Date Range**: 2024-06-03 16:23:52.000 to 2025-05-17 19:38:14.000 (via `CREATE_DATE`)


---

### `epdatabank.smdata.t_nw_datacoverage`

**Engine**: ReplacingMergeTree | **Live Rows**: 2,570,810
**Date Range**: 2024-06-17 to 2025-12-10 (via `ts`)


---

### `epdatabank.oracle.ht_events`

**Engine**: ReplacingMergeTree | **Live Rows**: 2,255,383
**Date Range**: 2025-02-27 23:11:39.000 to 2026-03-06 14:46:12.000 (via `METER_READING_TIMESTAMP`)


---

### `epdatabank.oracle.adani_sm`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,880,210
**Date Range**: 2024-08-22 22:30:04.000 to 2026-04-05 18:21:09.000 (via `DATA_SENT_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `PH1_100` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UDC_6MNTHS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `PH3_200` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `EA_SERVICES` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `DL_6MNTHS` | Nullable(String) | 99.88% | 0.0% | 0.0% |
| `DEDICATED_DTR` | Nullable(String) | 99.76% | 0.0% | 0.0% |
| `MTR_STATUS` | Nullable(Float64) | 99.59% | 0.0% | 0.0% |
| `OTHER_BOQ` | Nullable(String) | 99.49% | 0.0% | 0.0% |
| `NILL_6MNTHS` | Nullable(String) | 99.35% | 0.0% | 0.0% |
| `EXCEP` | Nullable(String) | 99.13% | 0.0% | 0.0% |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 93.22% | 0.0% | 0.0% |
| `NEWCONNECTION_REGISTRATION` | Nullable(String) | 92.89% | 0.0% | 0.0% |
| `CHECK_MTR` | Nullable(String) | 91.25% | 0.0% | 0.0% |
| `LASTMONTH_PRIORITY` | Nullable(String) | 70.37% | 0.0% | 0.0% |
| `METERING_SIDE` | Nullable(String) | 52.35% | 0.0% | 0.0% |
| `BOQ_SCNO` | Nullable(String) | 48.66% | 0.0% | 0.0% |
| `LAST_BLISSUE_DT` | Nullable(DateTime64(3)) | 40.66% | 0.0% | 0.0% |
| `RECORD_STATUS` | Nullable(String) | 40.13% | 0.0% | 0.0% |
| `DEF_AVG` | Nullable(Int64) | 25.82% | 0.0% | 6.19% |
| `PRIORITY` | Nullable(String) | 24.12% | 0.0% | 0.0% |
| `DATA_SENT` | Nullable(String) | 5.52% | 0.0% | 0.0% |
| `LAT` | Nullable(String) | 5.38% | 0.0% | 0.0% |
| `LANG` | Nullable(String) | 5.38% | 0.0% | 0.0% |
| `DATA_SENT_DT` | Nullable(DateTime64(3)) | 5.19% | 0.0% | 0.0% |
| `MTR_RATIO` | Nullable(String) | 4.04% | 0.0% | 0.0% |
| `CAPACITY` | Nullable(String) | 0.73% | 0.0% | 0.0% |
| `FLAG` | Nullable(String) | 0.43% | 0.0% | 0.0% |
| `METER_NUMBER` | Nullable(String) | 0.39% | 0.0% | 0.0% |
| `IS_MTR_INST` | Nullable(String) | 0.26% | 0.0% | 0.0% |
| `FEEDER_CODE` | Nullable(String) | 0.14% | 0.0% | 0.0% |
| `STRUCTURE_CODE` | Nullable(String) | 0.11% | 0.0% | 0.0% |
| `DTR_PH` | Nullable(String) | 0.01% | 0.0% | 0.0% |

---

### `epdatabank.oracle.gis_survey_11kv`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,871,454
**Date Range**: 2020-06-25 17:45:35.000 to 2026-04-06 15:39:12.000 (via `CREATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `F_LAT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `F_LONG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GROUP_NO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SS_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SS_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_UP_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_UP_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `IS_MAP_EDITED` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MAP_EDITED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `MAP_EDITED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MAP_EDITED_BY_ROLE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MAP_EDITED_IP` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_COMPLETED` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FIXURE_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AB_SWITCH_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_SUPPORT_NO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TREE_CLEARENCE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `INSULATOR_DEFECTS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RESTRINGING` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `IMAGE_3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CROSS_COMMUN` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AB_NUMBER` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `EDITED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GPS_ACCURACY` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `CAPACITY_RATING` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `RECLOSER_TYPE` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `TOPCLEAT_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `STRUT_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `CROSS_EHT` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `CROSSARM_DEFECTS` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `STRAY_DEFECTS` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `HTLT_CLEARANCE` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `OTHER_DEFFECTS` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `CROSS_6_3KV_ID` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `CONDUCTOR_DEFECTS` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `AB_SWITCH_DEFECTS` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `TREE_CLEARANCE` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `INTERMEDIATE_POLE` | Nullable(String) | 99.95% | 0.0% | 0.0% |
| `RMU_SLNO` | Nullable(String) | 99.95% | 0.0% | 0.0% |
| `RMU_MAKE` | Nullable(String) | 99.95% | 0.0% | 0.0% |
| `CROSS_33KV_ID` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `DELETED_BY` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `DTR_REMARKS` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `RMU_TYPE` | Nullable(String) | 99.93% | 0.0% | 0.0% |
| `CHECKCONDITION_HT` | Nullable(String) | 99.92% | 0.0% | 0.0% |
| `NEW_CID` | Nullable(String) | 99.92% | 0.0% | 0.0% |
| `CROSS_REMARKS` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `CROSS_LT_CKT` | Nullable(String) | 99.9% | 0.0% | 0.0% |
| `CROSS_11KV_ID` | Nullable(String) | 99.88% | 0.0% | 0.0% |
| `DISTANCE_REMARKS` | Nullable(String) | 99.87% | 0.0% | 0.0% |
| `POLE_DEFECTS` | Nullable(String) | 99.87% | 0.0% | 0.0% |
| `CROSSING_TYPE` | Nullable(String) | 99.82% | 0.0% | 0.0% |
| `JHC` | Nullable(String) | 99.76% | 0.0% | 0.0% |
| `SAG_CONSTANT` | Nullable(Float64) | 99.76% | 0.0% | 0.0% |
| `HT_SCNO` | Nullable(String) | 99.72% | 0.0% | 0.0% |
| `HT_STATUS` | Nullable(String) | 99.72% | 0.0% | 0.0% |
| `DTR_PRO_EXT` | Nullable(String) | 99.71% | 0.0% | 0.0% |
| `LINE_SURVEY_TYPE` | Nullable(String) | 99.63% | 0.0% | 0.0% |
| `DMS_VERSION` | Nullable(String) | 99.56% | 0.0% | 0.0% |
| `LOCATION_TYPE` | Nullable(String) | 99.15% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 99.08% | 0.0% | 0.0% |
| `UPDATE_REMARKS` | Nullable(String) | 99.03% | 0.0% | 0.0% |
| `NO_ABSWITCHS` | Nullable(String) | 98.92% | 0.0% | 0.0% |
| `LT_SURVEY_TYPE` | Nullable(String) | 98.85% | 0.0% | 0.0% |
| `IMAGE_2` | Nullable(String) | 98.68% | 0.0% | 0.0% |
| `TAPPING_DATE` | Nullable(DateTime64(3)) | 98.67% | 0.0% | 0.0% |
| `TAPPING_BY` | Nullable(String) | 98.65% | 0.0% | 0.0% |
| `NUM_OTHER_CABLES` | Nullable(Float64) | 98.28% | 0.0% | 0.0% |
| `POLE_SURVEY_TYPE` | Nullable(String) | 98.21% | 0.0% | 0.0% |
| `LOCATION_ID` | Nullable(String) | 98.11% | 0.0% | 0.0% |
| `GIS_ID` | Nullable(String) | 98.11% | 0.0% | 0.0% |
| `ESTIMATE_NO` | Nullable(String) | 98.11% | 0.0% | 0.0% |
| `SURVEY_TYPE` | Nullable(String) | 97.65% | 0.0% | 0.0% |
| `NO_33KV` | Nullable(Float64) | 96.49% | 0.0% | 2.31% |
| `IMAGE_1` | Nullable(String) | 96.21% | 0.0% | 0.0% |
| `CHECKCONDITION_DTR` | Nullable(String) | 95.1% | 0.0% | 0.0% |
| `NO_11KV` | Nullable(Float64) | 94.91% | 0.0% | 2.0% |
| `MULTI_CKT_ID` | Nullable(String) | 94.47% | 0.0% | 0.0% |
| `SUPPORT_NO` | Nullable(String) | 94.39% | 0.0% | 0.0% |
| `BIFURCATION_DT` | Nullable(DateTime64(3)) | 93.7% | 0.0% | 0.0% |
| `BIFURCATION_REMARKS` | Nullable(String) | 93.66% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 92.54% | 0.0% | 0.0% |
| `IS_EDITED` | Nullable(String) | 92.48% | 0.0% | 0.0% |
| `TAPPING_POINTS_NO` | Nullable(String) | 91.0% | 0.0% | 0.0% |
| `TAPPING_LOCNAME` | Nullable(String) | 89.6% | 0.0% | 0.0% |
| `NO_LT_CKT` | Nullable(String) | 88.65% | 0.0% | 0.0% |
| `DIFF_VOLTAGES` | Nullable(String) | 83.77% | 0.0% | 0.0% |
| `DTR_SNO` | Nullable(String) | 83.31% | 0.0% | 0.0% |
| `DTR_MAKE` | Nullable(String) | 83.28% | 0.0% | 0.0% |
| `DTR_AB` | Nullable(String) | 83.22% | 0.0% | 0.0% |
| `TYPE_OF_LOAD` | Nullable(String) | 83.22% | 0.0% | 0.0% |
| `DTR_LOCATION_TYPE` | Nullable(String) | 83.22% | 0.0% | 0.0% |
| `DTR_STRUCTURE` | Nullable(String) | 82.71% | 0.0% | 0.0% |
| `IS_LTCKT_AVAILABLE` | Nullable(String) | 82.69% | 0.0% | 0.0% |
| `DTR_PHASE` | Nullable(String) | 82.67% | 0.0% | 0.0% |
| `DTR_CAPACITY` | Nullable(String) | 82.67% | 0.0% | 0.0% |
| `DTR_CODE` | Nullable(String) | 82.62% | 0.0% | 0.0% |
| `DTR_ID` | Nullable(String) | 82.6% | 0.0% | 0.0% |
| `DTR_LOC_NAME` | Nullable(String) | 82.57% | 0.0% | 0.0% |
| `CKT_TYPE` | Nullable(String) | 82.47% | 0.0% | 0.0% |
| `DTR_AVAILABLE` | Nullable(String) | 82.44% | 0.0% | 0.0% |
| `DTR_STATUS` | Nullable(String) | 82.21% | 0.0% | 0.0% |
| `NO_LT` | Nullable(Float64) | 82.19% | 0.0% | 0.69% |
| `POLE_STRUCTURE` | Nullable(String) | 79.79% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 79.3% | 0.0% | 0.0% |
| `DEFFECTS_AVAILABLE` | Nullable(String) | 71.3% | 0.0% | 0.0% |
| `CURR_DISTANCE` | Nullable(Float64) | 71.02% | 0.0% | 0.01% |
| `CURRENT_LAT` | Nullable(String) | 70.37% | 0.0% | 0.0% |
| `CURRENT_LONG` | Nullable(String) | 70.37% | 0.0% | 0.0% |
| `POLE_CONCRETE` | Nullable(String) | 70.26% | 0.0% | 0.0% |
| `WO_ID` | Nullable(String) | 69.33% | 0.0% | 0.0% |
| `IS_FEEDER_TYPE` | Nullable(String) | 69.33% | 0.0% | 0.0% |
| `POLE_PAINT_CODE` | Nullable(String) | 64.54% | 0.0% | 0.0% |
| `IS_MULTICKT` | Nullable(String) | 54.49% | 0.0% | 0.0% |
| `FEEDER_LENGTH` | Nullable(Float64) | 34.43% | 0.0% | 0.53% |
| `WO_STATUS` | Nullable(String) | 32.69% | 0.0% | 0.0% |
| `IME_NO` | Nullable(String) | 1.85% | 0.0% | 0.0% |
| `TAPPING_POINT` | Nullable(String) | 1.85% | 0.0% | 0.0% |
| `CKT_NO` | Nullable(String) | 1.85% | 0.0% | 0.0% |
| `END_POLE` | Nullable(String) | 1.68% | 0.0% | 0.0% |
| `PIN_CUT` | Nullable(String) | 0.84% | 0.0% | 0.0% |
| `POLE_TYPE` | Nullable(String) | 0.8% | 0.0% | 0.0% |
| `POLE_HEIGHT` | Nullable(String) | 0.8% | 0.0% | 0.0% |
| `POLE_SUPPORT` | Nullable(String) | 0.78% | 0.0% | 0.0% |
| `DISTANCE` | Nullable(String) | 0.24% | 0.0% | 0.0% |
| `CONDUCTOR_SIZE` | Nullable(String) | 0.2% | 0.0% | 0.0% |
| `SEC_CODE` | Nullable(String) | 0.19% | 0.0% | 0.0% |
| `POLE_CONFIG` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_ea_fdr_wise_cnsr_cons_dp`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,870,132
**Date Range**: 2024-08-01 to 2026-03-05 (via `logdate`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `lt_cnsr_cnt_master` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `lt_cnsr_cnt_cons` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `lt_cnsr_cons_kwh_mf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `cnsr_cnt_cons` | Nullable(Int64) | 3.91% | 0.0% | 0.0% |
| `cnsr_cons_kwh_mf` | Nullable(Float64) | 3.91% | 0.0% | 0.68% |

---

### `epdatabank.oracle.gis_survey_lt`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,833,593
**Date Range**: 2023-08-04 13:20:56.000 to 2026-04-06 15:21:38.000 (via `CREATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `NO_AGL_SCS` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `NO_AQUA_SCS` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `NO_INDUSTRIAL_SCS` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `RMU_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TOTAL_SERVICE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `FEEDER_LENGTH` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `WO_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `NEW_CID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_END_POLE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `IS_MAP_EDITED` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `IS_FEEDER_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_COMPLETED` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RESTRINGING` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TREE_CLEARENCE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `IMAGE_3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TAPPING_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `TAPPING_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `EDITED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DMS_VERSION` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GPS_ACCURACY` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `TC_CROSS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `MAP_EDITED_DT` | Nullable(DateTime64(3)) | 99.99% | 0.0% | 0.0% |
| `MAP_EDITED_BY` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `MAP_EDITED_BY_ROLE` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `MAP_EDITED_IP` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `TM_CROSS` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `INSULATOR_TYPE` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `FEEDERPILLET_OUTGN_CKT` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `LT_33KV_CROSS` | Nullable(String) | 99.89% | 0.0% | 0.0% |
| `HTLT_CLEARANCE` | Nullable(String) | 99.87% | 0.0% | 0.0% |
| `STRUT_DEFFECTS` | Nullable(String) | 99.86% | 0.0% | 0.0% |
| `NO_6_3KV` | Nullable(Float64) | 99.82% | 0.0% | 0.0% |
| `LT_CROSS` | Nullable(String) | 99.81% | 0.0% | 0.0% |
| `OTHER_DEFFECTS` | Nullable(String) | 99.75% | 0.0% | 0.0% |
| `INSULATOR_DEFFECTS` | Nullable(String) | 99.71% | 0.0% | 0.0% |
| `SAG_CONSTANT` | Nullable(Float64) | 99.59% | 0.0% | 0.0% |
| `LINE_CONVERSION` | Nullable(String) | 99.56% | 0.0% | 0.0% |
| `STRAY_DEFFECTS` | Nullable(String) | 99.55% | 0.0% | 0.0% |
| `LT_6_3KV_CROSS` | Nullable(String) | 99.53% | 0.0% | 0.0% |
| `SERVICE_PILLERTYPE` | Nullable(String) | 99.45% | 0.0% | 0.0% |
| `UPDATE_REMARKS` | Nullable(String) | 99.31% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 99.16% | 0.0% | 0.0% |
| `IS_EDITED` | Nullable(String) | 99.15% | 0.0% | 0.0% |
| `IMAGE_2` | Nullable(String) | 98.97% | 0.0% | 0.0% |
| `CROSSARM_DEFFECTS` | Nullable(String) | 98.96% | 0.0% | 0.0% |
| `CONDUCTOR_DEFFECTS` | Nullable(String) | 98.85% | 0.0% | 0.0% |
| `LT_11KV_CROSS` | Nullable(String) | 98.44% | 0.0% | 0.0% |
| `LOCATION_TYPE` | Nullable(String) | 98.13% | 0.0% | 0.0% |
| `CABLE_SIZE` | Nullable(String) | 98.13% | 0.0% | 0.0% |
| `NO_CABLES` | Nullable(String) | 98.13% | 0.0% | 0.0% |
| `POLE_DEFFECTS` | Nullable(String) | 98.11% | 0.0% | 0.0% |
| `ESTIMATE_NO` | Nullable(String) | 98.04% | 0.0% | 0.0% |
| `LOCATION_ID` | Nullable(String) | 98.04% | 0.0% | 0.0% |
| `GIS_ID` | Nullable(String) | 98.04% | 0.0% | 0.0% |
| `INTERMEDIATE_POLE` | Nullable(String) | 97.23% | 0.0% | 0.0% |
| `IMAGE_1` | Nullable(String) | 96.69% | 0.0% | 0.0% |
| `LINE_SURVEY_TYPE` | Nullable(String) | 95.93% | 0.0% | 0.0% |
| `POLE_SURVEY_TYPE` | Nullable(String) | 95.63% | 0.0% | 0.0% |
| `NO_33KV` | Nullable(Float64) | 92.46% | 0.0% | 7.37% |
| `MULTI_CKT_ID` | Nullable(String) | 92.46% | 0.0% | 0.0% |
| `NO_LT` | Nullable(Float64) | 92.13% | 0.0% | 6.19% |
| `NO_11KV` | Nullable(Float64) | 92.08% | 0.0% | 0.95% |
| `CKT_NO` | Nullable(String) | 91.93% | 0.0% | 0.0% |
| `CKT_TYPE` | Nullable(String) | 91.89% | 0.0% | 0.0% |
| `TAPPING_POINTS_NO` | Nullable(String) | 86.45% | 0.0% | 0.0% |
| `TAPPING_LOCNAME` | Nullable(String) | 86.43% | 0.0% | 0.0% |
| `STL_SOURCE` | Nullable(String) | 79.86% | 0.0% | 0.0% |
| `NUM_OTHER_CABLES` | Nullable(Float64) | 79.06% | 0.0% | 0.0% |
| `IS_DOUBLEFEEDING` | Nullable(String) | 74.84% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 63.2% | 0.0% | 0.0% |
| `STL_METER` | Nullable(String) | 51.59% | 0.0% | 0.0% |
| `STL_SWITCH` | Nullable(String) | 51.59% | 0.0% | 0.0% |
| `NUM_SCS` | Nullable(Float64) | 50.27% | 0.0% | 0.0% |
| `POLE_PAINT_CODE` | Nullable(String) | 43.15% | 0.0% | 0.0% |
| `DISTANCE` | Nullable(Float64) | 8.58% | 0.0% | 1.57% |
| `CURR_DISTANCE` | Nullable(Float64) | 6.91% | 0.0% | 0.01% |
| `POLE_CONCRETE` | Nullable(String) | 6.66% | 0.0% | 0.0% |
| `DEFFECTS_AVAILABLE` | Nullable(String) | 6.45% | 0.0% | 0.0% |
| `CURRENT_LAT` | Nullable(String) | 5.04% | 0.0% | 0.0% |
| `CURRENT_LONG` | Nullable(String) | 5.04% | 0.0% | 0.0% |
| `IS_STREETLIGHT` | Nullable(String) | 3.83% | 0.0% | 0.0% |
| `IS_MULTICKT` | Nullable(String) | 3.83% | 0.0% | 0.0% |
| `IS_CROSSINGS_AV` | Nullable(String) | 3.83% | 0.0% | 0.0% |
| `IME_NO` | Nullable(String) | 1.96% | 0.0% | 0.0% |
| `IS_OTHERSCS` | Nullable(String) | 1.96% | 0.0% | 0.0% |
| `TAPPING_POINT` | Nullable(String) | 1.96% | 0.0% | 0.0% |
| `SECTION_ID` | Nullable(String) | 1.96% | 0.0% | 0.0% |
| `END_POLE` | Nullable(String) | 1.91% | 0.0% | 0.0% |
| `POLE_TYPE` | Nullable(String) | 1.88% | 0.0% | 0.0% |
| `POLE_SUPPORT` | Nullable(String) | 1.88% | 0.0% | 0.0% |
| `PIN_CUT` | Nullable(String) | 1.88% | 0.0% | 0.0% |
| `CONDUCTOR_SIZE` | Nullable(String) | 1.87% | 0.0% | 0.0% |
| `POLE_HEIGHT` | Nullable(String) | 1.82% | 0.0% | 0.0% |
| `LINE_TYPE` | Nullable(String) | 0.85% | 0.0% | 0.0% |
| `LINE_CONFIG` | Nullable(String) | 0.8% | 0.0% | 0.0% |
| `FEEDER_ID` | Nullable(String) | 0.1% | 0.0% | 0.0% |
| `FROM_POLE` | Nullable(Float64) | 0.0% | 0.0% | 10.21% |

---

### `epdatabank.smdata.t_first_communication`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,399,255
**Date Range**: 2024-01-01 00:00:00.000 to 2026-03-06 13:02:00.000 (via `ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `kvah` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `kwh_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `kvah_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `kwh_imp` | Nullable(Float64) | 0.0% | 0.0% | 52.35% |

---

### `epdatabank.smdata.t_ea_dtr_wise_cnsr_cons_monthly`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,287,007
**Date Range**: None to None (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `lt_cnsr_cnt_master` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `lt_cnsr_cnt_cons` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `lt_cnsr_cons_kwh_mf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `cnsr_cnt_cons` | Nullable(Int64) | 10.06% | 0.0% | 0.0% |
| `cnsr_cons_kwh_mf` | Nullable(Float64) | 10.06% | 0.0% | 2.12% |

---

### `epdatabank.smdata.m_sat_meters`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,277,782
**Date Range**: 2024-10-01 to 2026-01-01 (via `startdate`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `orgid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `sat_msn` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `sat_msn_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `phase_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `pddate_ts` | Nullable(DateTime64(3)) | 99.7% | 0.0% | 0.0% |
| `modified_ts` | Nullable(DateTime64(3)) | 99.3% | 0.0% | 0.0% |
| `HES_SAT_PUSH_REMARK` | Nullable(String) | 0.82% | 0.0% | 0.0% |
| `HES_SAT_PUSHDT` | Nullable(DateTime64(3)) | 0.82% | 0.0% | 0.0% |
| `last_masterinserted_ts` | Nullable(Date) | 0.18% | 0.0% | 0.0% |
| `ciruit_no` | Int64 | 0.0% | 0.0% | 97.67% |

---

### `epdatabank.oracle.ht_meter_status`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,146,068
**Date Range**: 2025-03-06 09:05:09.000 to 2026-03-05 17:30:02.000 (via `TIME_STAMP`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `COMM_SOURCE` | Nullable(String) | 1.43% | 0.0% | 0.0% |

---

### `epdatabank.oracle.mis_fct_mats_rmdcmd`

**Engine**: MergeTree | **Live Rows**: 1,125,760
**Date Range**: None to None (via `DT_INSP`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CONTLOAD` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ASSESSED_UNITS` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ACTUALUNITS` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ESTIMATED_LOAD` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ADDITIONAL_LOAD` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `DT_INSP` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REMOVE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAGE` | Nullable(String) | 79.73% | 0.0% | 0.0% |
| `UNITS` | Nullable(Float64) | 5.47% | 0.0% | 0.43% |

---

### `epdatabank.smdata.t_nw_bpp`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,035,702
**Date Range**: 2024-07-06 15:08:47.787 to 2026-04-06 15:37:21.000 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `fundamental_kwh` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `IsPushed` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `IsBillingProcessed` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `wh_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `vah_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `md_w_exp_8_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `md_w_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `md_va_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `md_va_exp_8_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `md_reset_count` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q1_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q1_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q1_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q1_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q1_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q1_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q1_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q1_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q2_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q2_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q2_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q2_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q2_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q2_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q2_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q2_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q3_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q3_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q3_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q3_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q3_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q3_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q3_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q3_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q4_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q4_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q4_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q4_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q4_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q4_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q4_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `varh_q4_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `pf_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `tamp_cnt` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `bill_cnt` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `wh_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% |
| `vah_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% |
| `md_w_exp_7_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% |
| `md_w_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.03% |
| `md_va_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.02% |
| `md_va_exp_7_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% |
| `md_w_imp_8_ts` | Nullable(DateTime64(3)) | 99.35% | 0.0% | 0.0% |
| `md_va_imp_8_ts` | Nullable(DateTime64(3)) | 99.35% | 0.0% | 0.0% |
| `md_w_exp_1_ts` | Nullable(DateTime64(3)) | 96.4% | 0.0% | 0.0% |
| `md_va_exp_1_ts` | Nullable(DateTime64(3)) | 96.4% | 0.0% | 0.0% |
| `md_w_exp_6_ts` | Nullable(DateTime64(3)) | 96.35% | 0.0% | 0.0% |
| `md_va_exp_6_ts` | Nullable(DateTime64(3)) | 96.35% | 0.0% | 0.0% |
| `md_w_exp_2_ts` | Nullable(DateTime64(3)) | 96.34% | 0.0% | 0.0% |
| `md_va_exp_2_ts` | Nullable(DateTime64(3)) | 96.34% | 0.0% | 0.0% |
| `md_w_exp_5_ts` | Nullable(DateTime64(3)) | 96.3% | 0.0% | 0.0% |
| `md_va_exp_5_ts` | Nullable(DateTime64(3)) | 96.3% | 0.0% | 0.0% |
| `md_w_exp_3_ts` | Nullable(DateTime64(3)) | 96.29% | 0.0% | 0.0% |
| `md_va_exp_3_ts` | Nullable(DateTime64(3)) | 96.29% | 0.0% | 0.0% |
| `md_w_exp_4_ts` | Nullable(DateTime64(3)) | 96.28% | 0.0% | 0.0% |
| `md_va_exp_4_ts` | Nullable(DateTime64(3)) | 96.28% | 0.0% | 0.0% |
| `md_w_exp` | Nullable(Float64) | 96.23% | 0.0% | 2.26% |
| `md_w_exp_ts` | Nullable(DateTime64(3)) | 96.23% | 0.0% | 0.0% |
| `md_va_exp` | Nullable(Float64) | 96.23% | 0.0% | 2.19% |
| `md_va_exp_ts` | Nullable(DateTime64(3)) | 96.23% | 0.0% | 0.0% |
| `cum_md_w_imp` | Nullable(Float64) | 96.23% | 0.0% | 0.09% |
| `cum_md_w_exp` | Nullable(Float64) | 96.23% | 0.0% | 2.09% |
| `cum_md_va_imp` | Nullable(Float64) | 96.23% | 0.0% | 0.09% |
| `cum_md_va_exp` | Nullable(Float64) | 96.23% | 0.0% | 2.04% |
| `wh_exp_1` | Nullable(Float64) | 96.23% | 0.0% | 2.82% |
| `wh_exp_2` | Nullable(Float64) | 96.23% | 0.0% | 2.4% |
| `wh_exp_3` | Nullable(Float64) | 96.23% | 0.0% | 2.26% |
| `wh_exp_4` | Nullable(Float64) | 96.23% | 0.0% | 2.37% |
| `wh_exp_5` | Nullable(Float64) | 96.23% | 0.0% | 2.7% |
| `wh_exp_6` | Nullable(Float64) | 96.23% | 0.0% | 2.99% |
| `vah_exp_1` | Nullable(Float64) | 96.23% | 0.0% | 2.8% |
| `vah_exp_2` | Nullable(Float64) | 96.23% | 0.0% | 2.35% |
| `vah_exp_3` | Nullable(Float64) | 96.23% | 0.0% | 2.22% |
| `vah_exp_4` | Nullable(Float64) | 96.23% | 0.0% | 2.33% |
| `vah_exp_5` | Nullable(Float64) | 96.23% | 0.0% | 2.66% |
| `vah_exp_6` | Nullable(Float64) | 96.23% | 0.0% | 2.95% |
| `md_w_exp_1` | Nullable(Float64) | 96.23% | 0.0% | 3.07% |
| `md_w_exp_2` | Nullable(Float64) | 96.23% | 0.0% | 2.59% |
| `md_w_exp_3` | Nullable(Float64) | 96.23% | 0.0% | 2.47% |
| `md_w_exp_4` | Nullable(Float64) | 96.23% | 0.0% | 2.57% |
| `md_w_exp_5` | Nullable(Float64) | 96.23% | 0.0% | 2.93% |
| `md_w_exp_6` | Nullable(Float64) | 96.23% | 0.0% | 3.23% |
| `md_va_exp_1` | Nullable(Float64) | 96.23% | 0.0% | 3.04% |
| `md_va_exp_2` | Nullable(Float64) | 96.23% | 0.0% | 2.55% |
| `md_va_exp_3` | Nullable(Float64) | 96.23% | 0.0% | 2.43% |
| `md_va_exp_4` | Nullable(Float64) | 96.23% | 0.0% | 2.52% |
| `md_va_exp_5` | Nullable(Float64) | 96.23% | 0.0% | 2.9% |
| `md_va_exp_6` | Nullable(Float64) | 96.23% | 0.0% | 3.21% |
| `mdas_ts` | Nullable(DateTime64(3)) | 91.17% | 0.0% | 0.0% |
| `mtr_typ` | Nullable(Int64) | 91.15% | 0.0% | 0.0% |
| `phase` | Nullable(Int64) | 91.15% | 0.0% | 0.0% |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 16.97% | 0.0% | 0.0% |
| `pull_ts` | Nullable(DateTime64(3)) | 8.85% | 0.0% | 0.0% |
| `push_ts` | Nullable(DateTime64(3)) | 8.85% | 0.0% | 0.0% |
| `q_ts` | Nullable(DateTime64(3)) | 8.85% | 0.0% | 0.0% |
| `db_ts` | Nullable(DateTime64(3)) | 8.85% | 0.0% | 0.0% |
| `md_w_imp_7_ts` | Nullable(DateTime64(3)) | 7.63% | 0.0% | 0.0% |
| `md_va_imp_7_ts` | Nullable(DateTime64(3)) | 7.47% | 0.0% | 0.0% |
| `md_w_imp_6_ts` | Nullable(DateTime64(3)) | 4.77% | 0.0% | 0.0% |
| `md_va_imp_6_ts` | Nullable(DateTime64(3)) | 4.62% | 0.0% | 0.0% |
| `md_w_imp_5_ts` | Nullable(DateTime64(3)) | 4.09% | 0.0% | 0.0% |
| `md_w_imp_1_ts` | Nullable(DateTime64(3)) | 4.04% | 0.0% | 0.0% |
| `md_w_imp_2_ts` | Nullable(DateTime64(3)) | 4.02% | 0.0% | 0.0% |
| `md_va_imp_1_ts` | Nullable(DateTime64(3)) | 3.97% | 0.0% | 0.0% |
| `md_va_imp_5_ts` | Nullable(DateTime64(3)) | 3.95% | 0.0% | 0.0% |
| `md_va_imp_2_ts` | Nullable(DateTime64(3)) | 3.93% | 0.0% | 0.0% |
| `wh_imp_8` | Nullable(Float64) | 3.77% | 0.0% | 96.23% |
| `vah_imp_8` | Nullable(Float64) | 3.77% | 0.0% | 96.23% |
| `md_w_imp_8` | Nullable(Float64) | 3.77% | 0.0% | 96.23% |
| `md_va_imp_8` | Nullable(Float64) | 3.77% | 0.0% | 96.23% |
| `wh_imp_7` | Nullable(Float64) | 3.73% | 0.0% | 1.81% |
| `vah_imp_7` | Nullable(Float64) | 3.73% | 0.0% | 1.74% |
| `md_w_imp_7` | Nullable(Float64) | 3.73% | 0.0% | 4.02% |
| `md_va_imp_7` | Nullable(Float64) | 3.73% | 0.0% | 3.84% |
| `md_w_imp_3_ts` | Nullable(DateTime64(3)) | 3.72% | 0.0% | 0.0% |
| `md_va_imp_3_ts` | Nullable(DateTime64(3)) | 3.65% | 0.0% | 0.0% |
| `md_w_imp_4_ts` | Nullable(DateTime64(3)) | 3.52% | 0.0% | 0.0% |
| `md_va_imp_4_ts` | Nullable(DateTime64(3)) | 3.43% | 0.0% | 0.0% |
| `md_w_imp_ts` | Nullable(DateTime64(3)) | 1.05% | 0.0% | 0.0% |
| `md_va_imp_ts` | Nullable(DateTime64(3)) | 0.99% | 0.0% | 0.0% |
| `wh_imp_3` | Nullable(Float64) | 0.03% | 0.0% | 1.43% |
| `vah_imp_3` | Nullable(Float64) | 0.03% | 0.0% | 1.37% |
| `wh_imp_5` | Nullable(Float64) | 0.01% | 0.0% | 1.81% |
| `vah_imp_5` | Nullable(Float64) | 0.01% | 0.0% | 1.71% |
| `wh_exp` | Nullable(Float64) | 0.0% | 0.0% | 98.31% |
| `vah_exp` | Nullable(Float64) | 0.0% | 0.0% | 98.26% |
| `varh_q2` | Nullable(Float64) | 0.0% | 0.0% | 98.48% |
| `varh_q3` | Nullable(Float64) | 0.0% | 0.0% | 98.5% |

---

### `epdatabank.smdata.t_event_sp_unmapped`

**Engine**: ReplacingMergeTree | **Live Rows**: 847,052
**Date Range**: 2025-12-02 12:08:36.000 to 2026-03-06 14:01:19.000 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `evnt_mdm_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `vah_imp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `vah_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `xmlfilename` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `log_seq_no` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `i_n` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `mtr_typ` | Nullable(Int64) | 87.74% | 0.0% | 0.0% |
| `phase` | Nullable(Int64) | 87.74% | 0.0% | 0.0% |
| `mdas_ts` | Nullable(DateTime64(3)) | 87.74% | 0.0% | 0.0% |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 81.7% | 0.0% | 0.0% |
| `pull_ts` | Nullable(DateTime64(3)) | 12.26% | 0.0% | 0.0% |
| `push_ts` | Nullable(DateTime64(3)) | 12.26% | 0.0% | 0.0% |
| `q_ts` | Nullable(DateTime64(3)) | 12.26% | 0.0% | 0.0% |
| `db_ts` | Nullable(DateTime64(3)) | 12.26% | 0.0% | 0.0% |
| `v` | Nullable(Float64) | 6.42% | 0.0% | 0.0% |
| `i_p` | Nullable(Float64) | 6.42% | 0.0% | 21.82% |
| `pf` | Nullable(Float64) | 6.42% | 0.0% | 0.23% |
| `wh_imp` | Nullable(Float64) | 6.42% | 0.0% | 0.0% |
| `tamp_cnt` | Nullable(Int64) | 6.42% | 0.0% | 0.0% |
| `wh_exp` | Nullable(Float64) | 6.42% | 0.0% | 76.05% |

---

### `epdatabank.oracle.htbpbillprocess_t`

**Engine**: ReplacingMergeTree | **Live Rows**: 831,098
**Date Range**: 2008-01-16 11:06:50.000 to 2026-02-09 16:58:54.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `RNC_NPH_BMD` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `RNC_NPH_BMD_PENAL` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `RNC_NPH_BMD_CHARGE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `RNC_PH_BMD_CHARGE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `RNC_PH_BMD_PENAL` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `SAP_DEM_FIN` | Nullable(String) | 99.85% | 0.0% | 0.0% |
| `TEMP_SUPPLY` | Nullable(String) | 99.57% | 0.0% | 0.0% |
| `RNC_PH_BMD` | Nullable(Float64) | 99.21% | 0.0% | 0.76% |
| `MODIFY_SAO` | Nullable(String) | 99.19% | 0.0% | 0.0% |
| `MODIFY_SAO_DATE` | Nullable(DateTime64(3)) | 99.19% | 0.0% | 0.0% |
| `MODIFY_UDC` | Nullable(String) | 99.03% | 0.0% | 0.0% |
| `OPEN_ACCESS` | Nullable(String) | 98.85% | 0.0% | 0.0% |
| `RNC_EXEMPTED` | Nullable(String) | 97.94% | 0.0% | 0.0% |
| `FPPCA_AMOUNT4` | Nullable(Float64) | 97.08% | 0.0% | 0.51% |
| `NET_METERING` | Nullable(String) | 96.51% | 0.0% | 0.0% |
| `SOLAR_INCENTIVE` | Nullable(Float64) | 96.4% | 0.0% | 3.51% |
| `SMT_MTR` | Nullable(String) | 96.39% | 0.0% | 0.0% |
| `OFFICE_ID` | Nullable(String) | 94.16% | 0.0% | 0.0% |
| `FPPCA_AMOUNT3` | Nullable(Float64) | 90.13% | 0.0% | 1.63% |
| `SUBMODULE_ID` | Nullable(String) | 87.56% | 0.0% | 0.0% |
| `MODULE_ID` | Nullable(String) | 87.27% | 0.0% | 0.0% |
| `GREEN_BKWH` | Nullable(Float64) | 86.7% | 0.0% | 13.26% |
| `GREEN_CHARGE` | Nullable(Float64) | 86.7% | 0.0% | 13.26% |
| `EXP_DEMAND` | Nullable(Float64) | 86.7% | 0.0% | 13.22% |
| `SUBECH_TOTAL` | Nullable(Float64) | 84.76% | 0.0% | 15.23% |
| `SUBMTR_BKVAH` | Nullable(Float64) | 84.76% | 0.0% | 15.23% |
| `SUBECH_RATE` | Nullable(Float64) | 84.76% | 0.0% | 15.23% |
| `SUBED_UNITS` | Nullable(Float64) | 84.76% | 0.0% | 15.23% |
| `SUBED_CHARGE` | Nullable(Float64) | 84.76% | 0.0% | 15.23% |
| `MAINED_UNITS` | Nullable(Float64) | 84.76% | 0.0% | 15.22% |
| `MAINED_CHARGE` | Nullable(Float64) | 84.76% | 0.0% | 15.22% |
| `ED_RATE` | Nullable(Float64) | 81.47% | 0.0% | 0.62% |
| `FPPCA_AMOUNT2` | Nullable(Float64) | 77.78% | 0.0% | 0.79% |
| `FPPCA_AMOUNT1` | Nullable(Float64) | 77.4% | 0.0% | 7.85% |
| `FPPCA_CHG` | Nullable(Float64) | 77.17% | 0.0% | 0.8% |
| `MODIFY_UDC_DATE` | Nullable(DateTime64(3)) | 70.91% | 0.0% | 0.0% |
| `RNC_BMD_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_BMD_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_BMD_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_BMD_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.06% |
| `RNC_DCH_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_DCH_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_DCH_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_DCH_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_BMD_PENAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.11% |
| `RNC_BMD_PENAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.14% |
| `RNC_BMD_PENAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.14% |
| `RNC_BMD_PENAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.16% |
| `RNC_BMDPENAL_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.12% |
| `RNC_BMDPENAL_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.15% |
| `RNC_BMDPENAL_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.14% |
| `RNC_BMDPENAL_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.16% |
| `RNC_BKWH_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_BKWH_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_BKWH_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_BKWH_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.06% |
| `RNC_ECH_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_ECH_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_ECH_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.07% |
| `RNC_ECH_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.06% |
| `RNC_ECH_PENAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.11% |
| `RNC_ECH_PENAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.14% |
| `RNC_ECH_PENAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.14% |
| `RNC_ECH_PENAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.16% |
| `RNC_KVAHPENAL_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.11% |
| `RNC_KVAHPENAL_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.14% |
| `RNC_KVAHPENAL_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.14% |
| `RNC_KVAHPENAL_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.16% |
| `GRIDSUPPORT_CHARGE` | Nullable(Float64) | 69.17% | 0.0% | 28.28% |
| `RNC_BMD_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.57% |
| `RNC_BMD_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.57% |
| `RNC_BKWH_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.57% |
| `RNC_BKWH_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.57% |
| `RNC_DCH_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.57% |
| `RNC_DCH_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.57% |
| `RNC_ECH_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.57% |
| `RNC_ECH_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.57% |
| `RNC_BMD_PENAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.63% |
| `RNC_BMD_PENAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.78% |
| `RNC_ECH_PENAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.78% |
| `RNC_ECH_PENAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.63% |
| `RNC_BMDPENAL_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.64% |
| `RNC_BMDPENAL_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.78% |
| `RNC_KVAHPENAL_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.63% |
| `RNC_KVAHPENAL_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.78% |
| `RNC_COLBKVAH1` | Nullable(Float64) | 69.17% | 0.0% | 30.82% |
| `RNC_COLBKVAH2` | Nullable(Float64) | 69.17% | 0.0% | 30.83% |
| `RNC_COLBKVAH_CHARGE2` | Nullable(Float64) | 69.17% | 0.0% | 30.83% |
| `RNC_COLBKVAH_CHARGE1` | Nullable(Float64) | 69.17% | 0.0% | 30.82% |
| `TRUEUP_CHG` | Nullable(Float64) | 64.01% | 0.0% | 26.51% |
| `AQUA_SUBCIDY` | Nullable(Float64) | 62.78% | 0.0% | 37.14% |
| `PR_EX_ENG_UNIT` | Nullable(Float64) | 55.03% | 0.0% | 44.12% |
| `TRANSMISSION_CASH` | Nullable(Float64) | 53.82% | 0.0% | 46.18% |
| `MAIL_FLAG` | Nullable(String) | 49.27% | 0.0% | 0.0% |
| `LOAD_INCENTIVE` | Nullable(Float64) | 48.71% | 0.0% | 50.42% |
| `ENG_PEAK` | Nullable(Float64) | 43.39% | 0.0% | 56.61% |
| `ENG_OFF_PEAK` | Nullable(Float64) | 43.39% | 0.0% | 56.61% |
| `ENG_NORMAL` | Nullable(Float64) | 43.39% | 0.0% | 56.61% |
| `ENG_P_UNITS` | Nullable(Float64) | 43.39% | 0.0% | 56.61% |
| `ENG_OP_UNITS` | Nullable(Float64) | 43.39% | 0.0% | 56.61% |
| `ENG_UNITS` | Nullable(Float64) | 43.39% | 0.0% | 56.61% |
| `TOD_INCENTIVE` | Nullable(Float64) | 42.29% | 0.0% | 32.2% |
| `OA_TOD` | Nullable(Float64) | 42.29% | 0.0% | 57.2% |
| `OA_TOD_INCENTIVE` | Nullable(Float64) | 42.29% | 0.0% | 57.28% |
| `TARGET_OFFICE_ID` | Nullable(String) | 40.41% | 0.0% | 0.0% |
| `WHEELING_LOSS` | Nullable(Float64) | 38.26% | 0.0% | 61.42% |
| `MAIL_SENT` | Nullable(String) | 37.55% | 0.0% | 0.0% |
| `SMS_SENT` | Nullable(String) | 28.77% | 0.0% | 0.0% |
| `NETMETER_GROSS_DEMAND` | Nullable(Float64) | 27.31% | 0.0% | 72.17% |
| `NETMETER_ADJ_UNITS` | Nullable(Float64) | 27.31% | 0.0% | 69.87% |
| `SUPPLY_VOLTAGE` | Nullable(Float64) | 24.67% | 0.0% | 0.0% |
| `OPEN_ACCESS_KVA` | Nullable(Float64) | 19.56% | 0.0% | 80.11% |
| `OPEN_ACCESS_KVAH` | Nullable(Float64) | 19.13% | 0.0% | 80.04% |
| `DEMAND_FIN` | Nullable(String) | 17.75% | 0.0% | 0.0% |
| `RNC_ENG_PENALCHG_HOLIDAY` | Nullable(Float64) | 16.66% | 0.0% | 83.3% |
| `RNC_BMD_PENAL_OFF` | Nullable(Float64) | 16.57% | 0.0% | 82.7% |
| `RNC_BMD_PENAL_PEAK` | Nullable(Float64) | 16.57% | 0.0% | 82.62% |
| `RNC_BMD_PENAL_HOLIDAY` | Nullable(Float64) | 16.57% | 0.0% | 83.35% |
| `RNC_ENG_PENAL_OFF` | Nullable(Float64) | 16.57% | 0.0% | 83.22% |
| `RNC_ENG_PENAL_PEAK` | Nullable(Float64) | 16.57% | 0.0% | 82.78% |
| `RNC_ENG_PENAL_HOLIDAY` | Nullable(Float64) | 16.57% | 0.0% | 83.4% |
| `RNC_BMD_PENALCHG_OFF` | Nullable(Float64) | 16.57% | 0.0% | 82.71% |
| `RNC_BMD_PENALCHG_PEAK` | Nullable(Float64) | 16.57% | 0.0% | 82.63% |
| `RNC_BMD_PENALCHG_HOLIDAY` | Nullable(Float64) | 16.57% | 0.0% | 83.36% |
| `RNC_ENG_PENALCHG_OFF` | Nullable(Float64) | 16.57% | 0.0% | 83.22% |
| `RNC_ENG_PENALCHG_PEAK` | Nullable(Float64) | 16.57% | 0.0% | 82.78% |
| `ROUND_AMT` | Nullable(Float64) | 14.45% | 0.0% | 4.68% |
| `UPDATED_BY` | Nullable(String) | 12.19% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 10.25% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 9.91% | 0.0% | 0.0% |
| `EXCESS_MD_PER` | Nullable(Float64) | 7.99% | 0.0% | 2.43% |
| `FUEL_ADJ` | Nullable(Float64) | 7.97% | 0.0% | 81.77% |
| `TOD_CHARGE` | Nullable(Float64) | 7.97% | 0.0% | 18.2% |
| `REBATE_AMOUNT` | Nullable(Float64) | 5.7% | 0.0% | 94.3% |
| `LPF_PERC` | Nullable(Float64) | 5.7% | 0.0% | 92.78% |
| `EXCESS_ENG_UNITS` | Nullable(Int64) | 5.45% | 0.0% | 91.55% |
| `LPF_SURCHARGE` | Nullable(Float64) | 5.0% | 0.0% | 92.79% |
| `LF_PERC` | Nullable(Float64) | 4.48% | 0.0% | 87.09% |
| `ECH_PENAL` | Nullable(Float64) | 4.46% | 0.0% | 93.08% |
| `COL_BKWH` | Nullable(Int64) | 4.4% | 0.0% | 93.86% |
| `COL_ENER_CHGS` | Nullable(Float64) | 4.4% | 0.0% | 93.87% |
| `BMD_PENAL` | Nullable(Float64) | 3.99% | 0.0% | 87.75% |
| `DCH_PENAL` | Nullable(Float64) | 3.99% | 0.0% | 88.44% |
| `LF_ENER_CHGS` | Nullable(Float64) | 3.85% | 0.0% | 91.02% |
| `LF_BKWH` | Nullable(Int64) | 3.81% | 0.0% | 91.04% |
| `ELEC_DUTY_KWH` | Nullable(Int64) | 3.28% | 0.0% | 5.83% |
| `LF_RKWH` | Nullable(Int64) | 2.89% | 0.0% | 87.0% |
| `LOAD_FACTOR` | Nullable(Float64) | 2.45% | 0.0% | 7.81% |
| `BILL_BMD_DISPLAY` | Nullable(Float64) | 2.4% | 0.0% | 3.28% |
| `DCH_TOTAL` | Nullable(Float64) | 0.92% | 0.0% | 8.84% |
| `MONMINKVA` | Nullable(Float64) | 0.89% | 0.0% | 10.84% |
| `BILL_STATUS` | Nullable(String) | 0.82% | 0.0% | 0.0% |
| `BMD_TOTAL` | Nullable(Float64) | 0.78% | 0.0% | 2.51% |
| `RMD_TOTAL` | Nullable(Float64) | 0.71% | 0.0% | 3.13% |
| `RKWH_TOTAL` | Nullable(Int64) | 0.67% | 0.0% | 2.77% |
| `POWER_FACTOR` | Nullable(Float64) | 0.67% | 0.0% | 4.16% |
| `BILLISSUE_DATE` | Nullable(DateTime64(3)) | 0.67% | 0.0% | 0.0% |
| `BILLDUE_DATE` | Nullable(DateTime64(3)) | 0.67% | 0.0% | 0.0% |
| `MONMINKWH` | Nullable(Int64) | 0.66% | 0.0% | 8.78% |
| `BKWA_TOTAL` | Nullable(Int64) | 0.63% | 0.0% | 1.68% |
| `ECH_TOTAL` | Nullable(Float64) | 0.63% | 0.0% | 1.77% |
| `CUSTOMER_CHARGES` | Nullable(Float64) | 0.63% | 0.0% | 1.68% |
| `GROSS_TOTAL` | Nullable(Float64) | 0.61% | 0.0% | 0.69% |
| `GRAND_TOTAL` | Nullable(Float64) | 0.56% | 0.0% | 0.74% |
| `ELEC_DUTY_AMOUNT` | Nullable(Float64) | 0.06% | 0.0% | 6.62% |

---

### `epdatabank.oracle.smart_meters_install_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 801,362
**Date Range**: 2015-06-09 00:00:00.000 to 2026-04-06 00:00:00.000 (via `INST_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `GOLIVE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `METER_CONSTANT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CONSUMER_EMAIL` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_KVA_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MTR_SITE_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CHKMTR_CHANGE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `MISMATCH_COMP_ID_PHASE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `MISMATCH_COMP_ID_RDG` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `ELMTECH_SERVICE` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `MISMATCH_COMP_ID_SNO` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `MISMATCH_REMARKS` | Nullable(String) | 99.92% | 0.0% | 0.0% |
| `MTR_BOX_SEAL4` | Nullable(String) | 99.86% | 0.0% | 0.0% |
| `MTR_BOX_SEAL3` | Nullable(String) | 99.83% | 0.0% | 0.0% |
| `OLD_MTR_FN_KWH_EXP` | Nullable(Float64) | 99.59% | 0.0% | 0.06% |
| `HT_TEST_REPORT` | Nullable(String) | 99.53% | 0.0% | 0.0% |
| `DLIST_FLAG` | Nullable(String) | 99.38% | 0.0% | 0.0% |
| `CTMTR_INSP_BY` | Nullable(String) | 98.85% | 0.0% | 0.0% |
| `CTMTR_INSP_DT` | Nullable(DateTime64(3)) | 98.85% | 0.0% | 0.0% |
| `TTB_SEAL2` | Nullable(String) | 97.16% | 0.0% | 0.0% |
| `TTB_SEAL1` | Nullable(String) | 97.1% | 0.0% | 0.0% |
| `CT_RATIO` | Nullable(String) | 96.64% | 0.0% | 0.0% |
| `SIM_IMEINO` | Nullable(String) | 95.58% | 0.0% | 0.0% |
| `QR_CODE` | Nullable(String) | 95.58% | 0.0% | 0.0% |
| `CHK_MEASURE_STATUS` | Nullable(String) | 95.37% | 0.0% | 0.0% |
| `CHK_MEASURE_BY` | Nullable(String) | 95.37% | 0.0% | 0.0% |
| `CHK_MEASURE_DT` | Nullable(DateTime64(3)) | 95.37% | 0.0% | 0.0% |
| `CHK_MEASURE_REMARKS` | Nullable(String) | 95.37% | 0.0% | 0.0% |
| `OPERATOR_TYPE` | Nullable(String) | 94.52% | 0.0% | 0.0% |
| `MTR_INITIAL_RDG_KWH_EXP` | Nullable(String) | 92.3% | 0.0% | 0.0% |
| `AREA` | Nullable(String) | 91.29% | 0.0% | 0.0% |
| `OLD_MTR_MD_KW_EXP` | Nullable(Float64) | 89.67% | 0.0% | 10.09% |
| `OLD_MTR_MD_KVA_EXP` | Nullable(Float64) | 89.67% | 0.0% | 10.17% |
| `OLD_MTR_FN_KVAH_EXP` | Nullable(Float64) | 89.61% | 0.0% | 10.14% |
| `NEW_METERKVAH_PHOTO` | Nullable(String) | 87.7% | 0.0% | 0.0% |
| `COMPLAINT_ID` | Nullable(String) | 84.09% | 0.0% | 0.0% |
| `OLD_METERKVAH_PHOTO` | Nullable(String) | 83.93% | 0.0% | 0.0% |
| `BILL_MODE` | Nullable(String) | 78.51% | 0.0% | 0.0% |
| `BI_DIRECTIONAL` | Nullable(String) | 78.51% | 0.0% | 0.0% |
| `CHNAGE_DT` | Nullable(DateTime64(3)) | 78.49% | 0.0% | 0.0% |
| `MTR_BOX_SEAL2` | Nullable(String) | 76.89% | 0.0% | 0.0% |
| `MTR_INITIAL_RDG_KVAH` | Nullable(Float64) | 76.45% | 0.0% | 23.2% |
| `PRIORITY` | Nullable(String) | 68.04% | 0.0% | 0.0% |
| `EPDCL_EMAIL` | Nullable(String) | 66.29% | 0.0% | 0.0% |
| `MTR_MAKE_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% |
| `MTR_SNO_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% |
| `MTR_PH_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% |
| `MTR_KWH_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% |
| `MTR_KVAH_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% |
| `MTR_BOX_SEAL1` | Nullable(String) | 37.21% | 0.0% | 0.0% |
| `MTR_INITIAL_RDG_KVAH_EXP` | Nullable(String) | 33.35% | 0.0% | 0.0% |
| `CHECK_METER` | Nullable(String) | 21.98% | 0.0% | 0.0% |
| `EPDCL_MOBILENO` | Nullable(Int64) | 18.46% | 0.0% | 0.0% |
| `OLD_MTR_SEAL2` | Nullable(String) | 17.32% | 0.0% | 0.0% |
| `OLD_MTR_SEAL1` | Nullable(String) | 16.85% | 0.0% | 0.0% |
| `UPDATE_BY` | Nullable(String) | 13.2% | 0.0% | 0.0% |
| `UPDATE_DT` | Nullable(DateTime64(3)) | 12.71% | 0.0% | 0.0% |
| `OLD_MTR_MD_KW` | Nullable(Float64) | 11.98% | 0.0% | 8.86% |
| `MC_ID` | Nullable(String) | 11.85% | 0.0% | 0.0% |
| `OLD_METERKWH_PHOTO` | Nullable(String) | 10.92% | 0.0% | 0.0% |
| `AESL_SENT` | Nullable(String) | 10.85% | 0.0% | 0.0% |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 10.85% | 0.0% | 0.0% |
| `OLD_MTR_FN_KWH` | Nullable(Float64) | 10.76% | 0.0% | 1.76% |
| `OLD_MTR_MD_KVA` | Nullable(Float64) | 10.29% | 0.0% | 79.36% |
| `METER_LOCATION` | Nullable(String) | 9.9% | 0.0% | 0.0% |
| `CHANGE_SLIP_PHOTO` | Nullable(String) | 9.86% | 0.0% | 0.0% |
| `CONSUMER_MOBILENO` | Nullable(Int64) | 9.84% | 0.0% | 0.0% |
| `NIC_CARD_SEAL` | Nullable(String) | 9.8% | 0.0% | 0.0% |
| `OLD_MTR_FN_KVAH` | Nullable(Float64) | 9.21% | 0.0% | 77.24% |
| `OLD_METER_CONDITION` | Nullable(String) | 8.96% | 0.0% | 0.0% |
| `OLD_METERNO_PHOTO` | Nullable(String) | 8.85% | 0.0% | 0.0% |
| `OLD_MTR_MAKE` | Nullable(String) | 8.65% | 0.0% | 0.0% |
| `OLD_MTR_SNO` | Nullable(String) | 7.82% | 0.0% | 0.0% |
| `MTR_STATUS` | Nullable(String) | 6.3% | 0.0% | 0.0% |
| `DTR_STRUCTURE_CODE` | Nullable(String) | 5.71% | 0.0% | 0.0% |
| `OLD_MTR_TCSEAL1` | Nullable(String) | 5.63% | 0.0% | 0.0% |
| `OLD_MTR_TCSEAL2` | Nullable(String) | 5.63% | 0.0% | 0.0% |
| `REPLACEMENT_REASON` | Nullable(String) | 5.5% | 0.0% | 0.0% |
| `NEW_MTR_DIAL_DIGIT` | Nullable(Int64) | 5.49% | 0.0% | 0.0% |
| `TC_SEAL1` | Nullable(String) | 5.46% | 0.0% | 0.0% |
| `TC_SEAL2` | Nullable(String) | 5.46% | 0.0% | 0.0% |
| `SECTION_AMISP` | Nullable(String) | 5.45% | 0.0% | 0.0% |
| `NEW_METERNO_PHOTO` | Nullable(String) | 5.43% | 0.0% | 0.0% |
| `NEW_METERKWH_PHOTO` | Nullable(String) | 5.37% | 0.0% | 0.0% |
| `REJECT_DATE` | Nullable(DateTime64(3)) | 4.72% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 4.72% | 0.0% | 0.0% |
| `APR_STATUS` | Nullable(String) | 4.71% | 0.0% | 0.0% |
| `REJECT_REASON` | Nullable(String) | 4.71% | 0.0% | 0.0% |
| `EPCCB_UPDATE` | Nullable(String) | 3.2% | 0.0% | 0.0% |
| `LATITUDE` | Nullable(String) | 1.12% | 0.0% | 0.0% |
| `LONGITUDE` | Nullable(String) | 1.12% | 0.0% | 0.0% |
| `SIM_NO` | Nullable(String) | 1.07% | 0.0% | 0.0% |
| `CREATED_DT` | Nullable(DateTime64(3)) | 1.07% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 1.07% | 0.0% | 0.0% |
| `MTR_SEAL2` | Nullable(String) | 0.76% | 0.0% | 0.0% |
| `MTR_SEAL1` | Nullable(String) | 0.7% | 0.0% | 0.0% |
| `SECTION` | Nullable(String) | 0.23% | 0.0% | 0.0% |
| `FEEDER_CODE` | Nullable(String) | 0.23% | 0.0% | 0.0% |
| `UKSCNO` | Nullable(String) | 0.17% | 0.0% | 0.0% |
| `REQUEST_ID` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `MTR_INITIAL_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 99.37% |

---

### `epdatabank.oracle.meter_inst_approval`

**Engine**: ReplacingMergeTree | **Live Rows**: 787,205
**Date Range**: 2024-08-09 17:39:29.000 to 2026-03-06 15:11:35.000 (via `INST_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `INST_DT1` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `TC_SEAL3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MTR_BOX_SEAL1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MTR_BOX_SEAL2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_FIN_RDG_KVAH` | Nullable(String) | 99.64% | 0.0% | 0.0% |
| `OLD_MTR_COND` | Nullable(String) | 99.08% | 0.0% | 0.0% |
| `OLD_MTR_TYPE` | Nullable(String) | 99.08% | 0.0% | 0.0% |
| `QC_REMARKS` | Nullable(String) | 87.8% | 0.0% | 0.0% |
| `QC_REMARKS_DT` | Nullable(DateTime64(3)) | 87.79% | 0.0% | 0.0% |
| `COMPLAINT_ID` | Nullable(String) | 83.29% | 0.0% | 0.0% |
| `TC_SEAL2` | Nullable(String) | 82.44% | 0.0% | 0.0% |
| `MTR_STATUS` | Nullable(Float64) | 5.95% | 0.0% | 0.0% |
| `OLD_MTR_FIN_MD_KW` | Nullable(String) | 5.87% | 0.0% | 0.0% |
| `OLD_MTR_FIN_RDG_KWH` | Nullable(String) | 5.86% | 0.0% | 0.0% |
| `METER_LOC` | Nullable(String) | 4.53% | 0.0% | 0.0% |
| `MI_PRIORITY` | Nullable(String) | 4.45% | 0.0% | 0.0% |
| `OLD_MTR_MK` | Nullable(String) | 3.57% | 0.0% | 0.0% |
| `OLD_MTR_SNO` | Nullable(String) | 3.56% | 0.0% | 0.0% |
| `BI_DIRECTIONAL` | Nullable(String) | 3.27% | 0.0% | 0.0% |
| `SECTION_NAME` | Nullable(String) | 3.15% | 0.0% | 0.0% |
| `VALIDATION` | Nullable(String) | 1.45% | 0.0% | 0.0% |
| `UTILITY_VEIRFICATION` | Nullable(String) | 1.45% | 0.0% | 0.0% |
| `SCNO` | Nullable(String) | 0.94% | 0.0% | 0.0% |
| `UKSCNO` | Nullable(String) | 0.41% | 0.0% | 0.0% |
| `CONTR_APPR_DATE` | Nullable(DateTime64(3)) | 0.11% | 0.0% | 0.0% |
| `SUPERV_APPR_DATE` | Nullable(DateTime64(3)) | 0.11% | 0.0% | 0.0% |
| `LAT` | Nullable(String) | 0.06% | 0.0% | 0.0% |
| `LANG` | Nullable(String) | 0.06% | 0.0% | 0.0% |
| `TC_SEAL1` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `CONTR_STATUS` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `REPLACEMENT_REASON` | Nullable(String) | 0.01% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_sat_offered_data`

**Engine**: ReplacingMergeTree | **Live Rows**: 761,402
**Date Range**: 2024-10-29 00:00:00.000 to 2026-03-18 00:00:00.000 (via `SAT_OFFER_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `VERIF_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `AESL_SENT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `BILLING_STATUS` | Nullable(String) | 99.56% | 0.0% | 0.0% |
| `CHANGE_DATE` | Nullable(DateTime64(3)) | 99.32% | 0.0% | 0.0% |
| `RECORD_STATUS` | Nullable(String) | 7.85% | 0.0% | 0.0% |
| `EXCLUSION_REMARKS` | Nullable(String) | 7.85% | 0.0% | 0.0% |

---

### `epdatabank.oracle.smart_meters_bba`

**Engine**: ReplacingMergeTree | **Live Rows**: 752,312
**Date Range**: 2015-06-09 00:00:00.000 to 2025-12-25 00:00:00.000 (via `INST_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `READINGDT_0424` | Nullable(DateTime64(3)) | 10.38% | 0.0% | 0.0% |
| `READING_0424` | Nullable(Float64) | 10.38% | 0.0% | 0.61% |
| `STATUS_0424` | Nullable(String) | 10.38% | 0.0% | 0.0% |
| `UNITS_0424` | Nullable(Float64) | 10.38% | 0.0% | 5.19% |
| `READINGDT_0624` | Nullable(DateTime64(3)) | 9.74% | 0.0% | 0.0% |
| `READING_0624` | Nullable(Float64) | 9.74% | 0.0% | 0.55% |
| `STATUS_0624` | Nullable(String) | 9.74% | 0.0% | 0.0% |
| `UNITS_0624` | Nullable(Float64) | 9.74% | 0.0% | 5.62% |
| `FINAL_REDING` | Nullable(Float64) | 9.68% | 0.0% | 1.83% |
| `READINGDT_0724` | Nullable(DateTime64(3)) | 9.53% | 0.0% | 0.0% |
| `READING_0724` | Nullable(Float64) | 9.53% | 0.0% | 0.51% |
| `STATUS_0724` | Nullable(String) | 9.53% | 0.0% | 0.0% |
| `UNITS_0724` | Nullable(Float64) | 9.53% | 0.0% | 5.41% |
| `READINGDT_0824` | Nullable(DateTime64(3)) | 9.32% | 0.0% | 0.0% |
| `READING_0824` | Nullable(Float64) | 9.32% | 0.0% | 0.49% |
| `STATUS_0824` | Nullable(String) | 9.32% | 0.0% | 0.0% |
| `UNITS_0824` | Nullable(Float64) | 9.32% | 0.0% | 5.48% |
| `READINGDT_0924` | Nullable(DateTime64(3)) | 9.07% | 0.0% | 0.0% |
| `READING_0924` | Nullable(Float64) | 9.07% | 0.0% | 0.51% |
| `STATUS_0924` | Nullable(String) | 9.07% | 0.0% | 0.0% |
| `UNITS_0924` | Nullable(Float64) | 9.07% | 0.0% | 5.42% |
| `READINGDT_1024` | Nullable(DateTime64(3)) | 8.9% | 0.0% | 0.0% |
| `READING_1024` | Nullable(Float64) | 8.9% | 0.0% | 0.6% |
| `STATUS_1024` | Nullable(String) | 8.9% | 0.0% | 0.0% |
| `UNITS_1024` | Nullable(Float64) | 8.9% | 0.0% | 5.58% |
| `READINGDT_1224` | Nullable(DateTime64(3)) | 8.4% | 0.0% | 0.0% |
| `READING_1224` | Nullable(Float64) | 8.4% | 0.0% | 0.83% |
| `STATUS_1224` | Nullable(String) | 8.4% | 0.0% | 0.0% |
| `UNITS_1224` | Nullable(Float64) | 8.4% | 0.0% | 5.61% |
| `MC_DATE` | Nullable(DateTime64(3)) | 8.16% | 0.0% | 0.0% |
| `AAO_APPROVED` | Nullable(DateTime64(3)) | 8.16% | 0.0% | 0.0% |
| `READINGDT_0125` | Nullable(DateTime64(3)) | 8.0% | 0.0% | 0.0% |
| `READING_0125` | Nullable(Float64) | 8.0% | 0.0% | 1.2% |
| `STATUS_0125` | Nullable(String) | 8.0% | 0.0% | 0.0% |
| `UNITS_0125` | Nullable(Float64) | 8.0% | 0.0% | 5.81% |
| `READING_0225` | Nullable(Float64) | 7.73% | 0.0% | 1.37% |
| `READINGDT_0225` | Nullable(DateTime64(3)) | 7.72% | 0.0% | 0.0% |
| `STATUS_0225` | Nullable(String) | 7.72% | 0.0% | 0.0% |
| `UNITS_0225` | Nullable(Float64) | 7.72% | 0.0% | 5.85% |
| `READINGDT_0325` | Nullable(DateTime64(3)) | 7.48% | 0.0% | 0.0% |
| `READING_0325` | Nullable(Float64) | 7.48% | 0.0% | 1.72% |
| `STATUS_0325` | Nullable(String) | 7.48% | 0.0% | 0.0% |
| `UNITS_0325` | Nullable(Float64) | 7.48% | 0.0% | 5.58% |
| `READINGDT_0425` | Nullable(DateTime64(3)) | 6.99% | 0.0% | 0.0% |
| `READING_0425` | Nullable(Float64) | 6.99% | 0.0% | 2.14% |
| `STATUS_0425` | Nullable(String) | 6.99% | 0.0% | 0.0% |
| `UNITS_0425` | Nullable(Float64) | 6.99% | 0.0% | 5.21% |
| `READINGDT_0625` | Nullable(DateTime64(3)) | 6.6% | 0.0% | 0.0% |
| `READING_0625` | Nullable(Float64) | 6.6% | 0.0% | 2.06% |
| `STATUS_0625` | Nullable(String) | 6.6% | 0.0% | 0.0% |
| `UNITS_0625` | Nullable(Float64) | 6.6% | 0.0% | 6.44% |
| `REPLACEMENT_REASON` | Nullable(String) | 6.54% | 0.0% | 0.0% |
| `READINGDT_0725` | Nullable(DateTime64(3)) | 6.43% | 0.0% | 0.0% |
| `READING_0725` | Nullable(Float64) | 6.43% | 0.0% | 2.15% |
| `STATUS_0725` | Nullable(String) | 6.43% | 0.0% | 0.0% |
| `UNITS_0725` | Nullable(Float64) | 6.43% | 0.0% | 6.21% |
| `READINGDT_0825` | Nullable(DateTime64(3)) | 6.25% | 0.0% | 0.0% |
| `READING_0825` | Nullable(Float64) | 6.25% | 0.0% | 2.03% |
| `STATUS_0825` | Nullable(String) | 6.25% | 0.0% | 0.0% |
| `UNITS_0825` | Nullable(Float64) | 6.25% | 0.0% | 6.38% |
| `READINGDT_0925` | Nullable(DateTime64(3)) | 6.07% | 0.0% | 0.0% |
| `READING_0925` | Nullable(Float64) | 6.07% | 0.0% | 1.95% |
| `STATUS_0925` | Nullable(String) | 6.07% | 0.0% | 0.0% |
| `UNITS_0925` | Nullable(Float64) | 6.07% | 0.0% | 6.58% |
| `READINGDT_0524` | Nullable(DateTime64(3)) | 4.8% | 0.0% | 0.0% |
| `READING_0524` | Nullable(Float64) | 4.8% | 0.0% | 5.8% |
| `STATUS_0524` | Nullable(String) | 4.8% | 0.0% | 0.0% |
| `UNITS_0524` | Nullable(Float64) | 4.8% | 0.0% | 10.53% |
| `READING_1124` | Nullable(Float64) | 3.49% | 0.0% | 5.84% |
| `READINGDT_1124` | Nullable(DateTime64(3)) | 3.48% | 0.0% | 0.0% |
| `STATUS_1124` | Nullable(String) | 3.48% | 0.0% | 0.0% |
| `UNITS_1124` | Nullable(Float64) | 3.48% | 0.0% | 10.67% |
| `READINGDT_0525` | Nullable(DateTime64(3)) | 1.9% | 0.0% | 0.0% |
| `READING_0525` | Nullable(Float64) | 1.9% | 0.0% | 6.95% |
| `STATUS_0525` | Nullable(String) | 1.9% | 0.0% | 0.0% |
| `UNITS_0525` | Nullable(Float64) | 1.9% | 0.0% | 10.41% |

---

### `epdatabank.smdata.s_consumer_all`

**Engine**: ReplacingMergeTree | **Live Rows**: 741,704
**Date Range**: 2024-08-09 17:39:29.887 to 2026-04-06 11:08:52.530 (via `ServiceDate`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `Consumer_Tag` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `BillingSource_TblRefID` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `BillingSource_Name` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ModemSIMNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ModemNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DATA_No` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `Service_Provider` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `Purpose` | Nullable(String) | 99.99% | 0.01% | 0.0% |
| `MeterType` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ConsumerGroup` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `PremiseType` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TariffTypeTblRefID` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `TariffType_Name` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DISCON_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `Privilege_Enddate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `MasterDataSync` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `rssi_level` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `error_code` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MobileNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `Consumer_Pincode` | Nullable(String) | 0.0% | 99.99% | 0.0% |
| `pd_datetime` | Nullable(DateTime64(3)) | 99.65% | 0.0% | 0.0% |
| `todcount` | Nullable(Int64) | 99.15% | 0.0% | 0.0% |
| `MeterCT` | Nullable(Float64) | 96.01% | 0.0% | 0.0% |
| `netmeter_change_ts` | Nullable(DateTime64(3)) | 91.72% | 0.0% | 0.0% |
| `sat_tblrefid` | Nullable(Int64) | 8.82% | 0.0% | 0.0% |
| `is_government` | Nullable(UInt8) | 1.05% | 0.0% | 82.49% |
| `Account_ID` | Nullable(String) | 0.0% | 0.56% | 0.0% |
| `Isnetmeter` | Nullable(UInt8) | 0.54% | 0.0% | 91.25% |
| `MeterPT` | Nullable(Float64) | 0.49% | 0.0% | 0.0% |
| `Consumer_Address` | Nullable(String) | 0.0% | 0.16% | 0.0% |
| `Longitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% |
| `Latitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% |
| `CURRENT_REF` | Nullable(Int64) | 0.0% | 0.0% | 100.0% |
| `IsCheckMeter` | Nullable(UInt8) | 0.0% | 0.0% | 100.0% |
| `CheckMeterNo` | Nullable(Int64) | 0.0% | 0.0% | 100.0% |
| `is_mr_request_raised` | Nullable(Int64) | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.smdata.r_consumer_all`

**Engine**: ReplacingMergeTree | **Live Rows**: 704,101
**Date Range**: 2024-08-09 17:39:29.887 to 2026-03-05 18:43:41.010 (via `ServiceDate`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `Consumer_Tag` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `BillingSource_TblRefID` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `BillingSource_Name` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ModemSIMNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ModemNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DATA_No` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `Service_Provider` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `Purpose` | Nullable(String) | 99.99% | 0.01% | 0.0% |
| `MeterType` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ConsumerGroup` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `PremiseType` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TariffTypeTblRefID` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `TariffType_Name` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DISCON_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `Privilege_Enddate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `MasterDataSync` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `rssi_level` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `error_code` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MobileNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `Consumer_Pincode` | Nullable(String) | 0.0% | 99.99% | 0.0% |
| `pd_datetime` | Nullable(DateTime64(3)) | 99.68% | 0.0% | 0.0% |
| `todcount` | Nullable(Int64) | 99.17% | 0.0% | 0.0% |
| `MeterCT` | Nullable(Float64) | 96.01% | 0.0% | 0.0% |
| `netmeter_change_ts` | Nullable(DateTime64(3)) | 92.37% | 0.0% | 0.0% |
| `sat_tblrefid` | Nullable(Int64) | 12.01% | 0.0% | 0.0% |
| `is_government` | Nullable(UInt8) | 1.11% | 0.0% | 82.02% |
| `Isnetmeter` | Nullable(UInt8) | 0.57% | 0.0% | 91.87% |
| `Account_ID` | Nullable(String) | 0.0% | 0.56% | 0.0% |
| `MeterPT` | Nullable(Float64) | 0.52% | 0.0% | 0.0% |
| `Consumer_Address` | Nullable(String) | 0.0% | 0.16% | 0.0% |
| `Longitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% |
| `Latitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% |
| `CURRENT_REF` | Nullable(Int64) | 0.0% | 0.0% | 100.0% |
| `IsCheckMeter` | Nullable(UInt8) | 0.0% | 0.0% | 100.0% |
| `CheckMeterNo` | Nullable(Int64) | 0.0% | 0.0% | 100.0% |
| `is_mr_request_raised` | Nullable(Int64) | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.oracle.sm_vip_consumers`

**Engine**: ReplacingMergeTree | **Live Rows**: 694,628
**Date Range**: 2024-08-09 00:00:00.000 to 2026-03-06 00:00:00.000 (via `INST_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `PREMISES` | Nullable(String) | 99.95% | 0.0% | 0.0% |
| `CATEGORY_TYPE` | Nullable(String) | 99.89% | 0.0% | 0.0% |
| `NATURE_TYPE` | Nullable(String) | 99.89% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 99.89% | 0.0% | 0.0% |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 66.62% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_daywise_cnsr_cnt_summary`

**Engine**: ReplacingMergeTree | **Live Rows**: 680,897
**Date Range**: 2024-03-09 to 2026-03-05 (via `logdate`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.smdata.t_oldmeter_to_sm`

**Engine**: ReplacingMergeTree | **Live Rows**: 616,438
**Date Range**: 2024-08-09 17:39:29.887 to 2026-01-29 19:21:29.370 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `locationcode` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `locationname` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `poleno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `mobile` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `oldmsn_condition` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmsnaction_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmsnrating_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldyearofmfg` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldkvah` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `oldmd` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `oldpf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `oldphaseid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldctmakeid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldctno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `isoldmsnreplaced` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `oldmsndisposalslip_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `oldmsnconsumption` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `nicserialno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `isnewmsnprepaidtype` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `newmsnowner` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnhistoryno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnleftseal` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnrightseal` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnnicleftseal` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnnicrightseal` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmd` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `newpf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `newphaseid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `newctmakeid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `newctserialno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `isnewmsninstall_diff_location` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `isreading_accumulationcase` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `ismsn_ct_replaced` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `consumer_name` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `tarrif` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `billingtype_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `isoldmsn_inguarantee` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `oldmsn_guaranteedate` | Nullable(Date) | 100.0% | 0.0% | 0.0% |
| `isservicecable_available` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `servicecabletype_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `servicecable_len` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `je_number` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `crew_signature` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `customer_signature` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `technician_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `other_materials` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `servicecablecore_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `ispowercableused` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `powercablelen` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `oldmeter_guarantee_period_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmeter_manufacturer_date` | Nullable(Date) | 100.0% | 0.0% | 0.0% |
| `oldmsn_store_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmsn_return_condition_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `l4_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `l4_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `l5_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `l5_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `nsp_pushStatus` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `nsp_pushDatetime` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `nsp_pushRemark` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ischeckmtrvalidated` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `oldmsnconditionphoto` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `is_offline` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `is_offline_date_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `newmeter_voltage2` | Nullable(Float64) | 99.99% | 0.0% | 0.0% |
| `newmeter_voltage3` | Nullable(Float64) | 99.99% | 0.0% | 0.0% |
| `newmeter_current2` | Nullable(Float64) | 99.99% | 0.0% | 0.0% |
| `newmeter_current3` | Nullable(Float64) | 99.99% | 0.0% | 0.0% |
| `oldmeter_voltage2` | Nullable(Float64) | 99.99% | 0.0% | 0.0% |
| `oldmeter_voltage3` | Nullable(Float64) | 99.99% | 0.0% | 0.0% |
| `oldmeter_current2` | Nullable(Float64) | 99.99% | 0.0% | 0.0% |
| `oldmeter_current3` | Nullable(Float64) | 99.99% | 0.0% | 0.0% |
| `newmsnboxseal4` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `newmsnboxseal3` | Nullable(String) | 99.87% | 0.0% | 0.0% |
| `metering_mode_changed` | Nullable(String) | 99.85% | 0.0% | 0.0% |
| `newmeter_voltage1` | Nullable(Float64) | 99.83% | 0.0% | 0.01% |
| `newmeter_current1` | Nullable(Float64) | 99.83% | 0.0% | 0.03% |
| `oldmeter_voltage1` | Nullable(Float64) | 99.83% | 0.0% | 0.01% |
| `oldmeter_current1` | Nullable(Float64) | 99.83% | 0.0% | 0.03% |
| `oldkwh_exp` | Nullable(Float64) | 99.68% | 0.0% | 0.05% |
| `ct_coil1` | Nullable(String) | 99.54% | 0.0% | 0.0% |
| `ct_coil2` | Nullable(String) | 99.54% | 0.0% | 0.0% |
| `ct_coil3` | Nullable(String) | 99.54% | 0.0% | 0.0% |
| `ct_coil4` | Nullable(String) | 99.54% | 0.0% | 0.0% |
| `oldmeterfinalreadingkva_ocr_remark` | Nullable(String) | 99.48% | 0.0% | 0.0% |
| `oldmeterfinalreadingkva_ocr_input_type` | Nullable(String) | 99.46% | 0.0% | 0.0% |
| `newmeterinitialreadingkva_ocr_remark` | Nullable(String) | 99.46% | 0.0% | 0.0% |
| `newmeterinitialreadingkva_ocr_input_type` | Nullable(String) | 99.44% | 0.0% | 0.0% |
| `checkmeter_photo` | Nullable(String) | 99.41% | 0.0% | 0.0% |
| `newmeterinitialreadingkvah_ocr_remark` | Nullable(String) | 99.33% | 0.0% | 0.0% |
| `newmeterinitialreadingkvah_ocr_input_type` | Nullable(String) | 99.3% | 0.0% | 0.0% |
| `changeslip_pdf_path` | Nullable(String) | 99.3% | 0.0% | 0.0% |
| `ctrlcable_len` | Nullable(Float64) | 99.16% | 0.0% | 0.17% |
| `oldmeterfinalreadingkvah_ocr_remark` | Nullable(String) | 99.01% | 0.0% | 0.0% |
| `oldmeterfinalreadingkvah_ocr_input_type` | Nullable(String) | 98.98% | 0.0% | 0.0% |
| `je_tblrefid` | Nullable(Int64) | 98.34% | 0.0% | 0.0% |
| `isoldmeterreadingvisible` | Nullable(Int64) | 97.96% | 0.0% | 2.03% |
| `terminalseal3` | Nullable(String) | 97.8% | 0.0% | 0.0% |
| `ttb_seal2` | Nullable(String) | 97.44% | 0.0% | 0.0% |
| `ttb_seal1` | Nullable(String) | 97.39% | 0.0% | 0.0% |
| `oldmf` | Nullable(Float64) | 97.11% | 0.0% | 0.0% |
| `newmf` | Nullable(Float64) | 97.06% | 0.0% | 0.0% |
| `newmsnfinalkw_exp` | Nullable(Float64) | 92.62% | 0.0% | 7.34% |
| `newkwh_exp` | Nullable(Float64) | 92.61% | 0.0% | 7.37% |
| `newmeterinitialreadingkw_ocr_remark` | Nullable(String) | 92.28% | 0.0% | 0.0% |
| `newmeterinitialreadingkwh_ocr_remark` | Nullable(String) | 92.14% | 0.0% | 0.0% |
| `oldmsn_boxno` | Nullable(String) | 92.1% | 0.0% | 0.0% |
| `newmeterinitialreadingkw_ocr_input_type` | Nullable(String) | 92.03% | 0.0% | 0.0% |
| `newmeterinitialreadingkwh_ocr_input_type` | Nullable(String) | 91.89% | 0.0% | 0.0% |
| `oldmeterfinalreadingkw_ocr_remark` | Nullable(String) | 89.24% | 0.0% | 0.0% |
| `oldmeterfinalreadingkw_ocr_input_type` | Nullable(String) | 88.96% | 0.0% | 0.0% |
| `oldmeterfinalreadingkwh_ocr_remark` | Nullable(String) | 88.91% | 0.0% | 0.0% |
| `oldmeterfinalreadingkwh_ocr_input_type` | Nullable(String) | 88.62% | 0.0% | 0.0% |
| `oldmsnfinalkw_exp` | Nullable(Float64) | 86.8% | 0.0% | 12.98% |
| `oldmsnfinalkvah_exp` | Nullable(Float64) | 86.8% | 0.0% | 13.01% |
| `oldmsnfinalkva_exp` | Nullable(Float64) | 86.8% | 0.0% | 13.06% |
| `new_kvah_photo` | Nullable(String) | 86.43% | 0.0% | 0.0% |
| `new_kva_photo` | Nullable(String) | 86.43% | 0.0% | 0.0% |
| `newmsnterminalseal2` | Nullable(String) | 83.79% | 0.0% | 0.0% |
| `newkvah` | Nullable(Float64) | 82.52% | 0.0% | 17.15% |
| `qciscritical` | Nullable(UInt8) | 81.51% | 0.0% | 0.0% |
| `old_kva_photo` | Nullable(String) | 76.3% | 0.0% | 0.0% |
| `old_kvah_photo` | Nullable(String) | 76.21% | 0.0% | 0.0% |
| `IsOmdPush` | Nullable(Int64) | 74.67% | 0.0% | 0.0% |
| `OmdPushTS` | Nullable(DateTime64(3)) | 74.67% | 0.0% | 0.0% |
| `OmdPushRemark` | Nullable(String) | 74.67% | 0.0% | 0.0% |
| `probus_conversion` | Nullable(Int64) | 72.03% | 0.0% | 27.82% |
| `oldmsn_contractor_return_remarks` | Nullable(String) | 10.24% | 58.25% | 0.0% |
| `nsp2` | Nullable(String) | 67.35% | 0.0% | 0.0% |
| `nsp2_rssi` | Nullable(Int64) | 67.22% | 0.0% | 2.97% |
| `nsp2_rsrp` | Nullable(Int64) | 67.22% | 0.0% | 3.93% |
| `nsp2_rsrq` | Nullable(Int64) | 67.22% | 0.0% | 3.99% |
| `nsp2_rssnr` | Nullable(Int64) | 67.22% | 0.0% | 18.64% |
| `nsp2_mpci` | Nullable(Int64) | 67.22% | 0.0% | 6.9% |
| `old_sands_success` | Nullable(Int64) | 59.94% | 0.0% | 40.06% |
| `new_sands_success` | Nullable(Int64) | 59.94% | 0.0% | 40.06% |
| `isctcoilused` | Nullable(Int64) | 59.94% | 0.0% | 1.44% |
| `oldmsn_signed_loginrefid` | Nullable(Int64) | 59.11% | 0.0% | 0.0% |
| `oldmsn_signed_loginid` | Nullable(String) | 59.11% | 0.0% | 0.0% |
| `oldmsn_signed_submission_ts` | Nullable(DateTime64(3)) | 59.11% | 0.0% | 0.0% |
| `newmsnboxlowerseal` | Nullable(String) | 58.6% | 0.0% | 0.0% |
| `qcids` | Nullable(String) | 46.63% | 0.0% | 0.0% |
| `aiml_remaks` | Nullable(String) | 46.4% | 0.0% | 0.0% |
| `is_alpc` | Nullable(Int64) | 45.83% | 0.0% | 53.95% |
| `qccounter_ts` | Nullable(DateTime64(3)) | 27.91% | 0.0% | 0.0% |
| `newmsnfinalkvah_exp` | Nullable(Float64) | 26.51% | 0.0% | 73.47% |
| `newmsnfinalkva_exp` | Nullable(Float64) | 26.51% | 0.0% | 73.44% |
| `qcremarks` | Nullable(String) | 25.72% | 0.0% | 0.0% |
| `qcshort_remaks` | Nullable(String) | 25.72% | 0.0% | 0.0% |
| `oldmsn_pdfid` | Nullable(Int64) | 13.54% | 0.0% | 0.0% |
| `ischeckmeter` | Nullable(Int64) | 13.34% | 0.0% | 59.69% |
| `isoldmsnreadingvisible` | Nullable(Int64) | 10.88% | 0.0% | 5.38% |
| `oldmsn_contractor_loginrefid` | Nullable(Int64) | 10.24% | 0.0% | 0.0% |
| `oldmsn_contractor_loginid` | Nullable(String) | 10.24% | 0.0% | 0.0% |
| `oldmsn_contractor_submission_ts` | Nullable(DateTime64(3)) | 10.24% | 0.0% | 0.0% |
| `newmsnboxupperseal` | Nullable(String) | 8.82% | 0.0% | 0.0% |
| `l2_approver_remarks` | Nullable(String) | 0.15% | 8.21% | 0.0% |
| `remark` | Nullable(String) | 6.78% | 0.07% | 0.0% |
| `oldmsnseal2` | Nullable(String) | 6.78% | 0.0% | 0.0% |
| `oldmsnseal1` | Nullable(String) | 6.3% | 0.0% | 0.0% |
| `oldkw_photo` | Nullable(String) | 1.54% | 0.0% | 0.0% |
| `oldkwh_photo` | Nullable(String) | 1.53% | 0.0% | 0.0% |
| `nsp1` | Nullable(String) | 1.49% | 0.0% | 0.0% |
| `nsp1_rssi` | Nullable(Int64) | 1.49% | 0.0% | 20.5% |
| `nsp1_rsrp` | Nullable(Int64) | 1.49% | 0.0% | 2.6% |
| `nsp1_rsrq` | Nullable(Int64) | 1.49% | 0.0% | 2.64% |
| `nsp1_rssnr` | Nullable(Int64) | 1.49% | 0.0% | 36.32% |
| `nsp1_mpci` | Nullable(Int64) | 1.49% | 0.0% | 23.16% |
| `oldkwh` | Nullable(Float64) | 1.4% | 0.0% | 1.53% |
| `oldkw` | Nullable(Float64) | 1.4% | 0.0% | 8.82% |
| `l3_approver_status` | Nullable(String) | 1.04% | 0.0% | 0.0% |
| `l3_approver_remarks` | Nullable(String) | 1.04% | 0.0% | 0.0% |
| `l3_approver_loginid` | Nullable(String) | 1.04% | 0.0% | 0.0% |
| `l3_approver_entry_ts` | Nullable(DateTime64(3)) | 1.04% | 0.0% | 0.0% |
| `l3_approver_loginrefid` | Nullable(Int64) | 1.02% | 0.0% | 0.0% |
| `isprocessed` | Nullable(UInt8) | 0.98% | 0.0% | 0.04% |
| `processed_remarks` | Nullable(String) | 0.98% | 0.0% | 0.0% |
| `processed_ts` | Nullable(DateTime64(3)) | 0.98% | 0.0% | 0.0% |
| `isoldnetmeter` | Nullable(UInt8) | 0.79% | 0.0% | 98.83% |
| `l1_approver_remarks` | Nullable(String) | 0.01% | 0.18% | 0.0% |
| `msnchangeslipphoto` | Nullable(String) | 0.18% | 0.0% | 0.0% |
| `PushStatus_TimeStamp` | Nullable(DateTime64(3)) | 0.18% | 0.0% | 0.0% |
| `PushStatus_Remark` | Nullable(String) | 0.18% | 0.0% | 0.0% |
| `l2_approver_status` | Nullable(String) | 0.15% | 0.0% | 0.0% |
| `l2_approver_loginid` | Nullable(String) | 0.15% | 0.0% | 0.0% |
| `l2_approver_entry_ts` | Nullable(DateTime64(3)) | 0.15% | 0.0% | 0.0% |
| `aprv_push_ts` | Nullable(DateTime64(3)) | 0.15% | 0.0% | 0.0% |
| `aprv_push_remark` | Nullable(String) | 0.15% | 0.0% | 0.0% |
| `l2_approver_loginrefid` | Nullable(Int64) | 0.14% | 0.0% | 0.0% |
| `newmeterboxtype_tblrefid` | Nullable(Int64) | 0.12% | 0.0% | 0.0% |
| `latitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% |
| `longitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% |
| `isoldmsnmatched` | Nullable(UInt8) | 0.02% | 0.0% | 99.98% |
| `oldmsn_photo` | Nullable(String) | 0.02% | 0.0% | 0.0% |
| `isoldterminalsealavailable` | Nullable(UInt8) | 0.02% | 0.0% | 99.98% |
| `isoldmsnbodysealavailable` | Nullable(UInt8) | 0.02% | 0.0% | 99.98% |
| `isoldcommunicationsealavailable` | Nullable(UInt8) | 0.02% | 0.0% | 99.98% |
| `isoldmsnboxavailable` | Nullable(UInt8) | 0.02% | 0.0% | 99.98% |
| `oldmsnfinalkvah` | Nullable(Float64) | 0.02% | 0.0% | 86.18% |
| `oldmsnfinalkva` | Nullable(Float64) | 0.02% | 0.0% | 89.0% |
| `oldmsn` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `oldmsnstatus_tblrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% |
| `oldmetertype_tblrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% |
| `oldmeterclass_tblrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% |
| `present_approval_level` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `present_approver_status` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `present_approver_loginid` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `present_approval_entry_ts` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% |
| `l1_approver_status` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `l1_approver_loginrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% |
| `l1_approver_loginid` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `l1_approver_entry_ts` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% |
| `raw_push_ts` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% |
| `raw_push_remark` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `newkwh` | Nullable(Float64) | 0.0% | 0.0% | 99.35% |
| `isnewnetmeter` | Nullable(UInt8) | 0.0% | 0.0% | 92.69% |
| `isctrlcable_available` | Nullable(UInt8) | 0.0% | 0.0% | 99.23% |
| `newkw` | Nullable(Float64) | 0.0% | 0.0% | 97.57% |
| `oldmsn_pdfstatus_flag` | Nullable(Int64) | 0.0% | 0.0% | 13.54% |
| `newmsnfinalkva` | Nullable(Float64) | 0.0% | 0.0% | 99.58% |
| `Ismeterinpremise` | Nullable(UInt8) | 0.0% | 0.0% | 16.0% |

---

### `epdatabank.oracle.phase_reversal_events`

**Engine**: MergeTree | **Live Rows**: 587,091
**Date Range**: 2024-10-07 00:00:00.000 to 2025-12-27 00:00:00.000 (via `inst_dt`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `net_metering` | LowCardinality(String) | 0.0% | 46.48% | 0.0% |
| `mtr_typ` | LowCardinality(String) | 0.0% | 1.01% | 0.0% |

---

### `epdatabank.smdata.t_reportfilter_consumer`

**Engine**: ReplacingMergeTree | **Live Rows**: 580,542
**Date Range**: 2025-12-05 to 2025-12-07 (via `logdate`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `comm_cnt` | Nullable(Int64) | 67.48% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_cons_consent`

**Engine**: ReplacingMergeTree | **Live Rows**: 548,590
**Date Range**: 2024-11-28 20:17:33.000 to 2026-03-06 14:44:35.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 99.44% | 0.0% | 0.0% |
| `TENANT_EMAIL` | Nullable(String) | 88.9% | 0.0% | 0.0% |
| `TENANT_MOBILE` | Nullable(Int64) | 70.41% | 0.0% | 0.0% |
| `TNT_WHATSAPP` | Nullable(String) | 70.41% | 0.0% | 0.0% |
| `OWNER_EMAIL` | Nullable(String) | 68.2% | 0.0% | 0.0% |
| `OWNER_MOBILE` | Nullable(Int64) | 2.73% | 0.0% | 0.01% |
| `OWNR_WHATSAPP` | Nullable(String) | 2.73% | 0.0% | 0.0% |

---

### `epdatabank.smdata.r_network`

**Engine**: ReplacingMergeTree | **Live Rows**: 522,076
**Date Range**: 1 to 27 (via `DTRRating_TblRefID`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DTRRating_TblRefID` | Nullable(Int64) | 0.05% | 0.0% | 0.0% |
| `DTRType_TblRefID` | Nullable(Int64) | 0.05% | 0.0% | 0.0% |
| `DeviceManufacturer_TblRefID` | Nullable(Int64) | 0.05% | 0.0% | 0.0% |
| `DTR_Rating` | Nullable(Int64) | 0.05% | 0.0% | 0.0% |
| `DTRType_Name` | Nullable(String) | 0.05% | 0.0% | 0.0% |
| `Manufacturer_Name` | Nullable(String) | 0.05% | 0.0% | 0.0% |

---

### `epdatabank.oracle.fdr_dtr_energy_tod`

**Engine**: ReplacingMergeTree | **Live Rows**: 499,008
**Date Range**: 2025-01-01 00:00:00.000 to 2026-03-01 00:00:00.000 (via `KW_MD_OCCTIME`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `KVAH_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KWH_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LAG_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LAG_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LEAD_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LEAD_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RESET_COUNT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KW_MD_OCCTIME` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% |
| `KVA_MD_OCCTIME` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% |
| `BILLING_TIMESTAMP` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% |
| `MDM_TIMESTAMP` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% |
| `UKSCNO` | Nullable(String) | 0.02% | 0.0% | 0.0% |
| `ASSET_TYPE` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.oracle.smart_meter_status`

**Engine**: ReplacingMergeTree | **Live Rows**: 491,994
**Date Range**: 01-01-2026 to 31-01-2026 (via `MTR_STATUS_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `PRIORITY` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.smdata.s_network`

**Engine**: ReplacingMergeTree | **Live Rows**: 474,952
**Date Range**: 1 to 27 (via `DTRRating_TblRefID`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DTRRating_TblRefID` | Nullable(Int64) | 0.03% | 0.0% | 0.0% |
| `DTRType_TblRefID` | Nullable(Int64) | 0.03% | 0.0% | 0.0% |
| `DeviceManufacturer_TblRefID` | Nullable(Int64) | 0.03% | 0.0% | 0.0% |
| `DTR_Rating` | Nullable(Int64) | 0.03% | 0.0% | 0.0% |
| `DTRType_Name` | Nullable(String) | 0.03% | 0.0% | 0.0% |
| `Manufacturer_Name` | Nullable(String) | 0.03% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_capex_processed`

**Engine**: ReplacingMergeTree | **Live Rows**: 426,983
**Date Range**: 2025-07-16 15:43:53.000 to 2025-07-16 15:43:53.000 (via `CREATED_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.fdr_meter_status`

**Engine**: ReplacingMergeTree | **Live Rows**: 413,644
**Date Range**: 2025-04-09 03:16:09.000 to 2026-03-05 17:30:31.000 (via `TIME_STAMP`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `COMM_SOURCE` | Nullable(String) | 1.38% | 0.0% | 0.0% |

---

### `epdatabank.oracle.smart_dc_rc_details`

**Engine**: ReplacingMergeTree | **Live Rows**: 364,067
**Date Range**: 1900-01-01 00:00:00.000 to 2026-03-06 12:50:32.000 (via `DC_REQUEST_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `AESL_DC_ERROR` | Nullable(String) | 97.28% | 0.0% | 0.0% |
| `CCC_STATUS` | Nullable(String) | 94.65% | 0.0% | 0.0% |
| `RC_COMPLAINT_ID` | Nullable(String) | 94.44% | 0.0% | 0.0% |
| `DC_COMPLAINT_ID` | Nullable(String) | 93.84% | 0.0% | 0.0% |
| `COLL_DT` | Nullable(DateTime64(3)) | 62.56% | 0.0% | 0.0% |
| `DLIST_AMT` | Nullable(Float64) | 54.49% | 0.0% | 0.0% |
| `COLL_AMT` | Nullable(Float64) | 54.49% | 0.0% | 8.15% |
| `RC_SOURCE_BY` | Nullable(String) | 12.74% | 0.0% | 0.0% |
| `RC_ATTEMPT_TIME` | Nullable(DateTime64(3)) | 12.74% | 0.0% | 0.0% |
| `RC_RESP_DT` | Nullable(DateTime64(3)) | 10.62% | 0.0% | 0.0% |
| `RC_KWH` | Nullable(String) | 9.03% | 0.0% | 0.0% |
| `RC_KVAH` | Nullable(String) | 9.03% | 0.0% | 0.0% |
| `RC_KVA` | Nullable(String) | 9.03% | 0.0% | 0.0% |
| `RC_REMARKS` | Nullable(String) | 8.84% | 0.0% | 0.0% |
| `RECONNECTION_DT` | Nullable(DateTime64(3)) | 8.78% | 0.0% | 0.0% |
| `RC_REQUEST_DT` | Nullable(DateTime64(3)) | 8.36% | 0.0% | 0.0% |
| `DC_RESP_DT` | Nullable(DateTime64(3)) | 7.57% | 0.0% | 0.0% |
| `CONS_ID` | Nullable(String) | 5.97% | 0.0% | 0.0% |
| `KWH` | Nullable(String) | 5.97% | 0.0% | 0.0% |
| `KVAH` | Nullable(String) | 5.97% | 0.0% | 0.0% |
| `KVA` | Nullable(String) | 5.97% | 0.0% | 0.0% |
| `DISCONNECTION_DT` | Nullable(DateTime64(3)) | 5.77% | 0.0% | 0.0% |
| `DC_SOURCE_BY` | Nullable(String) | 5.24% | 0.0% | 0.0% |
| `DC_ATTEMPT_TIME` | Nullable(DateTime64(3)) | 5.24% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 2.8% | 0.0% | 0.0% |
| `DC_REMARKS` | Nullable(String) | 0.0% | 0.01% | 0.0% |

---

### `epdatabank.oracle.total_feeder_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 351,944
**Date Range**: 1900-01-01 00:00:00.000 to 2026-03-06 17:06:00.000 (via `COMMISIONING_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `IS_EDIT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_MAKE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_SNO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WORK_ORDER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 99.96% | 0.0% | 0.0% |
| `IS_APDRP` | Nullable(String) | 99.96% | 0.0% | 0.0% |
| `SCADA_BIT` | Nullable(String) | 99.79% | 0.0% | 0.0% |
| `SAP_EQUIPMENT_NO` | Nullable(String) | 99.76% | 0.01% | 0.0% |
| `TRACK_SAPEQPNO` | Nullable(String) | 99.21% | 0.0% | 0.0% |
| `APT_NAME` | Nullable(String) | 97.25% | 0.0% | 0.0% |
| `APT_FLAG` | Nullable(String) | 96.27% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 95.99% | 0.0% | 0.0% |
| `WO_NO` | Nullable(String) | 76.92% | 0.0% | 0.0% |
| `SAP_OLD_FEEDER` | Nullable(String) | 75.56% | 0.0% | 0.0% |
| `DTR_ID` | Nullable(String) | 75.44% | 0.0% | 0.0% |
| `REASON` | Nullable(String) | 75.35% | 0.0% | 0.0% |
| `IS_UPDATED` | Nullable(String) | 73.37% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 72.5% | 0.0% | 0.0% |
| `OLD_FEEDER_NO` | Nullable(Int64) | 70.59% | 0.0% | 0.0% |
| `IS_SENT` | Nullable(String) | 66.78% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 45.11% | 0.0% | 0.0% |
| `DTR_SURVEY_STATUS_FLAG` | Nullable(String) | 43.12% | 0.0% | 0.0% |
| `LT_SURVEY_STATUS_FLAG` | Nullable(String) | 43.12% | 0.0% | 0.0% |
| `IS_SAP` | Nullable(String) | 38.01% | 0.0% | 0.0% |
| `COMMISIONING_DATE` | Nullable(DateTime64(3)) | 34.37% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 33.37% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 33.36% | 0.0% | 0.0% |
| `LATITUDE` | Nullable(String) | 29.22% | 0.0% | 0.0% |
| `LONGITUDE` | Nullable(String) | 29.22% | 0.0% | 0.0% |
| `SAP_STRUCTURE_CODE` | Nullable(String) | 8.92% | 0.0% | 0.0% |
| `SERV_COUNT` | Nullable(String) | 5.51% | 0.0% | 0.0% |
| `SECRETARIAT_CODE` | Nullable(String) | 3.78% | 0.0% | 0.0% |
| `SM_DATA_SENT` | Nullable(String) | 2.93% | 0.0% | 0.0% |
| `SM_DATA_SENT_DT` | Nullable(DateTime64(3)) | 2.88% | 0.0% | 0.0% |
| `SM_INSTALL_PRIORITY` | Nullable(String) | 1.62% | 0.0% | 0.0% |
| `ACTUAL_MAPPING_LOAD` | Nullable(String) | 1.62% | 0.0% | 0.0% |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 0.36% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 0.29% | 0.0% | 0.0% |
| `IS_SMART_METER` | Nullable(String) | 0.05% | 0.0% | 0.0% |
| `CHECK_COND` | Nullable(String) | 0.03% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_opex_processed`

**Engine**: ReplacingMergeTree | **Live Rows**: 348,738
**Date Range**: 2025-07-16 15:21:10.000 to 2025-07-16 15:21:10.000 (via `CREATED_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.dtr_mapping_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 343,331
**Date Range**: 2010-05-05 00:00:00.000 to 2026-04-06 13:28:00.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DEDICATED_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SAP_EQUIPMENT_NO` | Nullable(String) | 99.76% | 0.01% | 0.0% |
| `IP_ADDRESS` | Nullable(String) | 73.07% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 34.05% | 0.0% | 0.0% |
| `SAP_STRUCTURE_CODE` | Nullable(String) | 7.17% | 0.0% | 0.0% |
| `GLONG` | Nullable(String) | 5.75% | 0.0% | 0.0% |
| `GLAT` | Nullable(String) | 5.75% | 0.0% | 0.0% |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 0.37% | 0.0% | 0.0% |

---

### `epdatabank.oracle.inspection_scs`

**Engine**: MergeTree | **Live Rows**: 339,895
**Date Range**: 1900-01-01 00:00:00.000 to 2026-02-27 00:00:00.000 (via `INSPECTION_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AAO_ACTION_TAKEN` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AAO_ACTION` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AAO_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RJ_NUMBER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RJ_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `RJ_AMOUNT` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `AAO_UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 99.68% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 99.68% | 0.0% | 0.0% |
| `IS_UPDATED` | Nullable(String) | 99.67% | 0.0% | 0.0% |
| `EXPORT_KVAH` | Nullable(Float64) | 97.69% | 0.0% | 1.11% |
| `EXPORT_KWH` | Nullable(Float64) | 97.65% | 0.0% | 1.07% |
| `EXCEPTION_TYPE` | Nullable(String) | 92.65% | 0.0% | 0.0% |
| `INSP_REMARKS` | Nullable(String) | 88.42% | 0.0% | 0.0% |
| `MTR_ID` | Nullable(String) | 87.33% | 0.0% | 0.0% |
| `DISTRIBUTION_NAME` | Nullable(String) | 87.21% | 0.0% | 0.0% |
| `CONSUMER_ADD` | Nullable(String) | 86.18% | 0.0% | 0.0% |
| `RDG_KVAH` | Nullable(String) | 81.08% | 0.0% | 0.0% |
| `CASENO` | Nullable(String) | 72.68% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 67.23% | 0.0% | 0.0% |
| `TYPE_OF_IRREGULARITY` | Nullable(String) | 59.21% | 0.0% | 0.0% |
| `CMD` | Nullable(Float64) | 30.72% | 0.0% | 1.2% |
| `RMD_FLAG` | Nullable(String) | 27.64% | 0.0% | 0.0% |
| `RMD_MONTH` | Nullable(String) | 12.4% | 0.0% | 0.0% |
| `TCSEAL_1` | Nullable(String) | 9.73% | 0.0% | 0.0% |
| `TCSEAL_2` | Nullable(String) | 8.01% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 1.38% | 0.14% | 0.0% |
| `IRPORT` | Nullable(String) | 1.22% | 0.0% | 0.0% |
| `MTR_LOCATION` | Nullable(String) | 1.22% | 0.0% | 0.0% |
| `METER_NUM` | Nullable(String) | 0.89% | 0.0% | 0.0% |
| `MAKE` | Nullable(String) | 0.89% | 0.0% | 0.0% |
| `METER_TYPE` | Nullable(String) | 0.89% | 0.0% | 0.0% |
| `CAPACITY` | Nullable(String) | 0.89% | 0.0% | 0.0% |
| `RDG_KWH` | Nullable(String) | 0.89% | 0.0% | 0.0% |
| `CONSUMER_NAME` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `PHASE` | Nullable(String) | 0.01% | 0.0% | 0.0% |

---

### `epdatabank.oracle.overload_dtr`

**Engine**: ReplacingMergeTree | **Live Rows**: 326,258
**Date Range**: 2025-06-01 00:00:00.000 to 2026-04-05 18:00:00.000 (via `TS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `REMARKS` | String | 0.0% | 100.0% | 0.0% |
| `UPDATED_BY` | String | 0.0% | 100.0% | 0.0% |

---

### `epdatabank.oracle.dtr_cat_scs_cl`

**Engine**: MergeTree | **Live Rows**: 323,014
**Date Range**: 0022402324 to 2230120102 (via `DTR_STRUC_CODE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CAT1II_CL` | Nullable(Float64) | 95.33% | 0.0% | 0.0% |
| `CATIV_CL` | Nullable(Float64) | 79.19% | 0.0% | 0.0% |
| `CATII_CL` | Nullable(Float64) | 66.42% | 0.0% | 0.0% |
| `CATV_CL` | Nullable(Float64) | 52.23% | 0.0% | 0.0% |
| `CAT1_CL` | Nullable(Float64) | 48.02% | 0.0% | 0.0% |
| `CAT1_SCS` | Nullable(Float64) | 0.0% | 0.0% | 48.02% |
| `CAT1I_SCS` | Nullable(Float64) | 0.0% | 0.0% | 66.42% |
| `CATII1_SCS` | Nullable(Float64) | 0.0% | 0.0% | 95.33% |
| `CATIV_SCS` | Nullable(Float64) | 0.0% | 0.0% | 79.19% |
| `CATV_SCS` | Nullable(Float64) | 0.0% | 0.0% | 52.23% |

---

### `epdatabank.oracle.smart_meters_ip`

**Engine**: ReplacingMergeTree | **Live Rows**: 303,602
**Date Range**: 2025-02-21 18:04:31.000 to 2025-10-23 23:47:40.000 (via `ENTRY_TS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `MD_W_EXP` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `MD_W_EXP_TS` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `MD_VA_EXP` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `MD_VA_EXP_TS` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `LOAD_LMT_STAT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `LOAD_LMT_VAL` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ANG_AB` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ANG_BC` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ANG_AC` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `TAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `I_N` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `PWR_ON_DUR` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `XMLFILENAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ANG_VR_VY` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ANG_VY_VB` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ANG_VR_VB` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `PWR_FAILURE_DUR` | Nullable(Int64) | 0.62% | 0.0% | 0.0% |
| `MD_W_IMP_TS` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% |
| `MD_VA_IMP_TS` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% |
| `WH_EXP` | Nullable(Float64) | 0.0% | 0.0% | 48.93% |
| `VAH_EXP` | Nullable(Float64) | 0.0% | 0.0% | 39.97% |
| `TAMP_CNT` | Nullable(Int64) | 0.0% | 0.0% | 16.67% |
| `PRGM_CNT` | Nullable(Int64) | 0.0% | 0.0% | 61.7% |
| `VARH_Q2` | Nullable(Float64) | 0.0% | 0.0% | 71.17% |
| `VARH_Q3` | Nullable(Float64) | 0.0% | 0.0% | 59.71% |

---

### `epdatabank.smdata.t_sla_dp`

**Engine**: ReplacingMergeTree | **Live Rows**: 278,306
**Date Range**: 2024-08-01 to 2026-03-02 (via `logdate`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `dlpcount` | Nullable(Int64) | 17.15% | 0.0% | 0.0% |
| `dp_sla_lt_1hr` | Nullable(Int64) | 0.0% | 0.0% | 33.69% |
| `dp_sla_lt_4hr` | Nullable(Int64) | 0.0% | 0.0% | 32.59% |

---

### `epdatabank.smdata.t_ea_fdr_wise_dt_ht_cons_dp`

**Engine**: ReplacingMergeTree | **Live Rows**: 276,986
**Date Range**: 2024-10-28 to 2026-03-05 (via `logdate`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `ht_cnt_master` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `ht_cnt_cons` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `ht_cons_kwh` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ht_cons_kwh_mf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `dt_cnt_cons` | Nullable(Int64) | 2.23% | 0.0% | 0.0% |
| `dt_cons_kwh` | Nullable(Float64) | 2.23% | 0.0% | 0.69% |
| `dt_cons_kwh_mf` | Nullable(Float64) | 2.23% | 0.0% | 0.72% |

---

### `epdatabank.smdata.t_reportgeneration`

**Engine**: ReplacingMergeTree | **Live Rows**: 267,056
**Date Range**: 2024-02-10 17:34:31.617 to 2026-03-06 15:17:31.657 (via `EntryDateTime`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `Error` | Nullable(String) | 0.02% | 98.29% | 0.0% |
| `Remark` | Nullable(String) | 43.38% | 1.26% | 0.0% |
| `StartTime` | Nullable(DateTime64(3)) | 43.38% | 0.0% | 0.0% |
| `ReportUrl` | Nullable(String) | 19.84% | 1.0% | 0.0% |
| `DocumentPath` | Nullable(String) | 0.02% | 2.4% | 0.0% |
| `NetworkPath` | Nullable(String) | 0.02% | 2.4% | 0.0% |
| `fileSize` | Nullable(String) | 0.02% | 0.0% | 0.0% |
| `UpdateDateTime` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% |
| `LoginID` | Nullable(String) | 0.0% | 0.01% | 0.0% |

---

### `epdatabank.oracle.volt_missing_lt`

**Engine**: ReplacingMergeTree | **Live Rows**: 260,935
**Date Range**: 2025-06-01 00:00:00.000 to 2026-04-04 23:00:00.000 (via `TS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `V_R` | Float64 | 0.0% | 0.0% | 40.93% |
| `V_Y` | Float64 | 0.0% | 0.0% | 35.82% |
| `V_B` | Float64 | 0.0% | 0.0% | 31.31% |
| `I_R` | Float64 | 0.0% | 0.0% | 12.04% |
| `I_Y` | Float64 | 0.0% | 0.0% | 12.92% |
| `I_B` | Float64 | 0.0% | 0.0% | 13.65% |

---

### `epdatabank.oracle.agl_free_master`

**Engine**: MergeTree | **Live Rows**: 257,451
**Date Range**: 1900-01-01 00:00:00.000 to 2026-01-30 00:00:00.000 (via `SUPP_RELEASE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `TERMCOVER_NUM` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ALTERNATE_ADDRESS_4` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TARGET_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `LEADER_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POINTS_MAINTAINED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AREACODE_SCNO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CONS_REGNUM_TEMP` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CENTER_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MAC_ADDRESS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SYS_IP_ADDS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SC_ST_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `NET_METERING` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AADHAAR_TENANT` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `SOLAR_INS_CAP` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SOLAR_INS_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `SC_ST_OLD` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SCHEME_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SM_DATA_SENT_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `VIRTUAL_NETMTR` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SOLAR_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SOLAR_SURNAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TOD_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `EFFECT_DATE` | Nullable(DateTime64(3)) | 99.99% | 0.0% | 0.0% |
| `DISHONORE_FLAG` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `DDO_CODE` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `LGD_CODE` | Nullable(Int64) | 99.99% | 0.0% | 0.0% |
| `VENDOR_CODE` | Nullable(Int64) | 99.99% | 0.0% | 0.0% |
| `GISFLAG` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `PREMISES_BUILD_ID` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `PREMISES_DATE` | Nullable(DateTime64(3)) | 99.98% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 99.95% | 0.0% | 0.0% |
| `SCST_LTRDT` | Nullable(DateTime64(3)) | 99.92% | 0.0% | 0.0% |
| `MEESEVA_CERT_NO` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `MAN_FLAG` | Nullable(String) | 99.88% | 0.0% | 0.0% |
| `LETTER_DATE` | Nullable(DateTime64(3)) | 99.77% | 0.0% | 0.0% |
| `BMSTMP_ID` | Nullable(String) | 99.49% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 99.45% | 0.0% | 0.0% |
| `SUBSTATION_NUM` | Nullable(String) | 97.05% | 0.0% | 0.0% |
| `ECS_FLAG` | Nullable(String) | 97.05% | 0.0% | 0.0% |
| `RNC_EXEMPTED` | Nullable(String) | 97.05% | 0.0% | 0.0% |
| `RMD` | Nullable(String) | 97.04% | 0.0% | 0.0% |
| `COLONY_NAME` | Nullable(String) | 96.98% | 0.0% | 0.0% |
| `ALTERNATE_ADDRESS_2` | Nullable(String) | 96.9% | 0.0% | 0.0% |
| `AADHAAR_OWNER` | Nullable(Int64) | 96.86% | 0.0% | 0.0% |
| `COMPLAINT_NO` | Nullable(String) | 96.7% | 0.0% | 0.0% |
| `RATION_NO` | Nullable(String) | 95.97% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 94.25% | 0.0% | 0.0% |
| `ALTERNATE_ADDRESS_1` | Nullable(String) | 93.51% | 0.0% | 0.0% |
| `LETTER_NO` | Nullable(String) | 93.09% | 0.0% | 0.0% |
| `PANCHAYAT_CODE` | Nullable(String) | 92.91% | 0.0% | 0.0% |
| `PHXBILL` | Nullable(String) | 92.13% | 0.0% | 0.0% |
| `AGLOLD_SCNO` | Nullable(String) | 91.58% | 0.0% | 0.0% |
| `AAO_APPROVE_DT` | Nullable(DateTime64(3)) | 90.78% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 87.63% | 0.0% | 0.0% |
| `SM_MTR` | Nullable(String) | 87.46% | 0.0% | 0.0% |
| `PANCHAYATH_NAME` | Nullable(String) | 87.19% | 0.0% | 0.0% |
| `TRANS_LOCATION` | Nullable(String) | 86.96% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 84.24% | 0.0% | 0.0% |
| `OUT_TURN_CONSUMER` | Nullable(String) | 83.75% | 0.0% | 0.0% |
| `ABOVE_1000BIRDS` | Nullable(String) | 83.75% | 0.0% | 0.0% |
| `NEWCONN_ID` | Nullable(String) | 83.68% | 0.0% | 0.0% |
| `ASSEMBLY_CONSTENCY` | Nullable(String) | 82.63% | 0.0% | 0.0% |
| `EMAIL` | Nullable(String) | 79.97% | 0.0% | 0.0% |
| `MANDAL_NAME` | Nullable(String) | 77.98% | 0.0% | 0.0% |
| `PANNUM` | Nullable(String) | 77.42% | 0.0% | 0.0% |
| `RETURN_MONTH` | Nullable(String) | 76.6% | 0.0% | 0.0% |
| `DEMAND_EXEMPTION` | Nullable(String) | 74.84% | 0.0% | 0.0% |
| `APPROVED_BY` | Nullable(String) | 72.81% | 0.0% | 0.0% |
| `PREMISES` | Nullable(String) | 65.82% | 0.0% | 0.0% |
| `CHANGE_MADE` | Nullable(String) | 60.65% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 57.75% | 0.0% | 0.0% |
| `MODULE_ID` | Nullable(String) | 57.36% | 0.0% | 0.0% |
| `REGISTRATION_NUMBER` | Nullable(String) | 55.96% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 54.93% | 0.0% | 0.0% |
| `POL_NUM` | Nullable(String) | 50.79% | 0.0% | 0.0% |
| `TRANS_SER_NUM` | Nullable(String) | 49.93% | 0.0% | 0.0% |
| `SOCIAL_STATUS_ID` | Nullable(String) | 49.61% | 0.0% | 0.0% |
| `ADDRESS_3` | Nullable(String) | 45.06% | 0.0% | 0.0% |
| `AADHAR_UPDATED` | Nullable(String) | 44.31% | 0.0% | 0.0% |
| `PHONE` | Nullable(String) | 43.16% | 0.0% | 0.0% |
| `ADDRESS_4` | Nullable(String) | 39.03% | 1.97% | 0.0% |
| `AADHAR_TYPE` | Nullable(String) | 38.34% | 0.0% | 0.0% |
| `SCREEN_ID` | Nullable(String) | 35.12% | 0.0% | 0.0% |
| `NO_OF_POINTS` | Nullable(String) | 34.68% | 0.0% | 0.0% |
| `ADDRESS_2` | Nullable(String) | 33.46% | 0.0% | 0.0% |
| `FRACTION_CONN_LOAD` | Nullable(Float64) | 32.82% | 0.0% | 67.18% |
| `FRACTION_CONT_LOAD` | Nullable(Float64) | 32.82% | 0.0% | 67.18% |
| `FRACTION_CONN_LOAD1` | Nullable(Float64) | 32.82% | 0.0% | 67.18% |
| `FRACTION_CONT_LOAD1` | Nullable(Float64) | 32.82% | 0.0% | 67.18% |
| `AADHAR_SEEDED_NAME` | Nullable(String) | 31.96% | 0.0% | 0.0% |
| `ADDRESS_1` | Nullable(String) | 31.88% | 0.0% | 0.0% |
| `SPECIFIED_KV` | Nullable(Int64) | 31.03% | 0.0% | 68.97% |
| `ACTUAL_KV` | Nullable(Int64) | 31.03% | 0.0% | 68.97% |
| `LFLOAD` | Nullable(Float64) | 30.92% | 0.0% | 69.08% |
| `SUPPORT` | Nullable(String) | 30.06% | 0.0% | 0.0% |
| `SOURCE_OFFICE_ID` | Nullable(String) | 27.55% | 0.0% | 0.0% |
| `REBATE` | Nullable(String) | 26.29% | 0.0% | 0.0% |
| `PRV_FY_CON` | Nullable(Int64) | 25.96% | 0.0% | 36.12% |
| `CMD` | Nullable(Float64) | 25.76% | 0.0% | 70.13% |
| `UKSCNO_OLD` | Nullable(String) | 24.37% | 0.0% | 0.0% |
| `TERMCOVER_IMP` | Nullable(String) | 23.36% | 0.0% | 0.0% |
| `F_H_P_NAME` | Nullable(String) | 20.65% | 0.0% | 0.0% |
| `CAPACITOR_AVAIL` | Nullable(String) | 18.37% | 0.0% | 0.0% |
| `DWELLINGS` | Nullable(Int64) | 14.52% | 0.0% | 48.89% |
| `CAT_1516` | Nullable(String) | 10.76% | 0.0% | 0.0% |
| `PINCODE` | Nullable(Int64) | 10.5% | 0.0% | 44.15% |
| `UPDATED_BY` | Nullable(String) | 4.98% | 0.0% | 0.0% |
| `CL_SOLAR` | Nullable(Float64) | 2.8% | 0.0% | 0.0% |
| `MOBILE_NUM` | Nullable(String) | 2.16% | 0.0% | 0.0% |
| `AGL_DBT` | Nullable(String) | 1.46% | 0.0% | 0.0% |
| `VALID_AADHAAR` | Nullable(String) | 0.81% | 0.0% | 0.0% |
| `SURNAME` | Nullable(String) | 0.75% | 0.0% | 0.0% |
| `ERO_CODE` | Nullable(String) | 0.29% | 0.0% | 0.0% |
| `ALTERNATE_ADDRESS_3` | Nullable(String) | 0.27% | 0.0% | 0.0% |
| `UKSCNO` | Nullable(String) | 0.27% | 0.0% | 0.0% |
| `GOVT_CODE` | Nullable(String) | 0.21% | 0.0% | 0.0% |
| `AADHAR_NO` | Nullable(String) | 0.16% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 0.09% | 0.0% | 0.0% |
| `FEEDER_NUM` | Nullable(String) | 0.03% | 0.0% | 0.0% |

---

### `epdatabank.oracle.smtr_bill_status`

**Engine**: ReplacingMergeTree | **Live Rows**: 256,834
**Date Range**: 1900-01-01 00:00:00.000 to 2025-02-01 00:00:00.000 (via `SUPP_RELEASE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `AUG24` | Nullable(String) | 98.9% | 0.0% | 0.0% |
| `SEP24` | Nullable(String) | 93.14% | 0.0% | 0.0% |
| `OCT24` | Nullable(String) | 79.31% | 0.0% | 0.0% |
| `NOV24` | Nullable(String) | 58.81% | 0.0% | 0.0% |
| `DEC24` | Nullable(String) | 27.57% | 0.0% | 0.0% |
| `REASON_FAILURE` | Nullable(String) | 1.83% | 0.0% | 0.0% |
| `CHANGE_DATE` | Nullable(DateTime64(3)) | 1.62% | 0.0% | 0.0% |
| `NEW_MTRNO` | Nullable(String) | 1.62% | 0.0% | 0.0% |
| `NEW_MTRMAKE` | Nullable(String) | 1.62% | 0.0% | 0.0% |
| `NEWMTR_TYPE` | Nullable(String) | 1.62% | 0.0% | 0.0% |
| `MINBL_DT` | Nullable(DateTime64(3)) | 1.24% | 0.0% | 0.0% |
| `MAXBL_DT` | Nullable(DateTime64(3)) | 1.24% | 0.0% | 0.0% |
| `JAN25` | Nullable(String) | 0.18% | 0.0% | 0.0% |

---

### `epdatabank.oracle.gis_ltckt_map`

**Engine**: ReplacingMergeTree | **Live Rows**: 253,338
**Date Range**: 2023-08-04 12:25:57.000 to 2026-04-06 15:23:57.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AD_REMARKS_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `ADE_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHAPE_ADE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHAPE_ADE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `SHAPE_ADE_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REMARKS_DE_ADM_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_SURVEY_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `WO_CLOSED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `IS_FEEDER_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `JHC_COMPLETED` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHAPE_VENDOR` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHAPE_VENDOR_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `SKETCH_VENDOR` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SKETCH_VENDOR_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `SHAPE_VENDOR_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REJECTED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `ATTEND_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `ATTEND_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_ID` | Nullable(String) | 99.96% | 0.0% | 0.0% |
| `REJECTED_SKETCH_PATH` | Nullable(String) | 99.59% | 0.0% | 0.0% |
| `LT_REMARKS` | Nullable(String) | 98.63% | 0.0% | 0.0% |
| `REJECTED_DATE` | Nullable(DateTime64(3)) | 95.21% | 0.0% | 0.0% |
| `REJECTED_REMARKS` | Nullable(String) | 95.11% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 95.11% | 0.0% | 0.0% |
| `ACTION_BY` | Nullable(String) | 89.58% | 0.0% | 0.0% |
| `PUBLISHED` | Nullable(String) | 86.41% | 0.0% | 0.0% |
| `PUBLISHED_DATE` | Nullable(DateTime64(3)) | 86.38% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 42.32% | 0.0% | 0.0% |
| `SHAPE_FILE_FLAG` | Nullable(String) | 32.71% | 0.0% | 0.0% |
| `SHAPE_FILE_DATE` | Nullable(DateTime64(3)) | 32.64% | 0.0% | 0.0% |
| `SHAPE_AE` | Nullable(String) | 32.62% | 0.0% | 0.0% |
| `SHAPE_AE_DT` | Nullable(DateTime64(3)) | 32.52% | 0.0% | 0.0% |
| `SHAPE_AE_PATH` | Nullable(String) | 32.43% | 0.0% | 0.0% |
| `LT_CKT_CODE` | Nullable(String) | 25.53% | 0.0% | 0.0% |
| `IS_SURVEY_COMDT` | Nullable(DateTime64(3)) | 21.31% | 0.0% | 0.0% |
| `ASSIGNED_BY` | Nullable(String) | 0.01% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_nw_lastcommunication`

**Engine**: ReplacingMergeTree | **Live Rows**: 231,062
**Date Range**: 2024-11-25 16:00:00.000 to 2026-03-06 13:42:53.000 (via `ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `ds_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `kvah_exp` | Nullable(Float64) | 66.9% | 0.0% | 30.04% |
| `kwh_exp` | Nullable(Float64) | 59.25% | 0.0% | 37.39% |
| `kvah` | Nullable(Float64) | 50.02% | 0.0% | 0.41% |
| `kwh` | Nullable(Float64) | 42.36% | 0.0% | 0.45% |

---

### `epdatabank.oracle.mats_insp_services_list`

**Engine**: MergeTree | **Live Rows**: 218,696
**Date Range**: 2025-08-06 12:38:43.000 to 2026-02-04 10:19:47.000 (via `CREATED_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `LATITUDE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `LONGITUDE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ENTRY_SOURCE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `INSPECTION_DT` | Nullable(DateTime64(3)) | 82.04% | 0.0% | 0.0% |
| `INSPECTION_BY` | Nullable(String) | 82.04% | 0.0% | 0.0% |
| `INSP_ROLE` | Nullable(String) | 2.9% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 2.9% | 0.0% | 0.0% |
| `CREATED_DT` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% |
| `RECORD_STATUS` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.oracle.feederwise_ea`

**Engine**: MergeTree | **Live Rows**: 210,855
**Date Range**: -3505038 to 2776852 (via `BILLED_UNITS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `ATC_LOSS` | Nullable(Float64) | 1.34% | 0.0% | 1.37% |

---

### `epdatabank.oracle.gis_survey_33kv`

**Engine**: ReplacingMergeTree | **Live Rows**: 199,717
**Date Range**: 2020-06-10 18:38:02.000 to 2026-03-31 16:54:25.000 (via `CREATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `GROUP_NO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GIS_GLAT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GIS_GLONG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GIS_F_GLAT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GIS_F_GLONG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_UP_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_END_POLE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_UP_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `IS_MAP_EDITED` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MAP_EDITED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `MAP_EDITED_BY_ROLE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MAP_EDITED_IP` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_COMPLETED` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RMU_SURVEY_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DISTANCE_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `HTLT_CLEARANCE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RESTRINGING` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CROSS_COMMUN` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RMU_SLNO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SS_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `HT_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHORT_PATH_3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SAG_CONSTANT` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `GPS_ACCURACY` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `RMU_TYPE` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `NEW_CID` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `MAP_EDITED_BY` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `CONDUCTOR_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `AB_SWITCH_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `INSULATOR_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `TOPCLEAT_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `STRUT_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `INTERMEDIATE_POLE` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `OTHER_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `CROSS_LT_CKT` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `CROSS_6_3KV_ID` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `POLE_SURVEY_TYPE` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `CROSSARM_DEFECTS` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `STRAY_DEFECTS` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `CROSS_33KV_ID` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `CROSS_EHT` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `CROSSING_TYPE` | Nullable(String) | 99.96% | 0.0% | 0.0% |
| `DMS_VERSION` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `CROSS_REMARKS` | Nullable(String) | 99.93% | 0.0% | 0.0% |
| `SURVEY_TYPE` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `TREE_CLEARANCE` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `POLE_DEFECTS` | Nullable(String) | 99.9% | 0.0% | 0.0% |
| `TAPPING_BY` | Nullable(String) | 99.87% | 0.0% | 0.0% |
| `TAPPING_DATE` | Nullable(DateTime64(3)) | 99.87% | 0.0% | 0.0% |
| `HT_SCNO` | Nullable(String) | 99.81% | 0.0% | 0.0% |
| `HTSC_NAME` | Nullable(String) | 99.81% | 0.0% | 0.0% |
| `UPDATE_REMARKS` | Nullable(String) | 99.8% | 0.0% | 0.0% |
| `LOCATION_ID` | Nullable(String) | 99.75% | 0.0% | 0.0% |
| `GIS_ID` | Nullable(String) | 99.75% | 0.0% | 0.0% |
| `ESTIMATE_NO` | Nullable(String) | 99.75% | 0.0% | 0.0% |
| `IMAGE_2` | Nullable(String) | 99.73% | 0.0% | 0.0% |
| `CROSS_11KV_ID` | Nullable(String) | 99.6% | 0.0% | 0.0% |
| `F_LAT` | Nullable(String) | 99.58% | 0.0% | 0.0% |
| `F_LONG` | Nullable(String) | 99.58% | 0.0% | 0.0% |
| `IMAGE_3` | Nullable(String) | 99.37% | 0.0% | 0.0% |
| `SS_NAME` | Nullable(String) | 99.24% | 0.0% | 0.0% |
| `SS_ID` | Nullable(String) | 99.24% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 99.22% | 0.0% | 0.0% |
| `IS_EDITED` | Nullable(String) | 99.2% | 0.0% | 0.0% |
| `IMAGE_1` | Nullable(String) | 99.18% | 0.0% | 0.0% |
| `TAPPING_POINTS` | Nullable(String) | 98.99% | 0.0% | 0.0% |
| `STJOINT_RMU` | Nullable(String) | 98.92% | 0.0% | 0.0% |
| `TAPPING_LOCNAME` | Nullable(String) | 98.83% | 0.0% | 0.0% |
| `NUM_OTHER_CABLES` | Nullable(Float64) | 97.61% | 0.0% | 0.0% |
| `SUPPORT_NO` | Nullable(String) | 97.07% | 0.0% | 0.0% |
| `MULTI_CKT_ID` | Nullable(String) | 95.88% | 0.0% | 0.0% |
| `NO_LT` | Nullable(Float64) | 94.84% | 0.0% | 2.22% |
| `NO_33KV` | Nullable(Float64) | 91.99% | 0.0% | 1.26% |
| `DIFF_VOLTAGES` | Nullable(String) | 90.51% | 0.0% | 0.0% |
| `NO_11KV` | Nullable(Float64) | 89.59% | 0.0% | 1.05% |
| `POLE_STRUCTURE` | Nullable(String) | 84.27% | 0.0% | 0.0% |
| `CKT_TYPE` | Nullable(String) | 83.68% | 0.0% | 0.0% |
| `DEFECTS_AVAILABLE` | Nullable(String) | 77.94% | 0.0% | 0.0% |
| `POLE_CONCRETE` | Nullable(String) | 77.71% | 0.0% | 0.0% |
| `CURRENT_LAT` | Nullable(String) | 77.07% | 0.0% | 0.0% |
| `CURRENT_LONG` | Nullable(String) | 77.07% | 0.0% | 0.0% |
| `WO_ID` | Nullable(String) | 76.9% | 0.0% | 0.0% |
| `IS_FEEDER_TYPE` | Nullable(String) | 76.9% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 75.49% | 0.0% | 0.0% |
| `IS_MULTICKT` | Nullable(String) | 63.98% | 0.0% | 0.0% |
| `POLE_PAINT_CODE` | Nullable(String) | 52.73% | 0.0% | 0.0% |
| `WO_STATUS` | Nullable(String) | 23.23% | 0.0% | 0.0% |
| `FEEDER_LENGTH` | Nullable(Float64) | 17.89% | 0.0% | 0.0% |
| `POLE_TYPE` | Nullable(String) | 1.11% | 0.0% | 0.0% |
| `POLE_HEIGHT` | Nullable(String) | 1.11% | 0.0% | 0.0% |
| `PIN_CUT` | Nullable(String) | 1.11% | 0.0% | 0.0% |
| `POLE_SUPPORT` | Nullable(String) | 1.09% | 0.0% | 0.0% |
| `POLE_CONFIG` | Nullable(String) | 1.05% | 0.0% | 0.0% |
| `TAPPING_POINT` | Nullable(String) | 0.43% | 0.0% | 0.0% |
| `DISTANCE` | Nullable(String) | 0.34% | 0.0% | 0.0% |
| `IME_NO` | Nullable(String) | 0.25% | 0.0% | 0.0% |
| `CONDUCTOR_SIZE` | Nullable(String) | 0.25% | 0.0% | 0.0% |
| `END_POLE` | Nullable(String) | 0.25% | 0.0% | 0.0% |
| `CKT_NO` | Nullable(String) | 0.25% | 0.0% | 0.0% |

---

### `epdatabank.oracle.dtr_saidisaifi_allscs`

**Engine**: ReplacingMergeTree | **Live Rows**: 197,414
**Date Range**: 2025-07-10 11:36:51.000 to 2026-04-01 00:00:15.000 (via `CREATE_DATE`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.tcmcomplaint_details`

**Engine**: ReplacingMergeTree | **Live Rows**: 178,916
**Date Range**: 2017-04-12 00:00:00.000 to 2026-02-07 11:57:03.000 (via `REG_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `AREA_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DOOR_NO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `STREET_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CITY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `PINCODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `STDCODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `PHONE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `EMAIL` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLENUM` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ASSIGN_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `OM_EMP_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OM_EMP_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ACTUAL_REC_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `ISSUCCESSFUL` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MISOFF_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CATEGORY_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CATEGORY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ACTUAL_INV_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SECTION` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OFFIE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RECEPIT_DATE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_NEWSL_NUMBER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SAPEQPNO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_CAPACITY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_MAKENEW` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REGDATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `DTRSTRCODES` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REGISTERNO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_PHASE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FIELD26` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_MAKE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CSCREGNUM` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REASON` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FIELD28` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `RESAON_FAILRE` | Nullable(String) | 98.9% | 0.0% | 0.0% |
| `FIRST_ESC_DATE` | Nullable(DateTime64(3)) | 97.77% | 0.0% | 0.0% |
| `SECOND_ESC_DATE` | Nullable(DateTime64(3)) | 97.77% | 0.0% | 0.0% |
| `CENTERCODE` | Nullable(String) | 97.77% | 0.0% | 0.0% |
| `CENTERNAME` | Nullable(String) | 97.77% | 0.0% | 0.0% |
| `REFERENCE_NO` | Nullable(String) | 97.77% | 0.0% | 0.0% |
| `HD_PULLED_DT` | Nullable(DateTime64(3)) | 97.77% | 0.0% | 0.0% |
| `SCNO` | Nullable(String) | 97.69% | 0.0% | 0.0% |
| `DTR_GPOLD` | Nullable(String) | 97.12% | 0.0% | 0.0% |
| `FIELD16` | Nullable(String) | 82.3% | 0.0% | 0.0% |
| `FIELD19` | Nullable(String) | 82.24% | 0.0% | 0.0% |
| `FIELD17` | Nullable(String) | 82.24% | 0.0% | 0.0% |
| `FIELD15` | Nullable(String) | 82.24% | 0.0% | 0.0% |
| `DTR_GP` | Nullable(String) | 80.11% | 0.0% | 0.0% |
| `IS_UPDATED` | Nullable(String) | 72.42% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 70.18% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 70.07% | 0.0% | 0.0% |
| `OTHER_INFO` | Nullable(String) | 66.22% | 0.0% | 0.0% |
| `COMPLAINT_DETAILS` | Nullable(String) | 64.1% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 64.0% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 63.99% | 0.0% | 0.0% |
| `PORTING_DT` | Nullable(DateTime64(3)) | 63.99% | 0.0% | 0.0% |
| `MOBILE` | Nullable(String) | 36.02% | 0.0% | 0.0% |
| `REG_DATE` | Nullable(DateTime64(3)) | 36.01% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 36.01% | 0.0% | 0.0% |
| `CONFIRMATION_DATE` | Nullable(DateTime64(3)) | 11.08% | 0.0% | 0.0% |
| `STATUS` | Nullable(Int64) | 10.22% | 0.0% | 0.0% |
| `NEW_SERIAL_NO` | Nullable(String) | 8.01% | 0.0% | 0.0% |
| `NEW_MAKE` | Nullable(String) | 7.55% | 0.0% | 0.0% |
| `TOBEREC_DATE` | Nullable(DateTime64(3)) | 6.04% | 0.0% | 0.0% |
| `NEW_CAPACITY` | Nullable(String) | 6.03% | 0.0% | 0.0% |
| `SERIAL_NO` | Nullable(String) | 3.28% | 0.0% | 0.0% |
| `MAKE` | Nullable(String) | 2.82% | 0.0% | 0.0% |
| `CAPACITY` | Nullable(String) | 2.81% | 0.0% | 0.0% |
| `MONTH` | Nullable(Int64) | 2.23% | 0.0% | 0.0% |
| `YEAR` | Nullable(Int64) | 2.23% | 0.0% | 0.0% |
| `LANDMARKS` | Nullable(String) | 0.17% | 0.0% | 0.0% |
| `RECTIFIED_ON` | Nullable(DateTime64(3)) | 0.1% | 0.0% | 0.0% |
| `NAME` | Nullable(String) | 0.07% | 0.0% | 0.0% |
| `COMPLAINANT_NAME` | Nullable(String) | 0.07% | 0.0% | 0.0% |
| `DTR_DATE` | Nullable(DateTime64(3)) | 0.05% | 0.0% | 0.0% |
| `ACTUAL_COMP_NATURE` | Nullable(String) | 0.01% | 0.0% | 0.0% |

---

### `epdatabank.oracle.redings_amr`

**Engine**: MergeTree | **Live Rows**: 163,256
**Date Range**: 2022-06-01 00:00:00.000 to 2026-04-01 00:00:00.000 (via `PRST_RDG_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG_TOD` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `EXP_FLAG` | Nullable(String) | 99.9% | 0.0% | 0.0% |
| `T1PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% |
| `T2PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% |
| `T3PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% |
| `T4PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.01% |
| `T5PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.01% |
| `T6PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.02% |
| `T1PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% |
| `T2PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% |
| `T3PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% |
| `T4PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% |
| `T5PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% |
| `T6PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.01% |
| `PREV_RDG_IMP_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.23% |
| `PREV_RDG_IMP_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 2.23% |
| `T1PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T1PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T2PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T2PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T3PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T3PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T4PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T4PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T5PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T5PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T6PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `T6PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% |
| `SMT_FLAG` | Nullable(String) | 78.6% | 0.0% | 0.0% |
| `T1PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.13% |
| `T2PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.07% |
| `T3PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.05% |
| `T4PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.11% |
| `T5PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.53% |
| `T6PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.6% |
| `T1PRST_RDG_KVAH` | Nullable(Float64) | 0.29% | 0.0% | 0.08% |
| `T1PRST_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 0.07% |
| `T3PREV_RDG_KVAH` | Nullable(Float64) | 0.26% | 0.0% | 4.71% |
| `T4PREV_RDG_KVAH` | Nullable(Float64) | 0.26% | 0.0% | 6.4% |
| `PREV_RDG_EXP_KWH` | Nullable(Float64) | 0.26% | 0.0% | 88.26% |
| `T1PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 98.16% |
| `T2PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 94.24% |
| `T3PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 94.25% |
| `T4PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 94.48% |
| `T5PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 97.85% |
| `T6PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 99.2% |
| `PREV_RDG_EXP_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 83.77% |
| `T1PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 97.19% |
| `T2PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 93.41% |
| `T3PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 97.19% |
| `T4PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 97.56% |
| `T5PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 96.44% |
| `T6PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 98.52% |
| `T1PREV_RDG_KVAH` | Nullable(Float64) | 0.2% | 0.0% | 5.18% |
| `T2PREV_RDG_KVAH` | Nullable(Float64) | 0.2% | 0.0% | 4.72% |
| `T6PREV_RDG_KVAH` | Nullable(Float64) | 0.2% | 0.0% | 6.59% |
| `T5PREV_RDG_KVAH` | Nullable(Float64) | 0.14% | 0.0% | 1.63% |
| `PREV_RDG_KWH` | Nullable(Float64) | 0.11% | 0.0% | 0.15% |
| `PREV_RDG_KVAH` | Nullable(Float64) | 0.11% | 0.0% | 0.15% |
| `PREV_RDG_KVA` | Nullable(Float64) | 0.09% | 0.0% | 0.67% |
| `METER_MAKE` | Nullable(String) | 0.04% | 0.0% | 0.0% |
| `MTR_NO` | Nullable(String) | 0.04% | 0.0% | 0.0% |
| `PRST_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 0.02% |
| `PRST_RDG_KVA` | Nullable(Float64) | 0.03% | 0.0% | 0.05% |
| `PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.01% |
| `T2PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.05% |
| `T3PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.03% |
| `T4PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.1% |
| `T5PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.06% |
| `T6PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.3% |
| `PRST_RDG_EXP_KWH` | Nullable(Float64) | 0.03% | 0.0% | 87.98% |
| `T1PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 97.92% |
| `T2PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 93.46% |
| `T3PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 93.16% |
| `T4PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 93.48% |
| `T5PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 97.65% |
| `T6PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 99.21% |
| `PREV_RDG_DATE` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% |
| `PRST_RDG_IMP_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.52% |
| `PRST_RDG_IMP_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 73.52% |
| `PRST_RDG_EXP_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 82.47% |
| `T1PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.81% |
| `T1PRST_IMP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 73.81% |
| `T1PRST_EXP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 96.72% |
| `T2PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.54% |
| `T2PRST_IMP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 73.54% |
| `T2PRST_EXP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 92.27% |
| `T3PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.52% |
| `T3PRST_IMP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 73.52% |
| `T3PRST_EXP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 91.3% |
| `T4PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.53% |
| `T4PRST_IMP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 73.52% |
| `T4PRST_EXP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 91.91% |
| `T5PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.55% |
| `T5PRST_IMP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 73.54% |
| `T5PRST_EXP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 95.91% |
| `T6PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.59% |
| `T6PRST_IMP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 73.59% |
| `T6PRST_EXP_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 98.33% |

---

### `epdatabank.oracle.volt_missing_lt_old`

**Engine**: ReplacingMergeTree | **Live Rows**: 146,383
**Date Range**: 2025-06-01 00:00:00.000 to 2025-12-30 23:30:00.000 (via `TS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `V_R` | Nullable(Float64) | 0.0% | 0.0% | 46.13% |
| `V_Y` | Nullable(Float64) | 0.0% | 0.0% | 33.54% |
| `V_B` | Nullable(Float64) | 0.0% | 0.0% | 30.04% |
| `I_Y` | Nullable(Float64) | 0.0% | 0.0% | 11.83% |
| `I_B` | Nullable(Float64) | 0.0% | 0.0% | 12.91% |

---

### `epdatabank.oracle.dtr_remarks_entries`

**Engine**: MergeTree | **Live Rows**: 144,712
**Date Range**: 2025-10-07 15:47:13.000 to 2026-04-06 02:00:12.000 (via `CREATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `REMARKS` | String | 0.0% | 99.92% | 0.0% |
| `UPDATED_BY` | String | 0.0% | 99.92% | 0.0% |

---

### `epdatabank.oracle.overload_dtr_old`

**Engine**: ReplacingMergeTree | **Live Rows**: 142,234
**Date Range**: 2025-06-01 00:00:00.000 to 2025-12-31 23:30:00.000 (via `TS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `CREATED_DATE` | Nullable(DateTime64(3)) | 15.27% | 0.0% | 0.0% |

---

### `epdatabank.oracle.saidi_saifi_smartscs_daywise`

**Engine**: MergeTree | **Live Rows**: 113,002
**Date Range**: 2025-04-01 00:00:00.000 to 2026-02-28 00:00:00.000 (via `EVENT_OCCUR`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `TOT_SMS` | Nullable(Float64) | 63.57% | 0.0% | 18.16% |

---

### `epdatabank.oracle.dtr_saidissaifi_daywise`

**Engine**: ReplacingMergeTree | **Live Rows**: 112,760
**Date Range**: 2025-04-01 00:00:00.000 to 2026-02-28 00:00:00.000 (via `EVENT_OCCUR`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CREATED_DATE` | Nullable(DateTime64(3)) | 45.42% | 0.0% | 0.0% |
| `TOT_SMART_DTR` | Nullable(Float64) | 0.0% | 0.0% | 36.22% |
| `DTR_ITRS` | Nullable(Float64) | 0.0% | 0.0% | 69.42% |
| `ITR_SEC` | Nullable(Float64) | 0.0% | 0.0% | 69.42% |
| `INTR_CONS` | Nullable(Float64) | 0.0% | 0.0% | 66.88% |
| `TOTAL_CONS` | Nullable(Float64) | 0.0% | 0.0% | 36.22% |
| `SAIFI` | Nullable(Float64) | 0.0% | 0.0% | 69.86% |
| `CAIFI` | Nullable(Float64) | 0.0% | 0.0% | 69.54% |
| `MAIFI` | Nullable(Float64) | 0.0% | 0.0% | 72.96% |

---

### `epdatabank.oracle.saidi_saifi_daywise11kv`

**Engine**: ReplacingMergeTree | **Live Rows**: 112,209
**Date Range**: 2025-04-01 00:00:00.000 to 2026-02-28 00:00:00.000 (via `DATEOF`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FDR_ITRS` | Nullable(Float64) | 0.0% | 0.0% | 37.41% |
| `ITR_SEC` | Nullable(Float64) | 0.0% | 0.0% | 37.41% |
| `INTR_CONS` | Nullable(Float64) | 0.0% | 0.0% | 27.51% |
| `SAIFI` | Nullable(Float64) | 0.0% | 0.0% | 37.96% |
| `CAIFI` | Nullable(Float64) | 0.0% | 0.0% | 60.74% |
| `MAIFI` | Nullable(Float64) | 0.0% | 0.0% | 47.52% |

---

### `epdatabank.smdata.t_nw_bpp_cons`

**Engine**: ReplacingMergeTree | **Live Rows**: 110,112
**Date Range**: 2024-08-01 00:00:00.000 to 2026-01-01 00:00:00.000 (via `fr_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `kwh_imp_8` | Nullable(Float64) | 4.47% | 0.0% | 95.53% |
| `kvah_imp_8` | Nullable(Float64) | 4.47% | 0.0% | 95.53% |
| `kwh_imp_7` | Nullable(Float64) | 4.21% | 0.0% | 1.2% |
| `kvah_imp_7` | Nullable(Float64) | 4.21% | 0.0% | 0.96% |
| `fr_md_kw_imp_ts` | Nullable(DateTime64(3)) | 0.49% | 0.0% | 0.0% |
| `fr_md_kva_imp_ts` | Nullable(DateTime64(3)) | 0.46% | 0.0% | 0.0% |
| `fr_kwh_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.22% |
| `ir_kwh_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.96% |
| `kwh_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.48% |
| `fr_kvah_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.11% |
| `ir_kvah_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.87% |
| `kvah_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.34% |
| `kvarh_q2` | Nullable(Float64) | 0.0% | 0.0% | 96.97% |
| `kvarh_q3` | Nullable(Float64) | 0.0% | 0.0% | 96.88% |

---

### `epdatabank.smdata.t_job_error`

**Engine**: ReplacingMergeTree | **Live Rows**: 109,551
**Date Range**: 2024-07-06 14:43:20.597 to 2026-02-16 17:35:39.167 (via `entrydt`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `email_sent` | Nullable(UInt8) | 99.97% | 0.0% | 0.0% |

---

### `epdatabank.oracle.mob_lc_request_m`

**Engine**: MergeTree | **Live Rows**: 103,989
**Date Range**: 2023-10-20 11:18:56.000 to 2026-04-06 10:38:20.000 (via `REQ_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CONSUMERS_COUNT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `LC_BFORE_IMAGE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `LC_AFTER_IMAGE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_NUMBERS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ACTION` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DE_REMARKS` | Nullable(String) | 71.67% | 0.0% | 0.0% |
| `DE_APPROVED_DT` | Nullable(DateTime64(3)) | 71.14% | 0.0% | 0.0% |
| `NOTIFICATION_GIVEN` | Nullable(String) | 71.14% | 0.0% | 0.0% |
| `LC_REJECTION_REMARKS` | Nullable(String) | 68.22% | 0.0% | 0.0% |
| `AEREQ_REMARKS` | Nullable(String) | 45.31% | 0.0% | 0.0% |
| `FRD_BY` | Nullable(String) | 43.67% | 0.0% | 0.0% |
| `FRD_DT` | Nullable(DateTime64(3)) | 43.67% | 0.0% | 0.0% |
| `LC_RETURN_DT` | Nullable(DateTime64(3)) | 35.24% | 0.0% | 0.0% |
| `LC_NO` | Nullable(String) | 35.19% | 0.0% | 0.0% |
| `LC_ISSUED_BY` | Nullable(String) | 35.19% | 0.0% | 0.0% |
| `LC_DATE` | Nullable(DateTime64(3)) | 35.19% | 0.0% | 0.0% |
| `FROM_DATE` | Nullable(DateTime64(3)) | 19.1% | 0.0% | 0.0% |
| `TODATE` | Nullable(DateTime64(3)) | 19.1% | 0.0% | 0.0% |
| `FROM_TIME` | Nullable(String) | 19.1% | 0.0% | 0.0% |
| `TO_TIME` | Nullable(String) | 19.1% | 0.0% | 0.0% |
| `APPROVED_REMARKS` | Nullable(String) | 12.02% | 0.0% | 0.0% |
| `REQ_APPROVED_DATE` | Nullable(DateTime64(3)) | 6.87% | 0.0% | 0.0% |
| `G_LAT` | Nullable(String) | 4.25% | 0.0% | 0.0% |
| `G_LONG` | Nullable(String) | 4.25% | 0.0% | 0.0% |
| `REQ_APPROVED_BY` | Nullable(String) | 0.18% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 0.17% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 0.17% | 0.0% | 0.0% |
| `LC_REMARKS` | Nullable(String) | 0.08% | 0.0% | 0.0% |
| `APPROVE_AUTH` | Nullable(String) | 0.06% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_nw_first_communication`

**Engine**: ReplacingMergeTree | **Live Rows**: 102,880
**Date Range**: 2024-06-17 16:33:40.000 to 2026-03-06 00:00:00.000 (via `ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `kvah` | Nullable(Float64) | 0.02% | 0.0% | 2.77% |
| `kwh_exp` | Nullable(Float64) | 0.02% | 0.0% | 91.33% |
| `kvah_exp` | Nullable(Float64) | 0.02% | 0.0% | 91.12% |
| `kwh_imp` | Nullable(Float64) | 0.01% | 0.0% | 2.87% |

---

### `epdatabank.oracle.smart_sse_survey`

**Engine**: ReplacingMergeTree | **Live Rows**: 97,223
**Date Range**: 2024-05-07 16:54:23.000 to 2025-07-17 02:00:19.000 (via `CREATE_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG1` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `OLD_MTR_MAKE` | Nullable(String) | 94.22% | 0.0% | 0.0% |
| `SCNO` | Nullable(String) | 93.65% | 0.0% | 0.0% |
| `ENT_UKSCNO` | Nullable(String) | 93.65% | 0.0% | 0.0% |
| `UPDATE_DT` | Nullable(DateTime64(3)) | 93.65% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 93.65% | 0.0% | 0.0% |
| `OLD_MTR_SNO` | Nullable(String) | 79.73% | 0.0% | 0.0% |
| `UKSCNO` | Nullable(String) | 5.47% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_dtr_survey_details`

**Engine**: ReplacingMergeTree | **Live Rows**: 96,823
**Date Range**: 2024-05-04 09:52:49.000 to 2026-03-06 14:13:11.000 (via `SURVEY_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DTR_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_FROM` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DT_NAME_PLATE_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DT_PHOT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_NUMBER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SMC_BOX` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AESL_SENT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `DTR_MASTER_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FDR_REJECT_REASON` | Nullable(String) | 96.97% | 0.0% | 0.0% |
| `PH_REJECT_REASON` | Nullable(String) | 94.92% | 0.0% | 0.0% |
| `CAP_REJECT_REASON` | Nullable(String) | 94.68% | 0.0% | 0.0% |
| `APR_STATUS` | Nullable(String) | 88.64% | 0.0% | 0.0% |
| `REJECT_DATE` | Nullable(DateTime64(3)) | 88.64% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 88.64% | 0.0% | 0.0% |
| `OLD_MTR_MAKE` | Nullable(String) | 88.4% | 0.0% | 0.0% |
| `OLD_MTR_SNO` | Nullable(String) | 87.0% | 0.0% | 0.0% |
| `MTR_BOX` | Nullable(String) | 81.54% | 0.0% | 0.0% |
| `SUP_LOGINID` | Nullable(String) | 78.74% | 0.0% | 0.0% |
| `MTR_BOX_LTCABLE_STATUS` | Nullable(String) | 78.42% | 0.0% | 0.0% |
| `MTR_BOX_COND` | Nullable(String) | 78.39% | 0.0% | 0.0% |
| `CONT_REMARKS` | Nullable(String) | 78.37% | 0.0% | 0.0% |
| `SUP_REMARKS` | Nullable(String) | 78.37% | 0.0% | 0.0% |
| `LT_SERVICE_CABLE` | Nullable(String) | 78.28% | 0.0% | 0.0% |
| `CONT_LOGINID` | Nullable(String) | 78.03% | 0.0% | 0.0% |
| `CONT_STATUS` | Nullable(String) | 78.03% | 0.0% | 0.0% |
| `CONT_APR_DT` | Nullable(DateTime64(3)) | 78.03% | 0.0% | 0.0% |
| `SUP_STATUS` | Nullable(String) | 78.03% | 0.0% | 0.0% |
| `SUP_APPR_DT` | Nullable(DateTime64(3)) | 78.03% | 0.0% | 0.0% |
| `CT_RATIO` | Nullable(String) | 74.93% | 0.0% | 0.0% |
| `MTR_BOX_AVAILABLE` | Nullable(String) | 71.13% | 0.0% | 0.0% |
| `MTR_SHIFT_AVAILABLE` | Nullable(String) | 71.13% | 0.0% | 0.0% |
| `CABLE_MARGIN_AVAILABLE` | Nullable(String) | 71.12% | 0.0% | 0.0% |
| `MTR_ACCESSIBLE` | Nullable(String) | 64.5% | 0.0% | 0.0% |
| `MODEM_AVAILABLE` | Nullable(String) | 64.5% | 0.0% | 0.0% |
| `CT_UNIT_AVAILABLE` | Nullable(String) | 64.5% | 0.0% | 0.0% |
| `IS_MTR_HEALTHY` | Nullable(String) | 55.26% | 0.0% | 0.0% |
| `LOC_ACCURACY` | Nullable(String) | 34.16% | 0.0% | 0.0% |
| `DTR_CONS_DENSITY` | Nullable(String) | 34.16% | 0.0% | 0.0% |
| `DTR_BODY_EARTHING` | Nullable(String) | 20.89% | 0.0% | 0.0% |
| `IS_DTR_NAMEPLATE_VISIBLE` | Nullable(String) | 13.6% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 0.0% | 2.53% | 0.0% |
| `CAPACITY` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `DT_PHASE` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `AREA_TYPE` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `MTR_AVAILABLE` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `AB_SWITCH` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `POWER_CABLE_TYPE` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `POWER_CABLE_LENGTH` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `LT_OG_CIRCUITS` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `LAT` | Nullable(String) | 0.02% | 0.0% | 0.0% |
| `LANG` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.oracle.fdr_dtr_energy`

**Engine**: ReplacingMergeTree | **Live Rows**: 93,370
**Date Range**: 2024-01-01 00:00:00.000 to 2026-03-01 00:00:00.000 (via `KW_MD_OCCTIME`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `KVARH_LAG_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LAG_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RESET_COUNT` | Nullable(String) | 89.78% | 0.0% | 0.0% |
| `UKSCNO` | Nullable(String) | 0.09% | 0.0% | 0.0% |
| `ASSET_TYPE` | Nullable(String) | 0.09% | 0.0% | 0.0% |
| `KVARH_LEAD_EXPORT` | Nullable(String) | 0.04% | 0.0% | 0.0% |

---

### `epdatabank.oracle.feeders_low_voltage`

**Engine**: MergeTree | **Live Rows**: 88,606
**Date Range**: 2025-07-01 00:00:00.000 to 2026-02-28 00:00:00.000 (via `RTC`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.amisp_sm_requests`

**Engine**: ReplacingMergeTree | **Live Rows**: 88,490
**Date Range**: 2024-11-08 00:00:00.000 to 2026-04-06 00:00:00.000 (via `SENT_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `INST_DT` | Nullable(DateTime64(3)) | 3.78% | 0.0% | 0.0% |
| `DIFF` | Nullable(Float64) | 3.78% | 0.0% | 27.25% |
| `SCNO` | Nullable(String) | 0.83% | 0.0% | 0.0% |
| `MTR_TYPE` | Nullable(String) | 0.49% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_nw_lod_mangmt`

**Engine**: ReplacingMergeTree | **Live Rows**: 84,106
**Date Range**: 2025-11-19 23:16:34.270 to 2026-02-12 16:55:10.580 (via `entry_ts`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.volt_missing_dtr_N`

**Engine**: MergeTree | **Live Rows**: 82,920
**Date Range**: 2025-12-26 00:00:00 to 2025-12-26 23:30:00 (via `TS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `V_R` | Float64 | 0.0% | 0.0% | 32.94% |
| `V_Y` | Float64 | 0.0% | 0.0% | 36.23% |
| `V_B` | Float64 | 0.0% | 0.0% | 38.62% |

---

### `epdatabank.oracle.section_profiling`

**Engine**: ReplacingMergeTree | **Live Rows**: 82,589
**Date Range**: 2025-07-01 00:00:00.000 to 2026-02-28 00:00:00.000 (via `EVENT_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CREATED_DATE` | Nullable(DateTime64(3)) | 12.72% | 0.0% | 0.0% |
| `MAIFI` | Nullable(Float64) | 1.49% | 0.0% | 51.18% |
| `SAIFI` | Nullable(Float64) | 1.42% | 0.0% | 39.8% |
| `CAIDI` | Nullable(String) | 0.88% | 0.0% | 0.0% |
| `SAIDI` | Nullable(String) | 0.82% | 0.0% | 0.0% |
| `SAIDI_DTR` | Nullable(String) | 0.82% | 0.0% | 0.0% |
| `SAIFI_DTR` | Nullable(Float64) | 0.82% | 0.0% | 60.75% |
| `SMS_SAIDI` | Nullable(String) | 0.53% | 0.0% | 0.0% |
| `SMS_SAIFI` | Nullable(Float64) | 0.53% | 0.0% | 6.63% |
| `TOT_SMS` | Nullable(Float64) | 0.01% | 0.0% | 63.27% |
| `TOT_33KVFDRS` | Nullable(Float64) | 0.0% | 0.0% | 61.33% |
| `BREAKDOWN_33KV` | Nullable(Float64) | 0.0% | 0.0% | 99.5% |
| `NOOF_ITRS_33KV` | Nullable(Float64) | 0.0% | 0.0% | 95.94% |
| `BD_11KV` | Nullable(Float64) | 0.0% | 0.0% | 93.2% |
| `ITRS_11KV` | Nullable(Float64) | 0.0% | 0.0% | 28.03% |
| `LCS_RDSS11KV` | Nullable(Float64) | 0.0% | 0.0% | 97.37% |
| `LCS_OTHERTHAN_RDSS11KV` | Nullable(Float64) | 0.0% | 0.0% | 72.98% |
| `LOW_VOLT` | Nullable(Float64) | 0.0% | 0.0% | 66.13% |
| `SMART_DTRS` | Nullable(Float64) | 0.0% | 0.0% | 29.0% |
| `FOC_NOS` | Nullable(Float64) | 0.0% | 0.0% | 63.0% |
| `LV_NOS` | Nullable(Float64) | 0.0% | 0.0% | 78.13% |

---

### `epdatabank.oracle.section_profilingN`

**Engine**: ReplacingMergeTree | **Live Rows**: 82,589
**Date Range**: 2025-07-01 00:00:00.000 to 2026-02-28 00:00:00.000 (via `EVENT_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CREATED_DATE` | Nullable(DateTime64(3)) | 12.72% | 0.0% | 0.0% |
| `MAIFI` | Nullable(Float64) | 1.49% | 0.0% | 51.18% |
| `SAIFI` | Nullable(Float64) | 1.42% | 0.0% | 39.8% |
| `CAIDI` | Nullable(String) | 0.88% | 0.0% | 0.0% |
| `SAIDI` | Nullable(String) | 0.82% | 0.0% | 0.0% |
| `SAIDI_DTR` | Nullable(String) | 0.82% | 0.0% | 0.0% |
| `SAIFI_DTR` | Nullable(Float64) | 0.82% | 0.0% | 60.75% |
| `SMS_SAIDI` | Nullable(String) | 0.53% | 0.0% | 0.0% |
| `SMS_SAIFI` | Nullable(Float64) | 0.53% | 0.0% | 6.63% |
| `TOT_SMS` | Nullable(Float64) | 0.01% | 0.0% | 87.49% |
| `TOT_33KVFDRS` | Nullable(Float64) | 0.0% | 0.0% | 61.33% |
| `BREAKDOWN_33KV` | Nullable(Float64) | 0.0% | 0.0% | 99.5% |
| `NOOF_ITRS_33KV` | Nullable(Float64) | 0.0% | 0.0% | 95.94% |
| `BD_11KV` | Nullable(Float64) | 0.0% | 0.0% | 93.2% |
| `ITRS_11KV` | Nullable(Float64) | 0.0% | 0.0% | 28.03% |
| `LCS_RDSS11KV` | Nullable(Float64) | 0.0% | 0.0% | 97.37% |
| `LCS_OTHERTHAN_RDSS11KV` | Nullable(Float64) | 0.0% | 0.0% | 72.98% |
| `LOW_VOLT` | Nullable(Float64) | 0.0% | 0.0% | 66.13% |
| `SMART_DTRS` | Nullable(Float64) | 0.0% | 0.0% | 29.0% |
| `FOC_NOS` | Nullable(Float64) | 0.0% | 0.0% | 63.0% |
| `LV_NOS` | Nullable(Float64) | 0.0% | 0.0% | 78.13% |

---

### `epdatabank.smdata.t_ondemand_nameplate`

**Engine**: ReplacingMergeTree | **Live Rows**: 81,761
**Date Range**: 2024-12-18 18:16:40.673 to 2026-02-28 11:31:39.333 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `meterconstant` | Nullable(Int64) | 31.28% | 0.0% | 0.0% |
| `jobn` | Nullable(String) | 0.01% | 0.0% | 0.0% |

---

### `epdatabank.oracle.cmtuser_office_rel_t`

**Engine**: ReplacingMergeTree | **Live Rows**: 66,174
**Date Range**: 2009-04-04 15:29:29.000 to 2026-02-25 16:11:58.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TARGET_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SUBDIV` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `DIV` | Nullable(String) | 99.97% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 99.95% | 0.0% | 0.0% |
| `MODULE_ID` | Nullable(String) | 97.56% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 97.56% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 96.31% | 0.0% | 0.0% |
| `USERNAME` | Nullable(String) | 36.96% | 0.0% | 0.0% |
| `SOURCE_OFFICE_ID` | Nullable(String) | 1.59% | 0.0% | 0.0% |
| `LOAD_TYPE` | Nullable(String) | 1.16% | 0.0% | 0.0% |
| `SCREEN_ID` | Nullable(String) | 0.68% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 0.32% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_ea_fdr_wise_cnsr_cons_monthly`

**Engine**: ReplacingMergeTree | **Live Rows**: 61,230
**Date Range**: 2024-10-09 22:29:11.290 to 2026-03-06 06:00:35.880 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `lt_cnsr_cnt_master` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `lt_cnsr_cnt_cons` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `lt_cnsr_cons_kwh_mf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `cnsr_cnt_cons` | Nullable(Int64) | 6.08% | 0.0% | 0.0% |
| `cnsr_cons_kwh_mf` | Nullable(Float64) | 6.08% | 0.0% | 0.28% |

---

### `epdatabank.oracle.fdr_dtr_newcharge_raw`

**Engine**: ReplacingMergeTree | **Live Rows**: 60,746
**Date Range**: 2024-07-23 16:13:52.000 to 2026-03-06 14:38:59.000 (via `NEW_MTR_INSTALLATION_DATETIME`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `OLD_MTR_KWH_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_KVAH_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_MSN_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_METERING_UNIT_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_SEAL1_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_SEAL2_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `NEW_MTR_KWH_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `NEW_MTR_KVAH_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `NEW_MTR_MSN_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `NEW_MTR_SEAL1_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `NEW_MTR_SEAL2_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WIRING_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `METER_ID` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `INST_LOGINID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `EXTERNAL_PT_RATIO` | Nullable(String) | 99.96% | 0.0% | 0.0% |
| `NEW_MTR_PT_RATIO` | Nullable(String) | 99.96% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 98.08% | 0.0% | 0.0% |
| `APR_STATUS` | Nullable(String) | 97.87% | 0.0% | 0.0% |
| `REJECT_REASON` | Nullable(String) | 97.87% | 0.0% | 0.0% |
| `REJECT_DATE` | Nullable(DateTime64(3)) | 97.87% | 0.0% | 0.0% |
| `MODEM_MAKE` | Nullable(String) | 89.22% | 0.0% | 0.0% |
| `MODEM_NUMBER` | Nullable(String) | 88.14% | 0.0% | 0.0% |
| `EXISTING_MTR_MF` | Nullable(String) | 73.47% | 0.0% | 0.0% |
| `EXISTING_MTR_MAKE` | Nullable(String) | 66.45% | 0.0% | 0.0% |
| `EXISTING_MTR_REMARK` | Nullable(String) | 65.57% | 0.01% | 0.0% |
| `EXISTING_MTR_MSN` | Nullable(String) | 65.57% | 0.0% | 0.0% |
| `EXISTING_MTR_STATUS` | Nullable(String) | 65.5% | 0.0% | 0.0% |
| `CABLE_TYPE` | Nullable(String) | 52.6% | 0.0% | 0.0% |
| `CABLE_LENGTH_MTS` | Nullable(String) | 52.05% | 0.0% | 0.0% |
| `AESL_SENT` | Nullable(String) | 20.54% | 0.0% | 0.0% |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 20.54% | 0.0% | 0.0% |
| `CONTR_STATUS` | Nullable(String) | 20.54% | 0.0% | 0.0% |
| `CONTR_APPR_DATE` | Nullable(DateTime64(3)) | 20.54% | 0.0% | 0.0% |
| `SUPERV_STATUS` | Nullable(String) | 20.54% | 0.0% | 0.0% |
| `SUPERV_APPR_DATE` | Nullable(DateTime64(3)) | 20.54% | 0.0% | 0.0% |
| `IS_SUNDRIES_USED` | Nullable(String) | 5.47% | 0.0% | 0.0% |
| `INSTALLER_ID` | Nullable(String) | 3.29% | 0.0% | 0.0% |
| `EXTERNAL_CT_RATIO` | Nullable(String) | 0.78% | 0.0% | 0.0% |
| `DTR_ID` | Nullable(String) | 0.04% | 0.0% | 0.0% |
| `DTR_MASTER_ID` | Nullable(String) | 0.04% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_complaint_request`

**Engine**: ReplacingMergeTree | **Live Rows**: 57,653
**Date Range**: 2021-07-02 00:00:00.000 to 2026-03-06 12:01:39.000 (via `COMPLAINT_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CREATE_DT` | Nullable(DateTime64(3)) | 0.28% | 0.0% | 0.0% |

---

### `epdatabank.oracle.interruptions_33kvdaywise`

**Engine**: ReplacingMergeTree | **Live Rows**: 45,485
**Date Range**: 2025-04-01 00:00:00.000 to 2026-02-28 00:00:00.000 (via `EVENT_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CREATED_DATE` | Nullable(DateTime64(3)) | 88.24% | 0.0% | 0.0% |
| `NOOF_ITRS` | Nullable(Float64) | 0.0% | 0.0% | 88.17% |
| `NOOF_BD` | Nullable(Float64) | 0.0% | 0.0% | 98.67% |

---

### `epdatabank.oracle.smart_oth_relay_operations`

**Engine**: ReplacingMergeTree | **Live Rows**: 45,104
**Date Range**: 2025-09-24 13:09:40.000 to 2026-01-08 12:56:30.000 (via `REQ_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AESL_ERROR` | Nullable(String) | 99.38% | 0.0% | 0.0% |
| `KWH` | Nullable(String) | 7.09% | 0.0% | 0.0% |
| `KVAH` | Nullable(String) | 7.09% | 0.0% | 0.0% |
| `KVA` | Nullable(String) | 7.09% | 0.0% | 0.0% |
| `RES_REMARKS` | Nullable(String) | 7.09% | 0.0% | 0.0% |
| `RES_DT` | Nullable(DateTime64(3)) | 7.09% | 0.0% | 0.0% |
| `RES_ACTIVITY_DT` | Nullable(DateTime64(3)) | 7.09% | 0.0% | 0.0% |
| `RES_RELAY_STATUS` | Nullable(String) | 7.09% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 1.98% | 0.0% | 0.0% |

---

### `epdatabank.oracle.fdr_dtr_newcharge`

**Engine**: ReplacingMergeTree | **Live Rows**: 40,310
**Date Range**: 2024-07-06 13:32:18.000 to 2026-04-04 19:03:29.000 (via `NEW_MTR_INSTALLATION_DATETIME`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `WIRING_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `METER_ID` | Nullable(Float64) | 99.98% | 0.0% | 0.0% |
| `FLAG` | Nullable(String) | 99.89% | 0.0% | 0.0% |
| `CABLE_SUPPLY` | Nullable(String) | 99.17% | 0.0% | 0.0% |
| `EXTERNAL_PT_RATIO` | Nullable(String) | 91.82% | 0.0% | 0.0% |
| `NEW_MTR_PT_RATIO` | Nullable(String) | 91.76% | 0.0% | 0.0% |
| `NEW_MTR_SEAL1_PHOTO` | Nullable(String) | 89.17% | 0.0% | 0.0% |
| `NEW_MTR_SEAL2_PHOTO` | Nullable(String) | 89.17% | 0.0% | 0.0% |
| `MODEM_MAKE` | Nullable(String) | 80.18% | 0.0% | 0.0% |
| `MODEM_NUMBER` | Nullable(String) | 79.52% | 0.0% | 0.0% |
| `OLD_MTR_KVAH_PHOTO` | Nullable(String) | 66.49% | 0.0% | 0.0% |
| `OLD_MTR_KWH_PHOTO` | Nullable(String) | 66.31% | 0.0% | 0.0% |
| `EXISTING_MTR_MF` | Nullable(String) | 65.14% | 0.0% | 0.0% |
| `EXISTING_MTR_MAKE` | Nullable(String) | 59.13% | 0.0% | 0.0% |
| `EXISTING_MTR_MSN` | Nullable(String) | 58.39% | 0.0% | 0.0% |
| `EXISTING_MTR_REMARK` | Nullable(String) | 58.34% | 0.01% | 0.0% |
| `EXISTING_MTR_STATUS` | Nullable(String) | 58.28% | 0.0% | 0.0% |
| `OLD_MTR_METERING_UNIT_PHOTO` | Nullable(String) | 57.89% | 0.0% | 0.0% |
| `OLD_MTR_SEAL1_PHOTO` | Nullable(String) | 57.89% | 0.0% | 0.0% |
| `OLD_MTR_SEAL2_PHOTO` | Nullable(String) | 57.89% | 0.0% | 0.0% |
| `OLD_MTR_MSN_PHOTO` | Nullable(String) | 57.88% | 0.0% | 0.0% |
| `CHK_MEASURE_REMARKS` | Nullable(String) | 50.41% | 0.0% | 0.0% |
| `CHK_MEASURE_STATUS` | Nullable(String) | 47.33% | 0.0% | 0.0% |
| `CHK_MEASURE_BY` | Nullable(String) | 47.33% | 0.0% | 0.0% |
| `CHK_MEASURE_DT` | Nullable(DateTime64(3)) | 47.33% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 44.97% | 0.0% | 0.0% |
| `APR_STATUS` | Nullable(String) | 44.68% | 0.0% | 0.0% |
| `REJECT_REASON` | Nullable(String) | 44.68% | 0.0% | 0.0% |
| `REJECT_DATE` | Nullable(DateTime64(3)) | 44.68% | 0.0% | 0.0% |
| `AESL_SENT` | Nullable(String) | 44.68% | 0.0% | 0.0% |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 44.68% | 0.0% | 0.0% |
| `INSTALLER_ID` | Nullable(String) | 37.48% | 0.0% | 0.0% |
| `CABLE_TYPE` | Nullable(String) | 29.06% | 0.0% | 0.0% |
| `CABLE_LENGTH_MTS` | Nullable(String) | 17.7% | 0.0% | 0.0% |
| `IS_SUNDRIES_USED` | Nullable(String) | 11.37% | 0.0% | 0.0% |
| `DTR_ID` | Nullable(String) | 8.24% | 0.0% | 0.0% |
| `DTR_MASTER_ID` | Nullable(String) | 8.24% | 0.0% | 0.0% |
| `EXTERNAL_CT_RATIO` | Nullable(String) | 0.37% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_stl_outlier_scs`

**Engine**: ReplacingMergeTree | **Live Rows**: 37,742
**Date Range**: 2025-11-20 19:20:03.000 to 2026-03-06 07:07:37.000 (via `UPDATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `AESL_SENT_REQID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `THRESHOLD_NORMAL_PEAK` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `THRESHOLD_NORMAL_NONPEAK` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `AESL_SENT_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AESL_SENT_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `OFFICE_ID` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.oracle.dtr_remarks_entries_old`

**Engine**: ReplacingMergeTree | **Live Rows**: 35,876
**Date Range**: 2025-10-07 15:47:13.000 to 2025-12-31 08:51:20.000 (via `CREATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `REMARKS` | Nullable(String) | 99.44% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 99.37% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 99.37% | 0.0% | 0.0% |
| `DTR_ID` | Nullable(String) | 0.01% | 0.0% | 0.0% |

---

### `epdatabank.oracle.cmtarea_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 35,697
**Date Range**: 2002-04-15 00:00:00.000 to 2026-04-04 19:44:55.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `TARGET_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AREAORDSTRCODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MAC_ADDRESS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `LV_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `BILLING_GRP` | Nullable(String) | 99.92% | 0.0% | 0.0% |
| `SYS_IP_ADDS` | Nullable(String) | 99.75% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 97.7% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 97.54% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 95.09% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 91.81% | 0.0% | 0.0% |
| `UKCODE` | Nullable(String) | 79.45% | 0.0% | 0.0% |
| `MANDAL_CODE` | Nullable(String) | 60.88% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 57.28% | 0.0% | 0.0% |
| `REPORTING_TO` | Nullable(String) | 56.52% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 51.19% | 0.0% | 0.0% |
| `SOURCE_OFFICE_ID` | Nullable(String) | 44.61% | 0.0% | 0.0% |
| `MODULE_ID` | Nullable(String) | 38.12% | 0.0% | 0.0% |
| `SCREEN_ID` | Nullable(String) | 35.92% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 27.1% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 10.78% | 0.0% | 0.0% |
| `MONTH` | Nullable(Int64) | 10.65% | 0.0% | 0.15% |
| `YEAR` | Nullable(Int64) | 10.65% | 0.0% | 0.15% |
| `CHECK_CONDITION` | Nullable(String) | 10.61% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 6.47% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_dtr_mi`

**Engine**: ReplacingMergeTree | **Live Rows**: 29,069
**Date Range**: 2024-11-07 17:18:00.110 to 2026-01-29 19:11:15.370 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `nicserialnumber` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `l4_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `l5_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `l5_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `ismaster_available` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `meteramp_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `meterphase_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmsn_store_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmsn_return_condition_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmsn_signed_loginrefid` | Nullable(Int64) | 99.32% | 0.0% | 0.0% |
| `oldmsn_signed_loginid` | Nullable(String) | 99.32% | 0.0% | 0.0% |
| `oldmsn_signed_submission_ts` | Nullable(DateTime64(3)) | 99.32% | 0.0% | 0.0% |
| `oldmsn_contractor_return_remarks` | Nullable(String) | 88.59% | 9.19% | 0.0% |
| `oldmsn_boxno` | Nullable(String) | 97.02% | 0.0% | 0.0% |
| `oldmsn_pdfid` | Nullable(Int64) | 93.21% | 0.0% | 0.0% |
| `oldmsn_contractor_loginrefid` | Nullable(Int64) | 88.59% | 0.0% | 0.0% |
| `oldmsn_contractor_loginid` | Nullable(String) | 88.59% | 0.0% | 0.0% |
| `oldmsn_contractor_submission_ts` | Nullable(DateTime64(3)) | 88.59% | 0.0% | 0.0% |
| `newmeter_boxseal4` | Nullable(String) | 87.25% | 0.0% | 0.0% |
| `modem_photo` | Nullable(String) | 85.77% | 0.0% | 0.0% |
| `newmeter_boxseal3` | Nullable(String) | 85.0% | 0.0% | 0.0% |
| `modemnumber` | Nullable(String) | 84.67% | 0.0% | 0.0% |
| `ct_coil1` | Nullable(String) | 78.1% | 0.0% | 0.0% |
| `ct_coil2` | Nullable(String) | 78.1% | 0.0% | 0.0% |
| `ct_coil3` | Nullable(String) | 78.1% | 0.0% | 0.0% |
| `ct_coil4` | Nullable(String) | 78.1% | 0.0% | 0.0% |
| `meter_change_slip_photo` | Nullable(String) | 77.13% | 0.0% | 0.0% |
| `newmeter_boxseal2` | Nullable(String) | 75.33% | 0.0% | 0.0% |
| `oldkvah_photo` | Nullable(String) | 69.47% | 0.0% | 0.0% |
| `oldkwh_photo` | Nullable(String) | 69.26% | 0.0% | 0.0% |
| `old_kvah` | Nullable(Float64) | 69.23% | 0.0% | 24.1% |
| `old_kwh` | Nullable(Float64) | 68.97% | 0.0% | 24.31% |
| `oldmtrmf` | Nullable(String) | 66.93% | 0.0% | 0.0% |
| `nsp2` | Nullable(String) | 65.32% | 0.0% | 0.0% |
| `nsp2_rssi` | Nullable(Int64) | 65.32% | 0.0% | 4.6% |
| `nsp2_rsrp` | Nullable(Int64) | 65.32% | 0.0% | 3.17% |
| `nsp2_rsrq` | Nullable(Int64) | 65.32% | 0.0% | 3.24% |
| `nsp2_rssnr` | Nullable(Int64) | 65.32% | 0.0% | 16.89% |
| `nsp2_mpci` | Nullable(Int64) | 65.32% | 0.0% | 7.81% |
| `oldmetermake_tblrefid` | Nullable(Int64) | 60.4% | 0.0% | 0.0% |
| `oldmtrremark` | Nullable(String) | 59.62% | 0.02% | 0.0% |
| `oldmtrmeteringunitphoto` | Nullable(String) | 59.64% | 0.0% | 0.0% |
| `oldmtrseal1photo` | Nullable(String) | 59.63% | 0.0% | 0.0% |
| `oldmetersealphoto` | Nullable(String) | 59.63% | 0.0% | 0.0% |
| `old_msn` | Nullable(String) | 59.62% | 0.0% | 0.0% |
| `oldmeter_photo` | Nullable(String) | 59.62% | 0.0% | 0.0% |
| `oldmeter_condition` | Nullable(String) | 59.48% | 0.0% | 0.0% |
| `power_cable_rating_photo` | Nullable(String) | 59.01% | 0.0% | 0.0% |
| `controlcable_photo` | Nullable(String) | 58.54% | 0.0% | 0.0% |
| `isnewctinstalled` | Nullable(UInt8) | 56.36% | 0.0% | 2.96% |
| `power_cable_rating_tblrefid` | Nullable(Int64) | 51.84% | 0.0% | 0.0% |
| `change_slip_no` | Nullable(Int64) | 43.64% | 0.0% | 54.59% |
| `isprocessed` | Nullable(Int64) | 42.67% | 0.0% | 0.0% |
| `processeddatetime` | Nullable(DateTime64(3)) | 42.67% | 0.0% | 0.0% |
| `l3_approver_status` | Nullable(String) | 42.13% | 0.0% | 0.0% |
| `l3_approver_remarks` | Nullable(String) | 42.13% | 0.0% | 0.0% |
| `l3_approver_loginrefid` | Nullable(Int64) | 42.13% | 0.0% | 0.0% |
| `l3_approver_loginid` | Nullable(String) | 42.13% | 0.0% | 0.0% |
| `l3_approver_entry_ts` | Nullable(DateTime64(3)) | 42.13% | 0.0% | 0.0% |
| `ltcable_photo` | Nullable(String) | 31.81% | 0.0% | 0.0% |
| `l2_approver_remarks` | Nullable(String) | 18.68% | 12.83% | 0.0% |
| `controlcable_length` | Nullable(Float64) | 27.88% | 0.0% | 24.09% |
| `ltcable_length` | Nullable(Float64) | 24.76% | 0.0% | 50.79% |
| `l1_approver_remarks` | Nullable(String) | 15.14% | 9.33% | 0.0% |
| `ttb_seal2` | Nullable(String) | 21.41% | 0.0% | 0.0% |
| `PushStatus_TimeStamp` | Nullable(DateTime64(3)) | 18.71% | 0.0% | 0.0% |
| `PushStatus_Remark` | Nullable(String) | 18.71% | 0.0% | 0.0% |
| `l2_approver_status` | Nullable(String) | 18.68% | 0.0% | 0.0% |
| `l2_approver_loginrefid` | Nullable(Int64) | 18.68% | 0.0% | 0.0% |
| `l2_approver_loginid` | Nullable(String) | 18.68% | 0.0% | 0.0% |
| `l2_approver_entry_ts` | Nullable(DateTime64(3)) | 18.68% | 0.0% | 0.0% |
| `is_aprv_push` | Nullable(Int64) | 18.68% | 0.0% | 0.0% |
| `aprv_push_ts` | Nullable(DateTime64(3)) | 18.68% | 0.0% | 0.0% |
| `aprv_push_remark` | Nullable(String) | 18.68% | 0.0% | 0.0% |
| `ttb_seal1` | Nullable(String) | 15.98% | 0.0% | 0.0% |
| `present_approval_level` | Nullable(String) | 15.14% | 0.0% | 0.0% |
| `present_approver_status` | Nullable(String) | 15.14% | 0.0% | 0.0% |
| `present_approver_loginid` | Nullable(String) | 15.14% | 0.0% | 0.0% |
| `present_approval_entry_ts` | Nullable(DateTime64(3)) | 15.14% | 0.0% | 0.0% |
| `l1_approver_status` | Nullable(String) | 15.14% | 0.0% | 0.0% |
| `l1_approver_loginrefid` | Nullable(Int64) | 15.14% | 0.0% | 0.0% |
| `l1_approver_loginid` | Nullable(String) | 15.14% | 0.0% | 0.0% |
| `l1_approver_entry_ts` | Nullable(DateTime64(3)) | 15.14% | 0.0% | 0.0% |
| `iscontrolcable_used` | Nullable(UInt8) | 14.02% | 0.0% | 37.92% |
| `remark` | Nullable(String) | 11.12% | 0.01% | 0.0% |
| `isltcable_replaced` | Nullable(UInt8) | 9.02% | 0.0% | 61.53% |
| `smcboxtype` | Nullable(String) | 5.73% | 0.0% | 0.0% |
| `isctcoilused` | Nullable(Int64) | 5.04% | 0.0% | 73.04% |
| `noofct` | Nullable(Int64) | 2.59% | 0.0% | 0.37% |
| `overall_dtr_photo` | Nullable(String) | 1.6% | 0.0% | 0.0% |
| `is_sundries_used` | Nullable(Int64) | 1.6% | 0.0% | 34.45% |
| `newmetertype_tblrefid` | Nullable(String) | 1.09% | 0.0% | 0.0% |
| `newmeter_boxseal1` | Nullable(String) | 0.92% | 0.0% | 0.0% |
| `nsp1` | Nullable(String) | 0.85% | 0.0% | 0.0% |
| `nsp1_rssi` | Nullable(Int64) | 0.85% | 0.0% | 29.39% |
| `nsp1_rsrp` | Nullable(Int64) | 0.85% | 0.0% | 1.3% |
| `nsp1_rsrq` | Nullable(Int64) | 0.85% | 0.0% | 1.31% |
| `nsp1_rssnr` | Nullable(Int64) | 0.85% | 0.0% | 27.71% |
| `nsp1_mpci` | Nullable(Int64) | 0.85% | 0.0% | 30.69% |
| `external_ctratio` | Nullable(String) | 0.46% | 0.0% | 0.0% |
| `newmeter_ctratio` | Nullable(String) | 0.33% | 0.0% | 0.0% |
| `latitude` | Nullable(Float64) | 0.23% | 0.0% | 0.0% |
| `longitude` | Nullable(Float64) | 0.23% | 0.0% | 0.0% |
| `MeterIP` | Nullable(String) | 0.23% | 0.0% | 0.0% |
| `isoldmeter_available` | Nullable(UInt8) | 0.0% | 0.0% | 59.63% |
| `new_kwh` | Nullable(Float64) | 0.0% | 0.0% | 98.1% |
| `new_kvah` | Nullable(Float64) | 0.0% | 0.0% | 97.52% |
| `isexternal_ctinstall` | Nullable(UInt8) | 0.0% | 0.0% | 29.9% |
| `oldmsn_pdfstatus_flag` | Nullable(Int64) | 0.0% | 0.0% | 93.21% |
| `IsPushStatus` | Nullable(Int64) | 0.0% | 0.0% | 18.71% |

---

### `epdatabank.smdata.t_cnsr_nsc`

**Engine**: ReplacingMergeTree | **Live Rows**: 19,522
**Date Range**: 2024-12-11 13:29:03.197 to 2026-01-29 18:59:19.633 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `msncapacity_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `newmsnclass_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `newmeterclass_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `qcids` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `qciscritical` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `is_offline` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `is_offline_date_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `newmsnterminalseal3` | Nullable(String) | 99.89% | 0.0% | 0.0% |
| `msnboxseal4` | Nullable(String) | 98.1% | 0.0% | 0.0% |
| `msnchangeslipphoto` | Nullable(String) | 98.08% | 0.0% | 0.0% |
| `msnboxseal3` | Nullable(String) | 98.0% | 0.0% | 0.0% |
| `controlcablelen` | Nullable(Float64) | 97.31% | 0.0% | 0.01% |
| `changeslip_pdf_path` | Nullable(String) | 97.17% | 0.0% | 0.0% |
| `je_tblrefid` | Nullable(Int64) | 97.17% | 0.0% | 0.0% |
| `ttbseal2` | Nullable(String) | 93.95% | 0.0% | 0.0% |
| `ttbseal1` | Nullable(String) | 88.83% | 0.0% | 0.0% |
| `newmf_tblrefid` | Nullable(Float64) | 74.6% | 0.0% | 0.0% |
| `msnboxseal2` | Nullable(String) | 73.59% | 0.0% | 0.0% |
| `nsp2` | Nullable(String) | 65.47% | 0.0% | 0.0% |
| `nsp2_rssi` | Nullable(Int64) | 65.47% | 0.0% | 4.11% |
| `nsp2_rsrp` | Nullable(Int64) | 65.47% | 0.0% | 3.68% |
| `nsp2_rsrq` | Nullable(Int64) | 65.47% | 0.0% | 3.7% |
| `nsp2_rssnr` | Nullable(Int64) | 65.47% | 0.0% | 19.99% |
| `nsp2_mpci` | Nullable(Int64) | 65.47% | 0.0% | 7.82% |
| `newmsnkvahphoto` | Nullable(String) | 64.37% | 0.0% | 0.0% |
| `newmsnkvaphoto` | Nullable(String) | 64.37% | 0.0% | 0.0% |
| `newmsnkva` | Nullable(Float64) | 64.29% | 0.0% | 35.37% |
| `newmsnkvah` | Nullable(Float64) | 64.28% | 0.0% | 34.91% |
| `newmsnterminalseal2` | Nullable(String) | 61.33% | 0.0% | 0.0% |
| `newptratio_tblrefid` | Nullable(Int64) | 31.63% | 0.0% | 0.0% |
| `newctratio_tblrefid` | Nullable(Int64) | 31.58% | 0.0% | 0.0% |
| `newpt_tblrefid` | Nullable(Int64) | 18.63% | 0.0% | 0.0% |
| `isprocessed` | Nullable(Int64) | 14.11% | 0.0% | 0.02% |
| `processed_ts` | Nullable(DateTime64(3)) | 14.11% | 0.0% | 0.0% |
| `processed_remarks` | Nullable(String) | 14.11% | 0.0% | 0.0% |
| `rrnumber` | Nullable(String) | 13.85% | 0.0% | 0.0% |
| `aiml_remaks` | Nullable(String) | 11.58% | 0.0% | 0.0% |
| `qcremarks` | Nullable(String) | 11.57% | 0.0% | 0.0% |
| `qcshort_remaks` | Nullable(String) | 11.57% | 0.0% | 0.0% |
| `msnboxseal1` | Nullable(String) | 9.7% | 0.0% | 0.0% |
| `l2_approver_status` | Nullable(String) | 7.04% | 0.0% | 0.0% |
| `l2_approver_remarks` | Nullable(String) | 7.04% | 0.0% | 0.0% |
| `l2_approver_loginrefid` | Nullable(Int64) | 7.04% | 0.0% | 0.0% |
| `l2_approver_loginid` | Nullable(String) | 7.04% | 0.0% | 0.0% |
| `l2_approver_entry_ts` | Nullable(DateTime64(3)) | 7.04% | 0.0% | 0.0% |
| `consumer_type_tblrefid` | Nullable(Int64) | 3.53% | 0.0% | 0.0% |
| `newmsnphoto` | Nullable(String) | 2.03% | 0.0% | 0.0% |
| `nsp1` | Nullable(String) | 1.82% | 0.0% | 0.0% |
| `nsp1_rssi` | Nullable(Int64) | 1.82% | 0.0% | 21.27% |
| `nsp1_rsrp` | Nullable(Int64) | 1.82% | 0.0% | 2.06% |
| `nsp1_rsrq` | Nullable(Int64) | 1.82% | 0.0% | 2.13% |
| `nsp1_rssnr` | Nullable(Int64) | 1.82% | 0.0% | 37.87% |
| `nsp1_mpci` | Nullable(Int64) | 1.82% | 0.0% | 23.33% |
| `newct_tblrefid` | Nullable(Int64) | 0.69% | 0.0% | 0.0% |
| `l1_approver_remarks` | Nullable(String) | 0.11% | 0.47% | 0.0% |
| `sl_tblrefid` | Nullable(String) | 0.15% | 0.0% | 0.0% |
| `PushStatus_TimeStamp` | Nullable(DateTime64(3)) | 0.15% | 0.0% | 0.0% |
| `PushStatus_Remark` | Nullable(String) | 0.15% | 0.0% | 0.0% |
| `is_aprv_push` | Nullable(Int64) | 0.15% | 0.0% | 0.0% |
| `aprv_push_ts` | Nullable(DateTime64(3)) | 0.15% | 0.0% | 0.0% |
| `aprv_push_remark` | Nullable(String) | 0.15% | 0.0% | 0.0% |
| `consumer_name` | Nullable(String) | 0.14% | 0.0% | 0.0% |
| `l1_approver_status` | Nullable(String) | 0.11% | 0.0% | 0.0% |
| `l1_approver_loginrefid` | Nullable(Int64) | 0.11% | 0.0% | 0.0% |
| `l1_approver_loginid` | Nullable(String) | 0.11% | 0.0% | 0.0% |
| `l1_approver_entry_ts` | Nullable(DateTime64(3)) | 0.11% | 0.0% | 0.0% |
| `present_approval_level` | Nullable(String) | 0.11% | 0.0% | 0.0% |
| `present_approver_status` | Nullable(String) | 0.11% | 0.0% | 0.0% |
| `present_approver_loginid` | Nullable(String) | 0.11% | 0.0% | 0.0% |
| `present_approval_entry_ts` | Nullable(DateTime64(3)) | 0.11% | 0.0% | 0.0% |
| `is_raw_push` | Nullable(Int64) | 0.02% | 0.0% | 0.0% |
| `raw_push_ts` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% |
| `raw_push_remark` | Nullable(String) | 0.02% | 0.0% | 0.0% |
| `netid3` | Nullable(Int64) | 0.01% | 0.0% | 97.41% |
| `msnposition_tblrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% |
| `newmsnkwphoto` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `newmsnphotoseals` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `iscontrolboxavl` | Nullable(Int64) | 0.01% | 0.0% | 9.8% |
| `newmsnkwh` | Nullable(Float64) | 0.0% | 0.0% | 99.01% |
| `newmsnkw` | Nullable(Float64) | 0.0% | 0.0% | 99.09% |
| `iscontrolcableavl` | Nullable(Int64) | 0.0% | 0.0% | 97.35% |

---

### `epdatabank.oracle.feeder_technical_losses`

**Engine**: ReplacingMergeTree | **Live Rows**: 18,459
**Date Range**: 2025-08-01 00:00:00.000 to 2026-01-01 00:00:00.000 (via `MONTH_YEAR`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CONTRACT_LOAD` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.smdata.s_feeder_master`

**Engine**: ReplacingMergeTree | **Live Rows**: 17,260
**Date Range**: 2024-07-05 18:38:50.833 to 2026-02-24 18:00:03.376 (via `entrydatetime`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `charged_date` | Nullable(String) | 0.0% | 6.53% | 0.0% |
| `feeder_type` | Nullable(String) | 0.01% | 2.27% | 0.0% |
| `priority` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.oracle.ht_energy_tod`

**Engine**: ReplacingMergeTree | **Live Rows**: 16,560
**Date Range**: 2025-01-01 00:00:00.000 to 2025-05-01 00:00:00.000 (via `KW_MD_OCCTIME`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `KVARH_LAG_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LAG_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LEAD_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LEAD_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RESET_COUNT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVAH_EXPORT` | Nullable(String) | 0.59% | 0.0% | 0.0% |
| `KWH_EXPORT` | Nullable(String) | 0.59% | 0.0% | 0.0% |

---

### `epdatabank.oracle.meterid_changes_track`

**Engine**: ReplacingMergeTree | **Live Rows**: 15,926
**Date Range**: None to None (via `CHANGE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CHANGE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_event_tp_unmapped`

**Engine**: ReplacingMergeTree | **Live Rows**: 13,068
**Date Range**: 2025-12-02 18:05:20.000 to 2026-03-06 13:43:08.000 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `evnt_mdm_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `cum_vah_imp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `i_n` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `xmlfilename` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `log_seq_no` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `pf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `mtr_typ` | Nullable(Int64) | 88.57% | 0.0% | 0.0% |
| `phase` | Nullable(Int64) | 88.57% | 0.0% | 0.0% |
| `mdas_ts` | Nullable(DateTime64(3)) | 88.57% | 0.0% | 0.0% |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 65.95% | 0.0% | 0.0% |
| `vah_exp` | Nullable(Float64) | 20.27% | 0.0% | 74.71% |
| `vah_imp` | Nullable(Float64) | 20.26% | 0.0% | 0.0% |
| `pull_ts` | Nullable(DateTime64(3)) | 11.43% | 0.0% | 0.0% |
| `push_ts` | Nullable(DateTime64(3)) | 11.43% | 0.0% | 0.0% |
| `q_ts` | Nullable(DateTime64(3)) | 11.43% | 0.0% | 0.0% |
| `db_ts` | Nullable(DateTime64(3)) | 11.43% | 0.0% | 0.0% |
| `wh_exp` | Nullable(Float64) | 10.11% | 0.0% | 84.38% |
| `tamp_cnt` | Nullable(Int64) | 10.11% | 0.0% | 0.02% |
| `pf_r` | Nullable(Float64) | 10.09% | 0.0% | 10.99% |
| `pf_y` | Nullable(Float64) | 10.09% | 0.0% | 17.41% |
| `pf_b` | Nullable(Float64) | 10.09% | 0.0% | 23.08% |
| `wh_imp` | Nullable(Float64) | 2.55% | 0.0% | 0.75% |
| `v_b` | Nullable(Float64) | 2.54% | 0.0% | 22.3% |
| `v_y` | Nullable(Float64) | 2.51% | 0.0% | 16.22% |
| `v_r` | Nullable(Float64) | 2.49% | 0.0% | 10.32% |
| `i_r` | Nullable(Float64) | 2.49% | 0.0% | 65.97% |
| `i_y` | Nullable(Float64) | 2.49% | 0.0% | 64.76% |
| `i_b` | Nullable(Float64) | 2.49% | 0.0% | 65.62% |

---

### `epdatabank.oracle.emrt_ptr_history`

**Engine**: ReplacingMergeTree | **Live Rows**: 11,982
**Date Range**: 1900-01-01 00:00:00.000 to 2026-03-30 00:00:00.000 (via `INSP_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REPAIRED_AMT` | Nullable(String) | 98.02% | 0.0% | 0.0% |
| `WO_NUM` | Nullable(String) | 98.02% | 0.0% | 0.0% |
| `IS_PTR_REPAIRED` | Nullable(String) | 97.96% | 0.0% | 0.0% |
| `PTR_REAPIRED_DATE` | Nullable(DateTime64(3)) | 97.96% | 0.0% | 0.0% |
| `PTR_REPAIRED_BY` | Nullable(String) | 97.96% | 0.0% | 0.0% |
| `IS_PTR_FAILED` | Nullable(String) | 97.72% | 0.0% | 0.0% |
| `PTR_FAILED_DATE` | Nullable(DateTime64(3)) | 97.72% | 0.0% | 0.0% |
| `HISTORY_DOC` | Nullable(String) | 97.68% | 0.0% | 0.0% |
| `PTR_FROMSS` | Nullable(String) | 95.91% | 0.0% | 0.0% |
| `PTR_TOSS` | Nullable(String) | 95.91% | 0.0% | 0.0% |
| `PTR_HANDOVERDT` | Nullable(DateTime64(3)) | 95.91% | 0.0% | 0.0% |
| `COMMSIONED_DT` | Nullable(DateTime64(3)) | 86.73% | 0.0% | 0.0% |
| `COMMISSIONED_SS` | Nullable(String) | 86.73% | 0.0% | 0.0% |
| `UPD_TYPE` | Nullable(String) | 2.33% | 0.0% | 0.0% |
| `PTR_CAPACITY` | Nullable(String) | 2.17% | 0.0% | 0.0% |
| `MAKERS_NO` | Nullable(String) | 0.13% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_ea_fdr_wise_dt_ht_cons_monthly`

**Engine**: ReplacingMergeTree | **Live Rows**: 10,167
**Date Range**: None to None (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `ht_cnt_master` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `ht_cnt_cons` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `ht_cons_kwh` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ht_cons_kwh_mf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `dt_cnt_cons` | Nullable(Int64) | 8.64% | 0.0% | 0.0% |
| `dt_cons_kwh` | Nullable(Float64) | 8.64% | 0.0% | 0.27% |
| `dt_cons_kwh_mf` | Nullable(Float64) | 8.64% | 0.0% | 0.31% |

---

### `epdatabank.oracle.cm_complaint`

**Engine**: MergeTree | **Live Rows**: 10,000
**Date Range**: 2022-04-01 00:00:19.000 to 2022-04-07 19:05:23.000 (via `COMPLAINT_REG_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `REMARKS_AF` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DOC_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CLEARED_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SS_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DISCOM_COMP_NO_AF` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DISCOM_AUTHORITY_AF` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REASON` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REFERENCE_NO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_FAIL_DT_TIME` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `STRUCTURE_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `G_LAT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `G_LONG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AREA_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `POLE_NUM_TEMP` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DTR_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ACT_COMPL_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `CLIENT_SENT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CLIENT_SENT_CLS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CLIENT_SENT_INV` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SECONDARY_EMAIL_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `EPRJ_INT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CHANNEL_SRC` | Nullable(String) | 99.9% | 0.0% | 0.0% |
| `EMAIL_ID` | Nullable(String) | 99.79% | 0.0% | 0.0% |
| `MOD_REMARKS` | Nullable(String) | 99.75% | 0.0% | 0.0% |
| `PREV_COMPLAINT_DETAILS` | Nullable(String) | 99.74% | 0.0% | 0.0% |
| `HTSCNO` | Nullable(String) | 99.74% | 0.0% | 0.0% |
| `ASSIGNED_TO` | Nullable(String) | 99.74% | 0.0% | 0.0% |
| `ASSIGNED_DATE` | Nullable(DateTime64(3)) | 99.74% | 0.0% | 0.0% |
| `PULL_BACK` | Nullable(DateTime64(3)) | 99.74% | 0.0% | 0.0% |
| `MODIFIED_DT` | Nullable(DateTime64(3)) | 99.67% | 0.0% | 0.0% |
| `MODIFIED_FLAG` | Nullable(String) | 99.67% | 0.0% | 0.0% |
| `MODIFIED_BY` | Nullable(String) | 99.67% | 0.0% | 0.0% |
| `CLIENT_SENT_REOPEN` | Nullable(String) | 99.44% | 0.0% | 0.0% |
| `PREV_COMPLAINT_SUB_TYPE` | Nullable(String) | 97.32% | 0.0% | 0.0% |
| `PREV_COMPLAINT_TYPE` | Nullable(String) | 97.26% | 0.0% | 0.0% |
| `MANDAL` | Nullable(String) | 96.48% | 0.0% | 0.0% |
| `HABITATION` | Nullable(String) | 96.48% | 0.0% | 0.0% |
| `VILLAGE` | Nullable(String) | 96.48% | 0.0% | 0.0% |
| `CLIENT_SENT_COM` | Nullable(String) | 94.44% | 0.0% | 0.0% |
| `FEEDBACK` | Nullable(String) | 92.03% | 0.0% | 0.0% |
| `LANDMARK` | Nullable(String) | 91.9% | 0.0% | 0.0% |
| `ALT_PHONE_2` | Nullable(String) | 89.11% | 0.0% | 0.0% |
| `BRT_DT` | Nullable(DateTime64(3)) | 88.61% | 0.0% | 0.0% |
| `SESSIONID` | Nullable(String) | 88.51% | 0.0% | 0.0% |
| `LANDMARKS` | Nullable(String) | 86.68% | 0.0% | 0.0% |
| `SEC_CODE` | Nullable(String) | 85.72% | 0.0% | 0.0% |
| `ESC2_DT` | Nullable(DateTime64(3)) | 84.58% | 0.0% | 0.0% |
| `ESC1_DT` | Nullable(DateTime64(3)) | 77.39% | 0.0% | 0.0% |
| `FEEDBACK_TIME` | Nullable(DateTime64(3)) | 72.5% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 48.08% | 0.0% | 0.0% |
| `EMP_REF_NUM1` | Nullable(String) | 43.51% | 0.0% | 0.0% |
| `DISPATCHED_BY` | Nullable(String) | 39.1% | 0.0% | 0.0% |
| `CALL_ID` | Nullable(String) | 26.39% | 0.0% | 0.0% |
| `CALLER_NAME` | Nullable(String) | 25.77% | 0.0% | 0.0% |
| `CREATED_DT` | Nullable(DateTime64(3)) | 25.77% | 0.0% | 0.0% |
| `COMPLAINT_DETAILS` | Nullable(String) | 23.4% | 0.0% | 0.0% |
| `EMP_DESG1` | Nullable(String) | 15.91% | 0.0% | 0.0% |
| `EMP_NAME` | Nullable(String) | 15.89% | 0.0% | 0.0% |
| `LANGUAGE_CD` | Nullable(String) | 14.9% | 0.0% | 0.0% |
| `POLE_NUM` | Nullable(String) | 14.68% | 0.0% | 0.0% |
| `RECORD_STATUS` | Nullable(String) | 11.49% | 0.0% | 0.0% |
| `ADDRESS_NEW` | Nullable(String) | 10.07% | 0.0% | 0.0% |
| `PHONE` | Nullable(String) | 6.49% | 0.0% | 0.0% |
| `DTR_LOCATION` | Nullable(String) | 6.38% | 0.0% | 0.0% |
| `FEEDER_CODE` | Nullable(String) | 4.78% | 0.0% | 0.0% |
| `FEEDER_NAME` | Nullable(String) | 4.56% | 0.0% | 0.0% |
| `UKSCNO` | Nullable(String) | 3.68% | 0.0% | 0.0% |
| `DISPATCH_DT` | Nullable(DateTime64(3)) | 3.61% | 0.0% | 0.0% |
| `DISPATCHED_FLAG` | Nullable(String) | 3.61% | 0.0% | 0.0% |
| `SCNO` | Nullable(String) | 3.52% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 1.75% | 0.0% | 0.0% |
| `CLOSED_BY` | Nullable(String) | 0.51% | 0.0% | 0.0% |
| `ALT_PHONE_1` | Nullable(String) | 0.38% | 0.0% | 0.0% |
| `COMPLAINANT_NAME` | Nullable(String) | 0.08% | 0.0% | 0.0% |
| `COMPLETED_BY` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `FEEDBACK_REMARKS` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `NOT_DISPATCHED_CNT` | Nullable(Int64) | 0.0% | 0.0% | 100.0% |
| `MAIL_FLAG` | Nullable(Int64) | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.oracle.cmtfeeder_m`

**Engine**: MergeTree | **Live Rows**: 8,283
**Date Range**: 2007-10-22 13:24:34.000 to 2026-02-28 18:06:00.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG2` | Nullable(String) | 86.22% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 78.14% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 64.08% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 58.19% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 27.76% | 0.0% | 0.0% |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 26.01% | 0.0% | 0.0% |
| `MONTH` | Nullable(String) | 26.01% | 0.0% | 0.0% |
| `YEAR` | Nullable(String) | 26.01% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 25.58% | 0.0% | 0.0% |
| `FEEDER_TYPE` | Nullable(String) | 19.75% | 0.0% | 0.0% |
| `SUB_STATION_NAME` | Nullable(String) | 17.22% | 0.0% | 0.0% |
| `OFFICE_ID` | Nullable(String) | 17.06% | 0.0% | 0.0% |
| `SEC_CODE` | Nullable(String) | 10.0% | 0.0% | 0.0% |
| `FEEDER_NAME` | Nullable(String) | 0.05% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.oracle.feeder_fld_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 8,277
**Date Range**: 2010-06-30 12:28:24.000 to 2025-12-17 14:06:42.000 (via `UPDATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DIVISION` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SCADA_FEEDER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SM_INSTALL_PRIORITY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `PT_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FEEDER_LENGTH` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SCHEME_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FEEDING_MANDAL` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SS_MANDAL` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SUB_DIVISION` | Nullable(String) | 96.65% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 86.21% | 0.0% | 0.0% |
| `IS_TOWN` | Nullable(String) | 86.03% | 0.0% | 0.0% |
| `CIRCLE` | Nullable(String) | 80.25% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 78.13% | 0.0% | 0.0% |
| `CHARGED_DATE` | Nullable(DateTime64(3)) | 68.5% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 64.06% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 58.16% | 0.0% | 0.0% |
| `CONS_FDR_ID` | Nullable(String) | 48.82% | 0.0% | 0.0% |
| `SAP_FEEDER_CODE` | Nullable(String) | 39.94% | 0.0% | 0.0% |
| `FEEDER_SURVERY_FLAG` | Nullable(String) | 38.95% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 27.72% | 0.0% | 0.0% |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 26.02% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 25.6% | 0.0% | 0.0% |
| `FEEDER_TYPE_CODE` | Nullable(String) | 20.42% | 0.0% | 0.0% |
| `FDR_CLASS` | Nullable(String) | 20.12% | 0.0% | 0.0% |
| `FEEDER_TYPE` | Nullable(String) | 19.75% | 0.0% | 0.0% |
| `SSID` | Nullable(String) | 17.41% | 0.0% | 0.0% |
| `SECTION` | Nullable(String) | 17.24% | 0.0% | 0.0% |
| `SUB_STATION_NAME` | Nullable(String) | 17.23% | 0.0% | 0.0% |
| `OFFICE_ID` | Nullable(String) | 17.07% | 0.0% | 0.0% |
| `SM_DATA_SENT` | Nullable(String) | 13.66% | 0.0% | 0.0% |
| `SM_DATA_SENT_DT` | Nullable(DateTime64(3)) | 13.57% | 0.0% | 0.0% |
| `SEC_CODE` | Nullable(String) | 9.99% | 0.0% | 0.0% |
| `FEEDER_NAME` | Nullable(String) | 0.05% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.oracle.gis_epccb_users`

**Engine**: ReplacingMergeTree | **Live Rows**: 8,098
**Date Range**: 2009-02-01 14:29:20.000 to 2026-04-02 11:59:26.000 (via `CREATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CREATED_BY` | Nullable(String) | 83.84% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(String) | 21.93% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 21.87% | 0.0% | 0.0% |
| `OFFICE_TYPE` | Nullable(String) | 8.73% | 0.0% | 0.0% |
| `NAME` | Nullable(String) | 0.07% | 0.0% | 0.0% |
| `SECTION_NAME` | Nullable(String) | 0.06% | 0.0% | 0.0% |

---

### `epdatabank.oracle.htcmtconsumer_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 7,415
**Date Range**: 1951-09-09 00:00:00.000 to 2026-03-30 20:22:35.000 (via `AGREEMENT_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `ADDRESS4` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ALTERNATE_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ALTERNATE_ADDRESS_1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ALTERNATE_ADDRESS_2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ALTERNATE_ADDRESS_3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHARED_METER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CNT_N_DAYS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TDS_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `COURT_CATEGORY` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `CATEGORY_CCASE` | Nullable(String) | 99.99% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 99.96% | 0.0% | 0.0% |
| `SUBMETER` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `EPSS` | Nullable(String) | 99.8% | 0.0% | 0.0% |
| `SOCIAL_STATUS` | Nullable(String) | 99.78% | 0.0% | 0.0% |
| `KVA_YEAR` | Nullable(String) | 99.72% | 0.0% | 0.0% |
| `SUBSIDY` | Nullable(String) | 99.62% | 0.0% | 0.0% |
| `HEAD_QUARTERS` | Nullable(String) | 99.54% | 0.0% | 0.0% |
| `OLD_CONS_NUMBER` | Nullable(String) | 99.51% | 0.0% | 0.0% |
| `TRANS_SER_NUM` | Nullable(String) | 99.5% | 0.0% | 0.0% |
| `DIN_NUM` | Nullable(String) | 99.45% | 0.0% | 0.0% |
| `TRANS_LOCATION` | Nullable(String) | 99.42% | 0.0% | 0.0% |
| `THIRD_PARTY` | Nullable(String) | 99.31% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 99.24% | 0.0% | 0.0% |
| `ALTERNATE_ADDRESS_4` | Nullable(String) | 98.3% | 0.0% | 0.0% |
| `LR_FEEDER` | Nullable(String) | 98.18% | 0.0% | 0.0% |
| `OPEN_ACCESS` | Nullable(String) | 97.69% | 0.0% | 0.0% |
| `TEMP_SUPPLY` | Nullable(String) | 97.21% | 0.0% | 0.0% |
| `COL_SEGREGATED` | Nullable(String) | 96.98% | 0.0% | 0.0% |
| `APPROVED_BY` | Nullable(String) | 96.76% | 0.0% | 0.0% |
| `SUBMTR_STATUS` | Nullable(String) | 96.64% | 0.0% | 0.0% |
| `CHECK_MTR` | Nullable(String) | 96.32% | 0.0% | 0.0% |
| `ORG_ID` | Nullable(String) | 96.29% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 95.27% | 0.0% | 0.0% |
| `FEEDER_CODE` | Nullable(String) | 93.94% | 0.0% | 0.0% |
| `NET_METERING` | Nullable(String) | 92.56% | 0.0% | 0.0% |
| `FLAG3` | Nullable(Float64) | 92.06% | 0.0% | 0.0% |
| `FLAG2` | Nullable(Float64) | 91.33% | 0.0% | 0.15% |
| `POL_NUM` | Nullable(String) | 86.31% | 0.0% | 0.0% |
| `FAX_NO` | Nullable(String) | 76.7% | 0.0% | 0.0% |
| `SUBDIVISION` | Nullable(String) | 73.0% | 0.0% | 0.0% |
| `BILL_MODE` | Nullable(Int64) | 72.97% | 0.0% | 0.0% |
| `SUBCATEGORY` | Nullable(String) | 72.69% | 0.0% | 0.0% |
| `SUBSTATION_NUM` | Nullable(String) | 72.16% | 0.0% | 0.0% |
| `PROCESS_TYPE` | Nullable(String) | 71.38% | 0.0% | 0.0% |
| `METER_LOCATION` | Nullable(String) | 70.37% | 0.0% | 0.0% |
| `ALTERNATE_PHONE_NO` | Nullable(String) | 66.49% | 0.0% | 0.0% |
| `METERINGTYPE` | Nullable(String) | 65.64% | 0.0% | 0.0% |
| `TRANS_STRUC_CODE` | Nullable(String) | 61.97% | 0.0% | 0.0% |
| `MODIFIED_DATE` | Nullable(DateTime64(3)) | 60.97% | 0.0% | 0.0% |
| `MODULE_ID` | Nullable(String) | 54.55% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 54.55% | 0.0% | 0.0% |
| `LF_SEGREGATED` | Nullable(String) | 53.77% | 0.0% | 0.0% |
| `LONGITUDE` | Nullable(String) | 53.28% | 0.0% | 0.0% |
| `LATITUDE` | Nullable(String) | 53.28% | 0.0% | 0.0% |
| `MAILADDRESS3` | Nullable(String) | 49.67% | 0.0% | 0.0% |
| `MAILADDRESS2` | Nullable(String) | 49.14% | 0.0% | 0.0% |
| `MAILADDRESS1` | Nullable(String) | 45.68% | 0.0% | 0.0% |
| `SMT_MTR` | Nullable(String) | 43.07% | 0.0% | 0.0% |
| `ADDL_TEMP_LOAD` | Nullable(String) | 41.29% | 0.0% | 0.0% |
| `STATUS_PREMISES` | Nullable(String) | 33.34% | 0.0% | 0.0% |
| `COMM_STATUS` | Nullable(String) | 31.72% | 0.0% | 0.0% |
| `AGL_SUBCAT` | Nullable(String) | 27.42% | 0.0% | 0.0% |
| `GOV_CTRL` | Nullable(String) | 26.99% | 0.0% | 0.0% |
| `TAX_PAYEE` | Nullable(String) | 26.84% | 0.0% | 0.0% |
| `MODIFED` | Nullable(String) | 26.54% | 0.0% | 0.0% |
| `FEEDER_NAME` | Nullable(String) | 22.09% | 0.0% | 0.0% |
| `RNC_EXEMPTED` | Nullable(String) | 19.58% | 0.0% | 0.0% |
| `ALLOW_DMD` | Nullable(Float64) | 17.21% | 0.0% | 82.24% |
| `SUPPLY_TYPE` | Nullable(String) | 13.65% | 0.0% | 0.0% |
| `PANNUM` | Nullable(String) | 13.36% | 0.0% | 0.0% |
| `MTR_NO` | Nullable(String) | 12.42% | 0.0% | 0.0% |
| `METER_MAKE` | Nullable(String) | 12.27% | 0.0% | 0.0% |
| `STARTUP_MD` | Nullable(Float64) | 11.65% | 0.0% | 88.2% |
| `EMAIL` | Nullable(String) | 10.32% | 0.0% | 0.0% |
| `TOTAL_CMD` | Nullable(Float64) | 10.16% | 0.0% | 89.82% |
| `TR_HIRE_CHARGES` | Nullable(Float64) | 10.02% | 0.0% | 89.97% |
| `PINCODE` | Nullable(Int64) | 10.02% | 0.0% | 89.98% |
| `ALTERNATE_PINCODE` | Nullable(Int64) | 10.02% | 0.0% | 89.98% |
| `NO_LF_METERS` | Nullable(Int64) | 9.87% | 0.0% | 75.36% |
| `NO_COL_METERS` | Nullable(Int64) | 8.52% | 0.0% | 89.83% |
| `TOD_FLAG` | Nullable(String) | 7.53% | 0.0% | 0.0% |
| `MODIFED_DESC` | Nullable(String) | 7.36% | 0.0% | 0.0% |
| `RNC_EXEMPTED_NEW` | Nullable(String) | 7.04% | 0.0% | 0.0% |
| `COLONY_LOAD` | Nullable(Float64) | 6.37% | 0.0% | 93.0% |
| `AGL_LOAD` | Nullable(Float64) | 6.16% | 0.0% | 92.95% |
| `TOWNSHIP_LOAD` | Nullable(Float64) | 6.14% | 0.0% | 93.24% |
| `PHONE_NO` | Nullable(String) | 6.11% | 0.0% | 0.0% |
| `SOURCE_OFFICE_ID` | Nullable(String) | 5.96% | 0.0% | 0.0% |
| `THIRDPARTY_DEMAND` | Nullable(Float64) | 5.72% | 0.0% | 91.94% |
| `CONNECTED_LOAD` | Nullable(Float64) | 4.52% | 0.0% | 19.8% |
| `DEPOSIT` | Nullable(Float64) | 4.42% | 0.0% | 16.56% |
| `AGREEMENT_DATE` | Nullable(DateTime64(3)) | 4.05% | 0.0% | 0.0% |
| `TYPE_OF_SUPPLY` | Nullable(String) | 3.75% | 0.0% | 0.0% |
| `POWER_LOAD` | Nullable(Float64) | 2.25% | 0.0% | 44.17% |
| `LOGHTING_LOAD` | Nullable(Float64) | 1.73% | 0.0% | 50.53% |
| `ADDRESS3` | Nullable(String) | 1.0% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 0.78% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 0.28% | 0.0% | 0.0% |
| `ADDRESS1` | Nullable(String) | 0.16% | 0.0% | 0.0% |
| `ADDRESS2` | Nullable(String) | 0.07% | 0.0% | 0.0% |
| `METER_TYPE` | Nullable(String) | 0.04% | 0.0% | 0.0% |
| `ED_FLAG` | Nullable(String) | 0.01% | 0.0% | 0.0% |
| `FEEDER_NUM` | Nullable(String) | 0.01% | 0.0% | 0.0% |

---

### `epdatabank.oracle.htconsumer_m`

**Engine**: MergeTree | **Live Rows**: 7,335
**Date Range**: 2007-08-22 00:00:00.000 to 2026-03-31 17:19:16.000 (via `RDG_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `THIRD_PARTY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TEMP_SUPPLY` | Nullable(String) | 97.18% | 0.0% | 0.0% |
| `COL_SEGREGATED` | Nullable(String) | 96.95% | 0.0% | 0.0% |
| `NET_METERING` | Nullable(String) | 92.47% | 0.0% | 0.0% |
| `SMT_MTR` | Nullable(String) | 42.44% | 0.0% | 0.0% |
| `METER_ID` | Nullable(String) | 27.73% | 0.0% | 0.0% |
| `FLAG` | Nullable(String) | 27.28% | 0.0% | 0.0% |
| `MTR_NO` | Nullable(String) | 12.56% | 0.0% | 0.0% |
| `METER_MAKE` | Nullable(String) | 12.41% | 0.0% | 0.0% |
| `RDG_DATE` | Nullable(DateTime64(3)) | 5.3% | 0.0% | 0.0% |
| `ADDRESS3` | Nullable(String) | 0.98% | 0.0% | 0.0% |
| `ADDRESS1` | Nullable(String) | 0.16% | 0.0% | 0.0% |
| `ADDRESS2` | Nullable(String) | 0.07% | 0.0% | 0.0% |
| `METER_TYPE` | Nullable(String) | 0.04% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_abnormal_low`

**Engine**: ReplacingMergeTree | **Live Rows**: 6,265
**Date Range**: 2023-10-28 00:00:00.000 to 2025-06-25 00:00:00.000 (via `INST_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `SM_UNITS` | Nullable(Float64) | 0.0% | 0.0% | 11.09% |

---

### `epdatabank.oracle.mobno_validity`

**Engine**: ReplacingMergeTree | **Live Rows**: 5,848
**Date Range**: 2024-10-31 11:41:10.000 to 2026-03-04 17:42:59.000 (via `CREATE_DT`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.smdata.t_smtosm_cnsr`

**Engine**: ReplacingMergeTree | **Live Rows**: 5,763
**Date Range**: 2024-09-27 00:00:00.000 to 2026-02-03 19:05:01.070 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `old_kwh1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kwh2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kwh3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kvah1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kvah2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kvah3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kwh_exp1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kwh_exp2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kwh_exp3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kvah_exp1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kvah_exp2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `old_kvah_exp3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kwh1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kwh2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kwh3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kvah1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kvah2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kvah3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kwh_exp1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kwh_exp2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kwh_exp3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kvah_exp1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kvah_exp2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_kvah_exp3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `l3_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l3_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l3_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `l3_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l3_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `l4_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `l4_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l4_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `l5_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `l5_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `l5_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `simnumber` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `locationcode` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `locationname` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `oldmsnaction_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmsnrating_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldyearofmfg` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldmd` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `oldpf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `oldphaseid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldctmakeid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `oldctno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `isoldmsnreplaced` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `oldmsndisposalslip_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `oldmsnconsumption` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `nicserialno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `isnewmsnprepaidtype` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `newmsnowner` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnhistoryno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnleftseal` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnrightseal` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnnicleftseal` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmsnnicrightseal` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `newmd` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `newpf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `newphaseid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `newctmakeid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `newctserialno` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `isnewmsninstall_diff_location` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `isreading_accumulationcase` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `ismsn_ct_replaced` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `isoldmsn_inguarantee` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `isservicecable_available` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `servicecabletype_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `servicecable_len` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `je_number` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `crew_signature` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `customer_signature` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `technician_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `other_materials` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `servicecablecore_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `ispowercableused` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% |
| `powercablelen` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `oldmsnfinalkvah` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `oldmsnfinalkvah_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `newmsnfinalkvah_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `terminalseal3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `checkmeter_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `oldmsnconditionphoto` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `new_msn_kw` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `new_msn_kva` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `change_slip_Number` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `is_offline` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `is_offline_date_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `process_remark` | Nullable(String) | 99.93% | 0.0% | 0.0% |
| `metering_mode_changed` | Nullable(String) | 99.9% | 0.0% | 0.0% |
| `newmeterinitialreadingkva_ocr_remark` | Nullable(String) | 99.81% | 0.0% | 0.0% |
| `newmeterinitialreadingkva_ocr_input_type` | Nullable(String) | 99.77% | 0.0% | 0.0% |
| `old_kvah_exp_photo` | Nullable(String) | 99.67% | 0.0% | 0.0% |
| `newmeterinitialreadingkvah_ocr_remark` | Nullable(String) | 99.67% | 0.0% | 0.0% |
| `nsp2` | Nullable(String) | 99.65% | 0.0% | 0.0% |
| `oldmeterfinalreadingkva_ocr_remark` | Nullable(String) | 99.65% | 0.0% | 0.0% |
| `new_kvah_exp_photo` | Nullable(String) | 99.64% | 0.0% | 0.0% |
| `newmeterinitialreadingkvah_ocr_input_type` | Nullable(String) | 99.64% | 0.0% | 0.0% |
| `oldmeterfinalreadingkva_ocr_input_type` | Nullable(String) | 99.62% | 0.0% | 0.0% |
| `new_kwh_exp_photo` | Nullable(String) | 99.6% | 0.0% | 0.0% |
| `oldmeterfinalreadingkvah_ocr_remark` | Nullable(String) | 99.5% | 0.0% | 0.0% |
| `IsPrepaidProcessed` | Nullable(Int64) | 99.46% | 0.0% | 0.0% |
| `oldmeterfinalreadingkvah_ocr_input_type` | Nullable(String) | 99.44% | 0.0% | 0.0% |
| `old_kwh_exp_photo` | Nullable(String) | 99.39% | 0.03% | 0.0% |
| `newmsnboxseal4` | Nullable(String) | 99.22% | 0.0% | 0.0% |
| `newmsnboxseal3` | Nullable(String) | 99.18% | 0.0% | 0.0% |
| `old_md_kw` | Nullable(Float64) | 99.06% | 0.0% | 0.52% |
| `old_md_kva` | Nullable(Float64) | 99.06% | 0.0% | 0.73% |
| `premises_photo` | Nullable(String) | 99.06% | 0.0% | 0.0% |
| `new_pf` | Nullable(Float64) | 99.06% | 0.0% | 0.54% |
| `appversion` | Nullable(String) | 99.06% | 0.0% | 0.0% |
| `newmeterinitialreadingkwh_ocr_remark` | Nullable(String) | 99.06% | 0.0% | 0.0% |
| `newmeterinitialreadingkw_ocr_remark` | Nullable(String) | 99.06% | 0.0% | 0.0% |
| `isold_ocr_validated` | Nullable(UInt8) | 99.05% | 0.0% | 0.8% |
| `isnew_ocr_validated` | Nullable(UInt8) | 99.05% | 0.0% | 0.76% |
| `newmeterinitialreadingkwh_ocr_input_type` | Nullable(String) | 99.03% | 0.0% | 0.0% |
| `newmeterinitialreadingkw_ocr_input_type` | Nullable(String) | 99.03% | 0.0% | 0.0% |
| `isold_terminalseal_available` | Nullable(UInt8) | 99.01% | 0.0% | 0.14% |
| `isold_bodyseal_available` | Nullable(UInt8) | 99.01% | 0.0% | 0.1% |
| `isold_boxseal_available` | Nullable(UInt8) | 99.01% | 0.0% | 0.31% |
| `isoldbox_available` | Nullable(UInt8) | 99.01% | 0.0% | 0.21% |
| `isoldbox_conditiongood` | Nullable(UInt8) | 99.01% | 0.0% | 0.24% |
| `oldmeterfinalreadingkwh_ocr_remark` | Nullable(String) | 98.73% | 0.0% | 0.0% |
| `oldmeterfinalreadingkw_ocr_remark` | Nullable(String) | 98.73% | 0.0% | 0.0% |
| `oldmeterfinalreadingkwh_ocr_input_type` | Nullable(String) | 98.68% | 0.0% | 0.0% |
| `oldmeterfinalreadingkw_ocr_input_type` | Nullable(String) | 98.68% | 0.0% | 0.0% |
| `oldmf` | Nullable(Float64) | 97.55% | 0.0% | 0.0% |
| `ttb_seal2` | Nullable(String) | 95.04% | 0.0% | 0.0% |
| `ttb_seal1` | Nullable(String) | 94.88% | 0.0% | 0.0% |
| `newmf` | Nullable(Float64) | 94.4% | 0.0% | 0.0% |
| `oldmsnfinalkw_exp` | Nullable(Float64) | 94.2% | 0.0% | 2.67% |
| `oldmsnfinalkva_exp` | Nullable(Float64) | 94.2% | 0.0% | 2.85% |
| `newmsnfinalkw_exp` | Nullable(Float64) | 94.2% | 0.0% | 5.8% |
| `newmsnfinalkva_exp` | Nullable(Float64) | 94.2% | 0.0% | 5.76% |
| `old_kvah_exp` | Nullable(Float64) | 93.89% | 0.0% | 1.6% |
| `old_kwh_exp` | Nullable(Float64) | 93.86% | 0.0% | 1.54% |
| `new_kwh_exp` | Nullable(Float64) | 93.6% | 0.0% | 6.4% |
| `newmsnboxlowerseal` | Nullable(String) | 70.76% | 0.0% | 0.0% |
| `old_kva_photo` | Nullable(String) | 67.76% | 0.0% | 0.0% |
| `old_kvah_photo` | Nullable(String) | 64.45% | 0.0% | 0.0% |
| `nsp2_rssi` | Nullable(Int64) | 62.94% | 0.0% | 5.15% |
| `nsp2_rsrp` | Nullable(Int64) | 62.94% | 0.0% | 5.0% |
| `nsp2_rsrq` | Nullable(Int64) | 62.94% | 0.0% | 5.01% |
| `nsp2_rssnr` | Nullable(Int64) | 62.94% | 0.0% | 19.61% |
| `nsp2_mpci` | Nullable(Int64) | 62.94% | 0.0% | 10.15% |
| `new_kva_photo` | Nullable(String) | 62.16% | 0.0% | 0.0% |
| `newmsnterminalseal2` | Nullable(String) | 61.41% | 0.0% | 0.0% |
| `new_kvah_photo` | Nullable(String) | 61.22% | 0.0% | 0.0% |
| `new_kvah` | Nullable(Float64) | 59.64% | 0.0% | 39.46% |
| `oldkw_photo` | Nullable(String) | 31.25% | 0.0% | 0.0% |
| `old_kwh_photo` | Nullable(String) | 30.23% | 0.0% | 0.0% |
| `old_kvah` | Nullable(Float64) | 28.65% | 0.0% | 7.51% |
| `oldmsnseal2` | Nullable(String) | 26.29% | 0.0% | 0.0% |
| `oldmsnseal1` | Nullable(String) | 20.41% | 0.0% | 0.0% |
| `isoldmsnreadingvisible` | Nullable(Int64) | 17.94% | 0.0% | 4.16% |
| `probus_conversion` | Nullable(Int64) | 17.89% | 0.0% | 82.01% |
| `oldkw` | Nullable(Float64) | 12.6% | 0.0% | 30.0% |
| `old_kwh` | Nullable(Float64) | 11.66% | 0.0% | 4.03% |
| `remark` | Nullable(String) | 11.12% | 0.0% | 0.0% |
| `l1_approver_remarks` | Nullable(String) | 0.38% | 9.86% | 0.0% |
| `newmsnboxupperseal` | Nullable(String) | 9.7% | 0.0% | 0.0% |
| `isoldmeterreadingvisible` | Nullable(Int64) | 5.34% | 0.0% | 31.13% |
| `isoldmsnbodysealavailable` | Nullable(UInt8) | 1.96% | 0.0% | 98.04% |
| `isoldcommunicationsealavailable` | Nullable(UInt8) | 1.96% | 0.0% | 98.04% |
| `isoldmsnboxavailable` | Nullable(UInt8) | 1.96% | 0.0% | 98.04% |
| `oldmsnstatus_tblrefid` | Nullable(Int64) | 1.96% | 0.0% | 0.0% |
| `oldmsn_guaranteedate` | Nullable(DateTime64(3)) | 1.96% | 0.0% | 0.0% |
| `oldmsnfinalkva` | Nullable(Float64) | 1.94% | 0.0% | 79.56% |
| `msnchangeslipphoto` | Nullable(String) | 1.74% | 0.0% | 0.0% |
| `processeddatetime` | Nullable(DateTime64(3)) | 1.23% | 0.0% | 0.0% |
| `l2_approver_status` | Nullable(String) | 1.2% | 0.0% | 0.0% |
| `l2_approver_remarks` | Nullable(String) | 1.2% | 0.0% | 0.0% |
| `l2_approver_loginid` | Nullable(String) | 1.2% | 0.0% | 0.0% |
| `l2_approver_entry_ts` | Nullable(DateTime64(3)) | 1.2% | 0.0% | 0.0% |
| `oldmetertype_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% |
| `oldmeterclass_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% |
| `oldmsnmakeid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% |
| `isoldnetmeter` | Nullable(UInt8) | 1.06% | 0.0% | 93.09% |
| `oldctratio_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% |
| `oldptratio_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% |
| `oldctratioext_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% |
| `oldptratioext_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% |
| `Ismeterinpremise` | Nullable(UInt8) | 1.06% | 0.0% | 12.74% |
| `isoldmsn_matched` | Nullable(UInt8) | 1.01% | 0.0% | 98.92% |
| `l2_approver_loginrefid` | Nullable(Int64) | 1.01% | 0.0% | 0.0% |
| `oldmsn` | Nullable(String) | 0.99% | 0.0% | 0.0% |
| `newmsnfinalkva` | Nullable(Float64) | 0.99% | 0.0% | 98.07% |
| `oldmsn_photo` | Nullable(String) | 0.95% | 0.0% | 0.0% |
| `ctrlcable_len` | Nullable(Float64) | 0.95% | 0.0% | 98.18% |
| `netid3` | Nullable(Int64) | 0.95% | 0.0% | 0.0% |
| `orgid` | Nullable(Int64) | 0.95% | 0.0% | 0.0% |
| `ischeckmeter` | Nullable(Int64) | 0.95% | 0.0% | 0.0% |
| `newmsn_evidence_photo` | Nullable(String) | 0.94% | 0.0% | 0.0% |
| `newkw` | Nullable(Float64) | 0.94% | 0.0% | 97.71% |
| `newkw_photo` | Nullable(String) | 0.94% | 0.0% | 0.0% |
| `newmsnmakeid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% |
| `newmeterboxtype_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.07% |
| `newctratio_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% |
| `newctratioext_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% |
| `newptratio_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% |
| `newmsnterminalseal` | Nullable(String) | 0.9% | 0.0% | 0.0% |
| `newmeterclass_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% |
| `isctrlcable_available` | Nullable(UInt8) | 0.9% | 0.0% | 98.16% |
| `isnewmsnboxavailable` | Nullable(Int64) | 0.9% | 0.0% | 8.83% |
| `newmsnseal_photo` | Nullable(String) | 0.9% | 0.0% | 0.0% |
| `newptratioext_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% |
| `isnewnetmeter` | Nullable(UInt8) | 0.9% | 0.0% | 93.28% |
| `nsp1` | Nullable(String) | 0.85% | 0.0% | 0.0% |
| `nsp1_rssi` | Nullable(Int64) | 0.85% | 0.0% | 21.69% |
| `nsp1_rsrp` | Nullable(Int64) | 0.85% | 0.0% | 1.63% |
| `nsp1_rsrq` | Nullable(Int64) | 0.85% | 0.0% | 1.68% |
| `nsp1_rssnr` | Nullable(Int64) | 0.85% | 0.0% | 32.54% |
| `nsp1_mpci` | Nullable(Int64) | 0.85% | 0.0% | 23.32% |
| `PushStatus_TimeStamp` | Nullable(DateTime64(3)) | 0.4% | 0.0% | 0.0% |
| `PushStatus_Remark` | Nullable(String) | 0.4% | 0.0% | 0.0% |
| `present_approver_loginid` | Nullable(String) | 0.38% | 0.0% | 0.0% |
| `present_approval_entry_ts` | Nullable(DateTime64(3)) | 0.38% | 0.0% | 0.0% |
| `present_approver_status` | Nullable(String) | 0.36% | 0.0% | 0.0% |
| `l1_approver_status` | Nullable(String) | 0.36% | 0.0% | 0.0% |
| `l1_approver_loginrefid` | Nullable(Int64) | 0.36% | 0.0% | 0.0% |
| `l1_approver_loginid` | Nullable(String) | 0.36% | 0.0% | 0.0% |
| `l1_approver_entry_ts` | Nullable(DateTime64(3)) | 0.36% | 0.0% | 0.0% |
| `is_aprv_push` | Nullable(Int64) | 0.36% | 0.0% | 0.0% |
| `aprv_push_ts` | Nullable(DateTime64(3)) | 0.36% | 0.0% | 0.0% |
| `aprv_push_remark` | Nullable(String) | 0.36% | 0.0% | 0.0% |
| `new_kvah_exp` | Nullable(Float64) | 0.35% | 0.0% | 0.94% |
| `oldmsn_condition` | Nullable(Int64) | 0.16% | 0.0% | 0.0% |
| `newmsn_photo` | Nullable(String) | 0.02% | 0.0% | 0.0% |
| `new_kwh_photo` | Nullable(String) | 0.02% | 0.0% | 0.0% |
| `loc_accuracy` | Nullable(Float64) | 0.02% | 0.0% | 0.0% |
| `new_kwh` | Nullable(Float64) | 0.0% | 0.0% | 98.53% |

---

### `epdatabank.oracle.htconsumer_m_cellabs`

**Engine**: MergeTree | **Live Rows**: 5,399
**Date Range**: 2018-05-01 10:42:54.000 to 2026-01-30 14:21:38.000 (via `RDG_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `TEMP_SUPPLY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `THIRD_PARTY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `COL_SEGREGATED` | Nullable(String) | 96.3% | 0.0% | 0.0% |
| `NET_METERING` | Nullable(String) | 90.26% | 0.0% | 0.0% |
| `SMT_MTR` | Nullable(String) | 27.01% | 0.0% | 0.0% |
| `METER_ID` | Nullable(String) | 11.61% | 0.0% | 0.0% |
| `FLAG` | Nullable(String) | 11.02% | 0.0% | 0.0% |
| `ADDRESS3` | Nullable(String) | 1.02% | 0.0% | 0.0% |
| `RDG_DATE` | Nullable(DateTime64(3)) | 0.35% | 0.0% | 0.0% |
| `ADDRESS2` | Nullable(String) | 0.07% | 0.0% | 0.0% |
| `ADDRESS1` | Nullable(String) | 0.02% | 0.0% | 0.0% |

---

### `epdatabank.oracle.htscs_mapping`

**Engine**: ReplacingMergeTree | **Live Rows**: 5,290
**Date Range**: 2017-01-21 07:27:08.000 to 2026-04-05 03:01:27.000 (via `CREATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `HT_MDAS_SECID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TEMP_SUPPLY` | Nullable(String) | 99.89% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 71.21% | 0.0% | 0.0% |
| `USERNAME` | Nullable(String) | 15.29% | 0.0% | 0.0% |
| `SUBSTATION_ID` | Nullable(String) | 0.11% | 0.0% | 0.0% |
| `IP_ADDRESS` | Nullable(String) | 0.04% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_fdr_bpp_collection`

**Engine**: ReplacingMergeTree | **Live Rows**: 5,249
**Date Range**: 2025-11-19 18:19:15.093 to 2026-02-19 15:48:03.750 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `colltion` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `cnsr_mwh` | Nullable(Float64) | 14.31% | 0.0% | 0.3% |
| `dtr_fdr_loss` | Nullable(Float64) | 0.0% | 0.0% | 75.35% |

---

### `epdatabank.oracle.smart_dtr_ea`

**Engine**: MergeTree | **Live Rows**: 5,061
**Date Range**: 2025-06-01 00:00:00.000 to 2026-04-05 00:00:00.000 (via `TS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DEDICATED_DTR` | Nullable(String) | 93.91% | 0.0% | 0.0% |
| `LOSS_UNITS` | Nullable(Float64) | 20.57% | 0.0% | 5.77% |
| `LOSS_PERCENT` | Nullable(Float64) | 20.57% | 0.0% | 5.77% |
| `DTR_UNITS` | Nullable(Float64) | 15.75% | 0.0% | 0.61% |
| `UNITS_SCS` | Nullable(Float64) | 10.55% | 0.0% | 1.19% |
| `BAL_DTRSC` | Nullable(Float64) | 0.0% | 0.0% | 68.35% |

---

### `epdatabank.oracle.sm_api_request_cancel`

**Engine**: ReplacingMergeTree | **Live Rows**: 4,968
**Date Range**: 2025-10-18 18:45:45.000 to 2025-10-28 17:35:33.000 (via `REQUEST_DATETIME`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `RESPONSE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `RES_API_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RES_API_FLAG_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `REJECTION_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `REJ_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.gis_feeder_master`

**Engine**: ReplacingMergeTree | **Live Rows**: 4,720
**Date Range**: 2024-03-15 13:48:29.000 to 2026-04-05 15:09:17.000 (via `UPDATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `RDSS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ADE_ID` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `RDSS_ASSIGN` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RDSS_USERID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RDSS_USERNAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SCHEME_TYPE` | Nullable(String) | 99.75% | 0.0% | 0.0% |
| `OLD_SECTION` | Nullable(String) | 95.74% | 0.0% | 0.0% |
| `OLD_SECID` | Nullable(String) | 95.74% | 0.0% | 0.0% |
| `UGC_RDSS` | Nullable(String) | 91.93% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 4.6% | 0.0% | 0.0% |
| `JHC` | Nullable(String) | 4.56% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 4.45% | 0.0% | 0.0% |
| `ASSIGNED_FLAG` | Nullable(String) | 2.65% | 0.0% | 0.0% |
| `USER_ID` | Nullable(String) | 2.65% | 0.0% | 0.0% |
| `USER_NAME` | Nullable(String) | 2.65% | 0.0% | 0.0% |
| `FEEDER_TYPE_CODE` | Nullable(String) | 0.32% | 0.0% | 0.0% |
| `FDR_CLASS` | Nullable(String) | 0.32% | 0.0% | 0.0% |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 0.17% | 0.0% | 0.0% |

---

### `epdatabank.oracle.feeder_master`

**Engine**: MergeTree | **Live Rows**: 4,714
**Date Range**: 0 to 487 (via `NO_DTRS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `NFMS_MASTER_FLAG` | Nullable(String) | 6.15% | 0.0% | 0.0% |
| `INTERVAL` | Nullable(Float64) | 3.69% | 0.0% | 0.0% |
| `NO_DTRS` | Nullable(Float64) | 2.74% | 0.0% | 4.05% |
| `METER_ID` | Nullable(String) | 2.27% | 0.0% | 0.0% |
| `COMM_CHANNEL` | Nullable(String) | 2.27% | 0.0% | 0.0% |
| `CURRENT_MF` | Nullable(Float64) | 0.15% | 0.0% | 0.0% |

---

### `epdatabank.oracle.gis_11kvfdr_map`

**Engine**: ReplacingMergeTree | **Live Rows**: 4,601
**Date Range**: 2020-06-26 22:07:02.000 to 2026-04-04 13:11:51.000 (via `ASSIGN_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `SHAPE_DE_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `LT_FINISH` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `WO_CLOSED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `IS_FEEDER_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AE_UPLOAD_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UP_EXISTING_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UP_EXISTING_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `EXCEL_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GPSDIVICE_MOBILEAPP` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ATTEND_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `DE_REMARKS` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `ATTEND_REMARKS` | Nullable(String) | 99.98% | 0.0% | 0.0% |
| `JHC_COMPLETED` | Nullable(String) | 99.96% | 0.0% | 0.0% |
| `NOLOAD_REMARKS` | Nullable(String) | 99.83% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 99.7% | 0.0% | 0.0% |
| `REMARKS_DE_ADM_PATH` | Nullable(String) | 99.63% | 0.0% | 0.0% |
| `AD_REMARKS_DT` | Nullable(DateTime64(3)) | 99.54% | 0.0% | 0.0% |
| `REJECTED_SKETCH_PATH` | Nullable(String) | 92.87% | 0.0% | 0.0% |
| `ALLOW_SURVEY` | Nullable(String) | 88.7% | 0.0% | 0.0% |
| `REJECTED_DT` | Nullable(DateTime64(3)) | 88.39% | 0.0% | 0.0% |
| `REVOKED_DT` | Nullable(DateTime64(3)) | 84.07% | 0.0% | 0.0% |
| `REVOKE_REMARKS` | Nullable(String) | 81.13% | 0.0% | 0.0% |
| `REJECTED_DATE` | Nullable(DateTime64(3)) | 79.85% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 68.75% | 0.0% | 0.0% |
| `REJECTED_REMARKS` | Nullable(String) | 68.7% | 0.0% | 0.0% |
| `APPROVED_BY` | Nullable(String) | 63.94% | 0.0% | 0.0% |
| `PUBLISHED` | Nullable(String) | 47.84% | 0.0% | 0.0% |
| `PUBLISHED_DATE` | Nullable(DateTime64(3)) | 46.06% | 0.0% | 0.0% |
| `SHAPE_FILE_FLAG` | Nullable(String) | 19.34% | 0.0% | 0.0% |
| `SHAPE_DE` | Nullable(String) | 18.82% | 0.0% | 0.0% |
| `SHAPE_ADE` | Nullable(String) | 18.17% | 0.0% | 0.0% |
| `UPLOAD_FILE_NAME` | Nullable(String) | 16.61% | 0.0% | 0.0% |
| `SHAPE_DE_DT` | Nullable(DateTime64(3)) | 15.21% | 0.0% | 0.0% |
| `SHAPE_ADE_DT` | Nullable(DateTime64(3)) | 14.74% | 0.0% | 0.0% |
| `SHAPE_FILE_DATE` | Nullable(DateTime64(3)) | 13.95% | 0.0% | 0.0% |
| `SHAPE_ADE_PATH` | Nullable(String) | 13.89% | 0.0% | 0.0% |
| `COMPLETED_DT` | Nullable(DateTime64(3)) | 13.41% | 0.0% | 0.0% |

---

### `epdatabank.oracle.abstract_for_ltscs_report`

**Engine**: MergeTree | **Live Rows**: 4,365
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.dedicated_dtr_report`

**Engine**: MergeTree | **Live Rows**: 4,058
**Date Range**: 0 to 0 (via `TOT_DTR`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `TOT_FDR` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `TOT_DTR` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `TOT_SCS` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `SMART_SCS` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `SMART_FDR` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `SMART_DTR` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.oracle.abstract_for_smart_scs`

**Engine**: MergeTree | **Live Rows**: 4,005
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.smdata.t_sat_dp`

**Engine**: ReplacingMergeTree | **Live Rows**: 3,637
**Date Range**: 2025-07-01 to 2025-12-29 (via `logdate`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `dp_sla_lt_1hr` | Nullable(Int64) | 0.0% | 0.0% | 15.89% |
| `dp_sla_lt_4hr` | Nullable(Int64) | 0.0% | 0.0% | 15.78% |

---

### `epdatabank.oracle.sm_ht_analytics_new`

**Engine**: MergeTree | **Live Rows**: 3,485
**Date Range**: 2025-02-11 00:00:00.000 to 2025-12-31 00:00:00.000 (via `INST_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `AREA` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OPERATOR_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SIM_IMEINO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GOLIVE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `QR_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `METER_CONSTANT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CONSUMER_EMAIL` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `EPDCL_EMAIL` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OLD_MTR_KVA_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CHK_MEASURE_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CHK_MEASURE_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CHK_MEASURE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `CHK_MEASURE_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MC_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MTR_SITE_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DLIST_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CTMTR_INSP_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CTMTR_INSP_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `CHKMTR_CHANGE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `MISMATCH_COMP_ID_RDG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MISMATCH_COMP_ID_SNO` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MISMATCH_COMP_ID_PHASE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MISMATCH_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `EPDCL_MOBILENO` | Nullable(Int64) | 99.94% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `PRIORITY` | Nullable(String) | 99.94% | 0.0% | 0.0% |
| `UPDATE_BY` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `UPDATE_DT` | Nullable(DateTime64(3)) | 99.89% | 0.0% | 0.0% |
| `MTR_STATUS` | Nullable(String) | 97.02% | 0.0% | 0.0% |
| `OLD_MTR_MD_KW_EXP` | Nullable(Float64) | 96.56% | 0.0% | 0.66% |
| `OLD_MTR_FN_KWH_EXP` | Nullable(Float64) | 96.53% | 0.0% | 0.11% |
| `OLD_MTR_FN_KVAH_EXP` | Nullable(Float64) | 96.53% | 0.0% | 0.09% |
| `OLD_MTR_MD_KVA_EXP` | Nullable(Float64) | 96.53% | 0.0% | 0.63% |
| `MTR_INITIAL_RDG_KWH_EXP` | Nullable(String) | 95.67% | 0.0% | 0.0% |
| `BILL_MODE` | Nullable(String) | 95.41% | 0.0% | 0.0% |
| `BI_DIRECTIONAL` | Nullable(String) | 95.41% | 0.0% | 0.0% |
| `CHNAGE_DT` | Nullable(DateTime64(3)) | 95.41% | 0.0% | 0.0% |
| `MTR_BOX_SEAL4` | Nullable(String) | 94.15% | 0.0% | 0.0% |
| `COMPLAINT_ID` | Nullable(String) | 90.9% | 0.0% | 0.0% |
| `MTR_BOX_SEAL3` | Nullable(String) | 88.26% | 0.0% | 0.0% |
| `MTR_BOX_SEAL2` | Nullable(String) | 87.98% | 0.0% | 0.0% |
| `MTR_BOX_SEAL1` | Nullable(String) | 80.37% | 0.0% | 0.0% |
| `MTR_MAKE_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% |
| `MTR_SNO_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% |
| `MTR_PH_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% |
| `MTR_KWH_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% |
| `MTR_KVAH_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% |
| `OLD_MTR_SEAL2` | Nullable(String) | 32.8% | 0.0% | 0.0% |
| `OLD_MTR_SEAL1` | Nullable(String) | 27.35% | 0.0% | 0.0% |
| `MTR_INITIAL_RDG_KVAH_EXP` | Nullable(String) | 13.31% | 0.0% | 0.0% |
| `OLD_METERKVAH_PHOTO` | Nullable(String) | 10.65% | 0.0% | 0.0% |
| `CHANGE_SLIP_PHOTO` | Nullable(String) | 9.9% | 0.0% | 0.0% |
| `SECTION` | Nullable(String) | 9.3% | 0.0% | 0.0% |
| `HT_TEST_REPORT` | Nullable(String) | 9.21% | 0.0% | 0.0% |
| `METER_LOCATION` | Nullable(String) | 9.04% | 0.0% | 0.0% |
| `OLD_MTR_MD_KVA` | Nullable(Float64) | 8.98% | 0.0% | 1.23% |
| `OLD_MTR_MD_KW` | Nullable(Float64) | 8.98% | 0.0% | 3.04% |
| `CONSUMER_MOBILENO` | Nullable(Int64) | 8.95% | 0.0% | 0.0% |
| `CHECK_METER` | Nullable(String) | 8.95% | 0.0% | 0.0% |
| `OLD_METERKWH_PHOTO` | Nullable(String) | 8.81% | 0.0% | 0.0% |
| `OLD_MTR_FN_KWH` | Nullable(Float64) | 8.78% | 0.0% | 0.32% |
| `OLD_MTR_FN_KVAH` | Nullable(Float64) | 8.78% | 0.0% | 0.32% |
| `DTR_STRUCTURE_CODE` | Nullable(String) | 8.72% | 0.0% | 0.0% |
| `OLD_MTR_MAKE` | Nullable(String) | 8.72% | 0.0% | 0.0% |
| `OLD_MTR_SNO` | Nullable(String) | 8.72% | 0.0% | 0.0% |
| `OLD_METER_CONDITION` | Nullable(String) | 8.72% | 0.0% | 0.0% |
| `OLD_METERNO_PHOTO` | Nullable(String) | 8.72% | 0.0% | 0.0% |
| `FEEDER_CODE` | Nullable(String) | 8.69% | 0.0% | 0.0% |
| `TTB_SEAL2` | Nullable(String) | 7.52% | 0.0% | 0.0% |
| `TTB_SEAL1` | Nullable(String) | 7.35% | 0.0% | 0.0% |
| `NEW_METERKVAH_PHOTO` | Nullable(String) | 1.84% | 0.0% | 0.0% |
| `NIC_CARD_SEAL` | Nullable(String) | 0.26% | 0.0% | 0.0% |
| `EPCCB_UPDATE` | Nullable(String) | 0.23% | 0.0% | 0.0% |
| `CT_RATIO` | Nullable(String) | 0.11% | 0.0% | 0.0% |
| `NEW_METERNO_PHOTO` | Nullable(String) | 0.09% | 0.0% | 0.0% |
| `LATITUDE` | Nullable(String) | 0.03% | 0.0% | 0.0% |
| `LONGITUDE` | Nullable(String) | 0.03% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 0.03% | 0.0% | 0.0% |
| `MTR_INITIAL_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 80.52% |
| `MTR_INITIAL_RDG_KVAH` | Nullable(Float64) | 0.0% | 0.0% | 80.46% |

---

### `epdatabank.oracle.invoice_test_update`

**Engine**: ReplacingMergeTree | **Live Rows**: 3,474
**Date Range**: N/A to N/A (via `None`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `version` | UInt64 | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.oracle.dtr_asset_information`

**Engine**: ReplacingMergeTree | **Live Rows**: 3,195
**Date Range**: 2018-06-05 00:00:00.000 to 2025-08-14 00:00:00.000 (via `COMMISSIONING_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `ASSET_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FUNCTION` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SECONDARY_NOMINAL_VOLTAGE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `ASSET_DEPRECIATION_VALUE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `SALVAGE_VALUE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `SERIAL_NUMBER` | Nullable(String) | 23.63% | 0.0% | 0.0% |

---

### `epdatabank.oracle.feeder_details_33kv`

**Engine**: MergeTree | **Live Rows**: 2,305
**Date Range**: 2017-10-24 11:03:39.000 to 2026-03-18 12:33:58.000 (via `UPDATED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `OLD_DIV_ID` | Nullable(String) | 99.78% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 96.01% | 0.0% | 0.0% |
| `CREATED_DATE` | Nullable(DateTime64(3)) | 95.75% | 0.0% | 0.0% |
| `SUPPLY_TYPE` | Nullable(String) | 92.19% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 86.2% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 80.91% | 0.0% | 0.0% |
| `METER_CHANGE_DATE` | Nullable(String) | 71.41% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 25.38% | 0.0% | 0.0% |
| `TRANSCO_CODE` | Nullable(String) | 14.53% | 0.0% | 0.0% |
| `FEEDING_SS_NAME` | Nullable(String) | 0.56% | 0.0% | 0.0% |
| `FEEDING_SS_CODE` | Nullable(String) | 0.56% | 0.0% | 0.0% |
| `LV_TYPE` | Nullable(String) | 0.09% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_nw_event_unmapped`

**Engine**: ReplacingMergeTree | **Live Rows**: 2,000
**Date Range**: 2025-12-02 18:45:26.000 to 2026-03-06 13:19:56.000 (via `entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `evnt_mdm_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `cum_vah_imp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `xmlfilename` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `log_seq_no` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `pf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `mtr_typ` | Nullable(Int64) | 96.2% | 0.0% | 0.0% |
| `phase` | Nullable(Int64) | 96.2% | 0.0% | 0.0% |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 96.2% | 0.0% | 0.0% |
| `mdas_ts` | Nullable(DateTime64(3)) | 96.2% | 0.0% | 0.0% |
| `pull_ts` | Nullable(DateTime64(3)) | 3.8% | 0.0% | 0.0% |
| `push_ts` | Nullable(DateTime64(3)) | 3.8% | 0.0% | 0.0% |
| `q_ts` | Nullable(DateTime64(3)) | 3.8% | 0.0% | 0.0% |
| `db_ts` | Nullable(DateTime64(3)) | 3.8% | 0.0% | 0.0% |
| `i_r` | Nullable(Float64) | 0.0% | 0.0% | 81.35% |
| `i_y` | Nullable(Float64) | 0.0% | 0.0% | 42.8% |
| `i_b` | Nullable(Float64) | 0.0% | 0.0% | 74.75% |
| `wh_exp` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `i_n` | Nullable(Float64) | 0.0% | 0.0% | 74.75% |
| `vah_exp` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.oracle.ht_energy`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,978
**Date Range**: 2025-03-01 00:30:00.000 to 2025-05-01 00:00:00.000 (via `KW_MD_OCCTIME`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `KVARH_LAG_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `KVARH_LAG_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RESET_COUNT` | Nullable(String) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sap_ptr_master`

**Engine**: MergeTree | **Live Rows**: 1,465
**Date Range**: 2025-01-21 13:12:47.000 to 2025-01-21 13:12:47.000 (via `CREATE_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MANUFSERIALNO` | Nullable(String) | 0.07% | 0.0% | 0.0% |

---

### `epdatabank.oracle.holiday_master`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,086
**Date Range**: 2013-01-06 00:00:00.000 to 2026-12-27 00:00:00.000 (via `FROM_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DURATION` | Nullable(Int64) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 99.91% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 99.82% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 99.45% | 0.0% | 0.0% |
| `MONTH` | Nullable(String) | 99.36% | 0.0% | 0.0% |
| `YEAR` | Nullable(String) | 99.36% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 84.35% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 45.67% | 0.0% | 0.0% |

---

### `epdatabank.smdata.t_lastcommunication_summary`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,071
**Date Range**: 2025-03-12 23:45:04.537 to 2026-03-05 23:55:06.727 (via `Entry_ts`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `nonCommunicatedCount` | Nullable(Int64) | 0.0% | 0.0% | 10.92% |
| `neverCommunicatedCount` | Nullable(Int64) | 0.0% | 0.0% | 10.55% |

---

### `epdatabank.oracle.substation_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,020
**Date Range**: 2010-12-13 09:30:34.000 to 2020-06-20 19:39:42.000 (via `UPDATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DETR_SUR` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `DEMP_SUR` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SCADA_SS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `OPERATOR_NUM` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 99.22% | 0.0% | 0.0% |
| `DEOP_REM` | Nullable(String) | 97.45% | 0.0% | 0.0% |
| `DEMP_REM` | Nullable(String) | 95.49% | 0.0% | 0.0% |
| `DETR_REM` | Nullable(String) | 79.9% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 54.51% | 0.0% | 0.0% |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 54.22% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 29.22% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 28.73% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 27.75% | 0.0% | 0.0% |
| `SAP_SUBSTATION_CODE` | Nullable(String) | 23.53% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 16.86% | 0.0% | 0.0% |
| `STATUS` | Nullable(String) | 0.59% | 0.0% | 0.0% |

---

### `epdatabank.oracle.ht_monthly_billing`

**Engine**: ReplacingMergeTree | **Live Rows**: 1,003
**Date Range**: 2025-02-20 00:00:00.000 to 2025-10-07 00:00:00.000 (via `INSTALLATION_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `KWH_TZ8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `KVAH_TZ8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `POWER_FACTOR` | Nullable(Float64) | 1.79% | 0.0% | 0.0% |
| `KWH_TZ1` | Nullable(Float64) | 1.79% | 0.0% | 0.5% |
| `KWH_TZ2` | Nullable(Float64) | 1.79% | 0.0% | 1.0% |
| `KWH_TZ3` | Nullable(Float64) | 1.79% | 0.0% | 0.9% |
| `KWH_TZ4` | Nullable(Float64) | 1.79% | 0.0% | 0.8% |
| `KWH_TZ5` | Nullable(Float64) | 1.79% | 0.0% | 0.8% |
| `KWH_TZ6` | Nullable(Float64) | 1.79% | 0.0% | 0.8% |
| `KWH_TZ7` | Nullable(Float64) | 1.79% | 0.0% | 0.4% |
| `KVAH_TZ1` | Nullable(Float64) | 1.79% | 0.0% | 0.5% |
| `KVAH_TZ2` | Nullable(Float64) | 1.79% | 0.0% | 1.0% |
| `KVAH_TZ3` | Nullable(Float64) | 1.79% | 0.0% | 0.9% |
| `KVAH_TZ4` | Nullable(Float64) | 1.79% | 0.0% | 0.8% |
| `KVAH_TZ5` | Nullable(Float64) | 1.79% | 0.0% | 0.8% |
| `KVAH_TZ6` | Nullable(Float64) | 1.79% | 0.0% | 0.8% |
| `KVAH_TZ7` | Nullable(Float64) | 1.79% | 0.0% | 0.4% |
| `KWH_E` | Nullable(Float64) | 1.79% | 0.0% | 48.06% |
| `KVAH_E` | Nullable(Float64) | 1.79% | 0.0% | 37.59% |
| `BILLING_DATE` | Nullable(DateTime64(3)) | 0.2% | 0.0% | 0.0% |

---

### `epdatabank.smdata.r_opex_sla_penalty`

**Engine**: ReplacingMergeTree | **Live Rows**: 954
**Date Range**: 2025-04-01 to 2026-01-01 (via `sla_month_year`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `sla_percent` | Nullable(Float64) | 0.0% | 0.0% | 69.6% |
| `calculated_penalty` | Nullable(Float64) | 0.0% | 0.0% | 72.64% |

---

### `epdatabank.oracle.eht_feeder_data`

**Engine**: MergeTree | **Live Rows**: 683
**Date Range**: 01-03-1989 to 31-12-2025 (via `CHARGED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `REMARKS` | Nullable(String) | 96.93% | 0.0% | 0.0% |
| `PIDS` | Nullable(Float64) | 18.89% | 0.0% | 0.0% |
| `TRANSCO_FEEDER_CODE` | Nullable(String) | 14.49% | 0.0% | 0.0% |
| `TRANSCO_SSNAME` | Nullable(String) | 14.35% | 0.0% | 0.0% |
| `CHARGED_DATE` | Nullable(String) | 14.2% | 0.0% | 0.0% |
| `GLAT` | Nullable(Float64) | 9.52% | 0.0% | 0.0% |
| `GLONG` | Nullable(Float64) | 9.52% | 0.0% | 0.0% |
| `TRANSCO_FEEDERNAME` | Nullable(String) | 8.05% | 0.0% | 0.0% |
| `TRANSCO_CODE` | Nullable(String) | 6.0% | 0.0% | 0.0% |
| `FEEDER_NAME_33KV_OLD` | Nullable(String) | 4.25% | 0.0% | 0.0% |
| `RESPONSIBLE_DIV_ID` | Nullable(String) | 4.1% | 0.0% | 0.0% |
| `RECORD_STATUS` | Nullable(String) | 0.73% | 0.0% | 0.0% |
| `FEEDER_NAME_33KV` | Nullable(String) | 0.59% | 0.0% | 0.0% |

---

### `epdatabank.oracle.gis_ehtss_fld_mapping`

**Engine**: ReplacingMergeTree | **Live Rows**: 675
**Date Range**: 2024-05-22 18:20:56.000 to 2026-02-21 16:38:42.000 (via `COMPLETED_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `SERVER_UPLOD_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `WO_CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `WO_CLOSED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `IS_FEEDER_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AE_UPLOAD_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UP_EXISTING_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UP_EXISTING_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `ADE_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHAPE_ADE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `AE_SKETCH_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AE_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SHAPE_AE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `REJECT_SKETCH_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ATTEND_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `NOLOAD_REMARKS` | Nullable(String) | 99.85% | 0.0% | 0.0% |
| `PUBLISHED` | Nullable(String) | 98.81% | 0.0% | 0.0% |
| `PUBLISHED_DT` | Nullable(DateTime64(3)) | 98.81% | 0.0% | 0.0% |
| `SCHEME_TYPE` | Nullable(String) | 98.37% | 0.0% | 0.0% |
| `LATEST_PUBLISHED_DT` | Nullable(DateTime64(3)) | 98.22% | 0.0% | 0.0% |
| `REVOKED_DT` | Nullable(DateTime64(3)) | 97.93% | 0.0% | 0.0% |
| `ATTEND_REMARKS` | Nullable(String) | 97.04% | 0.0% | 0.0% |
| `CREATED_DATE` | Nullable(DateTime64(3)) | 93.33% | 0.0% | 0.0% |
| `OLD_DIV_ID` | Nullable(String) | 90.81% | 0.0% | 0.0% |
| `REVOKE_REMARKS` | Nullable(String) | 89.93% | 0.0% | 0.0% |
| `REJECTED_DT` | Nullable(DateTime64(3)) | 78.52% | 0.0% | 0.0% |
| `REJECTED_BY` | Nullable(String) | 77.78% | 0.0% | 0.0% |
| `REJECTED_REMARKS` | Nullable(String) | 77.48% | 0.0% | 0.0% |
| `SHAPE_FILE_FLAG` | Nullable(String) | 16.59% | 0.0% | 0.0% |
| `UPLOAD_FILE_NAME` | Nullable(String) | 8.3% | 0.0% | 0.0% |
| `DE_FLAG` | Nullable(String) | 6.67% | 0.0% | 0.0% |
| `SHAPE_FILE_DATE` | Nullable(DateTime64(3)) | 5.63% | 0.0% | 0.0% |
| `DE_DT` | Nullable(DateTime64(3)) | 5.63% | 0.0% | 0.0% |
| `DE_SKETCH_PATH` | Nullable(String) | 5.48% | 0.0% | 0.0% |
| `COMPLETED_DATE` | Nullable(DateTime64(3)) | 5.04% | 0.0% | 0.0% |
| `USER_ID` | Nullable(String) | 2.96% | 0.0% | 0.0% |
| `SECTION_NAME` | Nullable(String) | 2.96% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_ht_nscreq`

**Engine**: ReplacingMergeTree | **Live Rows**: 506
**Date Range**: None to None (via `REQUEST_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `NET_METER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REQUEST_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `DESCRIPTION` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CONS_NUM` | Nullable(String) | 89.53% | 0.0% | 0.0% |
| `REQ_TYPE` | Nullable(String) | 46.05% | 0.0% | 0.0% |
| `SAP_SENT` | Nullable(String) | 19.57% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 2.17% | 0.0% | 0.0% |

---

### `epdatabank.oracle.emrt_ptr_complaints`

**Engine**: MergeTree | **Live Rows**: 456
**Date Range**: 01-02-2025 to 31-10-2025 (via `COMP_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `WORK_ORDER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `RECT_DETAILS` | Nullable(String) | 91.01% | 0.0% | 0.0% |
| `RECOMENDATIONS` | Nullable(String) | 90.79% | 0.0% | 0.0% |
| `CONSUMABLES` | Nullable(String) | 90.79% | 0.0% | 0.0% |
| `RECT_DT` | Nullable(String) | 90.13% | 0.0% | 0.0% |
| `REG_INSP` | Nullable(String) | 1.1% | 0.0% | 0.0% |

---

### `epdatabank.smdata.R_Organisation`

**Engine**: ReplacingMergeTree | **Live Rows**: 341
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.smdata.r_organisation`

**Engine**: ReplacingMergeTree | **Live Rows**: 341
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.smdata.s_organisation`

**Engine**: ReplacingMergeTree | **Live Rows**: 341
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.epccb_oh`

**Engine**: ReplacingMergeTree | **Live Rows**: 340
**Date Range**: N/A to N/A (via `None`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `MANDAL_NAME` | Nullable(String) | 95.88% | 0.0% | 0.0% |
| `MANDAL_ID` | Nullable(String) | 95.88% | 0.0% | 0.0% |
| `DISTRICT_ID` | Nullable(Int64) | 0.29% | 0.0% | 0.0% |

---

### `epdatabank.oracle.office_master`

**Engine**: MergeTree | **Live Rows**: 340
**Date Range**: N/A to N/A (via `None`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `RAPDRP_PHASE` | Nullable(String) | 70.0% | 0.0% | 0.0% |
| `TOWN` | Nullable(String) | 68.82% | 0.0% | 0.0% |
| `DIV_EMAIL` | Nullable(String) | 21.76% | 0.0% | 0.0% |
| `SEC_EMAIL` | Nullable(String) | 11.18% | 0.0% | 0.0% |
| `SUBDIV_EMAIL` | Nullable(String) | 10.0% | 0.0% | 0.0% |
| `SLAT` | Nullable(Float64) | 6.18% | 0.0% | 0.0% |
| `SLONG` | Nullable(Float64) | 6.18% | 0.0% | 0.0% |
| `ERO_MOBILE` | Nullable(String) | 5.59% | 0.0% | 0.0% |
| `MANDAL_CODE` | Nullable(String) | 4.41% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_billing_status_t`

**Engine**: ReplacingMergeTree | **Live Rows**: 339
**Date Range**: 2026-03-06 13:00:01.000 to 2026-03-06 13:51:00.000 (via `TIME_ID`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `SR` | Nullable(Float64) | 0.0% | 0.0% | 25.96% |
| `JAO` | Nullable(Float64) | 0.0% | 0.0% | 70.5% |
| `APPROVED_AAO` | Nullable(Float64) | 0.0% | 0.0% | 20.35% |
| `STATUS1` | Nullable(Float64) | 0.0% | 0.0% | 30.09% |
| `STATUS2` | Nullable(Float64) | 0.0% | 0.0% | 92.33% |
| `STATUS3` | Nullable(Float64) | 0.0% | 0.0% | 76.4% |
| `STATUS4` | Nullable(Float64) | 0.0% | 0.0% | 54.57% |
| `STATUS9` | Nullable(Float64) | 0.0% | 0.0% | 56.93% |
| `STATUS11` | Nullable(Float64) | 0.0% | 0.0% | 97.35% |
| `STATUS17` | Nullable(Float64) | 0.0% | 0.0% | 97.64% |
| `STATUS31` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `STATUS34` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `STATUS35` | Nullable(Float64) | 0.0% | 0.0% | 100.0% |
| `BLC_APPROVED_AAO` | Nullable(Float64) | 0.0% | 0.0% | 59.59% |

---

### `epdatabank.oracle.sm_manual_complaint`

**Engine**: ReplacingMergeTree | **Live Rows**: 332
**Date Range**: None to None (via `COMPLAINT_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `COMPLAINT_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `CREATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.smart_feeder_ea`

**Engine**: MergeTree | **Live Rows**: 309
**Date Range**: 2025-06-01 00:00:00.000 to 2026-04-05 00:00:00.000 (via `TS`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UNITS_FEEDER` | Nullable(Float64) | 7.12% | 0.0% | 0.0% |
| `NET_UNITS_FEEDER` | Nullable(Float64) | 7.12% | 0.0% | 0.0% |
| `LOSS_UNITS` | Nullable(String) | 7.12% | 0.0% | 0.0% |
| `LOSS_PERCENT` | Nullable(String) | 7.12% | 0.0% | 0.0% |
| `EXP_UNITS_HT` | Nullable(Float64) | 0.0% | 0.0% | 41.42% |

---

### `epdatabank.oracle.feeder_technical_losses_daywise`

**Engine**: ReplacingMergeTree | **Live Rows**: 250
**Date Range**: 2025-06-06 00:00:00.000 to 2026-04-05 00:00:00.000 (via `DAYOF`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `MAX_DEMAND` | Nullable(Float64) | 0.0% | 0.0% | 14.8% |
| `LOAD_FACTOR` | Nullable(Float64) | 0.0% | 0.0% | 14.8% |
| `UT_FACTOR` | Nullable(Float64) | 0.0% | 0.0% | 14.8% |
| `LOSS_FACTOR` | Nullable(Float64) | 0.0% | 0.0% | 14.8% |
| `MAX_LOSS` | Nullable(Float64) | 0.0% | 0.0% | 14.8% |
| `ACTUAL_LOSS` | Nullable(Float64) | 0.0% | 0.0% | 14.8% |
| `DTR_CU_MAX_LOSS` | Nullable(Float64) | 0.0% | 0.0% | 14.8% |
| `DTR_CU_ACTUAL_LOSS` | Nullable(Float64) | 0.0% | 0.0% | 14.8% |

---

### `epdatabank.oracle.complaint_nature`

**Engine**: ReplacingMergeTree | **Live Rows**: 181
**Date Range**: 2002-10-04 16:22:41.000 to 2026-02-10 18:34:52.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FORM_ID` | Nullable(String) | 90.61% | 0.0% | 0.0% |
| `CODE` | Nullable(String) | 89.5% | 0.0% | 0.0% |
| `AREA` | Nullable(String) | 72.93% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 66.3% | 0.0% | 0.0% |
| `MONTH` | Nullable(String) | 66.3% | 0.0% | 0.0% |
| `YEAR` | Nullable(String) | 66.3% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 48.62% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 38.67% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 31.49% | 0.0% | 0.0% |
| `OTHERCATAMOUNT` | Nullable(Float64) | 29.83% | 0.0% | 70.17% |
| `HTFLAG` | Nullable(String) | 29.83% | 0.0% | 0.0% |
| `CAT1AMOUNT` | Nullable(Float64) | 28.73% | 0.0% | 71.27% |
| `TYPE_D` | Nullable(String) | 28.73% | 0.0% | 0.0% |
| `ESCALATION1` | Nullable(Float64) | 22.65% | 0.0% | 1.66% |
| `ESCALATION2` | Nullable(Float64) | 22.65% | 0.0% | 1.66% |
| `PENDINGBEYOND_AUTHORITY` | Nullable(String) | 18.23% | 0.0% | 0.0% |
| `ESCALATION1_AUTHORITY` | Nullable(String) | 18.23% | 0.0% | 0.0% |
| `ESCALATION2_AUTHORITY` | Nullable(String) | 18.23% | 0.0% | 0.0% |
| `DURATION` | Nullable(Float64) | 17.13% | 0.0% | 0.0% |
| `FLAG` | Nullable(Int64) | 14.92% | 0.0% | 0.0% |
| `INSPECTION_DURATION` | Nullable(Float64) | 2.21% | 0.0% | 14.92% |
| `IS_APP_FEES_REQUIRED` | Nullable(String) | 2.21% | 0.0% | 0.0% |
| `IS_SC_REQUIRED` | Nullable(String) | 2.21% | 0.0% | 0.0% |
| `PAYMENT_REQUIRED` | Nullable(String) | 1.1% | 0.0% | 0.0% |
| `IS_ESTNUM_REQUIRED` | Nullable(String) | 1.1% | 0.0% | 0.0% |

---

### `epdatabank.oracle.activity_status_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 178
**Date Range**: 2013-12-26 17:54:00.000 to 2025-12-22 12:56:41.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 97.19% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 97.19% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 96.63% | 0.0% | 0.0% |
| `MONTH` | Nullable(Int64) | 96.07% | 0.0% | 0.0% |
| `YEAR` | Nullable(Int64) | 96.07% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 96.07% | 0.0% | 0.0% |
| `ORDERBY` | Nullable(Float64) | 95.51% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 86.52% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 74.16% | 0.0% | 0.0% |
| `ROLE` | Nullable(String) | 71.35% | 0.0% | 0.0% |
| `GSWS_STATUS` | Nullable(Int64) | 42.7% | 0.0% | 4.49% |

---

### `epdatabank.oracle.sm_installers`

**Engine**: ReplacingMergeTree | **Live Rows**: 172
**Date Range**: None to None (via `CREATED_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.htcmttypeofsupply_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 166
**Date Range**: 2002-11-28 00:00:00.000 to 2024-08-23 13:21:26.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `MODULE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `AUTHORISED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `LETTER_NO` | Nullable(String) | 89.76% | 0.0% | 0.0% |
| `AUTHORISED_DATE` | Nullable(DateTime64(3)) | 89.16% | 0.0% | 0.0% |
| `TARGET_OFFICE_ID` | Nullable(String) | 7.83% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 7.23% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 6.63% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 0.6% | 0.0% | 0.0% |

---

### `epdatabank.oracle.ht_scs_element_tech`

**Engine**: MergeTree | **Live Rows**: 150
**Date Range**: N/A to N/A (via `None`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `DEVICE_ID` | Nullable(String) | 0.67% | 0.0% | 0.0% |

---

### `epdatabank.oracle.transformer_failure_details`

**Engine**: MergeTree | **Live Rows**: 150
**Date Range**: 01/02/2020 19:19:25 to 31/03/2021 17:42:53 (via `FAILURE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `SAP_WORK_ORDER` | Nullable(String) | 46.67% | 0.0% | 0.0% |
| `ACTUAL_REPAIR_COST` | Nullable(String) | 46.67% | 0.0% | 0.0% |
| `FAILURE_REASON` | Nullable(String) | 18.67% | 0.0% | 0.0% |
| `DESCRIPTION` | Nullable(String) | 6.67% | 0.0% | 0.0% |
| `RECTIFICATION_DATE` | Nullable(String) | 0.67% | 0.0% | 0.0% |

---

### `epdatabank.oracle.cmtcategory_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 146
**Date Range**: 2003-01-07 00:00:00.000 to 2021-04-01 11:32:36.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `MIN_LIMIT` | Nullable(Int64) | 94.52% | 0.0% | 2.05% |
| `MAX_LIMIT` | Nullable(Int64) | 94.52% | 0.0% | 0.0% |
| `CMD_LIMIT` | Nullable(Int64) | 91.1% | 0.0% | 8.9% |
| `UPDATED_BY` | Nullable(String) | 84.93% | 0.0% | 0.0% |
| `SPH_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% |
| `TPH_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% |
| `LTTVR_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% |
| `HTTVR_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% |
| `NP_CAT_NAME` | Nullable(String) | 81.51% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 75.34% | 0.0% | 0.0% |
| `REGISTRATION_FEE` | Nullable(String) | 75.34% | 0.0% | 0.0% |
| `OLD_CATID` | Nullable(String) | 74.66% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 73.97% | 0.0% | 0.0% |
| `NA_FDR_TYPES` | Nullable(String) | 73.29% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 65.75% | 0.0% | 0.0% |
| `SMART_METER` | Nullable(String) | 65.07% | 0.0% | 0.0% |
| `SM_TYPE` | Nullable(String) | 65.07% | 0.0% | 0.0% |
| `SM_STOCK` | Nullable(String) | 65.07% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 63.7% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 62.33% | 0.0% | 0.0% |
| `CAT_DESC_FY_21_22` | Nullable(String) | 62.33% | 0.0% | 0.0% |
| `SEASONAL_FLAG` | Nullable(String) | 54.79% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 53.42% | 0.0% | 0.0% |
| `EFFECTIVE_DATE` | Nullable(DateTime64(3)) | 47.26% | 0.0% | 0.0% |
| `NAME1` | Nullable(String) | 46.58% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 34.93% | 0.0% | 0.0% |
| `SERVICE_LEVEL` | Nullable(Int64) | 34.93% | 0.0% | 8.9% |
| `INSPECTION_DURATION` | Nullable(Int64) | 34.93% | 0.0% | 8.9% |
| `TARGET_OFFICE_ID` | Nullable(String) | 32.88% | 0.0% | 0.0% |
| `MODULE_ID` | Nullable(String) | 23.29% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 21.92% | 0.0% | 0.0% |
| `SOURCE_OFFICE_ID` | Nullable(String) | 21.92% | 0.0% | 0.0% |
| `SCREEN_ID` | Nullable(String) | 21.92% | 0.0% | 0.0% |
| `HIERARCHY` | Nullable(Int64) | 21.92% | 0.0% | 0.0% |
| `SCSUBCAT` | Nullable(Int64) | 14.38% | 0.0% | 17.12% |
| `FLAG3` | Nullable(String) | 11.64% | 0.0% | 0.0% |
| `SCDESC` | Nullable(String) | 10.96% | 0.0% | 0.0% |
| `SCCAT` | Nullable(Int64) | 3.42% | 0.0% | 0.0% |
| `CAT_TYPE` | Nullable(String) | 3.42% | 0.0% | 0.0% |
| `CAT_CODE` | Nullable(String) | 2.74% | 0.0% | 0.0% |
| `DISP_STAT` | Nullable(Int64) | 0.68% | 0.0% | 8.22% |

---

### `epdatabank.oracle.sm_billstop_requests`

**Engine**: ReplacingMergeTree | **Live Rows**: 112
**Date Range**: 2015-11-13 00:00:00.000 to 2025-03-26 14:55:44.000 (via `BS_REQUEST_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 71.43% | 0.0% | 0.0% |
| `METER_DISMANTLE_DT` | Nullable(DateTime64(3)) | 0.89% | 0.0% | 0.0% |

---

### `epdatabank.oracle.ibot_event_codes`

**Engine**: ReplacingMergeTree | **Live Rows**: 67
**Date Range**: 2024-05-18 11:13:00.000 to 2025-09-22 16:46:08.000 (via `CREATE_DT`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.sm_sat_offered_mth`

**Engine**: ReplacingMergeTree | **Live Rows**: 60
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.sm_sla_penalty`

**Engine**: ReplacingMergeTree | **Live Rows**: 55
**Date Range**: 1970-01-01 00:00:00.000 to 2026-01-20 10:44:25.000 (via `CREATE_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `STATUS` | String | 0.0% | 100.0% | 0.0% |
| `UPDATED_BY` | String | 0.0% | 100.0% | 0.0% |
| `CREATED_BY` | String | 0.0% | 25.45% | 0.0% |
| `UUID` | String | 0.0% | 1.82% | 0.0% |
| `OPEX_MONTH` | String | 0.0% | 1.82% | 0.0% |
| `INVOICE_NO` | String | 0.0% | 1.82% | 0.0% |
| `RECORD_STATUS` | String | 0.0% | 1.82% | 0.0% |
| `DEVIATION_PER` | Float64 | 0.0% | 0.0% | 89.09% |
| `DEDUCTION_PER` | Float64 | 0.0% | 0.0% | 89.09% |
| `PENALTY_AMT` | Float64 | 0.0% | 0.0% | 89.09% |
| `FLAG1` | Float64 | 0.0% | 0.0% | 63.64% |
| `FLAG2` | Float64 | 0.0% | 0.0% | 100.0% |

---

### `epdatabank.oracle.nctcategory_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 41
**Date Range**: 2006-09-30 00:00:00.000 to 2022-04-01 00:00:00.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `NEW_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `NEW_CAT_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 87.8% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 87.8% | 0.0% | 0.0% |
| `TARGET_OFFICE_ID` | Nullable(String) | 85.37% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 51.22% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 48.78% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 39.02% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 24.39% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 21.95% | 0.0% | 0.0% |
| `SERVICE_LEVEL` | Nullable(Int64) | 21.95% | 0.0% | 78.05% |
| `REGISTRATION_FEE` | Nullable(Float64) | 21.95% | 0.0% | 78.05% |
| `INSPECTION_DURATION` | Nullable(Int64) | 21.95% | 0.0% | 78.05% |
| `CMD_LIMIT` | Nullable(Int64) | 21.95% | 0.0% | 78.05% |

---

### `epdatabank.oracle.sm_invoice_master`

**Engine**: ReplacingMergeTree | **Live Rows**: 39
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.critical_events`

**Engine**: MergeTree | **Live Rows**: 37
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.sm_invoice_processed`

**Engine**: ReplacingMergeTree | **Live Rows**: 33
**Date Range**: 1970-01-04 00:00:00.000 to 2026-02-17 00:00:00.000 (via `INVOICE_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UTILITY_DOC2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `PMA_DOC2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `PH1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `PH3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `LTCT` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `HTCT` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `DT_METER` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `FEEDER_METER` | Nullable(Float64) | 100.0% | 0.0% | 0.0% |
| `AMISP_DOC2` | Nullable(String) | 96.97% | 0.0% | 0.0% |
| `UTILITY_DOC` | Nullable(String) | 90.91% | 0.0% | 0.0% |
| `PMA_DOC` | Nullable(String) | 90.91% | 0.0% | 0.0% |
| `INVOICE_SUB_DT` | Nullable(DateTime64(3)) | 87.88% | 0.0% | 0.0% |
| `DISPATCH_NO` | Nullable(String) | 75.76% | 0.0% | 0.0% |
| `DISPATCH_DATE` | Nullable(DateTime64(3)) | 63.64% | 0.0% | 0.0% |
| `BILL_MONTH` | Nullable(String) | 63.64% | 0.0% | 0.0% |
| `TOTAL_SLA_PENALTY` | Nullable(Float64) | 60.61% | 0.0% | 36.36% |
| `UPDATED_BY` | Nullable(String) | 57.58% | 0.0% | 0.0% |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 57.58% | 0.0% | 0.0% |
| `SLA_PENALTY_CALC` | Nullable(Float64) | 42.42% | 0.0% | 51.52% |
| `INV_FROM_DT` | Nullable(DateTime64(3)) | 6.06% | 0.0% | 0.0% |
| `INV_TO_DT` | Nullable(DateTime64(3)) | 6.06% | 0.0% | 0.0% |
| `AMISP_DOC` | Nullable(String) | 3.03% | 0.0% | 0.0% |
| `SLA_PENALTY` | Nullable(Float64) | 0.0% | 0.0% | 87.88% |
| `PO_NO` | Nullable(Float64) | 0.0% | 0.0% | 63.64% |
| `PROCESSED_VALUE` | Nullable(Float64) | 0.0% | 0.0% | 48.48% |
| `WITHHOLD_AMT` | Nullable(Float64) | 0.0% | 0.0% | 87.88% |
| `OTHER_WITHHOLD_AMT` | Nullable(Float64) | 0.0% | 0.0% | 93.94% |

---

### `epdatabank.oracle.sm_stl_off_rcdc`

**Engine**: ReplacingMergeTree | **Live Rows**: 30
**Date Range**: 2025-11-20 18:53:24.000 to 2025-11-20 18:53:24.000 (via `CREATE_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.smart_meters_seals`

**Engine**: ReplacingMergeTree | **Live Rows**: 28
**Date Range**: - to 9/5/2024 (via `METER_SNO_ALLOT_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `SEAL_MAKE` | Nullable(String) | 78.57% | 0.0% | 0.0% |
| `RS_SEALS_QNTY` | Nullable(String) | 42.86% | 0.0% | 0.0% |
| `RS_SEAL_SNO_FROM` | Nullable(String) | 42.86% | 0.0% | 0.0% |
| `RS_SEAL_SNO_TO` | Nullable(String) | 42.86% | 0.0% | 0.0% |
| `RS_METER_QNTY` | Nullable(String) | 35.71% | 0.0% | 0.0% |
| `RS_METER_SNO_FROM` | Nullable(String) | 35.71% | 0.0% | 0.0% |
| `RS_METER_SNO_TO` | Nullable(String) | 35.71% | 0.0% | 0.0% |
| `METER_SNO_ALLOT_DT` | Nullable(String) | 10.71% | 0.0% | 0.0% |
| `METER_QNTY` | Nullable(String) | 3.57% | 0.0% | 0.0% |
| `METER_SNO_FROM` | Nullable(String) | 3.57% | 0.0% | 0.0% |
| `METER_SNO_TO` | Nullable(String) | 3.57% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_rejection_remarks`

**Engine**: ReplacingMergeTree | **Live Rows**: 25
**Date Range**: 2025-06-24 12:41:38.000 to 2025-06-24 12:41:38.000 (via `CREATE_DT`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.oracle.sm_request_master`

**Engine**: ReplacingMergeTree | **Live Rows**: 25
**Date Range**: 2025-06-24 12:41:38.000 to 2025-06-24 12:41:38.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.ltmtrstatus_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 21
**Date Range**: 2003-01-08 00:00:00.000 to 2025-02-15 00:00:00.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `BEHAVIOUR_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `GOVT_LETTER` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `BILL_BASIS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 95.24% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 19.05% | 0.0% | 0.0% |
| `TARGET_OFFICE_ID` | Nullable(String) | 9.52% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 4.76% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_master_datapush`

**Engine**: ReplacingMergeTree | **Live Rows**: 18
**Date Range**: 2025-06-04 16:47:40.000 to 2025-06-04 16:48:32.000 (via `CREATE_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `METHOD_URL` | Nullable(String) | 44.44% | 0.0% | 0.0% |
| `JOB_START_TIME` | Nullable(DateTime64(3)) | 11.11% | 0.0% | 0.0% |
| `JOB_END_TIME` | Nullable(DateTime64(3)) | 11.11% | 0.0% | 0.0% |

---

### `epdatabank.oracle.complaint_type`

**Engine**: ReplacingMergeTree | **Live Rows**: 16
**Date Range**: 2002-09-29 11:13:34.000 to 2017-09-14 12:24:38.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 93.75% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 81.25% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 81.25% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 75.0% | 0.0% | 0.0% |
| `DB_IP_ADDRESS` | Nullable(String) | 18.75% | 0.0% | 0.0% |
| `MONTH` | Nullable(String) | 18.75% | 0.0% | 0.0% |
| `YEAR` | Nullable(String) | 18.75% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_sla_penalty_master`

**Engine**: ReplacingMergeTree | **Live Rows**: 13
**Date Range**: 2025-12-24 15:34:11.000 to 2025-12-24 15:34:11.000 (via `CREATE_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `PENALTY_DESC` | Nullable(String) | 7.69% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_meter_unit_rate`

**Engine**: ReplacingMergeTree | **Live Rows**: 12
**Date Range**: None to None (via `CREATED_DT`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `CREATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.cmtofficetype_m`

**Engine**: ReplacingMergeTree | **Live Rows**: 9
**Date Range**: 2002-04-15 00:00:00.000 to 2013-12-04 10:07:44.000 (via `CREATE_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `SOURCE_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `TARGET_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `ENTITY` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `IPADDRESS` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG5` | Nullable(String) | 88.89% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 77.78% | 0.0% | 0.0% |
| `SCREEN_ID` | Nullable(String) | 11.11% | 0.0% | 0.0% |
| `FLAG1` | Nullable(String) | 11.11% | 0.0% | 0.0% |
| `CHECK_CONDITION` | Nullable(String) | 11.11% | 0.0% | 0.0% |
| `MODULE_ID` | Nullable(String) | 11.11% | 0.0% | 0.0% |
| `SUBMODULE_ID` | Nullable(String) | 11.11% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_utility_req_rej`

**Engine**: ReplacingMergeTree | **Live Rows**: 9
**Date Range**: 2025-07-02 00:00:00.000 to 2025-07-18 00:00:00.000 (via `REJ_DATE`)

| Column | Type | NULL % | Empty % | Zero % |
|---|---|---|---|---|
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% |

---

### `epdatabank.oracle.sm_xlpe_cabletypes`

**Engine**: ReplacingMergeTree | **Live Rows**: 7
**Date Range**: 2025-01-02 11:59:53.000 to 2025-01-02 12:02:03.000 (via `CREATE_DATE`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.smdata.m_rawdata`

**Engine**: ReplacingMergeTree | **Live Rows**: 6
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.smdata.m_report_column_master`

**Engine**: ReplacingMergeTree | **Live Rows**: 3
**Date Range**: N/A to N/A (via `None`)

_No significant column gaps detected (100% data presence)._

---

### `epdatabank.dashboard_navigation_settings`

**Engine**: MergeTree | **Live Rows**: 1
**Date Range**: N/A to N/A (via `None`)


---

### `epdatabank.oracle.fdr_dtr_msn_chng`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `NEW_MTR_INSTALLATION_DATETIME`)


---

### `epdatabank.oracle.invoice_test`

**Engine**: MergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `None`)


---

### `epdatabank.oracle.sm_dtr_materials_utilised`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `UPDATE_DT`)


---

### `epdatabank.smdata.dtr_loads_t_inpcmview`

**Engine**: MergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `ts`)


---

### `epdatabank.smdata.r_consumermeterlot_details`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `MeterLatestCommDate`)


---

### `epdatabank.smdata.sm_invoice_master`

**Engine**: MergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `None`)


---

### `epdatabank.smdata.t_error_data`

**Engine**: MergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `entrydatetime`)


---

### `epdatabank.smdata.t_ht_monthlyconsumption`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `entry_ts`)


---

### `epdatabank.smdata.t_nameplate`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `entry_ts`)


---

### `epdatabank.smdata.t_nw_nameplate`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `entry_ts`)


---

### `epdatabank.smdata.t_nw_ondemand_nameplate`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `entry_ts`)


---

### `epdatabank.smdata.t_nw_outage_report`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `entry_time`)


---

### `epdatabank.smdata.t_sla_bpp`

**Engine**: ReplacingMergeTree | **Live Rows**: 0
**Date Range**: N/A to N/A (via `entry_ts`)


---

