# Report 02: Column-Level NULL / Empty / Zero Audit

Generated: 2026-04-06 15:57:34

> Tables with >1M rows were audited with 1% SAMPLE for performance.

## Overall Severity Summary

| Severity | Affected Columns |
|----------|------------------|
| ⚡ CRITICAL | 2635 |
| ⚡ HIGH | 297 |
| ⚡ MEDIUM | 483 |
| ⚡ LOW | 823 |

**Total columns with data quality issues: 4238**

### `clickhouse.common_master.nctcategory_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `MIN_LIMIT` | Nullable(Int64) | 94.52% | 0.0% | 0.0% | CRITICAL |
| `MAX_LIMIT` | Nullable(Int64) | 94.52% | 0.0% | 0.0% | CRITICAL |
| `CMD_LIMIT` | Nullable(Int64) | 91.1% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 84.93% | 0.0% | 0.0% | CRITICAL |
| `SPH_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% | CRITICAL |
| `TPH_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% | CRITICAL |
| `LTTVR_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% | CRITICAL |
| `HTTVR_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% | CRITICAL |
| `NP_CAT_NAME` | Nullable(String) | 81.51% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 75.34% | 0.0% | 0.0% | CRITICAL |
| `REGISTRATION_FEE` | Nullable(String) | 75.34% | 0.0% | 0.0% | CRITICAL |
| `OLD_CATID` | Nullable(String) | 74.66% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 73.97% | 0.0% | 0.0% | CRITICAL |
| `NA_FDR_TYPES` | Nullable(String) | 73.29% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 65.75% | 0.0% | 0.0% | CRITICAL |
| `SMART_METER` | Nullable(String) | 65.07% | 0.0% | 0.0% | CRITICAL |
| `SM_TYPE` | Nullable(String) | 65.07% | 0.0% | 0.0% | CRITICAL |
| `SM_STOCK` | Nullable(String) | 65.07% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 63.7% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 62.33% | 0.0% | 0.0% | CRITICAL |
| `CAT_DESC_FY_21_22` | Nullable(String) | 62.33% | 0.0% | 0.0% | CRITICAL |
| `SEASONAL_FLAG` | Nullable(String) | 54.79% | 0.0% | 0.0% | CRITICAL |
| `CHECK_CONDITION` | Nullable(String) | 53.42% | 0.0% | 0.0% | CRITICAL |
| `EFFECTIVE_DATE` | Nullable(DateTime64(3)) | 47.26% | 0.0% | 0.0% | HIGH |
| `NAME1` | Nullable(String) | 46.58% | 0.0% | 0.0% | HIGH |
| `SUBMODULE_ID` | Nullable(String) | 34.93% | 0.0% | 0.0% | HIGH |
| `SERVICE_LEVEL` | Nullable(Int64) | 34.93% | 0.0% | 0.0% | HIGH |
| `INSPECTION_DURATION` | Nullable(Int64) | 34.93% | 0.0% | 0.0% | HIGH |
| `TARGET_OFFICE_ID` | Nullable(String) | 32.88% | 0.0% | 0.0% | HIGH |
| `MODULE_ID` | Nullable(String) | 23.29% | 0.0% | 0.0% | HIGH |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 21.92% | 0.0% | 0.0% | HIGH |
| `SOURCE_OFFICE_ID` | Nullable(String) | 21.92% | 0.0% | 0.0% | HIGH |
| `SCREEN_ID` | Nullable(String) | 21.92% | 0.0% | 0.0% | HIGH |
| `HIERARCHY` | Nullable(Int64) | 21.92% | 0.0% | 0.0% | HIGH |
| `SCSUBCAT` | Nullable(Int64) | 14.38% | 0.0% | 0.0% | MEDIUM |
| `FLAG3` | Nullable(String) | 11.64% | 0.0% | 0.0% | MEDIUM |
| `SCDESC` | Nullable(String) | 10.96% | 0.0% | 0.0% | MEDIUM |
| `SCCAT` | Nullable(Int64) | 3.42% | 0.0% | 0.0% | LOW |
| `CAT_TYPE` | Nullable(String) | 3.42% | 0.0% | 0.0% | LOW |
| `CAT_CODE` | Nullable(String) | 2.74% | 0.0% | 0.0% | LOW |
| `DISP_STAT` | Nullable(Int64) | 0.68% | 0.0% | 0.0% | LOW |

### `clickhouse.tap_oracle_office_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `rapdrp_phase` | String | 0.0% | 70.21% | 0.0% | CRITICAL |
| `town` | String | 0.0% | 68.73% | 0.0% | CRITICAL |
| `div_email` | String | 0.0% | 21.83% | 0.0% | HIGH |
| `sec_email` | String | 0.0% | 11.21% | 0.0% | LOW |
| `subdiv_email` | String | 0.0% | 10.03% | 0.0% | LOW |
| `ero_mobile` | String | 0.0% | 5.6% | 0.0% | LOW |
| `mandal_code` | String | 0.0% | 4.42% | 0.0% | LOW |

### `coe_analytics.analysis_user.compliant_details_t`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `inspection_dt` | Nullable(DateTime64(3)) | 84.29% | 0.0% | 0.0% | CRITICAL |
| `toberec_dt` | Nullable(DateTime64(3)) | 51.08% | 0.0% | 0.0% | CRITICAL |
| `close_date` | Nullable(DateTime64(3)) | 25.34% | 0.0% | 0.0% | HIGH |
| `violated_date` | Nullable(DateTime64(3)) | 25.34% | 0.0% | 0.0% | HIGH |
| `meter_number` | String | 0.0% | 22.44% | 0.0% | HIGH |
| `scno` | Nullable(String) | 22.22% | 0.0% | 0.0% | HIGH |
| `ukscno` | String | 0.0% | 22.22% | 0.0% | HIGH |
| `update_date` | Nullable(DateTime64(3)) | 17.05% | 0.0% | 0.0% | MEDIUM |
| `com_mode` | Nullable(String) | 13.86% | 0.0% | 0.0% | MEDIUM |
| `area_id` | Nullable(String) | 3.8% | 0.0% | 0.0% | LOW |
| `com_name` | Nullable(String) | 1.93% | 0.0% | 0.0% | LOW |
| `com_desc` | Nullable(String) | 0.38% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.compliant_details_t_old`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `com_close_dt` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_phno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `role_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `emp_cont_no` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `grade_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `assigned_to` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `town_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `module_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `submodule_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `source_office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `screen_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `db_ip_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `record_status` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `zone` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ward` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rectified_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_history` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `area_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `to_be_rectified_on` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `action_taken` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `onhold_enddate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `onhold_startdate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `forwarded_on` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `reopen_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `invalid_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `reopen_count` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `inprogress_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cust_feedback` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `service_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `complainant_addr` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rejected_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_escalated_to` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `emp_user_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ward_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `reassigned_on` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `escalation_date_one` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `escalation_date_two` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `latitude` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `longitude` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `siteimageurl` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `sentiment` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `priority` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `feedbackwebcomments` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `close_date` | Nullable(DateTime64(3)) | 19.01% | 0.0% | 0.0% | MEDIUM |
| `update_date` | Nullable(DateTime64(3)) | 15.96% | 0.0% | 0.0% | MEDIUM |
| `violated_date` | Nullable(DateTime64(3)) | 13.99% | 0.0% | 0.0% | MEDIUM |
| `com_mode` | Nullable(String) | 13.42% | 0.0% | 0.0% | MEDIUM |
| `com_name` | Nullable(String) | 1.86% | 0.0% | 0.0% | LOW |
| `meter_number` | Nullable(String) | 0.39% | 0.0% | 0.0% | LOW |
| `com_desc` | Nullable(String) | 0.3% | 0.0% | 0.0% | LOW |
| `section_name` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |
| `division_name` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.dtr`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `glat` | Nullable(String) | 5.44% | 0.0% | 0.0% | MEDIUM |
| `glong` | Nullable(String) | 5.44% | 0.0% | 0.0% | MEDIUM |

### `coe_analytics.analysis_user.dtr_asset_data`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `asset_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `function` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `asset_current_value` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `asset_depreciation_value` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `salvage_value` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `serial_number` | Nullable(String) | 23.68% | 0.0% | 0.0% | HIGH |
| `primary_nominal_current` | Nullable(Float64) | 0.16% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.dtr_capacity`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `glat` | Nullable(String) | 5.26% | 0.0% | 0.0% | MEDIUM |
| `glong` | Nullable(String) | 5.26% | 0.0% | 0.0% | MEDIUM |

### `coe_analytics.analysis_user.dtr_failure_details`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `sap_work_order` | Nullable(String) | 46.98% | 0.0% | 0.0% | HIGH |
| `actual_repair_cost` | Nullable(String) | 46.98% | 0.0% | 0.0% | HIGH |
| `failure_reason` | Nullable(String) | 18.79% | 0.0% | 0.0% | MEDIUM |
| `description` | Nullable(String) | 6.04% | 0.0% | 0.0% | MEDIUM |
| `rectification_date` | Nullable(DateTime64(3)) | 0.67% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.dtr_peakdemand_forecast`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `id` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `screen_id` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `module_id` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `submodule_id` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `db_ip_address` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `source_office_id` | Nullable(String) | 84.33% | 0.0% | 0.0% | CRITICAL |
| `create_date` | Nullable(DateTime64(3)) | 33.33% | 0.0% | 0.0% | HIGH |
| `record_status` | Nullable(Int64) | 33.33% | 0.0% | 0.0% | HIGH |
| `seg_cfg_id` | Nullable(String) | 29.5% | 0.0% | 0.0% | HIGH |

### `coe_analytics.analysis_user.dtr_peakdemand_model_data_bkp`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `occasion` | Nullable(String) | 74.65% | 0.0% | 0.0% | CRITICAL |
| `type` | Nullable(String) | 74.65% | 0.0% | 0.0% | CRITICAL |
| `daily_peak_kw` | Nullable(Float64) | 56.19% | 0.0% | 0.0% | CRITICAL |

### `coe_analytics.analysis_user.energy_audit_old`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `atc_loss` | Nullable(Float64) | 2.06% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.fact_event_abst_data_old`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `meter_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `restoration_date` | Nullable(DateTime64(3)) | 33.77% | 0.0% | 0.0% | HIGH |

### `coe_analytics.analysis_user.fdr_dtr_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `smart_mtr_flag` | Nullable(String) | 95.82% | 0.0% | 0.0% | CRITICAL |
| `dtr_slno` | Nullable(String) | 13.06% | 0.0% | 0.0% | MEDIUM |
| `dtr_make` | Nullable(String) | 2.49% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.feeder_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mf` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `coe_analytics.analysis_user.holiday_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `duration` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `month` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `year` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `form_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 49.7% | 0.0% | 0.0% | HIGH |

### `coe_analytics.analysis_user.meter_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `update_date` | Nullable(DateTime64(3)) | 7.6% | 0.0% | 0.0% | MEDIUM |
| `latitude` | Nullable(String) | 0.05% | 0.0% | 0.0% | LOW |
| `longitude` | Nullable(String) | 0.05% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.meter_master_old`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `meter_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_phase_count` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `relay_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `connection_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `billingholdstatus` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rated_power` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `powerstatus` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `loadstatus` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `apparent_power` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `active_power` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_active_energy_import` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_apparent_energy_import` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_active_energy_export` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_apparent_energy_export` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_reactive_energy_import` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_reactive_energy_export` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `total_volume` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `total_reverse_volume` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `key_date_flow_rate` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `battery_days_remaining` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `water_temperature` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_temperature` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flow_value` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flow_rate` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `battery_capacity` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_reading_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `water_quality` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read_channel` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read_unit` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read_timestamp` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `interval_voltage` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `network_node_supplied_energy` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `maximum_demand` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `pressure_noise_node_point` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `key_volume` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_addressgeneral1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `effective_from` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `effective_to` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `remove_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_guaranteed_life` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ct_pt_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `usagepoint_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `billing_hold_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `power_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `load_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `network_compatability` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_events` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `faulty_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `final_read_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `number_of_dails` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `register_reads` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `seal_information` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `logged_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `completed_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `field_visit_required` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `replacement_required` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_guarnteed_life` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `device_function_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mac` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `material_notes` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_systemtype` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_read_interval` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `current_b_phase` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `start_read` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `start_read_unit` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `end_read` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `end_read_unit` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `imei_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `icc_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `imsi_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ipaddress` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `sim_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `support_internet` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `support_sms` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `dimension` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `network_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `signal_strength` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `radio` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `userid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `current_rating` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_device_function_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_frequency_rating` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `lan` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `lot_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `manufacturing_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mfg_serial_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_phase_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_relays` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_retired_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `sub_division` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_subtype1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `virtual_indicator` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `web` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `wire_count` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_with_in_town_limits` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_region` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_assetstatus_changedate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_assetstatus_changereason` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_manufacturer_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `feeder_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `substation_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `pole_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `db_ip_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `source_office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `screen_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `module_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `submodule_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `svc_pt_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_communication_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ctpt_ratio` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `hesstatus` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `hes_is_deleted` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `term_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `customer_serial_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `m_terminal_fee_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_standard_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_network_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_comm_technology` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_sku` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_sub_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_firmware_version` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_active` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_shadow_svc_pt_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rel_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `device_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `eff_start_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `eff_end_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meterguaranteedlife` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `contratorcode` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `feederid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `substationid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_status_cd` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `electric_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `electronic_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `coll_scheme_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `descrb` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_warranty_life` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_deleted` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_category` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_model` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `parent_serial_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `seg_cfg_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `customer_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `el_subtype` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `refresh_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `udc_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_meter_serial_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_size` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `position_notes` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `location_notes` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `battery_installation_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `office_id` | Nullable(String) | 95.71% | 0.0% | 0.0% | CRITICAL |
| `dtr_structure_code` | Nullable(String) | 8.22% | 0.0% | 0.0% | MEDIUM |
| `meter_latitude` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `meter_longitude` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `sim_no` | Nullable(String) | 1.57% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.nsc_compliant_details_t`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `dtr_code` | Nullable(String) | 0.67% | 0.0% | 0.0% | LOW |
| `application_status` | Nullable(String) | 0.64% | 0.0% | 0.0% | LOW |
| `mtr_number` | Nullable(String) | 0.61% | 0.0% | 0.0% | LOW |
| `scno` | Nullable(String) | 0.56% | 0.0% | 0.0% | LOW |
| `sanction_date` | Nullable(Date) | 0.54% | 0.0% | 0.0% | LOW |
| `release_date` | Nullable(Date) | 0.54% | 0.0% | 0.0% | LOW |
| `feeder_code` | Nullable(String) | 0.54% | 0.0% | 0.0% | LOW |
| `address` | Nullable(String) | 0.15% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.nsc_compliant_details_t_old`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `sanction_date` | Nullable(Date) | 26.4% | 0.0% | 0.0% | HIGH |
| `scno` | Nullable(String) | 26.4% | 0.0% | 0.0% | HIGH |
| `release_date` | Nullable(Date) | 26.4% | 0.0% | 0.0% | HIGH |
| `mtr_number` | Nullable(String) | 26.2% | 0.0% | 0.0% | HIGH |
| `update_date` | Nullable(DateTime64(3)) | 0.82% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.nsc_compliant_details_t_old2`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `sanction_date` | Nullable(Date) | 0.78% | 0.0% | 0.0% | LOW |
| `scno` | Nullable(String) | 0.78% | 0.0% | 0.0% | LOW |
| `release_date` | Nullable(Date) | 0.78% | 0.0% | 0.0% | LOW |
| `feeder_code` | Nullable(String) | 0.78% | 0.0% | 0.0% | LOW |
| `dtr_code` | Nullable(String) | 0.17% | 0.0% | 0.0% | LOW |
| `mtr_number` | Nullable(String) | 0.16% | 0.0% | 0.0% | LOW |
| `address` | Nullable(String) | 0.15% | 0.0% | 0.0% | LOW |
| `application_status` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.office_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `erooffice_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `responsibleperson_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `door_no` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `area` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `street` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `city` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `phone2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `phone3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `email` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_networked` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ea_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `paacode` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `district_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `loc_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `tam_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `testdivision_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `golive_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `golive_flag` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `project_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `club_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `building_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `wing_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `group_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `customer_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `profit_center` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `timezone_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `timezone_offset` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `phone1` | Nullable(String) | 99.11% | 0.0% | 0.0% | CRITICAL |
| `fax` | Nullable(String) | 99.11% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 97.16% | 0.0% | 0.0% | CRITICAL |
| `ucode` | Nullable(String) | 96.21% | 0.0% | 0.0% | CRITICAL |
| `latitude` | Nullable(String) | 83.98% | 0.0% | 0.0% | CRITICAL |
| `longitude` | Nullable(String) | 83.98% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 82.05% | 0.0% | 0.0% | CRITICAL |
| `ward_name` | Nullable(String) | 21.46% | 0.0% | 0.0% | HIGH |
| `zone_name` | Nullable(String) | 21.46% | 0.0% | 0.0% | HIGH |
| `timing_frhr` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |
| `timing_frmi` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |
| `timing_tohr` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |
| `timing_tomi` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |
| `authentication_number` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.outages_bkp`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `interruption_type` | Nullable(String) | 1.2% | 0.0% | 0.0% | LOW |
| `outage_end_time` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `seconds_difference` | Nullable(Float64) | 0.01% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.service_request`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `channel_id` | Nullable(String) | 3.48% | 0.0% | 0.0% | LOW |
| `close_time` | Nullable(DateTime64(3)) | 1.04% | 0.0% | 0.0% | LOW |
| `request_reason_cd` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.service_request_old`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `channel_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `record_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `create_date` | Nullable(Date) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(Date) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `db_ip_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `source_office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `screen_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `module_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `submodule_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `request_reason_cd` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.twitter`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `alert` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 99.59% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 99.54% | 0.0% | 0.0% | CRITICAL |
| `createdate` | Nullable(DateTime64(3)) | 79.51% | 0.0% | 0.0% | CRITICAL |
| `location` | Nullable(String) | 39.41% | 19.96% | 0.0% | HIGH |
| `update_date` | Nullable(DateTime64(3)) | 41.36% | 0.0% | 0.0% | HIGH |
| `query` | Nullable(String) | 39.36% | 0.0% | 0.0% | HIGH |
| `id` | Nullable(String) | 39.06% | 0.0% | 0.0% | HIGH |
| `create_date` | Nullable(DateTime64(3)) | 39.06% | 0.0% | 0.0% | HIGH |
| `created_by` | Nullable(String) | 39.06% | 0.0% | 0.0% | HIGH |
| `db_ip_address` | Nullable(String) | 39.06% | 0.0% | 0.0% | HIGH |
| `source_office_id` | Nullable(String) | 39.06% | 0.0% | 0.0% | HIGH |
| `screen_id` | Nullable(String) | 39.06% | 0.0% | 0.0% | HIGH |
| `module_id` | Nullable(String) | 39.06% | 0.0% | 0.0% | HIGH |
| `submodule_id` | Nullable(String) | 39.06% | 0.0% | 0.0% | HIGH |
| `raw_tweet` | Nullable(String) | 0.47% | 0.0% | 0.0% | LOW |
| `src_device` | Nullable(String) | 0.37% | 0.08% | 0.0% | LOW |
| `tweetid` | String | 0.0% | 0.02% | 0.0% | LOW |
| `username` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |
| `favourites` | Nullable(Int64) | 0.02% | 0.0% | 0.0% | LOW |
| `tweet` | Nullable(String) | 0.0% | 0.01% | 0.0% | LOW |
| `record_status` | Nullable(Int64) | 0.01% | 0.0% | 0.0% | LOW |

### `coe_analytics.analysis_user.weather_data_blockwise`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `pop` | Nullable(Float64) | 4.47% | 0.0% | 0.0% | LOW |
| `uvi` | Nullable(Float64) | 4.47% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.bill_consumption_data`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `tenant_no` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `datatype` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `record_status` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `first_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `last_day` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `reading_system` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `period` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `coe_analytics.pgsql.compliant_details_t`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `com_close_dt` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_phno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `emp_cont_no` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `grade_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `assigned_to` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `town_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `module_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `submodule_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `source_office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `screen_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `db_ip_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `zone` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ward` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rectified_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_history` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `area_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `to_be_rectified_on` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `action_taken` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `onhold_enddate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `onhold_startdate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `forwarded_on` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `reopen_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `invalid_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `reopen_count` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `inprogress_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cust_feedback` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `service_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `complainant_addr` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rejected_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `com_escalated_to` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `emp_user_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ward_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `reassigned_on` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `escalation_date_one` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `escalation_date_two` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `latitude` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `longitude` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `siteimageurl` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `sentiment` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `priority` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `feedbackwebcomments` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `office_id` | Nullable(String) | 99.43% | 0.0% | 0.0% | CRITICAL |
| `role_id` | Nullable(String) | 88.71% | 0.0% | 0.0% | CRITICAL |
| `record_status` | Nullable(Int64) | 88.71% | 0.0% | 0.0% | CRITICAL |
| `close_date` | Nullable(DateTime64(3)) | 22.0% | 0.0% | 0.0% | HIGH |
| `update_date` | Nullable(DateTime64(3)) | 17.24% | 0.0% | 0.0% | MEDIUM |
| `violated_date` | Nullable(DateTime64(3)) | 15.68% | 0.0% | 0.0% | MEDIUM |
| `com_mode` | Nullable(String) | 13.79% | 0.0% | 0.0% | MEDIUM |
| `com_name` | Nullable(String) | 1.9% | 0.0% | 0.0% | LOW |
| `meter_number` | Nullable(String) | 0.37% | 0.0% | 0.0% | LOW |
| `com_desc` | Nullable(String) | 0.28% | 0.0% | 0.0% | LOW |
| `section_name` | Nullable(String) | 0.08% | 0.0% | 0.0% | LOW |
| `division_name` | Nullable(String) | 0.08% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.disconnection_details`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `dno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `dno_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `record_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `create_date` | Nullable(Date) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(Date) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `db_ip_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `source_office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `screen_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `module_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `submodule_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `arr_due` | Nullable(Float64) | 3.91% | 0.0% | 0.0% | LOW |
| `mobile_num` | Nullable(Float64) | 2.78% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.dtr`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `glat` | Nullable(String) | 5.44% | 0.0% | 0.0% | MEDIUM |
| `glong` | Nullable(String) | 5.44% | 0.0% | 0.0% | MEDIUM |

### `coe_analytics.pgsql.dtr_asset_data`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `asset_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `function` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `asset_current_value` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `asset_depreciation_value` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `salvage_value` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `serial_number` | Nullable(String) | 23.59% | 0.0% | 0.0% | HIGH |
| `primary_nominal_current` | Nullable(Float64) | 0.16% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.dtr_failure_details`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `sap_work_order` | Nullable(String) | 46.67% | 0.0% | 0.0% | HIGH |
| `actual_repair_cost` | Nullable(String) | 46.67% | 0.0% | 0.0% | HIGH |
| `failure_reason` | Nullable(String) | 18.67% | 0.0% | 0.0% | MEDIUM |
| `description` | Nullable(String) | 6.67% | 0.0% | 0.0% | MEDIUM |
| `rectification_date` | Nullable(String) | 0.67% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.energy_audit`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `atc_loss` | Nullable(Float64) | 2.29% | 0.0% | 0.0% | LOW |
| `billed_units` | Nullable(Float64) | 0.03% | 0.0% | 2.18% | LOW |

### `coe_analytics.pgsql.fct_meter_events`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `domain_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `premise_cat` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `export_energy` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `export_meters_cnt` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `model` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `coe_analytics.pgsql.fdr_dtr_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `smart_mtr_flag` | Nullable(String) | 95.79% | 0.0% | 0.0% | CRITICAL |
| `dtr_slno` | Nullable(String) | 13.06% | 0.0% | 0.0% | MEDIUM |
| `dtr_make` | Nullable(String) | 2.49% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.feeder_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mf` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `coe_analytics.pgsql.meter_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `meter_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_phase_count` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `relay_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `connection_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `billingholdstatus` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rated_power` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `powerstatus` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `loadstatus` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `apparent_power` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `active_power` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_active_energy_import` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_apparent_energy_import` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_active_energy_export` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_apparent_energy_export` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_reactive_energy_import` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cumulative_reactive_energy_export` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `total_volume` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `total_reverse_volume` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `key_date_flow_rate` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `battery_days_remaining` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `water_temperature` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_temperature` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flow_value` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flow_rate` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `battery_capacity` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_reading_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `water_quality` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read_channel` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read_unit` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read_timestamp` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `interval_voltage` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `network_node_supplied_energy` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `maximum_demand` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `pressure_noise_node_point` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `key_volume` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_addressgeneral1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `effective_from` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `effective_to` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `remove_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `read_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_guaranteed_life` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ct_pt_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `usagepoint_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `billing_hold_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `power_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `load_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `network_compatability` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_events` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `faulty_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `final_read_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `number_of_dails` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `register_reads` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `seal_information` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `logged_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `completed_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `field_visit_required` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `replacement_required` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_guarnteed_life` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `device_function_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mac` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `material_notes` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_systemtype` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_read_interval` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `current_b_phase` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `start_read` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `start_read_unit` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `end_read` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `end_read_unit` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `imei_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `icc_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `imsi_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ipaddress` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `sim_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `support_internet` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `support_sms` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `dimension` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `network_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `signal_strength` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `radio` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `userid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `current_rating` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_device_function_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_frequency_rating` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `lan` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `lot_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `manufacturing_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mfg_serial_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_phase_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_relays` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_retired_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `sub_division` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_subtype1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `virtual_indicator` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `web` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `wire_count` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_with_in_town_limits` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_region` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_assetstatus_changedate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_assetstatus_changereason` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_manufacturer_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `feeder_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `substation_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `pole_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `db_ip_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `source_office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `screen_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `module_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `submodule_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `svc_pt_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_communication_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ctpt_ratio` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `hesstatus` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `hes_is_deleted` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `term_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `customer_serial_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `m_terminal_fee_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_standard_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_network_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_comm_technology` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_sku` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_sub_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_firmware_version` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_active` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_shadow_svc_pt_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rel_type` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `device_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `eff_start_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `eff_end_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meterguaranteedlife` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `contratorcode` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `feederid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `substationid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_status_cd` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `electric_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `electronic_id` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `coll_scheme_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `descrb` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_warranty_life` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_deleted` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_category` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_model` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `parent_serial_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `seg_cfg_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `customer_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `el_subtype` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `refresh_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `udc_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mdm_meter_serial_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meter_size` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `position_notes` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `location_notes` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `battery_installation_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `office_id` | Nullable(String) | 95.71% | 0.0% | 0.0% | CRITICAL |
| `dtr_structure_code` | Nullable(String) | 8.22% | 0.0% | 0.0% | MEDIUM |
| `meter_latitude` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `meter_longitude` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `sim_no` | Nullable(String) | 1.57% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.nsc_compliant_details_t`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `sanction_date` | Nullable(Date) | 26.4% | 0.0% | 0.0% | HIGH |
| `scno` | Nullable(String) | 26.4% | 0.0% | 0.0% | HIGH |
| `release_date` | Nullable(Date) | 26.4% | 0.0% | 0.0% | HIGH |
| `mtr_number` | Nullable(String) | 26.2% | 0.0% | 0.0% | HIGH |
| `update_date` | Nullable(DateTime64(3)) | 0.82% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.office_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `erooffice_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `responsibleperson_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `door_no` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `area` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `street` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `city` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `phone2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `phone3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `email` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_networked` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ea_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `paacode` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `district_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `loc_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `tam_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `testdivision_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `golive_date` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `golive_flag` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `project_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `club_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `building_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `wing_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `group_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `customer_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `profit_center` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `timezone_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `timezone_offset` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `phone1` | Nullable(String) | 99.11% | 0.0% | 0.0% | CRITICAL |
| `fax` | Nullable(String) | 99.11% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 97.16% | 0.0% | 0.0% | CRITICAL |
| `ucode` | Nullable(String) | 96.22% | 0.0% | 0.0% | CRITICAL |
| `latitude` | Nullable(String) | 83.94% | 0.0% | 0.0% | CRITICAL |
| `longitude` | Nullable(String) | 83.94% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 82.0% | 0.0% | 0.0% | CRITICAL |
| `ward_name` | Nullable(String) | 21.45% | 0.0% | 0.0% | HIGH |
| `zone_name` | Nullable(String) | 21.45% | 0.0% | 0.0% | HIGH |
| `timing_frhr` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |
| `timing_frmi` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |
| `timing_tohr` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |
| `timing_tomi` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |
| `authentication_number` | Nullable(Float64) | 2.84% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.service_request`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `channel_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `record_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `create_date` | Nullable(Date) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(Date) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `created_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `db_ip_address` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `source_office_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `screen_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `module_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `submodule_id` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `request_reason_cd` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.twitter`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `alert` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `flag1` | Nullable(String) | 99.63% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 99.03% | 0.0% | 0.0% | CRITICAL |
| `createdate` | Nullable(DateTime64(3)) | 73.63% | 0.0% | 0.0% | CRITICAL |
| `location` | Nullable(String) | 50.25% | 16.44% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime64(3)) | 52.47% | 0.0% | 0.0% | CRITICAL |
| `query` | Nullable(String) | 50.21% | 0.0% | 0.0% | CRITICAL |
| `id` | Nullable(String) | 49.97% | 0.0% | 0.0% | HIGH |
| `create_date` | Nullable(DateTime64(3)) | 49.97% | 0.0% | 0.0% | HIGH |
| `created_by` | Nullable(String) | 49.97% | 0.0% | 0.0% | HIGH |
| `db_ip_address` | Nullable(String) | 49.97% | 0.0% | 0.0% | HIGH |
| `source_office_id` | Nullable(String) | 49.97% | 0.0% | 0.0% | HIGH |
| `screen_id` | Nullable(String) | 49.97% | 0.0% | 0.0% | HIGH |
| `module_id` | Nullable(String) | 49.97% | 0.0% | 0.0% | HIGH |
| `submodule_id` | Nullable(String) | 49.97% | 0.0% | 0.0% | HIGH |
| `src_device` | Nullable(String) | 18.54% | 0.06% | 0.0% | MEDIUM |
| `tweetid` | Nullable(String) | 18.25% | 0.0% | 0.0% | MEDIUM |
| `username` | Nullable(String) | 18.25% | 0.0% | 0.0% | MEDIUM |
| `favourites` | Nullable(Int64) | 18.25% | 0.0% | 0.0% | MEDIUM |
| `record_status` | Nullable(Int64) | 18.19% | 0.0% | 0.0% | MEDIUM |
| `raw_tweet` | Nullable(String) | 0.43% | 0.0% | 0.0% | LOW |
| `tweet` | Nullable(String) | 0.08% | 0.01% | 0.0% | LOW |
| `score` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |
| `sentiment` | Nullable(String) | 0.06% | 0.0% | 0.0% | LOW |
| `date` | Nullable(DateTime64(3)) | 0.06% | 0.0% | 0.0% | LOW |
| `followers` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |
| `retweets` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |
| `search_string` | Nullable(String) | 0.06% | 0.0% | 0.0% | LOW |

### `coe_analytics.pgsql.weather_data_blockwise`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `pop` | Nullable(Float64) | 13.76% | 0.0% | 0.0% | MEDIUM |
| `uvi` | Nullable(Float64) | 13.76% | 0.0% | 0.0% | MEDIUM |

### `coe_analytics.twitter`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `raw_tweet` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `query` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `location` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `updated_by` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `update_date` | Nullable(DateTime) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `flag2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `check_condition` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `alert` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `default.oracle.dtr_remarks_entries_new`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `REMARKS` | String | 0.0% | 99.7% | 0.0% | CRITICAL |
| `UPDATED_BY` | String | 0.0% | 99.7% | 0.0% | CRITICAL |
| `DTR_ID` | String | 0.0% | 0.01% | 0.0% | LOW |

### `default.oracle.dtr_remarks_entries_old_01`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `REMARKS` | String | 0.0% | 99.7% | 0.0% | CRITICAL |
| `UPDATED_BY` | String | 0.0% | 99.7% | 0.0% | CRITICAL |
| `DTR_ID` | String | 0.0% | 0.01% | 0.0% | LOW |

### `epdatabank.oracle.activity_status_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 97.19% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 97.19% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 96.63% | 0.0% | 0.0% | CRITICAL |
| `MONTH` | Nullable(Int64) | 96.07% | 0.0% | 0.0% | CRITICAL |
| `YEAR` | Nullable(Int64) | 96.07% | 0.0% | 0.0% | CRITICAL |
| `DB_IP_ADDRESS` | Nullable(String) | 96.07% | 0.0% | 0.0% | CRITICAL |
| `ORDERBY` | Nullable(Float64) | 95.51% | 0.0% | 0.0% | CRITICAL |
| `CHECK_CONDITION` | Nullable(String) | 86.52% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 74.16% | 0.0% | 0.0% | CRITICAL |
| `ROLE` | Nullable(String) | 71.35% | 0.0% | 0.0% | CRITICAL |
| `GSWS_STATUS` | Nullable(Int64) | 42.7% | 0.0% | 0.0% | HIGH |

### `epdatabank.oracle.agl_free_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `TERMCOVER_NUM` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_ADDRESS_4` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TARGET_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LEADER_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `POINTS_MAINTAINED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AREACODE_SCNO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CONS_REGNUM_TEMP` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CENTER_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MAC_ADDRESS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SYS_IP_ADDS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SC_ST_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `NET_METERING` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AADHAAR_TENANT` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SOLAR_INS_CAP` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SOLAR_INS_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SC_ST_OLD` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SCHEME_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SM_DATA_SENT_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `VIRTUAL_NETMTR` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SOLAR_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SOLAR_SURNAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TOD_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `EFFECT_DATE` | Nullable(DateTime64(3)) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `DISHONORE_FLAG` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `DDO_CODE` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `LGD_CODE` | Nullable(Int64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `VENDOR_CODE` | Nullable(Int64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `GISFLAG` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `PREMISES_BUILD_ID` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `PREMISES_DATE` | Nullable(DateTime64(3)) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 99.95% | 0.0% | 0.0% | CRITICAL |
| `SCST_LTRDT` | Nullable(DateTime64(3)) | 99.92% | 0.0% | 0.0% | CRITICAL |
| `MEESEVA_CERT_NO` | Nullable(String) | 99.91% | 0.0% | 0.0% | CRITICAL |
| `MAN_FLAG` | Nullable(String) | 99.88% | 0.0% | 0.0% | CRITICAL |
| `LETTER_DATE` | Nullable(DateTime64(3)) | 99.77% | 0.0% | 0.0% | CRITICAL |
| `BMSTMP_ID` | Nullable(String) | 99.49% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 99.45% | 0.0% | 0.0% | CRITICAL |
| `SUBSTATION_NUM` | Nullable(String) | 97.05% | 0.0% | 0.0% | CRITICAL |
| `ECS_FLAG` | Nullable(String) | 97.05% | 0.0% | 0.0% | CRITICAL |
| `RNC_EXEMPTED` | Nullable(String) | 97.05% | 0.0% | 0.0% | CRITICAL |
| `RMD` | Nullable(String) | 97.04% | 0.0% | 0.0% | CRITICAL |
| `COLONY_NAME` | Nullable(String) | 96.98% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_ADDRESS_2` | Nullable(String) | 96.9% | 0.0% | 0.0% | CRITICAL |
| `AADHAAR_OWNER` | Nullable(Int64) | 96.86% | 0.0% | 0.0% | CRITICAL |
| `COMPLAINT_NO` | Nullable(String) | 96.7% | 0.0% | 0.0% | CRITICAL |
| `RATION_NO` | Nullable(String) | 95.97% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 94.25% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_ADDRESS_1` | Nullable(String) | 93.51% | 0.0% | 0.0% | CRITICAL |
| `LETTER_NO` | Nullable(String) | 93.09% | 0.0% | 0.0% | CRITICAL |
| `PANCHAYAT_CODE` | Nullable(String) | 92.91% | 0.0% | 0.0% | CRITICAL |
| `PHXBILL` | Nullable(String) | 92.13% | 0.0% | 0.0% | CRITICAL |
| `AGLOLD_SCNO` | Nullable(String) | 91.58% | 0.0% | 0.0% | CRITICAL |
| `AAO_APPROVE_DT` | Nullable(DateTime64(3)) | 90.78% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 87.63% | 0.0% | 0.0% | CRITICAL |
| `SM_MTR` | Nullable(String) | 87.46% | 0.0% | 0.0% | CRITICAL |
| `PANCHAYATH_NAME` | Nullable(String) | 87.19% | 0.0% | 0.0% | CRITICAL |
| `TRANS_LOCATION` | Nullable(String) | 86.96% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 84.24% | 0.0% | 0.0% | CRITICAL |
| `OUT_TURN_CONSUMER` | Nullable(String) | 83.75% | 0.0% | 0.0% | CRITICAL |
| `ABOVE_1000BIRDS` | Nullable(String) | 83.75% | 0.0% | 0.0% | CRITICAL |
| `NEWCONN_ID` | Nullable(String) | 83.68% | 0.0% | 0.0% | CRITICAL |
| `ASSEMBLY_CONSTENCY` | Nullable(String) | 82.63% | 0.0% | 0.0% | CRITICAL |
| `EMAIL` | Nullable(String) | 79.97% | 0.0% | 0.0% | CRITICAL |
| `MANDAL_NAME` | Nullable(String) | 77.98% | 0.0% | 0.0% | CRITICAL |
| `PANNUM` | Nullable(String) | 77.42% | 0.0% | 0.0% | CRITICAL |
| `RETURN_MONTH` | Nullable(String) | 76.6% | 0.0% | 0.0% | CRITICAL |
| `DEMAND_EXEMPTION` | Nullable(String) | 74.84% | 0.0% | 0.0% | CRITICAL |
| `APPROVED_BY` | Nullable(String) | 72.81% | 0.0% | 0.0% | CRITICAL |
| `PREMISES` | Nullable(String) | 65.82% | 0.0% | 0.0% | CRITICAL |
| `CHANGE_MADE` | Nullable(String) | 60.65% | 0.0% | 0.0% | CRITICAL |
| `SUBMODULE_ID` | Nullable(String) | 57.75% | 0.0% | 0.0% | CRITICAL |
| `MODULE_ID` | Nullable(String) | 57.36% | 0.0% | 0.0% | CRITICAL |
| `REGISTRATION_NUMBER` | Nullable(String) | 55.96% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 54.93% | 0.0% | 0.0% | CRITICAL |
| `POL_NUM` | Nullable(String) | 50.79% | 0.0% | 0.0% | CRITICAL |
| `TRANS_SER_NUM` | Nullable(String) | 49.93% | 0.0% | 0.0% | HIGH |
| `SOCIAL_STATUS_ID` | Nullable(String) | 49.61% | 0.0% | 0.0% | HIGH |
| `ADDRESS_3` | Nullable(String) | 45.06% | 0.0% | 0.0% | HIGH |
| `AADHAR_UPDATED` | Nullable(String) | 44.31% | 0.0% | 0.0% | HIGH |
| `PHONE` | Nullable(String) | 43.16% | 0.0% | 0.0% | HIGH |
| `ADDRESS_4` | Nullable(String) | 39.03% | 1.97% | 0.0% | HIGH |
| `AADHAR_TYPE` | Nullable(String) | 38.34% | 0.0% | 0.0% | HIGH |
| `SCREEN_ID` | Nullable(String) | 35.12% | 0.0% | 0.0% | HIGH |
| `NO_OF_POINTS` | Nullable(String) | 34.68% | 0.0% | 0.0% | HIGH |
| `ADDRESS_2` | Nullable(String) | 33.46% | 0.0% | 0.0% | HIGH |
| `FRACTION_CONN_LOAD` | Nullable(Float64) | 32.82% | 0.0% | 0.0% | HIGH |
| `FRACTION_CONT_LOAD` | Nullable(Float64) | 32.82% | 0.0% | 0.0% | HIGH |
| `FRACTION_CONN_LOAD1` | Nullable(Float64) | 32.82% | 0.0% | 0.0% | HIGH |
| `FRACTION_CONT_LOAD1` | Nullable(Float64) | 32.82% | 0.0% | 0.0% | HIGH |
| `AADHAR_SEEDED_NAME` | Nullable(String) | 31.96% | 0.0% | 0.0% | HIGH |
| `ADDRESS_1` | Nullable(String) | 31.88% | 0.0% | 0.0% | HIGH |
| `SPECIFIED_KV` | Nullable(Int64) | 31.03% | 0.0% | 0.0% | HIGH |
| `ACTUAL_KV` | Nullable(Int64) | 31.03% | 0.0% | 0.0% | HIGH |
| `LFLOAD` | Nullable(Float64) | 30.92% | 0.0% | 0.0% | HIGH |
| `SUPPORT` | Nullable(String) | 30.06% | 0.0% | 0.0% | HIGH |
| `SOURCE_OFFICE_ID` | Nullable(String) | 27.55% | 0.0% | 0.0% | HIGH |
| `REBATE` | Nullable(String) | 26.29% | 0.0% | 0.0% | HIGH |
| `PRV_FY_CON` | Nullable(Int64) | 25.96% | 0.0% | 0.0% | HIGH |
| `CMD` | Nullable(Float64) | 25.76% | 0.0% | 0.0% | HIGH |
| `UKSCNO_OLD` | Nullable(String) | 24.37% | 0.0% | 0.0% | HIGH |
| `TERMCOVER_IMP` | Nullable(String) | 23.36% | 0.0% | 0.0% | HIGH |
| `F_H_P_NAME` | Nullable(String) | 20.65% | 0.0% | 0.0% | HIGH |
| `CAPACITOR_AVAIL` | Nullable(String) | 18.37% | 0.0% | 0.0% | MEDIUM |
| `DWELLINGS` | Nullable(Int64) | 14.52% | 0.0% | 0.0% | MEDIUM |
| `CAT_1516` | Nullable(String) | 10.76% | 0.0% | 0.0% | MEDIUM |
| `PINCODE` | Nullable(Int64) | 10.5% | 0.0% | 0.0% | MEDIUM |
| `UPDATED_BY` | Nullable(String) | 4.98% | 0.0% | 0.0% | LOW |
| `CL_SOLAR` | Nullable(Float64) | 2.8% | 0.0% | 0.0% | LOW |
| `MOBILE_NUM` | Nullable(String) | 2.16% | 0.0% | 0.0% | LOW |
| `AGL_DBT` | Nullable(String) | 1.46% | 0.0% | 0.0% | LOW |
| `VALID_AADHAAR` | Nullable(String) | 0.81% | 0.0% | 0.0% | LOW |
| `SURNAME` | Nullable(String) | 0.75% | 0.0% | 0.0% | LOW |
| `ERO_CODE` | Nullable(String) | 0.29% | 0.0% | 0.0% | LOW |
| `ALTERNATE_ADDRESS_3` | Nullable(String) | 0.27% | 0.0% | 0.0% | LOW |
| `UKSCNO` | Nullable(String) | 0.27% | 0.0% | 0.0% | LOW |
| `GOVT_CODE` | Nullable(String) | 0.21% | 0.0% | 0.0% | LOW |
| `AADHAR_NO` | Nullable(String) | 0.16% | 0.0% | 0.0% | LOW |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 0.09% | 0.0% | 0.0% | LOW |
| `FEEDER_NUM` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.amisp_sm_requests`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `INST_DT` | Nullable(DateTime64(3)) | 3.78% | 0.0% | 0.0% | LOW |
| `DIFF` | Nullable(Float64) | 3.78% | 0.0% | 0.0% | LOW |
| `SCNO` | Nullable(String) | 0.83% | 0.0% | 0.0% | LOW |
| `MTR_TYPE` | Nullable(String) | 0.49% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.cm_complaint`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `REMARKS_AF` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DOC_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CLEARED_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SS_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DISCOM_COMP_NO_AF` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DISCOM_AUTHORITY_AF` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REASON` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REFERENCE_NO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_FAIL_DT_TIME` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `STRUCTURE_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `G_LAT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `G_LONG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AREA_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `POLE_NUM_TEMP` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ACT_COMPL_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CLIENT_SENT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CLIENT_SENT_CLS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CLIENT_SENT_INV` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SECONDARY_EMAIL_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `EPRJ_INT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHANNEL_SRC` | Nullable(String) | 99.9% | 0.0% | 0.0% | CRITICAL |
| `EMAIL_ID` | Nullable(String) | 99.79% | 0.0% | 0.0% | CRITICAL |
| `MOD_REMARKS` | Nullable(String) | 99.75% | 0.0% | 0.0% | CRITICAL |
| `PREV_COMPLAINT_DETAILS` | Nullable(String) | 99.74% | 0.0% | 0.0% | CRITICAL |
| `HTSCNO` | Nullable(String) | 99.74% | 0.0% | 0.0% | CRITICAL |
| `ASSIGNED_TO` | Nullable(String) | 99.74% | 0.0% | 0.0% | CRITICAL |
| `ASSIGNED_DATE` | Nullable(DateTime64(3)) | 99.74% | 0.0% | 0.0% | CRITICAL |
| `PULL_BACK` | Nullable(DateTime64(3)) | 99.74% | 0.0% | 0.0% | CRITICAL |
| `MODIFIED_DT` | Nullable(DateTime64(3)) | 99.67% | 0.0% | 0.0% | CRITICAL |
| `MODIFIED_FLAG` | Nullable(String) | 99.67% | 0.0% | 0.0% | CRITICAL |
| `MODIFIED_BY` | Nullable(String) | 99.67% | 0.0% | 0.0% | CRITICAL |
| `CLIENT_SENT_REOPEN` | Nullable(String) | 99.44% | 0.0% | 0.0% | CRITICAL |
| `PREV_COMPLAINT_SUB_TYPE` | Nullable(String) | 97.32% | 0.0% | 0.0% | CRITICAL |
| `PREV_COMPLAINT_TYPE` | Nullable(String) | 97.26% | 0.0% | 0.0% | CRITICAL |
| `MANDAL` | Nullable(String) | 96.48% | 0.0% | 0.0% | CRITICAL |
| `HABITATION` | Nullable(String) | 96.48% | 0.0% | 0.0% | CRITICAL |
| `VILLAGE` | Nullable(String) | 96.48% | 0.0% | 0.0% | CRITICAL |
| `CLIENT_SENT_COM` | Nullable(String) | 94.44% | 0.0% | 0.0% | CRITICAL |
| `FEEDBACK` | Nullable(String) | 92.03% | 0.0% | 0.0% | CRITICAL |
| `LANDMARK` | Nullable(String) | 91.9% | 0.0% | 0.0% | CRITICAL |
| `ALT_PHONE_2` | Nullable(String) | 89.11% | 0.0% | 0.0% | CRITICAL |
| `BRT_DT` | Nullable(DateTime64(3)) | 88.61% | 0.0% | 0.0% | CRITICAL |
| `SESSIONID` | Nullable(String) | 88.51% | 0.0% | 0.0% | CRITICAL |
| `LANDMARKS` | Nullable(String) | 86.68% | 0.0% | 0.0% | CRITICAL |
| `SEC_CODE` | Nullable(String) | 85.72% | 0.0% | 0.0% | CRITICAL |
| `ESC2_DT` | Nullable(DateTime64(3)) | 84.58% | 0.0% | 0.0% | CRITICAL |
| `ESC1_DT` | Nullable(DateTime64(3)) | 77.39% | 0.0% | 0.0% | CRITICAL |
| `FEEDBACK_TIME` | Nullable(DateTime64(3)) | 72.5% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 48.08% | 0.0% | 0.0% | HIGH |
| `EMP_REF_NUM1` | Nullable(String) | 43.51% | 0.0% | 0.0% | HIGH |
| `DISPATCHED_BY` | Nullable(String) | 39.1% | 0.0% | 0.0% | HIGH |
| `CALL_ID` | Nullable(String) | 26.39% | 0.0% | 0.0% | HIGH |
| `CALLER_NAME` | Nullable(String) | 25.77% | 0.0% | 0.0% | HIGH |
| `CREATED_DT` | Nullable(DateTime64(3)) | 25.77% | 0.0% | 0.0% | HIGH |
| `COMPLAINT_DETAILS` | Nullable(String) | 23.4% | 0.0% | 0.0% | HIGH |
| `EMP_DESG1` | Nullable(String) | 15.91% | 0.0% | 0.0% | MEDIUM |
| `EMP_NAME` | Nullable(String) | 15.89% | 0.0% | 0.0% | MEDIUM |
| `LANGUAGE_CD` | Nullable(String) | 14.9% | 0.0% | 0.0% | MEDIUM |
| `POLE_NUM` | Nullable(String) | 14.68% | 0.0% | 0.0% | MEDIUM |
| `RECORD_STATUS` | Nullable(String) | 11.49% | 0.0% | 0.0% | MEDIUM |
| `ADDRESS_NEW` | Nullable(String) | 10.07% | 0.0% | 0.0% | MEDIUM |
| `PHONE` | Nullable(String) | 6.49% | 0.0% | 0.0% | MEDIUM |
| `DTR_LOCATION` | Nullable(String) | 6.38% | 0.0% | 0.0% | MEDIUM |
| `FEEDER_CODE` | Nullable(String) | 4.78% | 0.0% | 0.0% | LOW |
| `FEEDER_NAME` | Nullable(String) | 4.56% | 0.0% | 0.0% | LOW |
| `UKSCNO` | Nullable(String) | 3.68% | 0.0% | 0.0% | LOW |
| `DISPATCH_DT` | Nullable(DateTime64(3)) | 3.61% | 0.0% | 0.0% | LOW |
| `DISPATCHED_FLAG` | Nullable(String) | 3.61% | 0.0% | 0.0% | LOW |
| `SCNO` | Nullable(String) | 3.52% | 0.0% | 0.0% | LOW |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 1.75% | 0.0% | 0.0% | LOW |
| `CLOSED_BY` | Nullable(String) | 0.51% | 0.0% | 0.0% | LOW |
| `ALT_PHONE_1` | Nullable(String) | 0.38% | 0.0% | 0.0% | LOW |
| `COMPLAINANT_NAME` | Nullable(String) | 0.08% | 0.0% | 0.0% | LOW |
| `COMPLETED_BY` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `FEEDBACK_REMARKS` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.cmtarea_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `TARGET_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AREAORDSTRCODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MAC_ADDRESS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LV_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `BILLING_GRP` | Nullable(String) | 99.92% | 0.0% | 0.0% | CRITICAL |
| `SYS_IP_ADDS` | Nullable(String) | 99.75% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 97.7% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 97.54% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 91.81% | 0.0% | 0.0% | CRITICAL |
| `UKCODE` | Nullable(String) | 79.45% | 0.0% | 0.0% | CRITICAL |
| `MANDAL_CODE` | Nullable(String) | 60.88% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 57.28% | 0.0% | 0.0% | CRITICAL |
| `REPORTING_TO` | Nullable(String) | 56.52% | 0.0% | 0.0% | CRITICAL |
| `SUBMODULE_ID` | Nullable(String) | 51.19% | 0.0% | 0.0% | CRITICAL |
| `SOURCE_OFFICE_ID` | Nullable(String) | 44.61% | 0.0% | 0.0% | HIGH |
| `MODULE_ID` | Nullable(String) | 38.12% | 0.0% | 0.0% | HIGH |
| `SCREEN_ID` | Nullable(String) | 35.92% | 0.0% | 0.0% | HIGH |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 27.1% | 0.0% | 0.0% | HIGH |
| `DB_IP_ADDRESS` | Nullable(String) | 10.78% | 0.0% | 0.0% | MEDIUM |
| `MONTH` | Nullable(Int64) | 10.65% | 0.0% | 0.0% | MEDIUM |
| `YEAR` | Nullable(Int64) | 10.65% | 0.0% | 0.0% | MEDIUM |
| `CHECK_CONDITION` | Nullable(String) | 10.61% | 0.0% | 0.0% | MEDIUM |
| `FLAG1` | Nullable(String) | 6.47% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.cmtcategory_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `MIN_LIMIT` | Nullable(Int64) | 94.52% | 0.0% | 0.0% | CRITICAL |
| `MAX_LIMIT` | Nullable(Int64) | 94.52% | 0.0% | 0.0% | CRITICAL |
| `CMD_LIMIT` | Nullable(Int64) | 91.1% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 84.93% | 0.0% | 0.0% | CRITICAL |
| `SPH_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% | CRITICAL |
| `TPH_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% | CRITICAL |
| `LTTVR_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% | CRITICAL |
| `HTTVR_MIN_MAX` | Nullable(String) | 84.25% | 0.0% | 0.0% | CRITICAL |
| `NP_CAT_NAME` | Nullable(String) | 81.51% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 75.34% | 0.0% | 0.0% | CRITICAL |
| `REGISTRATION_FEE` | Nullable(String) | 75.34% | 0.0% | 0.0% | CRITICAL |
| `OLD_CATID` | Nullable(String) | 74.66% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 73.97% | 0.0% | 0.0% | CRITICAL |
| `NA_FDR_TYPES` | Nullable(String) | 73.29% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 65.75% | 0.0% | 0.0% | CRITICAL |
| `SMART_METER` | Nullable(String) | 65.07% | 0.0% | 0.0% | CRITICAL |
| `SM_TYPE` | Nullable(String) | 65.07% | 0.0% | 0.0% | CRITICAL |
| `SM_STOCK` | Nullable(String) | 65.07% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 63.7% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 62.33% | 0.0% | 0.0% | CRITICAL |
| `CAT_DESC_FY_21_22` | Nullable(String) | 62.33% | 0.0% | 0.0% | CRITICAL |
| `SEASONAL_FLAG` | Nullable(String) | 54.79% | 0.0% | 0.0% | CRITICAL |
| `CHECK_CONDITION` | Nullable(String) | 53.42% | 0.0% | 0.0% | CRITICAL |
| `EFFECTIVE_DATE` | Nullable(DateTime64(3)) | 47.26% | 0.0% | 0.0% | HIGH |
| `NAME1` | Nullable(String) | 46.58% | 0.0% | 0.0% | HIGH |
| `SUBMODULE_ID` | Nullable(String) | 34.93% | 0.0% | 0.0% | HIGH |
| `SERVICE_LEVEL` | Nullable(Int64) | 34.93% | 0.0% | 0.0% | HIGH |
| `INSPECTION_DURATION` | Nullable(Int64) | 34.93% | 0.0% | 0.0% | HIGH |
| `TARGET_OFFICE_ID` | Nullable(String) | 32.88% | 0.0% | 0.0% | HIGH |
| `MODULE_ID` | Nullable(String) | 23.29% | 0.0% | 0.0% | HIGH |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 21.92% | 0.0% | 0.0% | HIGH |
| `SOURCE_OFFICE_ID` | Nullable(String) | 21.92% | 0.0% | 0.0% | HIGH |
| `SCREEN_ID` | Nullable(String) | 21.92% | 0.0% | 0.0% | HIGH |
| `HIERARCHY` | Nullable(Int64) | 21.92% | 0.0% | 0.0% | HIGH |
| `SCSUBCAT` | Nullable(Int64) | 14.38% | 0.0% | 0.0% | MEDIUM |
| `FLAG3` | Nullable(String) | 11.64% | 0.0% | 0.0% | MEDIUM |
| `SCDESC` | Nullable(String) | 10.96% | 0.0% | 0.0% | MEDIUM |
| `SCCAT` | Nullable(Int64) | 3.42% | 0.0% | 0.0% | LOW |
| `CAT_TYPE` | Nullable(String) | 3.42% | 0.0% | 0.0% | LOW |
| `CAT_CODE` | Nullable(String) | 2.74% | 0.0% | 0.0% | LOW |
| `DISP_STAT` | Nullable(Int64) | 0.68% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.cmtfeeder_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG2` | Nullable(String) | 86.22% | 0.0% | 0.0% | CRITICAL |
| `DB_IP_ADDRESS` | Nullable(String) | 78.14% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 64.08% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 58.19% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 27.76% | 0.0% | 0.0% | HIGH |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 26.01% | 0.0% | 0.0% | HIGH |
| `MONTH` | Nullable(String) | 26.01% | 0.0% | 0.0% | HIGH |
| `YEAR` | Nullable(String) | 26.01% | 0.0% | 0.0% | HIGH |
| `CREATED_BY` | Nullable(String) | 25.58% | 0.0% | 0.0% | HIGH |
| `FEEDER_TYPE` | Nullable(String) | 19.75% | 0.0% | 0.0% | MEDIUM |
| `SUB_STATION_NAME` | Nullable(String) | 17.22% | 0.0% | 0.0% | MEDIUM |
| `OFFICE_ID` | Nullable(String) | 17.06% | 0.0% | 0.0% | MEDIUM |
| `SEC_CODE` | Nullable(String) | 10.0% | 0.0% | 0.0% | MEDIUM |
| `FEEDER_NAME` | Nullable(String) | 0.05% | 0.0% | 0.0% | LOW |
| `FLAG4` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.cmtofficetype_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SOURCE_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TARGET_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ENTITY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IPADDRESS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 88.89% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 77.78% | 0.0% | 0.0% | CRITICAL |
| `SCREEN_ID` | Nullable(String) | 11.11% | 0.0% | 0.0% | MEDIUM |
| `FLAG1` | Nullable(String) | 11.11% | 0.0% | 0.0% | MEDIUM |
| `CHECK_CONDITION` | Nullable(String) | 11.11% | 0.0% | 0.0% | MEDIUM |
| `MODULE_ID` | Nullable(String) | 11.11% | 0.0% | 0.0% | MEDIUM |
| `SUBMODULE_ID` | Nullable(String) | 11.11% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.cmtuser_office_rel_t`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TARGET_OFFICE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SUBDIV` | Nullable(String) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `DIV` | Nullable(String) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 99.95% | 0.0% | 0.0% | CRITICAL |
| `MODULE_ID` | Nullable(String) | 97.56% | 0.0% | 0.0% | CRITICAL |
| `SUBMODULE_ID` | Nullable(String) | 97.56% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 96.31% | 0.0% | 0.0% | CRITICAL |
| `USERNAME` | Nullable(String) | 36.96% | 0.0% | 0.0% | HIGH |
| `SOURCE_OFFICE_ID` | Nullable(String) | 1.59% | 0.0% | 0.0% | LOW |
| `LOAD_TYPE` | Nullable(String) | 1.16% | 0.0% | 0.0% | LOW |
| `SCREEN_ID` | Nullable(String) | 0.68% | 0.0% | 0.0% | LOW |
| `CHECK_CONDITION` | Nullable(String) | 0.32% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.complaint_nature`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FORM_ID` | Nullable(String) | 90.61% | 0.0% | 0.0% | CRITICAL |
| `CODE` | Nullable(String) | 89.5% | 0.0% | 0.0% | CRITICAL |
| `AREA` | Nullable(String) | 72.93% | 0.0% | 0.0% | CRITICAL |
| `DB_IP_ADDRESS` | Nullable(String) | 66.3% | 0.0% | 0.0% | CRITICAL |
| `MONTH` | Nullable(String) | 66.3% | 0.0% | 0.0% | CRITICAL |
| `YEAR` | Nullable(String) | 66.3% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 48.62% | 0.0% | 0.0% | HIGH |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 38.67% | 0.0% | 0.0% | HIGH |
| `CHECK_CONDITION` | Nullable(String) | 31.49% | 0.0% | 0.0% | HIGH |
| `OTHERCATAMOUNT` | Nullable(Float64) | 29.83% | 0.0% | 70.17% | HIGH |
| `HTFLAG` | Nullable(String) | 29.83% | 0.0% | 0.0% | HIGH |
| `CAT1AMOUNT` | Nullable(Float64) | 28.73% | 0.0% | 71.27% | HIGH |
| `TYPE_D` | Nullable(String) | 28.73% | 0.0% | 0.0% | HIGH |
| `ESCALATION1` | Nullable(Float64) | 22.65% | 0.0% | 0.0% | HIGH |
| `ESCALATION2` | Nullable(Float64) | 22.65% | 0.0% | 0.0% | HIGH |
| `PENDINGBEYOND_AUTHORITY` | Nullable(String) | 18.23% | 0.0% | 0.0% | MEDIUM |
| `ESCALATION1_AUTHORITY` | Nullable(String) | 18.23% | 0.0% | 0.0% | MEDIUM |
| `ESCALATION2_AUTHORITY` | Nullable(String) | 18.23% | 0.0% | 0.0% | MEDIUM |
| `DURATION` | Nullable(Float64) | 17.13% | 0.0% | 0.0% | MEDIUM |
| `FLAG` | Nullable(Int64) | 14.92% | 0.0% | 0.0% | MEDIUM |
| `INSPECTION_DURATION` | Nullable(Float64) | 2.21% | 0.0% | 0.0% | LOW |
| `IS_APP_FEES_REQUIRED` | Nullable(String) | 2.21% | 0.0% | 0.0% | LOW |
| `IS_SC_REQUIRED` | Nullable(String) | 2.21% | 0.0% | 0.0% | LOW |
| `PAYMENT_REQUIRED` | Nullable(String) | 1.1% | 0.0% | 0.0% | LOW |
| `IS_ESTNUM_REQUIRED` | Nullable(String) | 1.1% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.complaint_type`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 93.75% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 81.25% | 0.0% | 0.0% | CRITICAL |
| `CHECK_CONDITION` | Nullable(String) | 81.25% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 75.0% | 0.0% | 0.0% | CRITICAL |
| `DB_IP_ADDRESS` | Nullable(String) | 18.75% | 0.0% | 0.0% | MEDIUM |
| `MONTH` | Nullable(String) | 18.75% | 0.0% | 0.0% | MEDIUM |
| `YEAR` | Nullable(String) | 18.75% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.dtr_asset_information`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `ASSET_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FUNCTION` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SECONDARY_NOMINAL_VOLTAGE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ASSET_DEPRECIATION_VALUE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SALVAGE_VALUE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SERIAL_NUMBER` | Nullable(String) | 23.63% | 0.0% | 0.0% | HIGH |

### `epdatabank.oracle.dtr_cat_scs_cl`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CAT1II_CL` | Nullable(Float64) | 95.33% | 0.0% | 0.0% | CRITICAL |
| `CATIV_CL` | Nullable(Float64) | 79.19% | 0.0% | 0.0% | CRITICAL |
| `CATII_CL` | Nullable(Float64) | 66.42% | 0.0% | 0.0% | CRITICAL |
| `CATV_CL` | Nullable(Float64) | 52.23% | 0.0% | 0.0% | CRITICAL |
| `CAT1_CL` | Nullable(Float64) | 48.02% | 0.0% | 0.0% | HIGH |

### `epdatabank.oracle.dtr_mapping_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DEDICATED_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SAP_EQUIPMENT_NO` | Nullable(String) | 99.76% | 0.01% | 0.0% | CRITICAL |
| `IP_ADDRESS` | Nullable(String) | 73.07% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 34.05% | 0.0% | 0.0% | HIGH |
| `SAP_STRUCTURE_CODE` | Nullable(String) | 7.17% | 0.0% | 0.0% | MEDIUM |
| `GLONG` | Nullable(String) | 5.75% | 0.0% | 0.0% | MEDIUM |
| `GLAT` | Nullable(String) | 5.75% | 0.0% | 0.0% | MEDIUM |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 0.37% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.dtr_remarks_entries`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `REMARKS` | String | 0.0% | 99.92% | 0.0% | CRITICAL |
| `UPDATED_BY` | String | 0.0% | 99.92% | 0.0% | CRITICAL |

### `epdatabank.oracle.dtr_remarks_entries_old`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `REMARKS` | Nullable(String) | 99.44% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 99.37% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 99.37% | 0.0% | 0.0% | CRITICAL |
| `DTR_ID` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.dtr_saidissaifi_daywise`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CREATED_DATE` | Nullable(DateTime64(3)) | 45.42% | 0.0% | 0.0% | HIGH |

### `epdatabank.oracle.eht_feeder_data`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `REMARKS` | Nullable(String) | 96.93% | 0.0% | 0.0% | CRITICAL |
| `PIDS` | Nullable(Float64) | 18.89% | 0.0% | 0.0% | MEDIUM |
| `TRANSCO_FEEDER_CODE` | Nullable(String) | 14.49% | 0.0% | 0.0% | MEDIUM |
| `TRANSCO_SSNAME` | Nullable(String) | 14.35% | 0.0% | 0.0% | MEDIUM |
| `CHARGED_DATE` | Nullable(String) | 14.2% | 0.0% | 0.0% | MEDIUM |
| `GLAT` | Nullable(Float64) | 9.52% | 0.0% | 0.0% | MEDIUM |
| `GLONG` | Nullable(Float64) | 9.52% | 0.0% | 0.0% | MEDIUM |
| `TRANSCO_FEEDERNAME` | Nullable(String) | 8.05% | 0.0% | 0.0% | MEDIUM |
| `TRANSCO_CODE` | Nullable(String) | 6.0% | 0.0% | 0.0% | MEDIUM |
| `FEEDER_NAME_33KV_OLD` | Nullable(String) | 4.25% | 0.0% | 0.0% | LOW |
| `RESPONSIBLE_DIV_ID` | Nullable(String) | 4.1% | 0.0% | 0.0% | LOW |
| `RECORD_STATUS` | Nullable(String) | 0.73% | 0.0% | 0.0% | LOW |
| `FEEDER_NAME_33KV` | Nullable(String) | 0.59% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.emrt_ptr_complaints`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `WORK_ORDER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RECT_DETAILS` | Nullable(String) | 91.01% | 0.0% | 0.0% | CRITICAL |
| `RECOMENDATIONS` | Nullable(String) | 90.79% | 0.0% | 0.0% | CRITICAL |
| `CONSUMABLES` | Nullable(String) | 90.79% | 0.0% | 0.0% | CRITICAL |
| `RECT_DT` | Nullable(String) | 90.13% | 0.0% | 0.0% | CRITICAL |
| `REG_INSP` | Nullable(String) | 1.1% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.emrt_ptr_history`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REPAIRED_AMT` | Nullable(String) | 98.02% | 0.0% | 0.0% | CRITICAL |
| `WO_NUM` | Nullable(String) | 98.02% | 0.0% | 0.0% | CRITICAL |
| `IS_PTR_REPAIRED` | Nullable(String) | 97.96% | 0.0% | 0.0% | CRITICAL |
| `PTR_REAPIRED_DATE` | Nullable(DateTime64(3)) | 97.96% | 0.0% | 0.0% | CRITICAL |
| `PTR_REPAIRED_BY` | Nullable(String) | 97.96% | 0.0% | 0.0% | CRITICAL |
| `IS_PTR_FAILED` | Nullable(String) | 97.72% | 0.0% | 0.0% | CRITICAL |
| `PTR_FAILED_DATE` | Nullable(DateTime64(3)) | 97.72% | 0.0% | 0.0% | CRITICAL |
| `HISTORY_DOC` | Nullable(String) | 97.68% | 0.0% | 0.0% | CRITICAL |
| `PTR_FROMSS` | Nullable(String) | 95.91% | 0.0% | 0.0% | CRITICAL |
| `PTR_TOSS` | Nullable(String) | 95.91% | 0.0% | 0.0% | CRITICAL |
| `PTR_HANDOVERDT` | Nullable(DateTime64(3)) | 95.91% | 0.0% | 0.0% | CRITICAL |
| `COMMSIONED_DT` | Nullable(DateTime64(3)) | 86.73% | 0.0% | 0.0% | CRITICAL |
| `COMMISSIONED_SS` | Nullable(String) | 86.73% | 0.0% | 0.0% | CRITICAL |
| `UPD_TYPE` | Nullable(String) | 2.33% | 0.0% | 0.0% | LOW |
| `PTR_CAPACITY` | Nullable(String) | 2.17% | 0.0% | 0.0% | LOW |
| `MAKERS_NO` | Nullable(String) | 0.13% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.epccb_oh`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `MANDAL_NAME` | Nullable(String) | 95.88% | 0.0% | 0.0% | CRITICAL |
| `MANDAL_ID` | Nullable(String) | 95.88% | 0.0% | 0.0% | CRITICAL |
| `DISTRICT_ID` | Nullable(Int64) | 0.29% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.fdr_dtr_energy`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `KVARH_LAG_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LAG_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RESET_COUNT` | Nullable(String) | 89.78% | 0.0% | 0.0% | CRITICAL |
| `UKSCNO` | Nullable(String) | 0.09% | 0.0% | 0.0% | LOW |
| `ASSET_TYPE` | Nullable(String) | 0.09% | 0.0% | 0.0% | LOW |
| `KVARH_LEAD_EXPORT` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.fdr_dtr_energy_tod`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `KVAH_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KWH_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LAG_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LAG_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LEAD_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LEAD_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RESET_COUNT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KW_MD_OCCTIME` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% | LOW |
| `KVA_MD_OCCTIME` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% | LOW |
| `BILLING_TIMESTAMP` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% | LOW |
| `MDM_TIMESTAMP` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% | LOW |
| `UKSCNO` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |
| `ASSET_TYPE` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.fdr_dtr_newcharge`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `WIRING_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `METER_ID` | Nullable(Float64) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `FLAG` | Nullable(String) | 99.89% | 0.0% | 0.0% | CRITICAL |
| `CABLE_SUPPLY` | Nullable(String) | 99.17% | 0.0% | 0.0% | CRITICAL |
| `EXTERNAL_PT_RATIO` | Nullable(String) | 91.82% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_PT_RATIO` | Nullable(String) | 91.76% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_SEAL1_PHOTO` | Nullable(String) | 89.17% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_SEAL2_PHOTO` | Nullable(String) | 89.17% | 0.0% | 0.0% | CRITICAL |
| `MODEM_MAKE` | Nullable(String) | 80.18% | 0.0% | 0.0% | CRITICAL |
| `MODEM_NUMBER` | Nullable(String) | 79.52% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_KVAH_PHOTO` | Nullable(String) | 66.49% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_KWH_PHOTO` | Nullable(String) | 66.31% | 0.0% | 0.0% | CRITICAL |
| `EXISTING_MTR_MF` | Nullable(String) | 65.14% | 0.0% | 0.0% | CRITICAL |
| `EXISTING_MTR_MAKE` | Nullable(String) | 59.13% | 0.0% | 0.0% | CRITICAL |
| `EXISTING_MTR_MSN` | Nullable(String) | 58.39% | 0.0% | 0.0% | CRITICAL |
| `EXISTING_MTR_REMARK` | Nullable(String) | 58.34% | 0.01% | 0.0% | CRITICAL |
| `EXISTING_MTR_STATUS` | Nullable(String) | 58.28% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_METERING_UNIT_PHOTO` | Nullable(String) | 57.89% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_SEAL1_PHOTO` | Nullable(String) | 57.89% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_SEAL2_PHOTO` | Nullable(String) | 57.89% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_MSN_PHOTO` | Nullable(String) | 57.88% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_REMARKS` | Nullable(String) | 50.41% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_STATUS` | Nullable(String) | 47.33% | 0.0% | 0.0% | HIGH |
| `CHK_MEASURE_BY` | Nullable(String) | 47.33% | 0.0% | 0.0% | HIGH |
| `CHK_MEASURE_DT` | Nullable(DateTime64(3)) | 47.33% | 0.0% | 0.0% | HIGH |
| `REJECTED_BY` | Nullable(String) | 44.97% | 0.0% | 0.0% | HIGH |
| `APR_STATUS` | Nullable(String) | 44.68% | 0.0% | 0.0% | HIGH |
| `REJECT_REASON` | Nullable(String) | 44.68% | 0.0% | 0.0% | HIGH |
| `REJECT_DATE` | Nullable(DateTime64(3)) | 44.68% | 0.0% | 0.0% | HIGH |
| `AESL_SENT` | Nullable(String) | 44.68% | 0.0% | 0.0% | HIGH |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 44.68% | 0.0% | 0.0% | HIGH |
| `INSTALLER_ID` | Nullable(String) | 37.48% | 0.0% | 0.0% | HIGH |
| `CABLE_TYPE` | Nullable(String) | 29.06% | 0.0% | 0.0% | HIGH |
| `CABLE_LENGTH_MTS` | Nullable(String) | 17.7% | 0.0% | 0.0% | MEDIUM |
| `IS_SUNDRIES_USED` | Nullable(String) | 11.37% | 0.0% | 0.0% | MEDIUM |
| `DTR_ID` | Nullable(String) | 8.24% | 0.0% | 0.0% | MEDIUM |
| `DTR_MASTER_ID` | Nullable(String) | 8.24% | 0.0% | 0.0% | MEDIUM |
| `EXTERNAL_CT_RATIO` | Nullable(String) | 0.37% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.fdr_dtr_newcharge_raw`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `OLD_MTR_KWH_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_KVAH_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_MSN_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_METERING_UNIT_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_SEAL1_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_SEAL2_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_KWH_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_KVAH_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_MSN_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_SEAL1_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_SEAL2_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WIRING_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `METER_ID` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `INST_LOGINID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `EXTERNAL_PT_RATIO` | Nullable(String) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `NEW_MTR_PT_RATIO` | Nullable(String) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_BY` | Nullable(String) | 98.08% | 0.0% | 0.0% | CRITICAL |
| `APR_STATUS` | Nullable(String) | 97.87% | 0.0% | 0.0% | CRITICAL |
| `REJECT_REASON` | Nullable(String) | 97.87% | 0.0% | 0.0% | CRITICAL |
| `REJECT_DATE` | Nullable(DateTime64(3)) | 97.87% | 0.0% | 0.0% | CRITICAL |
| `MODEM_MAKE` | Nullable(String) | 89.22% | 0.0% | 0.0% | CRITICAL |
| `MODEM_NUMBER` | Nullable(String) | 88.14% | 0.0% | 0.0% | CRITICAL |
| `EXISTING_MTR_MF` | Nullable(String) | 73.47% | 0.0% | 0.0% | CRITICAL |
| `EXISTING_MTR_MAKE` | Nullable(String) | 66.45% | 0.0% | 0.0% | CRITICAL |
| `EXISTING_MTR_REMARK` | Nullable(String) | 65.57% | 0.01% | 0.0% | CRITICAL |
| `EXISTING_MTR_MSN` | Nullable(String) | 65.57% | 0.0% | 0.0% | CRITICAL |
| `EXISTING_MTR_STATUS` | Nullable(String) | 65.5% | 0.0% | 0.0% | CRITICAL |
| `CABLE_TYPE` | Nullable(String) | 52.6% | 0.0% | 0.0% | CRITICAL |
| `CABLE_LENGTH_MTS` | Nullable(String) | 52.05% | 0.0% | 0.0% | CRITICAL |
| `AESL_SENT` | Nullable(String) | 20.54% | 0.0% | 0.0% | HIGH |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 20.54% | 0.0% | 0.0% | HIGH |
| `CONTR_STATUS` | Nullable(String) | 20.54% | 0.0% | 0.0% | HIGH |
| `CONTR_APPR_DATE` | Nullable(DateTime64(3)) | 20.54% | 0.0% | 0.0% | HIGH |
| `SUPERV_STATUS` | Nullable(String) | 20.54% | 0.0% | 0.0% | HIGH |
| `SUPERV_APPR_DATE` | Nullable(DateTime64(3)) | 20.54% | 0.0% | 0.0% | HIGH |
| `IS_SUNDRIES_USED` | Nullable(String) | 5.47% | 0.0% | 0.0% | MEDIUM |
| `INSTALLER_ID` | Nullable(String) | 3.29% | 0.0% | 0.0% | LOW |
| `EXTERNAL_CT_RATIO` | Nullable(String) | 0.78% | 0.0% | 0.0% | LOW |
| `DTR_ID` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |
| `DTR_MASTER_ID` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.fdr_meter_status`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `COMM_SOURCE` | Nullable(String) | 1.38% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.feeder_details_33kv`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `OLD_DIV_ID` | Nullable(String) | 99.78% | 0.0% | 0.0% | CRITICAL |
| `CREATED_BY` | Nullable(String) | 96.01% | 0.0% | 0.0% | CRITICAL |
| `CREATED_DATE` | Nullable(DateTime64(3)) | 95.75% | 0.0% | 0.0% | CRITICAL |
| `SUPPLY_TYPE` | Nullable(String) | 92.19% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 86.2% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 80.91% | 0.0% | 0.0% | CRITICAL |
| `METER_CHANGE_DATE` | Nullable(String) | 71.41% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 25.38% | 0.0% | 0.0% | HIGH |
| `TRANSCO_CODE` | Nullable(String) | 14.53% | 0.0% | 0.0% | MEDIUM |
| `FEEDING_SS_NAME` | Nullable(String) | 0.56% | 0.0% | 0.0% | LOW |
| `FEEDING_SS_CODE` | Nullable(String) | 0.56% | 0.0% | 0.0% | LOW |
| `LV_TYPE` | Nullable(String) | 0.09% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.feeder_fld_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DIVISION` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SCADA_FEEDER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SM_INSTALL_PRIORITY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PT_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FEEDER_LENGTH` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SCHEME_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FEEDING_MANDAL` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SS_MANDAL` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SUB_DIVISION` | Nullable(String) | 96.65% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 86.21% | 0.0% | 0.0% | CRITICAL |
| `IS_TOWN` | Nullable(String) | 86.03% | 0.0% | 0.0% | CRITICAL |
| `CIRCLE` | Nullable(String) | 80.25% | 0.0% | 0.0% | CRITICAL |
| `DB_IP_ADDRESS` | Nullable(String) | 78.13% | 0.0% | 0.0% | CRITICAL |
| `CHARGED_DATE` | Nullable(DateTime64(3)) | 68.5% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 64.06% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 58.16% | 0.0% | 0.0% | CRITICAL |
| `CONS_FDR_ID` | Nullable(String) | 48.82% | 0.0% | 0.0% | HIGH |
| `SAP_FEEDER_CODE` | Nullable(String) | 39.94% | 0.0% | 0.0% | HIGH |
| `FEEDER_SURVERY_FLAG` | Nullable(String) | 38.95% | 0.0% | 0.0% | HIGH |
| `FLAG1` | Nullable(String) | 27.72% | 0.0% | 0.0% | HIGH |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 26.02% | 0.0% | 0.0% | HIGH |
| `CREATED_BY` | Nullable(String) | 25.6% | 0.0% | 0.0% | HIGH |
| `FEEDER_TYPE_CODE` | Nullable(String) | 20.42% | 0.0% | 0.0% | HIGH |
| `FDR_CLASS` | Nullable(String) | 20.12% | 0.0% | 0.0% | HIGH |
| `FEEDER_TYPE` | Nullable(String) | 19.75% | 0.0% | 0.0% | MEDIUM |
| `SSID` | Nullable(String) | 17.41% | 0.0% | 0.0% | MEDIUM |
| `SECTION` | Nullable(String) | 17.24% | 0.0% | 0.0% | MEDIUM |
| `SUB_STATION_NAME` | Nullable(String) | 17.23% | 0.0% | 0.0% | MEDIUM |
| `OFFICE_ID` | Nullable(String) | 17.07% | 0.0% | 0.0% | MEDIUM |
| `SM_DATA_SENT` | Nullable(String) | 13.66% | 0.0% | 0.0% | MEDIUM |
| `SM_DATA_SENT_DT` | Nullable(DateTime64(3)) | 13.57% | 0.0% | 0.0% | MEDIUM |
| `SEC_CODE` | Nullable(String) | 9.99% | 0.0% | 0.0% | MEDIUM |
| `FEEDER_NAME` | Nullable(String) | 0.05% | 0.0% | 0.0% | LOW |
| `FLAG4` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.feeder_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `NFMS_MASTER_FLAG` | Nullable(String) | 6.15% | 0.0% | 0.0% | MEDIUM |
| `INTERVAL` | Nullable(Float64) | 3.69% | 0.0% | 0.0% | LOW |
| `NO_DTRS` | Nullable(Float64) | 2.74% | 0.0% | 0.0% | LOW |
| `METER_ID` | Nullable(String) | 2.27% | 0.0% | 0.0% | LOW |
| `COMM_CHANNEL` | Nullable(String) | 2.27% | 0.0% | 0.0% | LOW |
| `CURRENT_MF` | Nullable(Float64) | 0.15% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.feederwise_ea`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `ATC_LOSS` | Nullable(Float64) | 1.91% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.gis_11kvfdr_map`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `SHAPE_DE_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LT_FINISH` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_CLOSED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IS_FEEDER_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AE_UPLOAD_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UP_EXISTING_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UP_EXISTING_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `EXCEL_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `GPSDIVICE_MOBILEAPP` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ATTEND_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DE_REMARKS` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `ATTEND_REMARKS` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `JHC_COMPLETED` | Nullable(String) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `NOLOAD_REMARKS` | Nullable(String) | 99.83% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 99.7% | 0.0% | 0.0% | CRITICAL |
| `REMARKS_DE_ADM_PATH` | Nullable(String) | 99.63% | 0.0% | 0.0% | CRITICAL |
| `AD_REMARKS_DT` | Nullable(DateTime64(3)) | 99.54% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_SKETCH_PATH` | Nullable(String) | 92.87% | 0.0% | 0.0% | CRITICAL |
| `ALLOW_SURVEY` | Nullable(String) | 88.7% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_DT` | Nullable(DateTime64(3)) | 88.39% | 0.0% | 0.0% | CRITICAL |
| `REVOKED_DT` | Nullable(DateTime64(3)) | 84.07% | 0.0% | 0.0% | CRITICAL |
| `REVOKE_REMARKS` | Nullable(String) | 81.13% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_DATE` | Nullable(DateTime64(3)) | 79.85% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_BY` | Nullable(String) | 68.75% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_REMARKS` | Nullable(String) | 68.7% | 0.0% | 0.0% | CRITICAL |
| `APPROVED_BY` | Nullable(String) | 63.94% | 0.0% | 0.0% | CRITICAL |
| `PUBLISHED` | Nullable(String) | 47.84% | 0.0% | 0.0% | HIGH |
| `PUBLISHED_DATE` | Nullable(DateTime64(3)) | 46.06% | 0.0% | 0.0% | HIGH |
| `SHAPE_FILE_FLAG` | Nullable(String) | 19.34% | 0.0% | 0.0% | MEDIUM |
| `SHAPE_DE` | Nullable(String) | 18.82% | 0.0% | 0.0% | MEDIUM |
| `SHAPE_ADE` | Nullable(String) | 18.17% | 0.0% | 0.0% | MEDIUM |
| `UPLOAD_FILE_NAME` | Nullable(String) | 16.61% | 0.0% | 0.0% | MEDIUM |
| `SHAPE_DE_DT` | Nullable(DateTime64(3)) | 15.21% | 0.0% | 0.0% | MEDIUM |
| `SHAPE_ADE_DT` | Nullable(DateTime64(3)) | 14.74% | 0.0% | 0.0% | MEDIUM |
| `SHAPE_FILE_DATE` | Nullable(DateTime64(3)) | 13.95% | 0.0% | 0.0% | MEDIUM |
| `SHAPE_ADE_PATH` | Nullable(String) | 13.89% | 0.0% | 0.0% | MEDIUM |
| `COMPLETED_DT` | Nullable(DateTime64(3)) | 13.41% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.gis_ehtss_fld_mapping`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `SERVER_UPLOD_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_CLOSED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IS_FEEDER_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AE_UPLOAD_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UP_EXISTING_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UP_EXISTING_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ADE_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_ADE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AE_SKETCH_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AE_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_AE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REJECT_SKETCH_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ATTEND_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `NOLOAD_REMARKS` | Nullable(String) | 99.85% | 0.0% | 0.0% | CRITICAL |
| `PUBLISHED` | Nullable(String) | 98.81% | 0.0% | 0.0% | CRITICAL |
| `PUBLISHED_DT` | Nullable(DateTime64(3)) | 98.81% | 0.0% | 0.0% | CRITICAL |
| `SCHEME_TYPE` | Nullable(String) | 98.37% | 0.0% | 0.0% | CRITICAL |
| `LATEST_PUBLISHED_DT` | Nullable(DateTime64(3)) | 98.22% | 0.0% | 0.0% | CRITICAL |
| `REVOKED_DT` | Nullable(DateTime64(3)) | 97.93% | 0.0% | 0.0% | CRITICAL |
| `ATTEND_REMARKS` | Nullable(String) | 97.04% | 0.0% | 0.0% | CRITICAL |
| `CREATED_DATE` | Nullable(DateTime64(3)) | 93.33% | 0.0% | 0.0% | CRITICAL |
| `OLD_DIV_ID` | Nullable(String) | 90.81% | 0.0% | 0.0% | CRITICAL |
| `REVOKE_REMARKS` | Nullable(String) | 89.93% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_DT` | Nullable(DateTime64(3)) | 78.52% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_BY` | Nullable(String) | 77.78% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_REMARKS` | Nullable(String) | 77.48% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_FILE_FLAG` | Nullable(String) | 16.59% | 0.0% | 0.0% | MEDIUM |
| `UPLOAD_FILE_NAME` | Nullable(String) | 8.3% | 0.0% | 0.0% | MEDIUM |
| `DE_FLAG` | Nullable(String) | 6.67% | 0.0% | 0.0% | MEDIUM |
| `SHAPE_FILE_DATE` | Nullable(DateTime64(3)) | 5.63% | 0.0% | 0.0% | MEDIUM |
| `DE_DT` | Nullable(DateTime64(3)) | 5.63% | 0.0% | 0.0% | MEDIUM |
| `DE_SKETCH_PATH` | Nullable(String) | 5.48% | 0.0% | 0.0% | MEDIUM |
| `COMPLETED_DATE` | Nullable(DateTime64(3)) | 5.04% | 0.0% | 0.0% | MEDIUM |
| `USER_ID` | Nullable(String) | 2.96% | 0.0% | 0.0% | LOW |
| `SECTION_NAME` | Nullable(String) | 2.96% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.gis_epccb_users`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CREATED_BY` | Nullable(String) | 83.84% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(String) | 21.93% | 0.0% | 0.0% | HIGH |
| `UPDATED_BY` | Nullable(String) | 21.87% | 0.0% | 0.0% | HIGH |
| `OFFICE_TYPE` | Nullable(String) | 8.73% | 0.0% | 0.0% | MEDIUM |
| `NAME` | Nullable(String) | 0.07% | 0.0% | 0.0% | LOW |
| `SECTION_NAME` | Nullable(String) | 0.06% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.gis_feeder_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `RDSS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ADE_ID` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RDSS_ASSIGN` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RDSS_USERID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RDSS_USERNAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SCHEME_TYPE` | Nullable(String) | 99.75% | 0.0% | 0.0% | CRITICAL |
| `OLD_SECTION` | Nullable(String) | 95.74% | 0.0% | 0.0% | CRITICAL |
| `OLD_SECID` | Nullable(String) | 95.74% | 0.0% | 0.0% | CRITICAL |
| `UGC_RDSS` | Nullable(String) | 91.93% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 4.6% | 0.0% | 0.0% | LOW |
| `JHC` | Nullable(String) | 4.56% | 0.0% | 0.0% | LOW |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 4.45% | 0.0% | 0.0% | LOW |
| `ASSIGNED_FLAG` | Nullable(String) | 2.65% | 0.0% | 0.0% | LOW |
| `USER_ID` | Nullable(String) | 2.65% | 0.0% | 0.0% | LOW |
| `USER_NAME` | Nullable(String) | 2.65% | 0.0% | 0.0% | LOW |
| `FEEDER_TYPE_CODE` | Nullable(String) | 0.32% | 0.0% | 0.0% | LOW |
| `FDR_CLASS` | Nullable(String) | 0.32% | 0.0% | 0.0% | LOW |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 0.17% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.gis_ltckt_map`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AD_REMARKS_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ADE_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_ADE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_ADE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_ADE_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REMARKS_DE_ADM_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_SURVEY_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_CLOSED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IS_FEEDER_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `JHC_COMPLETED` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_VENDOR` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_VENDOR_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SKETCH_VENDOR` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SKETCH_VENDOR_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHAPE_VENDOR_PATH` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ATTEND_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ATTEND_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_ID` | Nullable(String) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_SKETCH_PATH` | Nullable(String) | 99.59% | 0.0% | 0.0% | CRITICAL |
| `LT_REMARKS` | Nullable(String) | 98.63% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_DATE` | Nullable(DateTime64(3)) | 95.21% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_REMARKS` | Nullable(String) | 95.11% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_BY` | Nullable(String) | 95.11% | 0.0% | 0.0% | CRITICAL |
| `ACTION_BY` | Nullable(String) | 89.58% | 0.0% | 0.0% | CRITICAL |
| `PUBLISHED` | Nullable(String) | 86.41% | 0.0% | 0.0% | CRITICAL |
| `PUBLISHED_DATE` | Nullable(DateTime64(3)) | 86.38% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 42.32% | 0.0% | 0.0% | HIGH |
| `SHAPE_FILE_FLAG` | Nullable(String) | 32.71% | 0.0% | 0.0% | HIGH |
| `SHAPE_FILE_DATE` | Nullable(DateTime64(3)) | 32.64% | 0.0% | 0.0% | HIGH |
| `SHAPE_AE` | Nullable(String) | 32.62% | 0.0% | 0.0% | HIGH |
| `SHAPE_AE_DT` | Nullable(DateTime64(3)) | 32.52% | 0.0% | 0.0% | HIGH |
| `SHAPE_AE_PATH` | Nullable(String) | 32.43% | 0.0% | 0.0% | HIGH |
| `LT_CKT_CODE` | Nullable(String) | 25.53% | 0.0% | 0.0% | HIGH |
| `IS_SURVEY_COMDT` | Nullable(DateTime64(3)) | 21.31% | 0.0% | 0.0% | HIGH |
| `ASSIGNED_BY` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.gis_survey_33kv`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `GROUP_NO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `GIS_GLAT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `GIS_GLONG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `GIS_F_GLAT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `GIS_F_GLONG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `POLE_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `POLE_UP_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_END_POLE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `POLE_UP_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IS_MAP_EDITED` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MAP_EDITED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MAP_EDITED_BY_ROLE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MAP_EDITED_IP` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WO_COMPLETED` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RMU_SURVEY_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DISTANCE_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `HTLT_CLEARANCE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RESTRINGING` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CROSS_COMMUN` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RMU_SLNO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SS_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `HT_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHORT_PATH_1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHORT_PATH_2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHORT_PATH_3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SAG_CONSTANT` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `GPS_ACCURACY` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RMU_TYPE` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `NEW_CID` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `MAP_EDITED_BY` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `CONDUCTOR_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `AB_SWITCH_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `INSULATOR_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `TOPCLEAT_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `STRUT_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `INTERMEDIATE_POLE` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `OTHER_DEFECTS` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `CROSS_LT_CKT` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `CROSS_6_3KV_ID` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `POLE_SURVEY_TYPE` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `CROSSARM_DEFECTS` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `STRAY_DEFECTS` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `CROSS_33KV_ID` | Nullable(String) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `CROSS_EHT` | Nullable(String) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `CROSSING_TYPE` | Nullable(String) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `DMS_VERSION` | Nullable(String) | 99.94% | 0.0% | 0.0% | CRITICAL |
| `CROSS_REMARKS` | Nullable(String) | 99.93% | 0.0% | 0.0% | CRITICAL |
| `SURVEY_TYPE` | Nullable(String) | 99.91% | 0.0% | 0.0% | CRITICAL |
| `TREE_CLEARANCE` | Nullable(String) | 99.91% | 0.0% | 0.0% | CRITICAL |
| `POLE_DEFECTS` | Nullable(String) | 99.9% | 0.0% | 0.0% | CRITICAL |
| `TAPPING_BY` | Nullable(String) | 99.87% | 0.0% | 0.0% | CRITICAL |
| `TAPPING_DATE` | Nullable(DateTime64(3)) | 99.87% | 0.0% | 0.0% | CRITICAL |
| `HT_SCNO` | Nullable(String) | 99.81% | 0.0% | 0.0% | CRITICAL |
| `HTSC_NAME` | Nullable(String) | 99.81% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_REMARKS` | Nullable(String) | 99.8% | 0.0% | 0.0% | CRITICAL |
| `LOCATION_ID` | Nullable(String) | 99.75% | 0.0% | 0.0% | CRITICAL |
| `GIS_ID` | Nullable(String) | 99.75% | 0.0% | 0.0% | CRITICAL |
| `ESTIMATE_NO` | Nullable(String) | 99.75% | 0.0% | 0.0% | CRITICAL |
| `IMAGE_2` | Nullable(String) | 99.73% | 0.0% | 0.0% | CRITICAL |
| `CROSS_11KV_ID` | Nullable(String) | 99.6% | 0.0% | 0.0% | CRITICAL |
| `F_LAT` | Nullable(String) | 99.58% | 0.0% | 0.0% | CRITICAL |
| `F_LONG` | Nullable(String) | 99.58% | 0.0% | 0.0% | CRITICAL |
| `IMAGE_3` | Nullable(String) | 99.37% | 0.0% | 0.0% | CRITICAL |
| `SS_NAME` | Nullable(String) | 99.24% | 0.0% | 0.0% | CRITICAL |
| `SS_ID` | Nullable(String) | 99.24% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 99.22% | 0.0% | 0.0% | CRITICAL |
| `IS_EDITED` | Nullable(String) | 99.2% | 0.0% | 0.0% | CRITICAL |
| `IMAGE_1` | Nullable(String) | 99.18% | 0.0% | 0.0% | CRITICAL |
| `TAPPING_POINTS` | Nullable(String) | 98.99% | 0.0% | 0.0% | CRITICAL |
| `STJOINT_RMU` | Nullable(String) | 98.92% | 0.0% | 0.0% | CRITICAL |
| `TAPPING_LOCNAME` | Nullable(String) | 98.83% | 0.0% | 0.0% | CRITICAL |
| `NUM_OTHER_CABLES` | Nullable(Float64) | 97.61% | 0.0% | 0.0% | CRITICAL |
| `SUPPORT_NO` | Nullable(String) | 97.07% | 0.0% | 0.0% | CRITICAL |
| `MULTI_CKT_ID` | Nullable(String) | 95.88% | 0.0% | 0.0% | CRITICAL |
| `NO_LT` | Nullable(Float64) | 94.84% | 0.0% | 0.0% | CRITICAL |
| `NO_33KV` | Nullable(Float64) | 91.99% | 0.0% | 0.0% | CRITICAL |
| `DIFF_VOLTAGES` | Nullable(String) | 90.51% | 0.0% | 0.0% | CRITICAL |
| `NO_11KV` | Nullable(Float64) | 89.59% | 0.0% | 0.0% | CRITICAL |
| `POLE_STRUCTURE` | Nullable(String) | 84.27% | 0.0% | 0.0% | CRITICAL |
| `CKT_TYPE` | Nullable(String) | 83.68% | 0.0% | 0.0% | CRITICAL |
| `DEFECTS_AVAILABLE` | Nullable(String) | 77.94% | 0.0% | 0.0% | CRITICAL |
| `POLE_CONCRETE` | Nullable(String) | 77.71% | 0.0% | 0.0% | CRITICAL |
| `CURRENT_LAT` | Nullable(String) | 77.07% | 0.0% | 0.0% | CRITICAL |
| `CURRENT_LONG` | Nullable(String) | 77.07% | 0.0% | 0.0% | CRITICAL |
| `WO_ID` | Nullable(String) | 76.9% | 0.0% | 0.0% | CRITICAL |
| `IS_FEEDER_TYPE` | Nullable(String) | 76.9% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 75.49% | 0.0% | 0.0% | CRITICAL |
| `IS_MULTICKT` | Nullable(String) | 63.98% | 0.0% | 0.0% | CRITICAL |
| `POLE_PAINT_CODE` | Nullable(String) | 52.73% | 0.0% | 0.0% | CRITICAL |
| `WO_STATUS` | Nullable(String) | 23.23% | 0.0% | 0.0% | HIGH |
| `FEEDER_LENGTH` | Nullable(Float64) | 17.89% | 0.0% | 0.0% | MEDIUM |
| `POLE_TYPE` | Nullable(String) | 1.11% | 0.0% | 0.0% | LOW |
| `POLE_HEIGHT` | Nullable(String) | 1.11% | 0.0% | 0.0% | LOW |
| `PIN_CUT` | Nullable(String) | 1.11% | 0.0% | 0.0% | LOW |
| `POLE_SUPPORT` | Nullable(String) | 1.09% | 0.0% | 0.0% | LOW |
| `POLE_CONFIG` | Nullable(String) | 1.05% | 0.0% | 0.0% | LOW |
| `TAPPING_POINT` | Nullable(String) | 0.43% | 0.0% | 0.0% | LOW |
| `DISTANCE` | Nullable(String) | 0.34% | 0.0% | 0.0% | LOW |
| `IME_NO` | Nullable(String) | 0.25% | 0.0% | 0.0% | LOW |
| `CONDUCTOR_SIZE` | Nullable(String) | 0.25% | 0.0% | 0.0% | LOW |
| `END_POLE` | Nullable(String) | 0.25% | 0.0% | 0.0% | LOW |
| `CKT_NO` | Nullable(String) | 0.25% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.holiday_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DURATION` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 99.91% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 99.82% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 99.45% | 0.0% | 0.0% | CRITICAL |
| `MONTH` | Nullable(String) | 99.36% | 0.0% | 0.0% | CRITICAL |
| `YEAR` | Nullable(String) | 99.36% | 0.0% | 0.0% | CRITICAL |
| `CHECK_CONDITION` | Nullable(String) | 84.35% | 0.0% | 0.0% | CRITICAL |
| `DB_IP_ADDRESS` | Nullable(String) | 45.67% | 0.0% | 0.0% | HIGH |

### `epdatabank.oracle.ht_energy`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `KVARH_LAG_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LAG_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RESET_COUNT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.ht_energy_tod`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `KVARH_LAG_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LAG_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LEAD_IMPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVARH_LEAD_EXPORT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RESET_COUNT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVAH_EXPORT` | Nullable(String) | 0.59% | 0.0% | 0.0% | LOW |
| `KWH_EXPORT` | Nullable(String) | 0.59% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.ht_monthly_billing`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `KWH_TZ8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `KVAH_TZ8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `POWER_FACTOR` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `KWH_TZ1` | Nullable(Float64) | 1.79% | 0.0% | 0.5% | LOW |
| `KWH_TZ2` | Nullable(Float64) | 1.79% | 0.0% | 1.0% | LOW |
| `KWH_TZ3` | Nullable(Float64) | 1.79% | 0.0% | 0.9% | LOW |
| `KWH_TZ4` | Nullable(Float64) | 1.79% | 0.0% | 0.8% | LOW |
| `KWH_TZ5` | Nullable(Float64) | 1.79% | 0.0% | 0.8% | LOW |
| `KWH_TZ6` | Nullable(Float64) | 1.79% | 0.0% | 0.8% | LOW |
| `KWH_TZ7` | Nullable(Float64) | 1.79% | 0.0% | 0.4% | LOW |
| `KVAH_TZ1` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `KVAH_TZ2` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `KVAH_TZ3` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `KVAH_TZ4` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `KVAH_TZ5` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `KVAH_TZ6` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `KVAH_TZ7` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `KWH_E` | Nullable(Float64) | 1.79% | 0.0% | 48.06% | LOW |
| `KVAH_E` | Nullable(Float64) | 1.79% | 0.0% | 0.0% | LOW |
| `BILLING_DATE` | Nullable(DateTime64(3)) | 0.2% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.ht_scs_element_tech`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DEVICE_ID` | Nullable(String) | 0.67% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.htbpbillprocess_t`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `RNC_NPH_BMD` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RNC_NPH_BMD_PENAL` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RNC_NPH_BMD_CHARGE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RNC_PH_BMD_CHARGE` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RNC_PH_BMD_PENAL` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SAP_DEM_FIN` | Nullable(String) | 99.85% | 0.0% | 0.0% | CRITICAL |
| `TEMP_SUPPLY` | Nullable(String) | 99.57% | 0.0% | 0.0% | CRITICAL |
| `RNC_PH_BMD` | Nullable(Float64) | 99.21% | 0.0% | 0.0% | CRITICAL |
| `MODIFY_SAO` | Nullable(String) | 99.19% | 0.0% | 0.0% | CRITICAL |
| `MODIFY_SAO_DATE` | Nullable(DateTime64(3)) | 99.19% | 0.0% | 0.0% | CRITICAL |
| `MODIFY_UDC` | Nullable(String) | 99.03% | 0.0% | 0.0% | CRITICAL |
| `OPEN_ACCESS` | Nullable(String) | 98.85% | 0.0% | 0.0% | CRITICAL |
| `RNC_EXEMPTED` | Nullable(String) | 97.94% | 0.0% | 0.0% | CRITICAL |
| `FPPCA_AMOUNT4` | Nullable(Float64) | 97.08% | 0.0% | 0.51% | CRITICAL |
| `NET_METERING` | Nullable(String) | 96.51% | 0.0% | 0.0% | CRITICAL |
| `SOLAR_INCENTIVE` | Nullable(Float64) | 96.4% | 0.0% | 0.0% | CRITICAL |
| `SMT_MTR` | Nullable(String) | 96.39% | 0.0% | 0.0% | CRITICAL |
| `OFFICE_ID` | Nullable(String) | 94.16% | 0.0% | 0.0% | CRITICAL |
| `FPPCA_AMOUNT3` | Nullable(Float64) | 90.13% | 0.0% | 1.63% | CRITICAL |
| `SUBMODULE_ID` | Nullable(String) | 87.56% | 0.0% | 0.0% | CRITICAL |
| `MODULE_ID` | Nullable(String) | 87.27% | 0.0% | 0.0% | CRITICAL |
| `GREEN_BKWH` | Nullable(Float64) | 86.7% | 0.0% | 13.26% | CRITICAL |
| `GREEN_CHARGE` | Nullable(Float64) | 86.7% | 0.0% | 13.26% | CRITICAL |
| `EXP_DEMAND` | Nullable(Float64) | 86.7% | 0.0% | 0.0% | CRITICAL |
| `SUBECH_TOTAL` | Nullable(Float64) | 84.76% | 0.0% | 0.0% | CRITICAL |
| `SUBMTR_BKVAH` | Nullable(Float64) | 84.76% | 0.0% | 0.0% | CRITICAL |
| `SUBECH_RATE` | Nullable(Float64) | 84.76% | 0.0% | 0.0% | CRITICAL |
| `SUBED_UNITS` | Nullable(Float64) | 84.76% | 0.0% | 15.23% | CRITICAL |
| `SUBED_CHARGE` | Nullable(Float64) | 84.76% | 0.0% | 15.23% | CRITICAL |
| `MAINED_UNITS` | Nullable(Float64) | 84.76% | 0.0% | 15.22% | CRITICAL |
| `MAINED_CHARGE` | Nullable(Float64) | 84.76% | 0.0% | 15.22% | CRITICAL |
| `ED_RATE` | Nullable(Float64) | 81.47% | 0.0% | 0.0% | CRITICAL |
| `FPPCA_AMOUNT2` | Nullable(Float64) | 77.78% | 0.0% | 0.79% | CRITICAL |
| `FPPCA_AMOUNT1` | Nullable(Float64) | 77.4% | 0.0% | 7.85% | CRITICAL |
| `FPPCA_CHG` | Nullable(Float64) | 77.17% | 0.0% | 0.8% | CRITICAL |
| `MODIFY_UDC_DATE` | Nullable(DateTime64(3)) | 70.91% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_DCH_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_DCH_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_DCH_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_DCH_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_PENAL3` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_PENAL4` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_PENAL5` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_PENAL6` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMDPENAL_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMDPENAL_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMDPENAL_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMDPENAL_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_BKWH_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 30.07% | CRITICAL |
| `RNC_BKWH_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 30.07% | CRITICAL |
| `RNC_BKWH_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 30.07% | CRITICAL |
| `RNC_BKWH_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 30.06% | CRITICAL |
| `RNC_ECH_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_PENAL3` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_PENAL4` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_PENAL5` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_PENAL6` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_KVAHPENAL_TOTAL3` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_KVAHPENAL_TOTAL4` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_KVAHPENAL_TOTAL5` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `RNC_KVAHPENAL_TOTAL6` | Nullable(Float64) | 69.83% | 0.0% | 0.0% | CRITICAL |
| `GRIDSUPPORT_CHARGE` | Nullable(Float64) | 69.17% | 0.0% | 28.28% | CRITICAL |
| `RNC_BMD_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_BKWH_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 30.57% | CRITICAL |
| `RNC_BKWH_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 30.57% | CRITICAL |
| `RNC_DCH_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_DCH_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_PENAL1` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMD_PENAL2` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_PENAL2` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_ECH_PENAL1` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMDPENAL_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_BMDPENAL_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_KVAHPENAL_TOTAL1` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_KVAHPENAL_TOTAL2` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_COLBKVAH1` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_COLBKVAH2` | Nullable(Float64) | 69.17% | 0.0% | 0.0% | CRITICAL |
| `RNC_COLBKVAH_CHARGE2` | Nullable(Float64) | 69.17% | 0.0% | 30.83% | CRITICAL |
| `RNC_COLBKVAH_CHARGE1` | Nullable(Float64) | 69.17% | 0.0% | 30.82% | CRITICAL |
| `TRUEUP_CHG` | Nullable(Float64) | 64.01% | 0.0% | 26.51% | CRITICAL |
| `AQUA_SUBCIDY` | Nullable(Float64) | 62.78% | 0.0% | 0.0% | CRITICAL |
| `PR_EX_ENG_UNIT` | Nullable(Float64) | 55.03% | 0.0% | 0.0% | CRITICAL |
| `TRANSMISSION_CASH` | Nullable(Float64) | 53.82% | 0.0% | 0.0% | CRITICAL |
| `MAIL_FLAG` | Nullable(String) | 49.27% | 0.0% | 0.0% | HIGH |
| `LOAD_INCENTIVE` | Nullable(Float64) | 48.71% | 0.0% | 0.0% | HIGH |
| `ENG_PEAK` | Nullable(Float64) | 43.39% | 0.0% | 0.0% | HIGH |
| `ENG_OFF_PEAK` | Nullable(Float64) | 43.39% | 0.0% | 0.0% | HIGH |
| `ENG_NORMAL` | Nullable(Float64) | 43.39% | 0.0% | 0.0% | HIGH |
| `ENG_P_UNITS` | Nullable(Float64) | 43.39% | 0.0% | 56.61% | HIGH |
| `ENG_OP_UNITS` | Nullable(Float64) | 43.39% | 0.0% | 56.61% | HIGH |
| `ENG_UNITS` | Nullable(Float64) | 43.39% | 0.0% | 56.61% | HIGH |
| `TOD_INCENTIVE` | Nullable(Float64) | 42.29% | 0.0% | 0.0% | HIGH |
| `OA_TOD` | Nullable(Float64) | 42.29% | 0.0% | 0.0% | HIGH |
| `OA_TOD_INCENTIVE` | Nullable(Float64) | 42.29% | 0.0% | 0.0% | HIGH |
| `TARGET_OFFICE_ID` | Nullable(String) | 40.41% | 0.0% | 0.0% | HIGH |
| `WHEELING_LOSS` | Nullable(Float64) | 38.26% | 0.0% | 0.0% | HIGH |
| `MAIL_SENT` | Nullable(String) | 37.55% | 0.0% | 0.0% | HIGH |
| `SMS_SENT` | Nullable(String) | 28.77% | 0.0% | 0.0% | HIGH |
| `NETMETER_GROSS_DEMAND` | Nullable(Float64) | 27.31% | 0.0% | 0.0% | HIGH |
| `NETMETER_ADJ_UNITS` | Nullable(Float64) | 27.31% | 0.0% | 69.87% | HIGH |
| `SUPPLY_VOLTAGE` | Nullable(Float64) | 24.67% | 0.0% | 0.0% | HIGH |
| `OPEN_ACCESS_KVA` | Nullable(Float64) | 19.56% | 0.0% | 0.0% | MEDIUM |
| `OPEN_ACCESS_KVAH` | Nullable(Float64) | 19.13% | 0.0% | 0.0% | MEDIUM |
| `DEMAND_FIN` | Nullable(String) | 17.75% | 0.0% | 0.0% | MEDIUM |
| `RNC_ENG_PENALCHG_HOLIDAY` | Nullable(Float64) | 16.66% | 0.0% | 0.0% | MEDIUM |
| `RNC_BMD_PENAL_OFF` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_BMD_PENAL_PEAK` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_BMD_PENAL_HOLIDAY` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_ENG_PENAL_OFF` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_ENG_PENAL_PEAK` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_ENG_PENAL_HOLIDAY` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_BMD_PENALCHG_OFF` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_BMD_PENALCHG_PEAK` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_BMD_PENALCHG_HOLIDAY` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_ENG_PENALCHG_OFF` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `RNC_ENG_PENALCHG_PEAK` | Nullable(Float64) | 16.57% | 0.0% | 0.0% | MEDIUM |
| `ROUND_AMT` | Nullable(Float64) | 14.45% | 0.0% | 4.68% | MEDIUM |
| `UPDATED_BY` | Nullable(String) | 12.19% | 0.0% | 0.0% | MEDIUM |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 10.25% | 0.0% | 0.0% | MEDIUM |
| `CHECK_CONDITION` | Nullable(String) | 9.91% | 0.0% | 0.0% | MEDIUM |
| `EXCESS_MD_PER` | Nullable(Float64) | 7.99% | 0.0% | 0.0% | MEDIUM |
| `FUEL_ADJ` | Nullable(Float64) | 7.97% | 0.0% | 0.0% | MEDIUM |
| `TOD_CHARGE` | Nullable(Float64) | 7.97% | 0.0% | 18.2% | MEDIUM |
| `REBATE_AMOUNT` | Nullable(Float64) | 5.7% | 0.0% | 94.3% | MEDIUM |
| `LPF_PERC` | Nullable(Float64) | 5.7% | 0.0% | 0.0% | MEDIUM |
| `EXCESS_ENG_UNITS` | Nullable(Int64) | 5.45% | 0.0% | 91.55% | MEDIUM |
| `LPF_SURCHARGE` | Nullable(Float64) | 5.0% | 0.0% | 92.79% | LOW |
| `LF_PERC` | Nullable(Float64) | 4.48% | 0.0% | 0.0% | LOW |
| `ECH_PENAL` | Nullable(Float64) | 4.46% | 0.0% | 0.0% | LOW |
| `COL_BKWH` | Nullable(Int64) | 4.4% | 0.0% | 93.86% | LOW |
| `COL_ENER_CHGS` | Nullable(Float64) | 4.4% | 0.0% | 93.87% | LOW |
| `BMD_PENAL` | Nullable(Float64) | 3.99% | 0.0% | 0.0% | LOW |
| `DCH_PENAL` | Nullable(Float64) | 3.99% | 0.0% | 0.0% | LOW |
| `LF_ENER_CHGS` | Nullable(Float64) | 3.85% | 0.0% | 91.02% | LOW |
| `LF_BKWH` | Nullable(Int64) | 3.81% | 0.0% | 91.04% | LOW |
| `ELEC_DUTY_KWH` | Nullable(Int64) | 3.28% | 0.0% | 5.83% | LOW |
| `LF_RKWH` | Nullable(Int64) | 2.89% | 0.0% | 87.0% | LOW |
| `LOAD_FACTOR` | Nullable(Float64) | 2.45% | 0.0% | 0.0% | LOW |
| `BILL_BMD_DISPLAY` | Nullable(Float64) | 2.4% | 0.0% | 0.0% | LOW |
| `DCH_TOTAL` | Nullable(Float64) | 0.92% | 0.0% | 0.0% | LOW |
| `MONMINKVA` | Nullable(Float64) | 0.89% | 0.0% | 0.0% | LOW |
| `BILL_STATUS` | Nullable(String) | 0.82% | 0.0% | 0.0% | LOW |
| `BMD_TOTAL` | Nullable(Float64) | 0.78% | 0.0% | 0.0% | LOW |
| `RMD_TOTAL` | Nullable(Float64) | 0.71% | 0.0% | 0.0% | LOW |
| `RKWH_TOTAL` | Nullable(Int64) | 0.67% | 0.0% | 2.77% | LOW |
| `POWER_FACTOR` | Nullable(Float64) | 0.67% | 0.0% | 0.0% | LOW |
| `BILLISSUE_DATE` | Nullable(DateTime64(3)) | 0.67% | 0.0% | 0.0% | LOW |
| `BILLDUE_DATE` | Nullable(DateTime64(3)) | 0.67% | 0.0% | 0.0% | LOW |
| `MONMINKWH` | Nullable(Int64) | 0.66% | 0.0% | 8.78% | LOW |
| `BKWA_TOTAL` | Nullable(Int64) | 0.63% | 0.0% | 0.0% | LOW |
| `ECH_TOTAL` | Nullable(Float64) | 0.63% | 0.0% | 0.0% | LOW |
| `CUSTOMER_CHARGES` | Nullable(Float64) | 0.63% | 0.0% | 1.68% | LOW |
| `GROSS_TOTAL` | Nullable(Float64) | 0.61% | 0.0% | 0.0% | LOW |
| `GRAND_TOTAL` | Nullable(Float64) | 0.56% | 0.0% | 0.0% | LOW |
| `ELEC_DUTY_AMOUNT` | Nullable(Float64) | 0.06% | 0.0% | 6.62% | LOW |

### `epdatabank.oracle.htcmtconsumer_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `ADDRESS4` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_ADDRESS_1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_ADDRESS_2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_ADDRESS_3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SHARED_METER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CNT_N_DAYS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TDS_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `COURT_CATEGORY` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `CATEGORY_CCASE` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `SUBMETER` | Nullable(String) | 99.91% | 0.0% | 0.0% | CRITICAL |
| `EPSS` | Nullable(String) | 99.8% | 0.0% | 0.0% | CRITICAL |
| `SOCIAL_STATUS` | Nullable(String) | 99.78% | 0.0% | 0.0% | CRITICAL |
| `KVA_YEAR` | Nullable(String) | 99.72% | 0.0% | 0.0% | CRITICAL |
| `SUBSIDY` | Nullable(String) | 99.62% | 0.0% | 0.0% | CRITICAL |
| `HEAD_QUARTERS` | Nullable(String) | 99.54% | 0.0% | 0.0% | CRITICAL |
| `OLD_CONS_NUMBER` | Nullable(String) | 99.51% | 0.0% | 0.0% | CRITICAL |
| `TRANS_SER_NUM` | Nullable(String) | 99.5% | 0.0% | 0.0% | CRITICAL |
| `DIN_NUM` | Nullable(String) | 99.45% | 0.0% | 0.0% | CRITICAL |
| `TRANS_LOCATION` | Nullable(String) | 99.42% | 0.0% | 0.0% | CRITICAL |
| `THIRD_PARTY` | Nullable(String) | 99.31% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 99.24% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_ADDRESS_4` | Nullable(String) | 98.3% | 0.0% | 0.0% | CRITICAL |
| `LR_FEEDER` | Nullable(String) | 98.18% | 0.0% | 0.0% | CRITICAL |
| `OPEN_ACCESS` | Nullable(String) | 97.69% | 0.0% | 0.0% | CRITICAL |
| `TEMP_SUPPLY` | Nullable(String) | 97.21% | 0.0% | 0.0% | CRITICAL |
| `COL_SEGREGATED` | Nullable(String) | 96.98% | 0.0% | 0.0% | CRITICAL |
| `APPROVED_BY` | Nullable(String) | 96.76% | 0.0% | 0.0% | CRITICAL |
| `SUBMTR_STATUS` | Nullable(String) | 96.64% | 0.0% | 0.0% | CRITICAL |
| `CHECK_MTR` | Nullable(String) | 96.32% | 0.0% | 0.0% | CRITICAL |
| `ORG_ID` | Nullable(String) | 96.29% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 95.27% | 0.0% | 0.0% | CRITICAL |
| `FEEDER_CODE` | Nullable(String) | 93.94% | 0.0% | 0.0% | CRITICAL |
| `NET_METERING` | Nullable(String) | 92.56% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(Float64) | 92.06% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(Float64) | 91.33% | 0.0% | 0.0% | CRITICAL |
| `POL_NUM` | Nullable(String) | 86.31% | 0.0% | 0.0% | CRITICAL |
| `FAX_NO` | Nullable(String) | 76.7% | 0.0% | 0.0% | CRITICAL |
| `SUBDIVISION` | Nullable(String) | 73.0% | 0.0% | 0.0% | CRITICAL |
| `BILL_MODE` | Nullable(Int64) | 72.97% | 0.0% | 0.0% | CRITICAL |
| `SUBCATEGORY` | Nullable(String) | 72.69% | 0.0% | 0.0% | CRITICAL |
| `SUBSTATION_NUM` | Nullable(String) | 72.16% | 0.0% | 0.0% | CRITICAL |
| `PROCESS_TYPE` | Nullable(String) | 71.38% | 0.0% | 0.0% | CRITICAL |
| `METER_LOCATION` | Nullable(String) | 70.37% | 0.0% | 0.0% | CRITICAL |
| `ALTERNATE_PHONE_NO` | Nullable(String) | 66.49% | 0.0% | 0.0% | CRITICAL |
| `METERINGTYPE` | Nullable(String) | 65.64% | 0.0% | 0.0% | CRITICAL |
| `TRANS_STRUC_CODE` | Nullable(String) | 61.97% | 0.0% | 0.0% | CRITICAL |
| `MODIFIED_DATE` | Nullable(DateTime64(3)) | 60.97% | 0.0% | 0.0% | CRITICAL |
| `MODULE_ID` | Nullable(String) | 54.55% | 0.0% | 0.0% | CRITICAL |
| `SUBMODULE_ID` | Nullable(String) | 54.55% | 0.0% | 0.0% | CRITICAL |
| `LF_SEGREGATED` | Nullable(String) | 53.77% | 0.0% | 0.0% | CRITICAL |
| `LONGITUDE` | Nullable(String) | 53.28% | 0.0% | 0.0% | CRITICAL |
| `LATITUDE` | Nullable(String) | 53.28% | 0.0% | 0.0% | CRITICAL |
| `MAILADDRESS3` | Nullable(String) | 49.67% | 0.0% | 0.0% | HIGH |
| `MAILADDRESS2` | Nullable(String) | 49.14% | 0.0% | 0.0% | HIGH |
| `MAILADDRESS1` | Nullable(String) | 45.68% | 0.0% | 0.0% | HIGH |
| `SMT_MTR` | Nullable(String) | 43.07% | 0.0% | 0.0% | HIGH |
| `ADDL_TEMP_LOAD` | Nullable(String) | 41.29% | 0.0% | 0.0% | HIGH |
| `STATUS_PREMISES` | Nullable(String) | 33.34% | 0.0% | 0.0% | HIGH |
| `COMM_STATUS` | Nullable(String) | 31.72% | 0.0% | 0.0% | HIGH |
| `AGL_SUBCAT` | Nullable(String) | 27.42% | 0.0% | 0.0% | HIGH |
| `GOV_CTRL` | Nullable(String) | 26.99% | 0.0% | 0.0% | HIGH |
| `TAX_PAYEE` | Nullable(String) | 26.84% | 0.0% | 0.0% | HIGH |
| `MODIFED` | Nullable(String) | 26.54% | 0.0% | 0.0% | HIGH |
| `FEEDER_NAME` | Nullable(String) | 22.09% | 0.0% | 0.0% | HIGH |
| `RNC_EXEMPTED` | Nullable(String) | 19.58% | 0.0% | 0.0% | MEDIUM |
| `ALLOW_DMD` | Nullable(Float64) | 17.21% | 0.0% | 0.0% | MEDIUM |
| `SUPPLY_TYPE` | Nullable(String) | 13.65% | 0.0% | 0.0% | MEDIUM |
| `PANNUM` | Nullable(String) | 13.36% | 0.0% | 0.0% | MEDIUM |
| `MTR_NO` | Nullable(String) | 12.42% | 0.0% | 0.0% | MEDIUM |
| `METER_MAKE` | Nullable(String) | 12.27% | 0.0% | 0.0% | MEDIUM |
| `STARTUP_MD` | Nullable(Float64) | 11.65% | 0.0% | 0.0% | MEDIUM |
| `EMAIL` | Nullable(String) | 10.32% | 0.0% | 0.0% | MEDIUM |
| `TOTAL_CMD` | Nullable(Float64) | 10.16% | 0.0% | 0.0% | MEDIUM |
| `TR_HIRE_CHARGES` | Nullable(Float64) | 10.02% | 0.0% | 89.97% | MEDIUM |
| `PINCODE` | Nullable(Int64) | 10.02% | 0.0% | 0.0% | MEDIUM |
| `ALTERNATE_PINCODE` | Nullable(Int64) | 10.02% | 0.0% | 0.0% | MEDIUM |
| `NO_LF_METERS` | Nullable(Int64) | 9.87% | 0.0% | 0.0% | MEDIUM |
| `NO_COL_METERS` | Nullable(Int64) | 8.52% | 0.0% | 0.0% | MEDIUM |
| `TOD_FLAG` | Nullable(String) | 7.53% | 0.0% | 0.0% | MEDIUM |
| `MODIFED_DESC` | Nullable(String) | 7.36% | 0.0% | 0.0% | MEDIUM |
| `RNC_EXEMPTED_NEW` | Nullable(String) | 7.04% | 0.0% | 0.0% | MEDIUM |
| `COLONY_LOAD` | Nullable(Float64) | 6.37% | 0.0% | 0.0% | MEDIUM |
| `AGL_LOAD` | Nullable(Float64) | 6.16% | 0.0% | 0.0% | MEDIUM |
| `TOWNSHIP_LOAD` | Nullable(Float64) | 6.14% | 0.0% | 0.0% | MEDIUM |
| `PHONE_NO` | Nullable(String) | 6.11% | 0.0% | 0.0% | MEDIUM |
| `SOURCE_OFFICE_ID` | Nullable(String) | 5.96% | 0.0% | 0.0% | MEDIUM |
| `THIRDPARTY_DEMAND` | Nullable(Float64) | 5.72% | 0.0% | 0.0% | MEDIUM |
| `CONNECTED_LOAD` | Nullable(Float64) | 4.52% | 0.0% | 0.0% | LOW |
| `DEPOSIT` | Nullable(Float64) | 4.42% | 0.0% | 0.0% | LOW |
| `AGREEMENT_DATE` | Nullable(DateTime64(3)) | 4.05% | 0.0% | 0.0% | LOW |
| `TYPE_OF_SUPPLY` | Nullable(String) | 3.75% | 0.0% | 0.0% | LOW |
| `POWER_LOAD` | Nullable(Float64) | 2.25% | 0.0% | 0.0% | LOW |
| `LOGHTING_LOAD` | Nullable(Float64) | 1.73% | 0.0% | 0.0% | LOW |
| `ADDRESS3` | Nullable(String) | 1.0% | 0.0% | 0.0% | LOW |
| `FLAG5` | Nullable(String) | 0.78% | 0.0% | 0.0% | LOW |
| `UPDATED_BY` | Nullable(String) | 0.28% | 0.0% | 0.0% | LOW |
| `ADDRESS1` | Nullable(String) | 0.16% | 0.0% | 0.0% | LOW |
| `ADDRESS2` | Nullable(String) | 0.07% | 0.0% | 0.0% | LOW |
| `METER_TYPE` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |
| `ED_FLAG` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `FEEDER_NUM` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.htcmttypeofsupply_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MODULE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SUBMODULE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AUTHORISED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LETTER_NO` | Nullable(String) | 89.76% | 0.0% | 0.0% | CRITICAL |
| `AUTHORISED_DATE` | Nullable(DateTime64(3)) | 89.16% | 0.0% | 0.0% | CRITICAL |
| `TARGET_OFFICE_ID` | Nullable(String) | 7.83% | 0.0% | 0.0% | MEDIUM |
| `UPDATED_BY` | Nullable(String) | 7.23% | 0.0% | 0.0% | MEDIUM |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 6.63% | 0.0% | 0.0% | MEDIUM |
| `CHECK_CONDITION` | Nullable(String) | 0.6% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.htconsumer_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `THIRD_PARTY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TEMP_SUPPLY` | Nullable(String) | 97.18% | 0.0% | 0.0% | CRITICAL |
| `COL_SEGREGATED` | Nullable(String) | 96.95% | 0.0% | 0.0% | CRITICAL |
| `NET_METERING` | Nullable(String) | 92.47% | 0.0% | 0.0% | CRITICAL |
| `SMT_MTR` | Nullable(String) | 42.44% | 0.0% | 0.0% | HIGH |
| `METER_ID` | Nullable(String) | 27.73% | 0.0% | 0.0% | HIGH |
| `FLAG` | Nullable(String) | 27.28% | 0.0% | 0.0% | HIGH |
| `MTR_NO` | Nullable(String) | 12.56% | 0.0% | 0.0% | MEDIUM |
| `METER_MAKE` | Nullable(String) | 12.41% | 0.0% | 0.0% | MEDIUM |
| `RDG_DATE` | Nullable(DateTime64(3)) | 5.3% | 0.0% | 0.0% | MEDIUM |
| `ADDRESS3` | Nullable(String) | 0.98% | 0.0% | 0.0% | LOW |
| `ADDRESS1` | Nullable(String) | 0.16% | 0.0% | 0.0% | LOW |
| `ADDRESS2` | Nullable(String) | 0.07% | 0.0% | 0.0% | LOW |
| `METER_TYPE` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.htconsumer_m_cellabs`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `TEMP_SUPPLY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `THIRD_PARTY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `COL_SEGREGATED` | Nullable(String) | 96.3% | 0.0% | 0.0% | CRITICAL |
| `NET_METERING` | Nullable(String) | 90.26% | 0.0% | 0.0% | CRITICAL |
| `SMT_MTR` | Nullable(String) | 27.01% | 0.0% | 0.0% | HIGH |
| `METER_ID` | Nullable(String) | 11.61% | 0.0% | 0.0% | MEDIUM |
| `FLAG` | Nullable(String) | 11.02% | 0.0% | 0.0% | MEDIUM |
| `ADDRESS3` | Nullable(String) | 1.02% | 0.0% | 0.0% | LOW |
| `RDG_DATE` | Nullable(DateTime64(3)) | 0.35% | 0.0% | 0.0% | LOW |
| `ADDRESS2` | Nullable(String) | 0.07% | 0.0% | 0.0% | LOW |
| `ADDRESS1` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.htscs_mapping`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `HT_MDAS_SECID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TEMP_SUPPLY` | Nullable(String) | 99.89% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 71.21% | 0.0% | 0.0% | CRITICAL |
| `USERNAME` | Nullable(String) | 15.29% | 0.0% | 0.0% | MEDIUM |
| `SUBSTATION_ID` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |
| `IP_ADDRESS` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.inspection_scs`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AAO_ACTION_TAKEN` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AAO_ACTION` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AAO_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RJ_NUMBER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RJ_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RJ_AMOUNT` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AAO_UPDATE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHECK_CONDITION` | Nullable(String) | 99.94% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 99.68% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 99.68% | 0.0% | 0.0% | CRITICAL |
| `IS_UPDATED` | Nullable(String) | 99.67% | 0.0% | 0.0% | CRITICAL |
| `EXPORT_KVAH` | Nullable(Float64) | 97.69% | 0.0% | 0.0% | CRITICAL |
| `EXPORT_KWH` | Nullable(Float64) | 97.65% | 0.0% | 1.07% | CRITICAL |
| `EXCEPTION_TYPE` | Nullable(String) | 92.65% | 0.0% | 0.0% | CRITICAL |
| `INSP_REMARKS` | Nullable(String) | 88.42% | 0.0% | 0.0% | CRITICAL |
| `MTR_ID` | Nullable(String) | 87.33% | 0.0% | 0.0% | CRITICAL |
| `DISTRIBUTION_NAME` | Nullable(String) | 87.21% | 0.0% | 0.0% | CRITICAL |
| `CONSUMER_ADD` | Nullable(String) | 86.18% | 0.0% | 0.0% | CRITICAL |
| `RDG_KVAH` | Nullable(String) | 81.08% | 0.0% | 0.0% | CRITICAL |
| `CASENO` | Nullable(String) | 72.68% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 67.23% | 0.0% | 0.0% | CRITICAL |
| `TYPE_OF_IRREGULARITY` | Nullable(String) | 59.21% | 0.0% | 0.0% | CRITICAL |
| `CMD` | Nullable(Float64) | 30.72% | 0.0% | 0.0% | HIGH |
| `RMD_FLAG` | Nullable(String) | 27.64% | 0.0% | 0.0% | HIGH |
| `RMD_MONTH` | Nullable(String) | 12.4% | 0.0% | 0.0% | MEDIUM |
| `TCSEAL_1` | Nullable(String) | 9.73% | 0.0% | 0.0% | MEDIUM |
| `TCSEAL_2` | Nullable(String) | 8.01% | 0.0% | 0.0% | MEDIUM |
| `REMARKS` | Nullable(String) | 1.38% | 0.14% | 0.0% | LOW |
| `IRPORT` | Nullable(String) | 1.22% | 0.0% | 0.0% | LOW |
| `MTR_LOCATION` | Nullable(String) | 1.22% | 0.0% | 0.0% | LOW |
| `METER_NUM` | Nullable(String) | 0.89% | 0.0% | 0.0% | LOW |
| `MAKE` | Nullable(String) | 0.89% | 0.0% | 0.0% | LOW |
| `METER_TYPE` | Nullable(String) | 0.89% | 0.0% | 0.0% | LOW |
| `CAPACITY` | Nullable(String) | 0.89% | 0.0% | 0.0% | LOW |
| `RDG_KWH` | Nullable(String) | 0.89% | 0.0% | 0.0% | LOW |
| `CONSUMER_NAME` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `PHASE` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.interruptions_33kvdaywise`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CREATED_DATE` | Nullable(DateTime64(3)) | 88.24% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.ltmtrstatus_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `BEHAVIOUR_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `GOVT_LETTER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `BILL_BASIS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 95.24% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 19.05% | 0.0% | 0.0% | MEDIUM |
| `TARGET_OFFICE_ID` | Nullable(String) | 9.52% | 0.0% | 0.0% | MEDIUM |
| `SUBMODULE_ID` | Nullable(String) | 4.76% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.mats_insp_services_list`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `LATITUDE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LONGITUDE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ENTRY_SOURCE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `INSPECTION_DT` | Nullable(DateTime64(3)) | 82.04% | 0.0% | 0.0% | CRITICAL |
| `INSPECTION_BY` | Nullable(String) | 82.04% | 0.0% | 0.0% | CRITICAL |
| `INSP_ROLE` | Nullable(String) | 2.9% | 0.0% | 0.0% | LOW |
| `CREATED_BY` | Nullable(String) | 2.9% | 0.0% | 0.0% | LOW |
| `CREATED_DT` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% | LOW |
| `RECORD_STATUS` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.meter_inst_approval`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `INST_DT1` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TC_SEAL3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_FIN_RDG_KVAH` | Nullable(String) | 99.64% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_COND` | Nullable(String) | 99.08% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_TYPE` | Nullable(String) | 99.08% | 0.0% | 0.0% | CRITICAL |
| `QC_REMARKS` | Nullable(String) | 87.8% | 0.0% | 0.0% | CRITICAL |
| `QC_REMARKS_DT` | Nullable(DateTime64(3)) | 87.79% | 0.0% | 0.0% | CRITICAL |
| `COMPLAINT_ID` | Nullable(String) | 83.29% | 0.0% | 0.0% | CRITICAL |
| `TC_SEAL2` | Nullable(String) | 82.44% | 0.0% | 0.0% | CRITICAL |
| `MTR_STATUS` | Nullable(Float64) | 5.95% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_FIN_MD_KW` | Nullable(String) | 5.87% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_FIN_RDG_KWH` | Nullable(String) | 5.86% | 0.0% | 0.0% | MEDIUM |
| `METER_LOC` | Nullable(String) | 4.53% | 0.0% | 0.0% | LOW |
| `MI_PRIORITY` | Nullable(String) | 4.45% | 0.0% | 0.0% | LOW |
| `OLD_MTR_MK` | Nullable(String) | 3.57% | 0.0% | 0.0% | LOW |
| `OLD_MTR_SNO` | Nullable(String) | 3.56% | 0.0% | 0.0% | LOW |
| `BI_DIRECTIONAL` | Nullable(String) | 3.27% | 0.0% | 0.0% | LOW |
| `SECTION_NAME` | Nullable(String) | 3.15% | 0.0% | 0.0% | LOW |
| `VALIDATION` | Nullable(String) | 1.45% | 0.0% | 0.0% | LOW |
| `UTILITY_VEIRFICATION` | Nullable(String) | 1.45% | 0.0% | 0.0% | LOW |
| `SCNO` | Nullable(String) | 0.94% | 0.0% | 0.0% | LOW |
| `UKSCNO` | Nullable(String) | 0.41% | 0.0% | 0.0% | LOW |
| `CONTR_APPR_DATE` | Nullable(DateTime64(3)) | 0.11% | 0.0% | 0.0% | LOW |
| `SUPERV_APPR_DATE` | Nullable(DateTime64(3)) | 0.11% | 0.0% | 0.0% | LOW |
| `LAT` | Nullable(String) | 0.06% | 0.0% | 0.0% | LOW |
| `LANG` | Nullable(String) | 0.06% | 0.0% | 0.0% | LOW |
| `TC_SEAL1` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `CONTR_STATUS` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `REPLACEMENT_REASON` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.meterid_changes_track`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CHANGE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.mob_lc_request_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CONSUMERS_COUNT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LC_BFORE_IMAGE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LC_AFTER_IMAGE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `POLE_NUMBERS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CREATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHECK_CONDITION` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ACTION` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DE_REMARKS` | Nullable(String) | 71.67% | 0.0% | 0.0% | CRITICAL |
| `DE_APPROVED_DT` | Nullable(DateTime64(3)) | 71.14% | 0.0% | 0.0% | CRITICAL |
| `NOTIFICATION_GIVEN` | Nullable(String) | 71.14% | 0.0% | 0.0% | CRITICAL |
| `LC_REJECTION_REMARKS` | Nullable(String) | 68.22% | 0.0% | 0.0% | CRITICAL |
| `AEREQ_REMARKS` | Nullable(String) | 45.31% | 0.0% | 0.0% | HIGH |
| `FRD_BY` | Nullable(String) | 43.67% | 0.0% | 0.0% | HIGH |
| `FRD_DT` | Nullable(DateTime64(3)) | 43.67% | 0.0% | 0.0% | HIGH |
| `LC_RETURN_DT` | Nullable(DateTime64(3)) | 35.24% | 0.0% | 0.0% | HIGH |
| `LC_NO` | Nullable(String) | 35.19% | 0.0% | 0.0% | HIGH |
| `LC_ISSUED_BY` | Nullable(String) | 35.19% | 0.0% | 0.0% | HIGH |
| `LC_DATE` | Nullable(DateTime64(3)) | 35.19% | 0.0% | 0.0% | HIGH |
| `FROM_DATE` | Nullable(DateTime64(3)) | 19.1% | 0.0% | 0.0% | MEDIUM |
| `TODATE` | Nullable(DateTime64(3)) | 19.1% | 0.0% | 0.0% | MEDIUM |
| `FROM_TIME` | Nullable(String) | 19.1% | 0.0% | 0.0% | MEDIUM |
| `TO_TIME` | Nullable(String) | 19.1% | 0.0% | 0.0% | MEDIUM |
| `APPROVED_REMARKS` | Nullable(String) | 12.02% | 0.0% | 0.0% | MEDIUM |
| `REQ_APPROVED_DATE` | Nullable(DateTime64(3)) | 6.87% | 0.0% | 0.0% | MEDIUM |
| `G_LAT` | Nullable(String) | 4.25% | 0.0% | 0.0% | LOW |
| `G_LONG` | Nullable(String) | 4.25% | 0.0% | 0.0% | LOW |
| `REQ_APPROVED_BY` | Nullable(String) | 0.18% | 0.0% | 0.0% | LOW |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 0.17% | 0.0% | 0.0% | LOW |
| `UPDATED_BY` | Nullable(String) | 0.17% | 0.0% | 0.0% | LOW |
| `LC_REMARKS` | Nullable(String) | 0.08% | 0.0% | 0.0% | LOW |
| `APPROVE_AUTH` | Nullable(String) | 0.06% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.nctcategory_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `NEW_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `NEW_CAT_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 87.8% | 0.0% | 0.0% | CRITICAL |
| `SUBMODULE_ID` | Nullable(String) | 87.8% | 0.0% | 0.0% | CRITICAL |
| `TARGET_OFFICE_ID` | Nullable(String) | 85.37% | 0.0% | 0.0% | CRITICAL |
| `FLAG5` | Nullable(String) | 51.22% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 48.78% | 0.0% | 0.0% | HIGH |
| `FLAG2` | Nullable(String) | 39.02% | 0.0% | 0.0% | HIGH |
| `UPDATED_BY` | Nullable(String) | 24.39% | 0.0% | 0.0% | HIGH |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 21.95% | 0.0% | 0.0% | HIGH |
| `SERVICE_LEVEL` | Nullable(Int64) | 21.95% | 0.0% | 0.0% | HIGH |
| `REGISTRATION_FEE` | Nullable(Float64) | 21.95% | 0.0% | 78.05% | HIGH |
| `INSPECTION_DURATION` | Nullable(Int64) | 21.95% | 0.0% | 0.0% | HIGH |
| `CMD_LIMIT` | Nullable(Int64) | 21.95% | 0.0% | 0.0% | HIGH |

### `epdatabank.oracle.office_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `RAPDRP_PHASE` | Nullable(String) | 70.0% | 0.0% | 0.0% | CRITICAL |
| `TOWN` | Nullable(String) | 68.82% | 0.0% | 0.0% | CRITICAL |
| `DIV_EMAIL` | Nullable(String) | 21.76% | 0.0% | 0.0% | HIGH |
| `SEC_EMAIL` | Nullable(String) | 11.18% | 0.0% | 0.0% | MEDIUM |
| `SUBDIV_EMAIL` | Nullable(String) | 10.0% | 0.0% | 0.0% | MEDIUM |
| `SLAT` | Nullable(Float64) | 6.18% | 0.0% | 0.0% | MEDIUM |
| `SLONG` | Nullable(Float64) | 6.18% | 0.0% | 0.0% | MEDIUM |
| `ERO_MOBILE` | Nullable(String) | 5.59% | 0.0% | 0.0% | MEDIUM |
| `MANDAL_CODE` | Nullable(String) | 4.41% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.overload_dtr`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `REMARKS` | String | 0.0% | 99.45% | 0.0% | CRITICAL |
| `UPDATED_BY` | String | 0.0% | 99.45% | 0.0% | CRITICAL |

### `epdatabank.oracle.overload_dtr_old`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CREATED_DATE` | Nullable(DateTime64(3)) | 15.27% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.phase_reversal_events`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `net_metering` | LowCardinality(String) | 0.0% | 46.48% | 0.0% | HIGH |
| `mtr_typ` | LowCardinality(String) | 0.0% | 1.01% | 0.0% | LOW |

### `epdatabank.oracle.redings_amr`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG_TOD` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `EXP_FLAG` | Nullable(String) | 99.9% | 0.0% | 0.0% | CRITICAL |
| `T1PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% | CRITICAL |
| `T2PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% | CRITICAL |
| `T3PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% | CRITICAL |
| `T4PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% | CRITICAL |
| `T5PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% | CRITICAL |
| `T6PREV_RDG_KVA` | Nullable(Float64) | 97.83% | 0.0% | 0.0% | CRITICAL |
| `T1PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% | CRITICAL |
| `T2PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% | CRITICAL |
| `T3PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% | CRITICAL |
| `T4PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% | CRITICAL |
| `T5PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.0% | CRITICAL |
| `T6PREV_RDG_KWH` | Nullable(Float64) | 97.78% | 0.0% | 0.01% | CRITICAL |
| `PREV_RDG_IMP_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.23% | CRITICAL |
| `PREV_RDG_IMP_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 0.0% | CRITICAL |
| `T1PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% | CRITICAL |
| `T1PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 0.0% | CRITICAL |
| `T2PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% | CRITICAL |
| `T2PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 0.0% | CRITICAL |
| `T3PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% | CRITICAL |
| `T3PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 0.0% | CRITICAL |
| `T4PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% | CRITICAL |
| `T4PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 0.0% | CRITICAL |
| `T5PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% | CRITICAL |
| `T5PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 0.0% | CRITICAL |
| `T6PREV_IMP_RDG_KWH` | Nullable(Float64) | 97.34% | 0.0% | 2.5% | CRITICAL |
| `T6PREV_IMP_RDG_KVAH` | Nullable(Float64) | 97.34% | 0.0% | 0.0% | CRITICAL |
| `SMT_FLAG` | Nullable(String) | 78.6% | 0.0% | 0.0% | CRITICAL |
| `T1PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.0% | MEDIUM |
| `T2PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.0% | MEDIUM |
| `T3PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.0% | MEDIUM |
| `T4PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.0% | MEDIUM |
| `T5PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.0% | MEDIUM |
| `T6PRST_RDG_KVA` | Nullable(Float64) | 13.77% | 0.0% | 0.0% | MEDIUM |
| `T1PRST_RDG_KVAH` | Nullable(Float64) | 0.29% | 0.0% | 0.0% | LOW |
| `T1PRST_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 0.07% | LOW |
| `T3PREV_RDG_KVAH` | Nullable(Float64) | 0.26% | 0.0% | 0.0% | LOW |
| `T4PREV_RDG_KVAH` | Nullable(Float64) | 0.26% | 0.0% | 0.0% | LOW |
| `PREV_RDG_EXP_KWH` | Nullable(Float64) | 0.26% | 0.0% | 88.26% | LOW |
| `T1PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 98.16% | LOW |
| `T2PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 94.24% | LOW |
| `T3PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 94.25% | LOW |
| `T4PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 94.48% | LOW |
| `T5PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 97.85% | LOW |
| `T6PREV_EXP_RDG_KWH` | Nullable(Float64) | 0.26% | 0.0% | 99.2% | LOW |
| `PREV_RDG_EXP_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 0.0% | LOW |
| `T1PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 0.0% | LOW |
| `T2PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 0.0% | LOW |
| `T3PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 0.0% | LOW |
| `T4PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 0.0% | LOW |
| `T5PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 0.0% | LOW |
| `T6PREV_EXP_RDG_KVAH` | Nullable(Float64) | 0.24% | 0.0% | 0.0% | LOW |
| `T1PREV_RDG_KVAH` | Nullable(Float64) | 0.2% | 0.0% | 0.0% | LOW |
| `T2PREV_RDG_KVAH` | Nullable(Float64) | 0.2% | 0.0% | 0.0% | LOW |
| `T6PREV_RDG_KVAH` | Nullable(Float64) | 0.2% | 0.0% | 0.0% | LOW |
| `T5PREV_RDG_KVAH` | Nullable(Float64) | 0.14% | 0.0% | 0.0% | LOW |
| `PREV_RDG_KWH` | Nullable(Float64) | 0.11% | 0.0% | 0.15% | LOW |
| `PREV_RDG_KVAH` | Nullable(Float64) | 0.11% | 0.0% | 0.0% | LOW |
| `PREV_RDG_KVA` | Nullable(Float64) | 0.09% | 0.0% | 0.0% | LOW |
| `METER_MAKE` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |
| `MTR_NO` | Nullable(String) | 0.04% | 0.0% | 0.0% | LOW |
| `PRST_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 0.02% | LOW |
| `PRST_RDG_KVA` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |
| `PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |
| `T2PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |
| `T3PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |
| `T4PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |
| `T5PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |
| `T6PRST_RDG_KVAH` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |
| `PRST_RDG_EXP_KWH` | Nullable(Float64) | 0.03% | 0.0% | 87.98% | LOW |
| `T1PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 97.92% | LOW |
| `T2PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 93.46% | LOW |
| `T3PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 93.16% | LOW |
| `T4PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 93.48% | LOW |
| `T5PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 97.65% | LOW |
| `T6PRST_EXP_RDG_KWH` | Nullable(Float64) | 0.03% | 0.0% | 99.21% | LOW |
| `PREV_RDG_DATE` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% | LOW |
| `PRST_RDG_IMP_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.52% | LOW |
| `T1PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.81% | LOW |
| `T2PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.54% | LOW |
| `T3PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.52% | LOW |
| `T4PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.53% | LOW |
| `T5PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.55% | LOW |
| `T6PRST_IMP_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 73.59% | LOW |

### `epdatabank.oracle.saidi_saifi_smartscs_daywise`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `TOT_SMS` | Nullable(Float64) | 58.63% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sap_ptr_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MANUFSERIALNO` | Nullable(String) | 0.07% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.section_profiling`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CREATED_DATE` | Nullable(DateTime64(3)) | 12.72% | 0.0% | 0.0% | MEDIUM |
| `MAIFI` | Nullable(Float64) | 1.49% | 0.0% | 0.0% | LOW |
| `SAIFI` | Nullable(Float64) | 1.42% | 0.0% | 0.0% | LOW |
| `CAIDI` | Nullable(String) | 0.88% | 0.0% | 0.0% | LOW |
| `SAIDI` | Nullable(String) | 0.82% | 0.0% | 0.0% | LOW |
| `SAIDI_DTR` | Nullable(String) | 0.82% | 0.0% | 0.0% | LOW |
| `SAIFI_DTR` | Nullable(Float64) | 0.82% | 0.0% | 0.0% | LOW |
| `SMS_SAIDI` | Nullable(String) | 0.53% | 0.0% | 0.0% | LOW |
| `SMS_SAIFI` | Nullable(Float64) | 0.53% | 0.0% | 0.0% | LOW |
| `TOT_SMS` | Nullable(Float64) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.section_profilingN`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CREATED_DATE` | Nullable(DateTime64(3)) | 12.72% | 0.0% | 0.0% | MEDIUM |
| `MAIFI` | Nullable(Float64) | 1.49% | 0.0% | 0.0% | LOW |
| `SAIFI` | Nullable(Float64) | 1.42% | 0.0% | 0.0% | LOW |
| `CAIDI` | Nullable(String) | 0.88% | 0.0% | 0.0% | LOW |
| `SAIDI` | Nullable(String) | 0.82% | 0.0% | 0.0% | LOW |
| `SAIDI_DTR` | Nullable(String) | 0.82% | 0.0% | 0.0% | LOW |
| `SAIFI_DTR` | Nullable(Float64) | 0.82% | 0.0% | 0.0% | LOW |
| `SMS_SAIDI` | Nullable(String) | 0.53% | 0.0% | 0.0% | LOW |
| `SMS_SAIFI` | Nullable(Float64) | 0.53% | 0.0% | 0.0% | LOW |
| `TOT_SMS` | Nullable(Float64) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.sm_abnormal_low`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `SM_UNITS` | Nullable(Float64) | 0.0% | 0.0% | 11.09% | LOW |

### `epdatabank.oracle.sm_api_request_cancel`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `RESPONSE_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RES_API_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RES_API_FLAG_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REJECTION_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REJ_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_billstop_requests`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 71.43% | 0.0% | 0.0% | CRITICAL |
| `METER_DISMANTLE_DT` | Nullable(DateTime64(3)) | 0.89% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.sm_capex_processed`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_complaint_request`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CREATE_DT` | Nullable(DateTime64(3)) | 0.28% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.sm_cons_consent`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 99.44% | 0.0% | 0.0% | CRITICAL |
| `TENANT_EMAIL` | Nullable(String) | 88.9% | 0.0% | 0.0% | CRITICAL |
| `TENANT_MOBILE` | Nullable(Int64) | 70.41% | 0.0% | 0.0% | CRITICAL |
| `TNT_WHATSAPP` | Nullable(String) | 70.41% | 0.0% | 0.0% | CRITICAL |
| `OWNER_EMAIL` | Nullable(String) | 68.2% | 0.0% | 0.0% | CRITICAL |
| `OWNER_MOBILE` | Nullable(Int64) | 2.73% | 0.0% | 0.0% | LOW |
| `OWNR_WHATSAPP` | Nullable(String) | 2.73% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.sm_dtr_survey_details`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DTR_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_FROM` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DT_NAME_PLATE_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DT_PHOT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_NUMBER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SMC_BOX` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AESL_SENT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_MASTER_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FDR_REJECT_REASON` | Nullable(String) | 96.97% | 0.0% | 0.0% | CRITICAL |
| `PH_REJECT_REASON` | Nullable(String) | 94.92% | 0.0% | 0.0% | CRITICAL |
| `CAP_REJECT_REASON` | Nullable(String) | 94.68% | 0.0% | 0.0% | CRITICAL |
| `APR_STATUS` | Nullable(String) | 88.64% | 0.0% | 0.0% | CRITICAL |
| `REJECT_DATE` | Nullable(DateTime64(3)) | 88.64% | 0.0% | 0.0% | CRITICAL |
| `REJECTED_BY` | Nullable(String) | 88.64% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_MAKE` | Nullable(String) | 88.4% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_SNO` | Nullable(String) | 87.0% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX` | Nullable(String) | 81.54% | 0.0% | 0.0% | CRITICAL |
| `SUP_LOGINID` | Nullable(String) | 78.74% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_LTCABLE_STATUS` | Nullable(String) | 78.42% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_COND` | Nullable(String) | 78.39% | 0.0% | 0.0% | CRITICAL |
| `CONT_REMARKS` | Nullable(String) | 78.37% | 0.0% | 0.0% | CRITICAL |
| `SUP_REMARKS` | Nullable(String) | 78.37% | 0.0% | 0.0% | CRITICAL |
| `LT_SERVICE_CABLE` | Nullable(String) | 78.28% | 0.0% | 0.0% | CRITICAL |
| `CONT_LOGINID` | Nullable(String) | 78.03% | 0.0% | 0.0% | CRITICAL |
| `CONT_STATUS` | Nullable(String) | 78.03% | 0.0% | 0.0% | CRITICAL |
| `CONT_APR_DT` | Nullable(DateTime64(3)) | 78.03% | 0.0% | 0.0% | CRITICAL |
| `SUP_STATUS` | Nullable(String) | 78.03% | 0.0% | 0.0% | CRITICAL |
| `SUP_APPR_DT` | Nullable(DateTime64(3)) | 78.03% | 0.0% | 0.0% | CRITICAL |
| `CT_RATIO` | Nullable(String) | 74.93% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_AVAILABLE` | Nullable(String) | 71.13% | 0.0% | 0.0% | CRITICAL |
| `MTR_SHIFT_AVAILABLE` | Nullable(String) | 71.13% | 0.0% | 0.0% | CRITICAL |
| `CABLE_MARGIN_AVAILABLE` | Nullable(String) | 71.12% | 0.0% | 0.0% | CRITICAL |
| `MTR_ACCESSIBLE` | Nullable(String) | 64.5% | 0.0% | 0.0% | CRITICAL |
| `MODEM_AVAILABLE` | Nullable(String) | 64.5% | 0.0% | 0.0% | CRITICAL |
| `CT_UNIT_AVAILABLE` | Nullable(String) | 64.5% | 0.0% | 0.0% | CRITICAL |
| `IS_MTR_HEALTHY` | Nullable(String) | 55.26% | 0.0% | 0.0% | CRITICAL |
| `LOC_ACCURACY` | Nullable(String) | 34.16% | 0.0% | 0.0% | HIGH |
| `DTR_CONS_DENSITY` | Nullable(String) | 34.16% | 0.0% | 0.0% | HIGH |
| `DTR_BODY_EARTHING` | Nullable(String) | 20.89% | 0.0% | 0.0% | HIGH |
| `IS_DTR_NAMEPLATE_VISIBLE` | Nullable(String) | 13.6% | 0.0% | 0.0% | MEDIUM |
| `REMARKS` | Nullable(String) | 0.0% | 2.53% | 0.0% | LOW |
| `CAPACITY` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `DT_PHASE` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `AREA_TYPE` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `MTR_AVAILABLE` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `AB_SWITCH` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `POWER_CABLE_TYPE` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `POWER_CABLE_LENGTH` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `LT_OG_CIRCUITS` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `LAT` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |
| `LANG` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.sm_ht_analytics_new`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `AREA` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OPERATOR_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SIM_IMEINO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `GOLIVE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `QR_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `METER_CONSTANT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CONSUMER_EMAIL` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `EPDCL_EMAIL` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_KVA_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_STATUS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MC_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MTR_SITE_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DLIST_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CTMTR_INSP_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CTMTR_INSP_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHKMTR_CHANGE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MISMATCH_COMP_ID_RDG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MISMATCH_COMP_ID_SNO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MISMATCH_COMP_ID_PHASE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MISMATCH_REMARKS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `EPDCL_MOBILENO` | Nullable(Int64) | 99.94% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 99.94% | 0.0% | 0.0% | CRITICAL |
| `PRIORITY` | Nullable(String) | 99.94% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_BY` | Nullable(String) | 99.91% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DT` | Nullable(DateTime64(3)) | 99.89% | 0.0% | 0.0% | CRITICAL |
| `MTR_STATUS` | Nullable(String) | 97.02% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_MD_KW_EXP` | Nullable(Float64) | 96.56% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_FN_KWH_EXP` | Nullable(Float64) | 96.53% | 0.0% | 0.11% | CRITICAL |
| `OLD_MTR_FN_KVAH_EXP` | Nullable(Float64) | 96.53% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_MD_KVA_EXP` | Nullable(Float64) | 96.53% | 0.0% | 0.0% | CRITICAL |
| `MTR_INITIAL_RDG_KWH_EXP` | Nullable(String) | 95.67% | 0.0% | 0.0% | CRITICAL |
| `BILL_MODE` | Nullable(String) | 95.41% | 0.0% | 0.0% | CRITICAL |
| `BI_DIRECTIONAL` | Nullable(String) | 95.41% | 0.0% | 0.0% | CRITICAL |
| `CHNAGE_DT` | Nullable(DateTime64(3)) | 95.41% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL4` | Nullable(String) | 94.15% | 0.0% | 0.0% | CRITICAL |
| `COMPLAINT_ID` | Nullable(String) | 90.9% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL3` | Nullable(String) | 88.26% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL2` | Nullable(String) | 87.98% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL1` | Nullable(String) | 80.37% | 0.0% | 0.0% | CRITICAL |
| `MTR_MAKE_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% | CRITICAL |
| `MTR_SNO_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% | CRITICAL |
| `MTR_PH_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% | CRITICAL |
| `MTR_KWH_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% | CRITICAL |
| `MTR_KVAH_VALID` | Nullable(String) | 70.5% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_SEAL2` | Nullable(String) | 32.8% | 0.0% | 0.0% | HIGH |
| `OLD_MTR_SEAL1` | Nullable(String) | 27.35% | 0.0% | 0.0% | HIGH |
| `MTR_INITIAL_RDG_KVAH_EXP` | Nullable(String) | 13.31% | 0.0% | 0.0% | MEDIUM |
| `OLD_METERKVAH_PHOTO` | Nullable(String) | 10.65% | 0.0% | 0.0% | MEDIUM |
| `CHANGE_SLIP_PHOTO` | Nullable(String) | 9.9% | 0.0% | 0.0% | MEDIUM |
| `SECTION` | Nullable(String) | 9.3% | 0.0% | 0.0% | MEDIUM |
| `HT_TEST_REPORT` | Nullable(String) | 9.21% | 0.0% | 0.0% | MEDIUM |
| `METER_LOCATION` | Nullable(String) | 9.04% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_MD_KVA` | Nullable(Float64) | 8.98% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_MD_KW` | Nullable(Float64) | 8.98% | 0.0% | 0.0% | MEDIUM |
| `CONSUMER_MOBILENO` | Nullable(Int64) | 8.95% | 0.0% | 0.0% | MEDIUM |
| `CHECK_METER` | Nullable(String) | 8.95% | 0.0% | 0.0% | MEDIUM |
| `OLD_METERKWH_PHOTO` | Nullable(String) | 8.81% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_FN_KWH` | Nullable(Float64) | 8.78% | 0.0% | 0.32% | MEDIUM |
| `OLD_MTR_FN_KVAH` | Nullable(Float64) | 8.78% | 0.0% | 0.0% | MEDIUM |
| `DTR_STRUCTURE_CODE` | Nullable(String) | 8.72% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_MAKE` | Nullable(String) | 8.72% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_SNO` | Nullable(String) | 8.72% | 0.0% | 0.0% | MEDIUM |
| `OLD_METER_CONDITION` | Nullable(String) | 8.72% | 0.0% | 0.0% | MEDIUM |
| `OLD_METERNO_PHOTO` | Nullable(String) | 8.72% | 0.0% | 0.0% | MEDIUM |
| `FEEDER_CODE` | Nullable(String) | 8.69% | 0.0% | 0.0% | MEDIUM |
| `TTB_SEAL2` | Nullable(String) | 7.52% | 0.0% | 0.0% | MEDIUM |
| `TTB_SEAL1` | Nullable(String) | 7.35% | 0.0% | 0.0% | MEDIUM |
| `NEW_METERKVAH_PHOTO` | Nullable(String) | 1.84% | 0.0% | 0.0% | LOW |
| `NIC_CARD_SEAL` | Nullable(String) | 0.26% | 0.0% | 0.0% | LOW |
| `EPCCB_UPDATE` | Nullable(String) | 0.23% | 0.0% | 0.0% | LOW |
| `CT_RATIO` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |
| `NEW_METERNO_PHOTO` | Nullable(String) | 0.09% | 0.0% | 0.0% | LOW |
| `LATITUDE` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |
| `LONGITUDE` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |
| `REJECTED_BY` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |
| `MTR_INITIAL_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 80.52% | LOW |

### `epdatabank.oracle.sm_ht_nscreq`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `NET_METER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REQUEST_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DESCRIPTION` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CONS_NUM` | Nullable(String) | 89.53% | 0.0% | 0.0% | CRITICAL |
| `REQ_TYPE` | Nullable(String) | 46.05% | 0.0% | 0.0% | HIGH |
| `SAP_SENT` | Nullable(String) | 19.57% | 0.0% | 0.0% | MEDIUM |
| `CHECK_CONDITION` | Nullable(String) | 2.17% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.sm_installers`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_invoice_processed`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UTILITY_DOC2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PMA_DOC2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PH1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PH3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LTCT` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `HTCT` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DT_METER` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FEEDER_METER` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AMISP_DOC2` | Nullable(String) | 96.97% | 0.0% | 0.0% | CRITICAL |
| `UTILITY_DOC` | Nullable(String) | 90.91% | 0.0% | 0.0% | CRITICAL |
| `PMA_DOC` | Nullable(String) | 90.91% | 0.0% | 0.0% | CRITICAL |
| `INVOICE_SUB_DT` | Nullable(DateTime64(3)) | 87.88% | 0.0% | 0.0% | CRITICAL |
| `DISPATCH_NO` | Nullable(String) | 75.76% | 0.0% | 0.0% | CRITICAL |
| `DISPATCH_DATE` | Nullable(DateTime64(3)) | 63.64% | 0.0% | 0.0% | CRITICAL |
| `BILL_MONTH` | Nullable(String) | 63.64% | 0.0% | 0.0% | CRITICAL |
| `TOTAL_SLA_PENALTY` | Nullable(Float64) | 60.61% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 57.58% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 57.58% | 0.0% | 0.0% | CRITICAL |
| `SLA_PENALTY_CALC` | Nullable(Float64) | 42.42% | 0.0% | 0.0% | HIGH |
| `INV_FROM_DT` | Nullable(DateTime64(3)) | 6.06% | 0.0% | 0.0% | MEDIUM |
| `INV_TO_DT` | Nullable(DateTime64(3)) | 6.06% | 0.0% | 0.0% | MEDIUM |
| `AMISP_DOC` | Nullable(String) | 3.03% | 0.0% | 0.0% | LOW |
| `WITHHOLD_AMT` | Nullable(Float64) | 0.0% | 0.0% | 87.88% | LOW |
| `OTHER_WITHHOLD_AMT` | Nullable(Float64) | 0.0% | 0.0% | 93.94% | LOW |

### `epdatabank.oracle.sm_manual_complaint`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `COMPLAINT_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CREATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_master_datapush`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `METHOD_URL` | Nullable(String) | 44.44% | 0.0% | 0.0% | HIGH |
| `JOB_START_TIME` | Nullable(DateTime64(3)) | 11.11% | 0.0% | 0.0% | MEDIUM |
| `JOB_END_TIME` | Nullable(DateTime64(3)) | 11.11% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.sm_meter_unit_rate`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `CREATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CREATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_opex_processed`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_request_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_sat_offered_data`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `VERIF_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AESL_SENT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `BILLING_STATUS` | Nullable(String) | 99.56% | 0.0% | 0.0% | CRITICAL |
| `CHANGE_DATE` | Nullable(DateTime64(3)) | 99.32% | 0.0% | 0.0% | CRITICAL |
| `RECORD_STATUS` | Nullable(String) | 7.85% | 0.0% | 0.0% | MEDIUM |
| `EXCLUSION_REMARKS` | Nullable(String) | 7.85% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.sm_sla_penalty`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `STATUS` | String | 0.0% | 100.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | String | 0.0% | 100.0% | 0.0% | CRITICAL |
| `CREATED_BY` | String | 0.0% | 25.45% | 0.0% | HIGH |
| `UUID` | String | 0.0% | 1.82% | 0.0% | LOW |
| `OPEX_MONTH` | String | 0.0% | 1.82% | 0.0% | LOW |
| `INVOICE_NO` | String | 0.0% | 1.82% | 0.0% | LOW |
| `RECORD_STATUS` | String | 0.0% | 1.82% | 0.0% | LOW |
| `PENALTY_AMT` | Float64 | 0.0% | 0.0% | 89.09% | LOW |

### `epdatabank.oracle.sm_sla_penalty_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `PENALTY_DESC` | Nullable(String) | 7.69% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.sm_stl_off_rcdc`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_stl_outlier_scs`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `AESL_SENT_REQID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `THRESHOLD_NORMAL_PEAK` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `THRESHOLD_NORMAL_NONPEAK` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AESL_SENT_FLAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AESL_SENT_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OFFICE_ID` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.sm_utility_req_rej`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.sm_vip_consumers`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `PREMISES` | Nullable(String) | 99.95% | 0.0% | 0.0% | CRITICAL |
| `CATEGORY_TYPE` | Nullable(String) | 99.89% | 0.0% | 0.0% | CRITICAL |
| `NATURE_TYPE` | Nullable(String) | 99.89% | 0.0% | 0.0% | CRITICAL |
| `CREATED_BY` | Nullable(String) | 99.89% | 0.0% | 0.0% | CRITICAL |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 66.62% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.oracle.smart_dc_rc_details`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `AESL_DC_ERROR` | Nullable(String) | 97.28% | 0.0% | 0.0% | CRITICAL |
| `CCC_STATUS` | Nullable(String) | 94.65% | 0.0% | 0.0% | CRITICAL |
| `RC_COMPLAINT_ID` | Nullable(String) | 94.44% | 0.0% | 0.0% | CRITICAL |
| `DC_COMPLAINT_ID` | Nullable(String) | 93.84% | 0.0% | 0.0% | CRITICAL |
| `COLL_DT` | Nullable(DateTime64(3)) | 62.56% | 0.0% | 0.0% | CRITICAL |
| `DLIST_AMT` | Nullable(Float64) | 54.49% | 0.0% | 0.0% | CRITICAL |
| `COLL_AMT` | Nullable(Float64) | 54.49% | 0.0% | 8.15% | CRITICAL |
| `RC_SOURCE_BY` | Nullable(String) | 12.74% | 0.0% | 0.0% | MEDIUM |
| `RC_ATTEMPT_TIME` | Nullable(DateTime64(3)) | 12.74% | 0.0% | 0.0% | MEDIUM |
| `RC_RESP_DT` | Nullable(DateTime64(3)) | 10.62% | 0.0% | 0.0% | MEDIUM |
| `RC_KWH` | Nullable(String) | 9.03% | 0.0% | 0.0% | MEDIUM |
| `RC_KVAH` | Nullable(String) | 9.03% | 0.0% | 0.0% | MEDIUM |
| `RC_KVA` | Nullable(String) | 9.03% | 0.0% | 0.0% | MEDIUM |
| `RC_REMARKS` | Nullable(String) | 8.84% | 0.0% | 0.0% | MEDIUM |
| `RECONNECTION_DT` | Nullable(DateTime64(3)) | 8.78% | 0.0% | 0.0% | MEDIUM |
| `RC_REQUEST_DT` | Nullable(DateTime64(3)) | 8.36% | 0.0% | 0.0% | MEDIUM |
| `DC_RESP_DT` | Nullable(DateTime64(3)) | 7.57% | 0.0% | 0.0% | MEDIUM |
| `CONS_ID` | Nullable(String) | 5.97% | 0.0% | 0.0% | MEDIUM |
| `KWH` | Nullable(String) | 5.97% | 0.0% | 0.0% | MEDIUM |
| `KVAH` | Nullable(String) | 5.97% | 0.0% | 0.0% | MEDIUM |
| `KVA` | Nullable(String) | 5.97% | 0.0% | 0.0% | MEDIUM |
| `DISCONNECTION_DT` | Nullable(DateTime64(3)) | 5.77% | 0.0% | 0.0% | MEDIUM |
| `DC_SOURCE_BY` | Nullable(String) | 5.24% | 0.0% | 0.0% | MEDIUM |
| `DC_ATTEMPT_TIME` | Nullable(DateTime64(3)) | 5.24% | 0.0% | 0.0% | MEDIUM |
| `CHECK_CONDITION` | Nullable(String) | 2.8% | 0.0% | 0.0% | LOW |
| `DC_REMARKS` | Nullable(String) | 0.0% | 0.01% | 0.0% | LOW |

### `epdatabank.oracle.smart_dtr_ea`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DEDICATED_DTR` | Nullable(String) | 93.91% | 0.0% | 0.0% | CRITICAL |
| `LOSS_UNITS` | Nullable(Float64) | 20.57% | 0.0% | 5.77% | HIGH |
| `LOSS_PERCENT` | Nullable(Float64) | 20.57% | 0.0% | 0.0% | HIGH |
| `DTR_UNITS` | Nullable(Float64) | 15.75% | 0.0% | 0.61% | MEDIUM |
| `UNITS_SCS` | Nullable(Float64) | 10.55% | 0.0% | 1.19% | MEDIUM |

### `epdatabank.oracle.smart_feeder_ea`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UNITS_FEEDER` | Nullable(Float64) | 7.12% | 0.0% | 0.0% | MEDIUM |
| `NET_UNITS_FEEDER` | Nullable(Float64) | 7.12% | 0.0% | 0.0% | MEDIUM |
| `LOSS_UNITS` | Nullable(String) | 7.12% | 0.0% | 0.0% | MEDIUM |
| `LOSS_PERCENT` | Nullable(String) | 7.12% | 0.0% | 0.0% | MEDIUM |
| `EXP_UNITS_HT` | Nullable(Float64) | 0.0% | 0.0% | 41.42% | LOW |

### `epdatabank.oracle.smart_meters_bba`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `READINGDT_0424` | Nullable(DateTime64(3)) | 10.38% | 0.0% | 0.0% | MEDIUM |
| `READING_0424` | Nullable(Float64) | 10.38% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0424` | Nullable(String) | 10.38% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0424` | Nullable(Float64) | 10.38% | 0.0% | 5.19% | MEDIUM |
| `READINGDT_0624` | Nullable(DateTime64(3)) | 9.74% | 0.0% | 0.0% | MEDIUM |
| `READING_0624` | Nullable(Float64) | 9.74% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0624` | Nullable(String) | 9.74% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0624` | Nullable(Float64) | 9.74% | 0.0% | 5.62% | MEDIUM |
| `FINAL_REDING` | Nullable(Float64) | 9.68% | 0.0% | 0.0% | MEDIUM |
| `READINGDT_0724` | Nullable(DateTime64(3)) | 9.53% | 0.0% | 0.0% | MEDIUM |
| `READING_0724` | Nullable(Float64) | 9.53% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0724` | Nullable(String) | 9.53% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0724` | Nullable(Float64) | 9.53% | 0.0% | 5.41% | MEDIUM |
| `READINGDT_0824` | Nullable(DateTime64(3)) | 9.32% | 0.0% | 0.0% | MEDIUM |
| `READING_0824` | Nullable(Float64) | 9.32% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0824` | Nullable(String) | 9.32% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0824` | Nullable(Float64) | 9.32% | 0.0% | 5.48% | MEDIUM |
| `READINGDT_0924` | Nullable(DateTime64(3)) | 9.07% | 0.0% | 0.0% | MEDIUM |
| `READING_0924` | Nullable(Float64) | 9.07% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0924` | Nullable(String) | 9.07% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0924` | Nullable(Float64) | 9.07% | 0.0% | 5.42% | MEDIUM |
| `READINGDT_1024` | Nullable(DateTime64(3)) | 8.9% | 0.0% | 0.0% | MEDIUM |
| `READING_1024` | Nullable(Float64) | 8.9% | 0.0% | 0.0% | MEDIUM |
| `STATUS_1024` | Nullable(String) | 8.9% | 0.0% | 0.0% | MEDIUM |
| `UNITS_1024` | Nullable(Float64) | 8.9% | 0.0% | 5.58% | MEDIUM |
| `READINGDT_1224` | Nullable(DateTime64(3)) | 8.4% | 0.0% | 0.0% | MEDIUM |
| `READING_1224` | Nullable(Float64) | 8.4% | 0.0% | 0.0% | MEDIUM |
| `STATUS_1224` | Nullable(String) | 8.4% | 0.0% | 0.0% | MEDIUM |
| `UNITS_1224` | Nullable(Float64) | 8.4% | 0.0% | 5.61% | MEDIUM |
| `MC_DATE` | Nullable(DateTime64(3)) | 8.16% | 0.0% | 0.0% | MEDIUM |
| `AAO_APPROVED` | Nullable(DateTime64(3)) | 8.16% | 0.0% | 0.0% | MEDIUM |
| `READINGDT_0125` | Nullable(DateTime64(3)) | 8.0% | 0.0% | 0.0% | MEDIUM |
| `READING_0125` | Nullable(Float64) | 8.0% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0125` | Nullable(String) | 8.0% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0125` | Nullable(Float64) | 8.0% | 0.0% | 5.81% | MEDIUM |
| `READING_0225` | Nullable(Float64) | 7.73% | 0.0% | 0.0% | MEDIUM |
| `READINGDT_0225` | Nullable(DateTime64(3)) | 7.72% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0225` | Nullable(String) | 7.72% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0225` | Nullable(Float64) | 7.72% | 0.0% | 5.85% | MEDIUM |
| `READINGDT_0325` | Nullable(DateTime64(3)) | 7.48% | 0.0% | 0.0% | MEDIUM |
| `READING_0325` | Nullable(Float64) | 7.48% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0325` | Nullable(String) | 7.48% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0325` | Nullable(Float64) | 7.48% | 0.0% | 5.58% | MEDIUM |
| `READINGDT_0425` | Nullable(DateTime64(3)) | 6.99% | 0.0% | 0.0% | MEDIUM |
| `READING_0425` | Nullable(Float64) | 6.99% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0425` | Nullable(String) | 6.99% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0425` | Nullable(Float64) | 6.99% | 0.0% | 5.21% | MEDIUM |
| `READINGDT_0625` | Nullable(DateTime64(3)) | 6.6% | 0.0% | 0.0% | MEDIUM |
| `READING_0625` | Nullable(Float64) | 6.6% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0625` | Nullable(String) | 6.6% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0625` | Nullable(Float64) | 6.6% | 0.0% | 6.44% | MEDIUM |
| `REPLACEMENT_REASON` | Nullable(String) | 6.54% | 0.0% | 0.0% | MEDIUM |
| `READINGDT_0725` | Nullable(DateTime64(3)) | 6.43% | 0.0% | 0.0% | MEDIUM |
| `READING_0725` | Nullable(Float64) | 6.43% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0725` | Nullable(String) | 6.43% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0725` | Nullable(Float64) | 6.43% | 0.0% | 6.21% | MEDIUM |
| `READINGDT_0825` | Nullable(DateTime64(3)) | 6.25% | 0.0% | 0.0% | MEDIUM |
| `READING_0825` | Nullable(Float64) | 6.25% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0825` | Nullable(String) | 6.25% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0825` | Nullable(Float64) | 6.25% | 0.0% | 6.38% | MEDIUM |
| `READINGDT_0925` | Nullable(DateTime64(3)) | 6.07% | 0.0% | 0.0% | MEDIUM |
| `READING_0925` | Nullable(Float64) | 6.07% | 0.0% | 0.0% | MEDIUM |
| `STATUS_0925` | Nullable(String) | 6.07% | 0.0% | 0.0% | MEDIUM |
| `UNITS_0925` | Nullable(Float64) | 6.07% | 0.0% | 6.58% | MEDIUM |
| `READINGDT_0524` | Nullable(DateTime64(3)) | 4.8% | 0.0% | 0.0% | LOW |
| `READING_0524` | Nullable(Float64) | 4.8% | 0.0% | 0.0% | LOW |
| `STATUS_0524` | Nullable(String) | 4.8% | 0.0% | 0.0% | LOW |
| `UNITS_0524` | Nullable(Float64) | 4.8% | 0.0% | 10.53% | LOW |
| `READING_1124` | Nullable(Float64) | 3.49% | 0.0% | 0.0% | LOW |
| `READINGDT_1124` | Nullable(DateTime64(3)) | 3.48% | 0.0% | 0.0% | LOW |
| `STATUS_1124` | Nullable(String) | 3.48% | 0.0% | 0.0% | LOW |
| `UNITS_1124` | Nullable(Float64) | 3.48% | 0.0% | 10.67% | LOW |
| `READINGDT_0525` | Nullable(DateTime64(3)) | 1.9% | 0.0% | 0.0% | LOW |
| `READING_0525` | Nullable(Float64) | 1.9% | 0.0% | 0.0% | LOW |
| `STATUS_0525` | Nullable(String) | 1.9% | 0.0% | 0.0% | LOW |
| `UNITS_0525` | Nullable(Float64) | 1.9% | 0.0% | 10.41% | LOW |

### `epdatabank.oracle.smart_meters_install_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `GOLIVE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `METER_CONSTANT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CONSUMER_EMAIL` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_KVA_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MTR_SITE_PHOTO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CHKMTR_CHANGE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MISMATCH_COMP_ID_PHASE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `MISMATCH_COMP_ID_RDG` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `ELMTECH_SERVICE` | Nullable(String) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `MISMATCH_COMP_ID_SNO` | Nullable(String) | 99.94% | 0.0% | 0.0% | CRITICAL |
| `MISMATCH_REMARKS` | Nullable(String) | 99.92% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL4` | Nullable(String) | 99.86% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL3` | Nullable(String) | 99.83% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_FN_KWH_EXP` | Nullable(Float64) | 99.59% | 0.0% | 0.06% | CRITICAL |
| `HT_TEST_REPORT` | Nullable(String) | 99.53% | 0.0% | 0.0% | CRITICAL |
| `DLIST_FLAG` | Nullable(String) | 99.38% | 0.0% | 0.0% | CRITICAL |
| `CTMTR_INSP_BY` | Nullable(String) | 98.85% | 0.0% | 0.0% | CRITICAL |
| `CTMTR_INSP_DT` | Nullable(DateTime64(3)) | 98.85% | 0.0% | 0.0% | CRITICAL |
| `TTB_SEAL2` | Nullable(String) | 97.16% | 0.0% | 0.0% | CRITICAL |
| `TTB_SEAL1` | Nullable(String) | 97.1% | 0.0% | 0.0% | CRITICAL |
| `CT_RATIO` | Nullable(String) | 96.64% | 0.0% | 0.0% | CRITICAL |
| `SIM_IMEINO` | Nullable(String) | 95.58% | 0.0% | 0.0% | CRITICAL |
| `QR_CODE` | Nullable(String) | 95.58% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_STATUS` | Nullable(String) | 95.37% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_BY` | Nullable(String) | 95.37% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_DT` | Nullable(DateTime64(3)) | 95.37% | 0.0% | 0.0% | CRITICAL |
| `CHK_MEASURE_REMARKS` | Nullable(String) | 95.37% | 0.0% | 0.0% | CRITICAL |
| `OPERATOR_TYPE` | Nullable(String) | 94.52% | 0.0% | 0.0% | CRITICAL |
| `MTR_INITIAL_RDG_KWH_EXP` | Nullable(String) | 92.3% | 0.0% | 0.0% | CRITICAL |
| `AREA` | Nullable(String) | 91.29% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_MD_KW_EXP` | Nullable(Float64) | 89.67% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_MD_KVA_EXP` | Nullable(Float64) | 89.67% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_FN_KVAH_EXP` | Nullable(Float64) | 89.61% | 0.0% | 0.0% | CRITICAL |
| `NEW_METERKVAH_PHOTO` | Nullable(String) | 87.71% | 0.0% | 0.0% | CRITICAL |
| `COMPLAINT_ID` | Nullable(String) | 84.09% | 0.0% | 0.0% | CRITICAL |
| `OLD_METERKVAH_PHOTO` | Nullable(String) | 83.93% | 0.0% | 0.0% | CRITICAL |
| `BILL_MODE` | Nullable(String) | 78.51% | 0.0% | 0.0% | CRITICAL |
| `BI_DIRECTIONAL` | Nullable(String) | 78.51% | 0.0% | 0.0% | CRITICAL |
| `CHNAGE_DT` | Nullable(DateTime64(3)) | 78.48% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL2` | Nullable(String) | 76.89% | 0.0% | 0.0% | CRITICAL |
| `MTR_INITIAL_RDG_KVAH` | Nullable(Float64) | 76.45% | 0.0% | 0.0% | CRITICAL |
| `PRIORITY` | Nullable(String) | 68.04% | 0.0% | 0.0% | CRITICAL |
| `EPDCL_EMAIL` | Nullable(String) | 66.29% | 0.0% | 0.0% | CRITICAL |
| `MTR_MAKE_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% | CRITICAL |
| `MTR_SNO_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% | CRITICAL |
| `MTR_PH_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% | CRITICAL |
| `MTR_KWH_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% | CRITICAL |
| `MTR_KVAH_VALID` | Nullable(String) | 65.78% | 0.0% | 0.0% | CRITICAL |
| `MTR_BOX_SEAL1` | Nullable(String) | 37.21% | 0.0% | 0.0% | HIGH |
| `MTR_INITIAL_RDG_KVAH_EXP` | Nullable(String) | 33.35% | 0.0% | 0.0% | HIGH |
| `CHECK_METER` | Nullable(String) | 21.98% | 0.0% | 0.0% | HIGH |
| `EPDCL_MOBILENO` | Nullable(Int64) | 18.47% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_SEAL2` | Nullable(String) | 17.32% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_SEAL1` | Nullable(String) | 16.85% | 0.0% | 0.0% | MEDIUM |
| `UPDATE_BY` | Nullable(String) | 13.2% | 0.0% | 0.0% | MEDIUM |
| `UPDATE_DT` | Nullable(DateTime64(3)) | 12.72% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_MD_KW` | Nullable(Float64) | 11.98% | 0.0% | 0.0% | MEDIUM |
| `MC_ID` | Nullable(String) | 11.87% | 0.0% | 0.0% | MEDIUM |
| `OLD_METERKWH_PHOTO` | Nullable(String) | 10.92% | 0.0% | 0.0% | MEDIUM |
| `AESL_SENT` | Nullable(String) | 10.87% | 0.0% | 0.0% | MEDIUM |
| `AESL_SENT_DT` | Nullable(DateTime64(3)) | 10.87% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_FN_KWH` | Nullable(Float64) | 10.75% | 0.0% | 1.76% | MEDIUM |
| `OLD_MTR_MD_KVA` | Nullable(Float64) | 10.29% | 0.0% | 0.0% | MEDIUM |
| `METER_LOCATION` | Nullable(String) | 9.9% | 0.0% | 0.0% | MEDIUM |
| `CHANGE_SLIP_PHOTO` | Nullable(String) | 9.86% | 0.0% | 0.0% | MEDIUM |
| `CONSUMER_MOBILENO` | Nullable(Int64) | 9.84% | 0.0% | 0.0% | MEDIUM |
| `NIC_CARD_SEAL` | Nullable(String) | 9.81% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_FN_KVAH` | Nullable(Float64) | 9.21% | 0.0% | 0.0% | MEDIUM |
| `OLD_METER_CONDITION` | Nullable(String) | 8.96% | 0.0% | 0.0% | MEDIUM |
| `OLD_METERNO_PHOTO` | Nullable(String) | 8.85% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_MAKE` | Nullable(String) | 8.65% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_SNO` | Nullable(String) | 7.82% | 0.0% | 0.0% | MEDIUM |
| `MTR_STATUS` | Nullable(String) | 6.3% | 0.0% | 0.0% | MEDIUM |
| `DTR_STRUCTURE_CODE` | Nullable(String) | 5.71% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_TCSEAL1` | Nullable(String) | 5.64% | 0.0% | 0.0% | MEDIUM |
| `OLD_MTR_TCSEAL2` | Nullable(String) | 5.64% | 0.0% | 0.0% | MEDIUM |
| `REPLACEMENT_REASON` | Nullable(String) | 5.5% | 0.0% | 0.0% | MEDIUM |
| `NEW_MTR_DIAL_DIGIT` | Nullable(Int64) | 5.49% | 0.0% | 0.0% | MEDIUM |
| `TC_SEAL1` | Nullable(String) | 5.46% | 0.0% | 0.0% | MEDIUM |
| `TC_SEAL2` | Nullable(String) | 5.46% | 0.0% | 0.0% | MEDIUM |
| `SECTION_AMISP` | Nullable(String) | 5.45% | 0.0% | 0.0% | MEDIUM |
| `NEW_METERNO_PHOTO` | Nullable(String) | 5.43% | 0.0% | 0.0% | MEDIUM |
| `NEW_METERKWH_PHOTO` | Nullable(String) | 5.37% | 0.0% | 0.0% | MEDIUM |
| `REJECT_DATE` | Nullable(DateTime64(3)) | 4.73% | 0.0% | 0.0% | LOW |
| `REJECTED_BY` | Nullable(String) | 4.73% | 0.0% | 0.0% | LOW |
| `APR_STATUS` | Nullable(String) | 4.72% | 0.0% | 0.0% | LOW |
| `REJECT_REASON` | Nullable(String) | 4.72% | 0.0% | 0.0% | LOW |
| `EPCCB_UPDATE` | Nullable(String) | 3.21% | 0.0% | 0.0% | LOW |
| `LATITUDE` | Nullable(String) | 1.12% | 0.0% | 0.0% | LOW |
| `LONGITUDE` | Nullable(String) | 1.12% | 0.0% | 0.0% | LOW |
| `SIM_NO` | Nullable(String) | 1.07% | 0.0% | 0.0% | LOW |
| `CREATED_DT` | Nullable(DateTime64(3)) | 1.07% | 0.0% | 0.0% | LOW |
| `CREATED_BY` | Nullable(String) | 1.07% | 0.0% | 0.0% | LOW |
| `MTR_SEAL2` | Nullable(String) | 0.76% | 0.0% | 0.0% | LOW |
| `MTR_SEAL1` | Nullable(String) | 0.7% | 0.0% | 0.0% | LOW |
| `SECTION` | Nullable(String) | 0.23% | 0.0% | 0.0% | LOW |
| `FEEDER_CODE` | Nullable(String) | 0.23% | 0.0% | 0.0% | LOW |
| `UKSCNO` | Nullable(String) | 0.17% | 0.0% | 0.0% | LOW |
| `REQUEST_ID` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `MTR_INITIAL_RDG_KWH` | Nullable(Float64) | 0.0% | 0.0% | 99.37% | LOW |

### `epdatabank.oracle.smart_meters_ip`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `MD_W_EXP` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MD_W_EXP_TS` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MD_VA_EXP` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MD_VA_EXP_TS` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LOAD_LMT_STAT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `LOAD_LMT_VAL` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ANG_AB` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ANG_BC` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ANG_AC` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TAG` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `I_N` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PWR_ON_DUR` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `XMLFILENAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ANG_VR_VY` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ANG_VY_VB` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ANG_VR_VB` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PWR_FAILURE_DUR` | Nullable(Int64) | 0.62% | 0.0% | 0.0% | LOW |
| `MD_W_IMP_TS` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% | LOW |
| `MD_VA_IMP_TS` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.smart_meters_seals`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `SEAL_MAKE` | Nullable(String) | 78.57% | 0.0% | 0.0% | CRITICAL |
| `RS_SEALS_QNTY` | Nullable(String) | 42.86% | 0.0% | 0.0% | HIGH |
| `RS_SEAL_SNO_FROM` | Nullable(String) | 42.86% | 0.0% | 0.0% | HIGH |
| `RS_SEAL_SNO_TO` | Nullable(String) | 42.86% | 0.0% | 0.0% | HIGH |
| `RS_METER_QNTY` | Nullable(String) | 35.71% | 0.0% | 0.0% | HIGH |
| `RS_METER_SNO_FROM` | Nullable(String) | 35.71% | 0.0% | 0.0% | HIGH |
| `RS_METER_SNO_TO` | Nullable(String) | 35.71% | 0.0% | 0.0% | HIGH |
| `METER_SNO_ALLOT_DT` | Nullable(String) | 10.71% | 0.0% | 0.0% | MEDIUM |
| `METER_QNTY` | Nullable(String) | 3.57% | 0.0% | 0.0% | LOW |
| `METER_SNO_FROM` | Nullable(String) | 3.57% | 0.0% | 0.0% | LOW |
| `METER_SNO_TO` | Nullable(String) | 3.57% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.smart_oth_relay_operations`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `UPDATE_DT` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `AESL_ERROR` | Nullable(String) | 99.38% | 0.0% | 0.0% | CRITICAL |
| `KWH` | Nullable(String) | 7.09% | 0.0% | 0.0% | MEDIUM |
| `KVAH` | Nullable(String) | 7.09% | 0.0% | 0.0% | MEDIUM |
| `KVA` | Nullable(String) | 7.09% | 0.0% | 0.0% | MEDIUM |
| `RES_REMARKS` | Nullable(String) | 7.09% | 0.0% | 0.0% | MEDIUM |
| `RES_DT` | Nullable(DateTime64(3)) | 7.09% | 0.0% | 0.0% | MEDIUM |
| `RES_ACTIVITY_DT` | Nullable(DateTime64(3)) | 7.09% | 0.0% | 0.0% | MEDIUM |
| `RES_RELAY_STATUS` | Nullable(String) | 7.09% | 0.0% | 0.0% | MEDIUM |
| `CHECK_CONDITION` | Nullable(String) | 1.98% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.smart_sse_survey`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `FLAG1` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_MAKE` | Nullable(String) | 94.22% | 0.0% | 0.0% | CRITICAL |
| `SCNO` | Nullable(String) | 93.65% | 0.0% | 0.0% | CRITICAL |
| `ENT_UKSCNO` | Nullable(String) | 93.65% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DT` | Nullable(DateTime64(3)) | 93.65% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 93.65% | 0.0% | 0.0% | CRITICAL |
| `OLD_MTR_SNO` | Nullable(String) | 79.73% | 0.0% | 0.0% | CRITICAL |
| `UKSCNO` | Nullable(String) | 5.47% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.oracle.smtr_bill_status`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `AUG24` | Nullable(String) | 98.9% | 0.0% | 0.0% | CRITICAL |
| `SEP24` | Nullable(String) | 93.14% | 0.0% | 0.0% | CRITICAL |
| `OCT24` | Nullable(String) | 79.31% | 0.0% | 0.0% | CRITICAL |
| `NOV24` | Nullable(String) | 58.81% | 0.0% | 0.0% | CRITICAL |
| `DEC24` | Nullable(String) | 27.57% | 0.0% | 0.0% | HIGH |
| `REASON_FAILURE` | Nullable(String) | 1.83% | 0.0% | 0.0% | LOW |
| `CHANGE_DATE` | Nullable(DateTime64(3)) | 1.62% | 0.0% | 0.0% | LOW |
| `NEW_MTRNO` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `NEW_MTRMAKE` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `NEWMTR_TYPE` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `MINBL_DT` | Nullable(DateTime64(3)) | 1.24% | 0.0% | 0.0% | LOW |
| `MAXBL_DT` | Nullable(DateTime64(3)) | 1.24% | 0.0% | 0.0% | LOW |
| `JAN25` | Nullable(String) | 0.18% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.substation_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DETR_SUR` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DEMP_SUR` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SCADA_SS` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OPERATOR_NUM` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 99.22% | 0.0% | 0.0% | CRITICAL |
| `DEOP_REM` | Nullable(String) | 97.45% | 0.0% | 0.0% | CRITICAL |
| `DEMP_REM` | Nullable(String) | 95.49% | 0.0% | 0.0% | CRITICAL |
| `DETR_REM` | Nullable(String) | 79.9% | 0.0% | 0.0% | CRITICAL |
| `CREATED_BY` | Nullable(String) | 54.51% | 0.0% | 0.0% | CRITICAL |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 54.22% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 29.22% | 0.0% | 0.0% | HIGH |
| `UPDATED_BY` | Nullable(String) | 28.73% | 0.0% | 0.0% | HIGH |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 27.75% | 0.0% | 0.0% | HIGH |
| `SAP_SUBSTATION_CODE` | Nullable(String) | 23.53% | 0.0% | 0.0% | HIGH |
| `FLAG1` | Nullable(String) | 16.86% | 0.0% | 0.0% | MEDIUM |
| `STATUS` | Nullable(String) | 0.59% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.tcmcomplaint_details`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `AREA_CODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DOOR_NO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `STREET_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CITY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PINCODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `STDCODE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PHONE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `EMAIL` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `POLENUM` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ASSIGN_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OM_EMP_NAME` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OM_EMP_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ACTUAL_REC_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ISSUCCESSFUL` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MISOFF_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CATEGORY_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CATEGORY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ACTUAL_INV_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG1` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SECTION` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_TYPE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `OFFIE_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `RECEPIT_DATE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_NEWSL_NUMBER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `SAPEQPNO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_CAPACITY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_MAKENEW` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REGDATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTRSTRCODES` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REGISTERNO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_PHASE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FIELD26` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_MAKE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `CSCREGNUM` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FORM_ID` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `REASON` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FIELD28` | Nullable(String) | 99.94% | 0.0% | 0.0% | CRITICAL |
| `RESAON_FAILRE` | Nullable(String) | 98.9% | 0.0% | 0.0% | CRITICAL |
| `FIRST_ESC_DATE` | Nullable(DateTime64(3)) | 97.77% | 0.0% | 0.0% | CRITICAL |
| `SECOND_ESC_DATE` | Nullable(DateTime64(3)) | 97.77% | 0.0% | 0.0% | CRITICAL |
| `CENTERCODE` | Nullable(String) | 97.77% | 0.0% | 0.0% | CRITICAL |
| `CENTERNAME` | Nullable(String) | 97.77% | 0.0% | 0.0% | CRITICAL |
| `REFERENCE_NO` | Nullable(String) | 97.77% | 0.0% | 0.0% | CRITICAL |
| `HD_PULLED_DT` | Nullable(DateTime64(3)) | 97.77% | 0.0% | 0.0% | CRITICAL |
| `SCNO` | Nullable(String) | 97.69% | 0.0% | 0.0% | CRITICAL |
| `DTR_GPOLD` | Nullable(String) | 97.12% | 0.0% | 0.0% | CRITICAL |
| `FIELD16` | Nullable(String) | 82.3% | 0.0% | 0.0% | CRITICAL |
| `FIELD19` | Nullable(String) | 82.24% | 0.0% | 0.0% | CRITICAL |
| `FIELD17` | Nullable(String) | 82.24% | 0.0% | 0.0% | CRITICAL |
| `FIELD15` | Nullable(String) | 82.24% | 0.0% | 0.0% | CRITICAL |
| `DTR_GP` | Nullable(String) | 80.11% | 0.0% | 0.0% | CRITICAL |
| `IS_UPDATED` | Nullable(String) | 72.42% | 0.0% | 0.0% | CRITICAL |
| `REMARKS` | Nullable(String) | 70.18% | 0.0% | 0.0% | CRITICAL |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 70.07% | 0.0% | 0.0% | CRITICAL |
| `OTHER_INFO` | Nullable(String) | 66.22% | 0.0% | 0.0% | CRITICAL |
| `COMPLAINT_DETAILS` | Nullable(String) | 64.1% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 64.0% | 0.0% | 0.0% | CRITICAL |
| `CHECK_CONDITION` | Nullable(String) | 63.99% | 0.0% | 0.0% | CRITICAL |
| `PORTING_DT` | Nullable(DateTime64(3)) | 63.99% | 0.0% | 0.0% | CRITICAL |
| `MOBILE` | Nullable(String) | 36.02% | 0.0% | 0.0% | HIGH |
| `REG_DATE` | Nullable(DateTime64(3)) | 36.01% | 0.0% | 0.0% | HIGH |
| `DB_IP_ADDRESS` | Nullable(String) | 36.01% | 0.0% | 0.0% | HIGH |
| `CONFIRMATION_DATE` | Nullable(DateTime64(3)) | 11.08% | 0.0% | 0.0% | MEDIUM |
| `STATUS` | Nullable(Int64) | 10.22% | 0.0% | 0.0% | MEDIUM |
| `NEW_SERIAL_NO` | Nullable(String) | 8.01% | 0.0% | 0.0% | MEDIUM |
| `NEW_MAKE` | Nullable(String) | 7.55% | 0.0% | 0.0% | MEDIUM |
| `TOBEREC_DATE` | Nullable(DateTime64(3)) | 6.04% | 0.0% | 0.0% | MEDIUM |
| `NEW_CAPACITY` | Nullable(String) | 6.03% | 0.0% | 0.0% | MEDIUM |
| `SERIAL_NO` | Nullable(String) | 3.28% | 0.0% | 0.0% | LOW |
| `MAKE` | Nullable(String) | 2.82% | 0.0% | 0.0% | LOW |
| `CAPACITY` | Nullable(String) | 2.81% | 0.0% | 0.0% | LOW |
| `MONTH` | Nullable(Int64) | 2.23% | 0.0% | 0.0% | LOW |
| `YEAR` | Nullable(Int64) | 2.23% | 0.0% | 0.0% | LOW |
| `LANDMARKS` | Nullable(String) | 0.17% | 0.0% | 0.0% | LOW |
| `RECTIFIED_ON` | Nullable(DateTime64(3)) | 0.1% | 0.0% | 0.0% | LOW |
| `NAME` | Nullable(String) | 0.07% | 0.0% | 0.0% | LOW |
| `COMPLAINANT_NAME` | Nullable(String) | 0.07% | 0.0% | 0.0% | LOW |
| `DTR_DATE` | Nullable(DateTime64(3)) | 0.05% | 0.0% | 0.0% | LOW |
| `ACTUAL_COMP_NATURE` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.total_feeder_m`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `IS_EDIT` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_MAKE` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DTR_SNO` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `WORK_ORDER` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `FLAG3` | Nullable(String) | 99.98% | 0.0% | 0.0% | CRITICAL |
| `FLAG4` | Nullable(String) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `IS_APDRP` | Nullable(String) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `SCADA_BIT` | Nullable(String) | 99.79% | 0.0% | 0.0% | CRITICAL |
| `SAP_EQUIPMENT_NO` | Nullable(String) | 99.76% | 0.01% | 0.0% | CRITICAL |
| `TRACK_SAPEQPNO` | Nullable(String) | 99.21% | 0.0% | 0.0% | CRITICAL |
| `APT_NAME` | Nullable(String) | 97.25% | 0.0% | 0.0% | CRITICAL |
| `APT_FLAG` | Nullable(String) | 96.27% | 0.0% | 0.0% | CRITICAL |
| `FLAG2` | Nullable(String) | 95.99% | 0.0% | 0.0% | CRITICAL |
| `WO_NO` | Nullable(String) | 76.92% | 0.0% | 0.0% | CRITICAL |
| `SAP_OLD_FEEDER` | Nullable(String) | 75.56% | 0.0% | 0.0% | CRITICAL |
| `DTR_ID` | Nullable(String) | 75.44% | 0.0% | 0.0% | CRITICAL |
| `REASON` | Nullable(String) | 75.35% | 0.0% | 0.0% | CRITICAL |
| `IS_UPDATED` | Nullable(String) | 73.37% | 0.0% | 0.0% | CRITICAL |
| `DB_IP_ADDRESS` | Nullable(String) | 72.5% | 0.0% | 0.0% | CRITICAL |
| `OLD_FEEDER_NO` | Nullable(Int64) | 70.59% | 0.0% | 0.0% | CRITICAL |
| `IS_SENT` | Nullable(String) | 66.78% | 0.0% | 0.0% | CRITICAL |
| `UPDATED_BY` | Nullable(String) | 45.11% | 0.0% | 0.0% | HIGH |
| `DTR_SURVEY_STATUS_FLAG` | Nullable(String) | 43.12% | 0.0% | 0.0% | HIGH |
| `LT_SURVEY_STATUS_FLAG` | Nullable(String) | 43.12% | 0.0% | 0.0% | HIGH |
| `IS_SAP` | Nullable(String) | 38.01% | 0.0% | 0.0% | HIGH |
| `COMMISIONING_DATE` | Nullable(DateTime64(3)) | 34.37% | 0.0% | 0.0% | HIGH |
| `UPDATE_DATE` | Nullable(DateTime64(3)) | 33.37% | 0.0% | 0.0% | HIGH |
| `CREATED_BY` | Nullable(String) | 33.36% | 0.0% | 0.0% | HIGH |
| `LATITUDE` | Nullable(String) | 29.22% | 0.0% | 0.0% | HIGH |
| `LONGITUDE` | Nullable(String) | 29.22% | 0.0% | 0.0% | HIGH |
| `SAP_STRUCTURE_CODE` | Nullable(String) | 8.92% | 0.0% | 0.0% | MEDIUM |
| `SERV_COUNT` | Nullable(String) | 5.51% | 0.0% | 0.0% | MEDIUM |
| `SECRETARIAT_CODE` | Nullable(String) | 3.78% | 0.0% | 0.0% | LOW |
| `SM_DATA_SENT` | Nullable(String) | 2.93% | 0.0% | 0.0% | LOW |
| `SM_DATA_SENT_DT` | Nullable(DateTime64(3)) | 2.88% | 0.0% | 0.0% | LOW |
| `SM_INSTALL_PRIORITY` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `ACTUAL_MAPPING_LOAD` | Nullable(String) | 1.62% | 0.0% | 0.0% | LOW |
| `CREATE_DATE` | Nullable(DateTime64(3)) | 0.36% | 0.0% | 0.0% | LOW |
| `FLAG1` | Nullable(String) | 0.29% | 0.0% | 0.0% | LOW |
| `IS_SMART_METER` | Nullable(String) | 0.05% | 0.0% | 0.0% | LOW |
| `CHECK_COND` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |

### `epdatabank.oracle.transformer_failure_details`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `SAP_WORK_ORDER` | Nullable(String) | 46.67% | 0.0% | 0.0% | HIGH |
| `ACTUAL_REPAIR_COST` | Nullable(String) | 46.67% | 0.0% | 0.0% | HIGH |
| `FAILURE_REASON` | Nullable(String) | 18.67% | 0.0% | 0.0% | MEDIUM |
| `DESCRIPTION` | Nullable(String) | 6.67% | 0.0% | 0.0% | MEDIUM |
| `RECTIFICATION_DATE` | Nullable(String) | 0.67% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.r_consumer_all`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `Consumer_Tag` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `BillingSource_TblRefID` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `BillingSource_Name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ModemSIMNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ModemNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DATA_No` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `Service_Provider` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `Purpose` | Nullable(String) | 99.99% | 0.01% | 0.0% | CRITICAL |
| `MeterType` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ConsumerGroup` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `PremiseType` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TariffTypeTblRefID` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `TariffType_Name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `DISCON_DATE` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `Privilege_Enddate` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MasterDataSync` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `rssi_level` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `error_code` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `MobileNumber` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `Consumer_Pincode` | Nullable(String) | 0.0% | 99.99% | 0.0% | CRITICAL |
| `pd_datetime` | Nullable(DateTime64(3)) | 99.68% | 0.0% | 0.0% | CRITICAL |
| `todcount` | Nullable(Int64) | 99.17% | 0.0% | 0.0% | CRITICAL |
| `MeterCT` | Nullable(Float64) | 96.01% | 0.0% | 0.0% | CRITICAL |
| `netmeter_change_ts` | Nullable(DateTime64(3)) | 92.37% | 0.0% | 0.0% | CRITICAL |
| `sat_tblrefid` | Nullable(Int64) | 12.01% | 0.0% | 0.0% | MEDIUM |
| `is_government` | Nullable(UInt8) | 1.11% | 0.0% | 0.0% | LOW |
| `Isnetmeter` | Nullable(UInt8) | 0.57% | 0.0% | 0.0% | LOW |
| `Account_ID` | Nullable(String) | 0.0% | 0.56% | 0.0% | LOW |
| `MeterPT` | Nullable(Float64) | 0.52% | 0.0% | 0.0% | LOW |
| `Consumer_Address` | Nullable(String) | 0.0% | 0.16% | 0.0% | LOW |
| `Longitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |
| `Latitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.r_network`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DTRRating_TblRefID` | Nullable(Int64) | 0.05% | 0.0% | 0.0% | LOW |
| `DTRType_TblRefID` | Nullable(Int64) | 0.05% | 0.0% | 0.0% | LOW |
| `DeviceManufacturer_TblRefID` | Nullable(Int64) | 0.05% | 0.0% | 0.0% | LOW |
| `DTR_Rating` | Nullable(Int64) | 0.05% | 0.0% | 0.0% | LOW |
| `DTRType_Name` | Nullable(String) | 0.05% | 0.0% | 0.0% | LOW |
| `Manufacturer_Name` | Nullable(String) | 0.05% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.s_consumer_all`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `Purpose` | Nullable(String) | 100.06% | 0.01% | 0.0% | CRITICAL |
| `Consumer_Pincode` | Nullable(String) | 0.0% | 100.06% | 0.0% | CRITICAL |
| `Consumer_Tag` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `BillingSource_TblRefID` | Nullable(Int64) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `BillingSource_Name` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `ModemSIMNumber` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `ModemNumber` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `DATA_No` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `Service_Provider` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `MeterType` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `ConsumerGroup` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `PremiseType` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `TariffTypeTblRefID` | Nullable(Int64) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `TariffType_Name` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `DISCON_DATE` | Nullable(DateTime64(3)) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `Privilege_Enddate` | Nullable(DateTime64(3)) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `MasterDataSync` | Nullable(DateTime64(3)) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `rssi_level` | Nullable(Int64) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `error_code` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `MobileNumber` | Nullable(String) | 100.06% | 0.0% | 0.0% | CRITICAL |
| `pd_datetime` | Nullable(DateTime64(3)) | 99.72% | 0.0% | 0.0% | CRITICAL |
| `todcount` | Nullable(Int64) | 99.21% | 0.0% | 0.0% | CRITICAL |
| `MeterCT` | Nullable(Float64) | 96.08% | 0.0% | 0.0% | CRITICAL |
| `netmeter_change_ts` | Nullable(DateTime64(3)) | 91.78% | 0.0% | 0.0% | CRITICAL |
| `sat_tblrefid` | Nullable(Int64) | 8.83% | 0.0% | 0.0% | MEDIUM |
| `is_government` | Nullable(UInt8) | 1.05% | 0.0% | 0.0% | LOW |
| `Account_ID` | Nullable(String) | 0.0% | 0.56% | 0.0% | LOW |
| `Isnetmeter` | Nullable(UInt8) | 0.54% | 0.0% | 0.0% | LOW |
| `MeterPT` | Nullable(Float64) | 0.49% | 0.0% | 0.0% | LOW |
| `Consumer_Address` | Nullable(String) | 0.0% | 0.16% | 0.0% | LOW |
| `Longitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |
| `Latitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.s_feeder_master`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `charged_date` | Nullable(String) | 0.0% | 6.53% | 0.0% | LOW |
| `feeder_type` | Nullable(String) | 0.01% | 2.27% | 0.0% | LOW |
| `priority` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.s_network`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `DTRRating_TblRefID` | Nullable(Int64) | 0.03% | 0.0% | 0.0% | LOW |
| `DTRType_TblRefID` | Nullable(Int64) | 0.03% | 0.0% | 0.0% | LOW |
| `DeviceManufacturer_TblRefID` | Nullable(Int64) | 0.03% | 0.0% | 0.0% | LOW |
| `DTR_Rating` | Nullable(Int64) | 0.03% | 0.0% | 0.0% | LOW |
| `DTRType_Name` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |
| `Manufacturer_Name` | Nullable(String) | 0.03% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.t_cnsr_nsc`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `msncapacity_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnclass_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmeterclass_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `qcids` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `qciscritical` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_offline` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_offline_date_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnterminalseal3` | Nullable(String) | 99.89% | 0.0% | 0.0% | CRITICAL |
| `msnboxseal4` | Nullable(String) | 98.1% | 0.0% | 0.0% | CRITICAL |
| `msnchangeslipphoto` | Nullable(String) | 98.08% | 0.0% | 0.0% | CRITICAL |
| `msnboxseal3` | Nullable(String) | 98.0% | 0.0% | 0.0% | CRITICAL |
| `controlcablelen` | Nullable(Float64) | 97.31% | 0.0% | 0.0% | CRITICAL |
| `changeslip_pdf_path` | Nullable(String) | 97.17% | 0.0% | 0.0% | CRITICAL |
| `je_tblrefid` | Nullable(Int64) | 97.17% | 0.0% | 0.0% | CRITICAL |
| `ttbseal2` | Nullable(String) | 93.95% | 0.0% | 0.0% | CRITICAL |
| `ttbseal1` | Nullable(String) | 88.83% | 0.0% | 0.0% | CRITICAL |
| `newmf_tblrefid` | Nullable(Float64) | 74.6% | 0.0% | 0.0% | CRITICAL |
| `msnboxseal2` | Nullable(String) | 73.59% | 0.0% | 0.0% | CRITICAL |
| `nsp2` | Nullable(String) | 65.47% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rssi` | Nullable(Int64) | 65.47% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rsrp` | Nullable(Int64) | 65.47% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rsrq` | Nullable(Int64) | 65.47% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rssnr` | Nullable(Int64) | 65.47% | 0.0% | 0.0% | CRITICAL |
| `nsp2_mpci` | Nullable(Int64) | 65.47% | 0.0% | 0.0% | CRITICAL |
| `newmsnkvahphoto` | Nullable(String) | 64.37% | 0.0% | 0.0% | CRITICAL |
| `newmsnkvaphoto` | Nullable(String) | 64.37% | 0.0% | 0.0% | CRITICAL |
| `newmsnkva` | Nullable(Float64) | 64.29% | 0.0% | 0.0% | CRITICAL |
| `newmsnkvah` | Nullable(Float64) | 64.28% | 0.0% | 0.0% | CRITICAL |
| `newmsnterminalseal2` | Nullable(String) | 61.33% | 0.0% | 0.0% | CRITICAL |
| `newptratio_tblrefid` | Nullable(Int64) | 31.63% | 0.0% | 0.0% | HIGH |
| `newctratio_tblrefid` | Nullable(Int64) | 31.58% | 0.0% | 0.0% | HIGH |
| `newpt_tblrefid` | Nullable(Int64) | 18.63% | 0.0% | 0.0% | MEDIUM |
| `isprocessed` | Nullable(Int64) | 14.11% | 0.0% | 0.0% | MEDIUM |
| `processed_ts` | Nullable(DateTime64(3)) | 14.11% | 0.0% | 0.0% | MEDIUM |
| `processed_remarks` | Nullable(String) | 14.11% | 0.0% | 0.0% | MEDIUM |
| `rrnumber` | Nullable(String) | 13.85% | 0.0% | 0.0% | MEDIUM |
| `aiml_remaks` | Nullable(String) | 11.58% | 0.0% | 0.0% | MEDIUM |
| `qcremarks` | Nullable(String) | 11.57% | 0.0% | 0.0% | MEDIUM |
| `qcshort_remaks` | Nullable(String) | 11.57% | 0.0% | 0.0% | MEDIUM |
| `msnboxseal1` | Nullable(String) | 9.7% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_status` | Nullable(String) | 7.04% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_remarks` | Nullable(String) | 7.04% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_loginrefid` | Nullable(Int64) | 7.04% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_loginid` | Nullable(String) | 7.04% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_entry_ts` | Nullable(DateTime64(3)) | 7.04% | 0.0% | 0.0% | MEDIUM |
| `consumer_type_tblrefid` | Nullable(Int64) | 3.53% | 0.0% | 0.0% | LOW |
| `newmsnphoto` | Nullable(String) | 2.03% | 0.0% | 0.0% | LOW |
| `nsp1` | Nullable(String) | 1.82% | 0.0% | 0.0% | LOW |
| `nsp1_rssi` | Nullable(Int64) | 1.82% | 0.0% | 0.0% | LOW |
| `nsp1_rsrp` | Nullable(Int64) | 1.82% | 0.0% | 0.0% | LOW |
| `nsp1_rsrq` | Nullable(Int64) | 1.82% | 0.0% | 0.0% | LOW |
| `nsp1_rssnr` | Nullable(Int64) | 1.82% | 0.0% | 0.0% | LOW |
| `nsp1_mpci` | Nullable(Int64) | 1.82% | 0.0% | 0.0% | LOW |
| `newct_tblrefid` | Nullable(Int64) | 0.69% | 0.0% | 0.0% | LOW |
| `l1_approver_remarks` | Nullable(String) | 0.11% | 0.47% | 0.0% | LOW |
| `sl_tblrefid` | Nullable(String) | 0.15% | 0.0% | 0.0% | LOW |
| `PushStatus_TimeStamp` | Nullable(DateTime64(3)) | 0.15% | 0.0% | 0.0% | LOW |
| `PushStatus_Remark` | Nullable(String) | 0.15% | 0.0% | 0.0% | LOW |
| `is_aprv_push` | Nullable(Int64) | 0.15% | 0.0% | 0.0% | LOW |
| `aprv_push_ts` | Nullable(DateTime64(3)) | 0.15% | 0.0% | 0.0% | LOW |
| `aprv_push_remark` | Nullable(String) | 0.15% | 0.0% | 0.0% | LOW |
| `consumer_name` | Nullable(String) | 0.14% | 0.0% | 0.0% | LOW |
| `l1_approver_status` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |
| `l1_approver_loginrefid` | Nullable(Int64) | 0.11% | 0.0% | 0.0% | LOW |
| `l1_approver_loginid` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |
| `l1_approver_entry_ts` | Nullable(DateTime64(3)) | 0.11% | 0.0% | 0.0% | LOW |
| `present_approval_level` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |
| `present_approver_status` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |
| `present_approver_loginid` | Nullable(String) | 0.11% | 0.0% | 0.0% | LOW |
| `present_approval_entry_ts` | Nullable(DateTime64(3)) | 0.11% | 0.0% | 0.0% | LOW |
| `is_raw_push` | Nullable(Int64) | 0.02% | 0.0% | 0.0% | LOW |
| `raw_push_ts` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% | LOW |
| `raw_push_remark` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |
| `netid3` | Nullable(Int64) | 0.01% | 0.0% | 0.0% | LOW |
| `msnposition_tblrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% | LOW |
| `newmsnkwphoto` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `newmsnphotoseals` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `iscontrolboxavl` | Nullable(Int64) | 0.01% | 0.0% | 0.0% | LOW |
| `newmsnkwh` | Nullable(Float64) | 0.0% | 0.0% | 99.01% | LOW |

### `epdatabank.smdata.t_dtr_mi`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `nicserialnumber` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ismaster_available` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meteramp_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `meterphase_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_store_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_return_condition_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_signed_loginrefid` | Nullable(Int64) | 99.32% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_signed_loginid` | Nullable(String) | 99.32% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_signed_submission_ts` | Nullable(DateTime64(3)) | 99.32% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_contractor_return_remarks` | Nullable(String) | 88.59% | 9.19% | 0.0% | CRITICAL |
| `oldmsn_boxno` | Nullable(String) | 97.02% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_pdfid` | Nullable(Int64) | 93.21% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_contractor_loginrefid` | Nullable(Int64) | 88.59% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_contractor_loginid` | Nullable(String) | 88.59% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_contractor_submission_ts` | Nullable(DateTime64(3)) | 88.59% | 0.0% | 0.0% | CRITICAL |
| `newmeter_boxseal4` | Nullable(String) | 87.25% | 0.0% | 0.0% | CRITICAL |
| `modem_photo` | Nullable(String) | 85.77% | 0.0% | 0.0% | CRITICAL |
| `newmeter_boxseal3` | Nullable(String) | 85.0% | 0.0% | 0.0% | CRITICAL |
| `modemnumber` | Nullable(String) | 84.67% | 0.0% | 0.0% | CRITICAL |
| `ct_coil1` | Nullable(String) | 78.1% | 0.0% | 0.0% | CRITICAL |
| `ct_coil2` | Nullable(String) | 78.1% | 0.0% | 0.0% | CRITICAL |
| `ct_coil3` | Nullable(String) | 78.1% | 0.0% | 0.0% | CRITICAL |
| `ct_coil4` | Nullable(String) | 78.1% | 0.0% | 0.0% | CRITICAL |
| `meter_change_slip_photo` | Nullable(String) | 77.13% | 0.0% | 0.0% | CRITICAL |
| `newmeter_boxseal2` | Nullable(String) | 75.33% | 0.0% | 0.0% | CRITICAL |
| `oldkvah_photo` | Nullable(String) | 69.47% | 0.0% | 0.0% | CRITICAL |
| `oldkwh_photo` | Nullable(String) | 69.26% | 0.0% | 0.0% | CRITICAL |
| `old_kvah` | Nullable(Float64) | 69.23% | 0.0% | 0.0% | CRITICAL |
| `old_kwh` | Nullable(Float64) | 68.97% | 0.0% | 24.31% | CRITICAL |
| `oldmtrmf` | Nullable(String) | 66.93% | 0.0% | 0.0% | CRITICAL |
| `nsp2` | Nullable(String) | 65.32% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rssi` | Nullable(Int64) | 65.32% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rsrp` | Nullable(Int64) | 65.32% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rsrq` | Nullable(Int64) | 65.32% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rssnr` | Nullable(Int64) | 65.32% | 0.0% | 0.0% | CRITICAL |
| `nsp2_mpci` | Nullable(Int64) | 65.32% | 0.0% | 0.0% | CRITICAL |
| `oldmetermake_tblrefid` | Nullable(Int64) | 60.4% | 0.0% | 0.0% | CRITICAL |
| `oldmtrremark` | Nullable(String) | 59.62% | 0.02% | 0.0% | CRITICAL |
| `oldmtrmeteringunitphoto` | Nullable(String) | 59.64% | 0.0% | 0.0% | CRITICAL |
| `oldmtrseal1photo` | Nullable(String) | 59.63% | 0.0% | 0.0% | CRITICAL |
| `oldmetersealphoto` | Nullable(String) | 59.63% | 0.0% | 0.0% | CRITICAL |
| `old_msn` | Nullable(String) | 59.62% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_photo` | Nullable(String) | 59.62% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_condition` | Nullable(String) | 59.48% | 0.0% | 0.0% | CRITICAL |
| `power_cable_rating_photo` | Nullable(String) | 59.01% | 0.0% | 0.0% | CRITICAL |
| `controlcable_photo` | Nullable(String) | 58.54% | 0.0% | 0.0% | CRITICAL |
| `isnewctinstalled` | Nullable(UInt8) | 56.36% | 0.0% | 0.0% | CRITICAL |
| `power_cable_rating_tblrefid` | Nullable(Int64) | 51.84% | 0.0% | 0.0% | CRITICAL |
| `change_slip_no` | Nullable(Int64) | 43.64% | 0.0% | 0.0% | HIGH |
| `isprocessed` | Nullable(Int64) | 42.67% | 0.0% | 0.0% | HIGH |
| `processeddatetime` | Nullable(DateTime64(3)) | 42.67% | 0.0% | 0.0% | HIGH |
| `l3_approver_status` | Nullable(String) | 42.13% | 0.0% | 0.0% | HIGH |
| `l3_approver_remarks` | Nullable(String) | 42.13% | 0.0% | 0.0% | HIGH |
| `l3_approver_loginrefid` | Nullable(Int64) | 42.13% | 0.0% | 0.0% | HIGH |
| `l3_approver_loginid` | Nullable(String) | 42.13% | 0.0% | 0.0% | HIGH |
| `l3_approver_entry_ts` | Nullable(DateTime64(3)) | 42.13% | 0.0% | 0.0% | HIGH |
| `ltcable_photo` | Nullable(String) | 31.81% | 0.0% | 0.0% | HIGH |
| `l2_approver_remarks` | Nullable(String) | 18.68% | 12.83% | 0.0% | MEDIUM |
| `controlcable_length` | Nullable(Float64) | 27.88% | 0.0% | 0.0% | HIGH |
| `ltcable_length` | Nullable(Float64) | 24.76% | 0.0% | 0.0% | HIGH |
| `l1_approver_remarks` | Nullable(String) | 15.14% | 9.33% | 0.0% | MEDIUM |
| `ttb_seal2` | Nullable(String) | 21.41% | 0.0% | 0.0% | HIGH |
| `PushStatus_TimeStamp` | Nullable(DateTime64(3)) | 18.71% | 0.0% | 0.0% | MEDIUM |
| `PushStatus_Remark` | Nullable(String) | 18.71% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_status` | Nullable(String) | 18.68% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_loginrefid` | Nullable(Int64) | 18.68% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_loginid` | Nullable(String) | 18.68% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_entry_ts` | Nullable(DateTime64(3)) | 18.68% | 0.0% | 0.0% | MEDIUM |
| `is_aprv_push` | Nullable(Int64) | 18.68% | 0.0% | 0.0% | MEDIUM |
| `aprv_push_ts` | Nullable(DateTime64(3)) | 18.68% | 0.0% | 0.0% | MEDIUM |
| `aprv_push_remark` | Nullable(String) | 18.68% | 0.0% | 0.0% | MEDIUM |
| `ttb_seal1` | Nullable(String) | 15.98% | 0.0% | 0.0% | MEDIUM |
| `present_approval_level` | Nullable(String) | 15.14% | 0.0% | 0.0% | MEDIUM |
| `present_approver_status` | Nullable(String) | 15.14% | 0.0% | 0.0% | MEDIUM |
| `present_approver_loginid` | Nullable(String) | 15.14% | 0.0% | 0.0% | MEDIUM |
| `present_approval_entry_ts` | Nullable(DateTime64(3)) | 15.14% | 0.0% | 0.0% | MEDIUM |
| `l1_approver_status` | Nullable(String) | 15.14% | 0.0% | 0.0% | MEDIUM |
| `l1_approver_loginrefid` | Nullable(Int64) | 15.14% | 0.0% | 0.0% | MEDIUM |
| `l1_approver_loginid` | Nullable(String) | 15.14% | 0.0% | 0.0% | MEDIUM |
| `l1_approver_entry_ts` | Nullable(DateTime64(3)) | 15.14% | 0.0% | 0.0% | MEDIUM |
| `iscontrolcable_used` | Nullable(UInt8) | 14.02% | 0.0% | 0.0% | MEDIUM |
| `remark` | Nullable(String) | 11.12% | 0.01% | 0.0% | MEDIUM |
| `isltcable_replaced` | Nullable(UInt8) | 9.02% | 0.0% | 0.0% | MEDIUM |
| `smcboxtype` | Nullable(String) | 5.73% | 0.0% | 0.0% | MEDIUM |
| `isctcoilused` | Nullable(Int64) | 5.04% | 0.0% | 0.0% | MEDIUM |
| `noofct` | Nullable(Int64) | 2.59% | 0.0% | 0.0% | LOW |
| `overall_dtr_photo` | Nullable(String) | 1.6% | 0.0% | 0.0% | LOW |
| `is_sundries_used` | Nullable(Int64) | 1.6% | 0.0% | 0.0% | LOW |
| `newmetertype_tblrefid` | Nullable(String) | 1.09% | 0.0% | 0.0% | LOW |
| `newmeter_boxseal1` | Nullable(String) | 0.92% | 0.0% | 0.0% | LOW |
| `nsp1` | Nullable(String) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_rssi` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_rsrp` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_rsrq` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_rssnr` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_mpci` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `external_ctratio` | Nullable(String) | 0.46% | 0.0% | 0.0% | LOW |
| `newmeter_ctratio` | Nullable(String) | 0.33% | 0.0% | 0.0% | LOW |
| `latitude` | Nullable(Float64) | 0.23% | 0.0% | 0.0% | LOW |
| `longitude` | Nullable(Float64) | 0.23% | 0.0% | 0.0% | LOW |
| `MeterIP` | Nullable(String) | 0.23% | 0.0% | 0.0% | LOW |
| `new_kwh` | Nullable(Float64) | 0.0% | 0.0% | 98.1% | LOW |

### `epdatabank.smdata.t_ea_fdr_wise_cnsr_cons_monthly`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `lt_cnsr_cnt_master` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `lt_cnsr_cnt_cons` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `lt_cnsr_cons_kwh_mf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cnsr_cnt_cons` | Nullable(Int64) | 6.08% | 0.0% | 0.0% | MEDIUM |
| `cnsr_cons_kwh_mf` | Nullable(Float64) | 6.08% | 0.0% | 0.28% | MEDIUM |

### `epdatabank.smdata.t_ea_fdr_wise_dt_ht_cons_dp`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `ht_cnt_master` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ht_cnt_cons` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ht_cons_kwh` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ht_cons_kwh_mf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `dt_cnt_cons` | Nullable(Int64) | 2.23% | 0.0% | 0.0% | LOW |
| `dt_cons_kwh` | Nullable(Float64) | 2.23% | 0.0% | 0.69% | LOW |
| `dt_cons_kwh_mf` | Nullable(Float64) | 2.23% | 0.0% | 0.72% | LOW |

### `epdatabank.smdata.t_ea_fdr_wise_dt_ht_cons_monthly`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `ht_cnt_master` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ht_cnt_cons` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ht_cons_kwh` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ht_cons_kwh_mf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `dt_cnt_cons` | Nullable(Int64) | 8.64% | 0.0% | 0.0% | MEDIUM |
| `dt_cons_kwh` | Nullable(Float64) | 8.64% | 0.0% | 0.27% | MEDIUM |
| `dt_cons_kwh_mf` | Nullable(Float64) | 8.64% | 0.0% | 0.31% | MEDIUM |

### `epdatabank.smdata.t_event_sp_unmapped`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `evnt_mdm_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `vah_imp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `vah_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `xmlfilename` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `log_seq_no` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `i_n` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mtr_typ` | Nullable(Int64) | 87.74% | 0.0% | 0.0% | CRITICAL |
| `phase` | Nullable(Int64) | 87.74% | 0.0% | 0.0% | CRITICAL |
| `mdas_ts` | Nullable(DateTime64(3)) | 87.74% | 0.0% | 0.0% | CRITICAL |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 81.7% | 0.0% | 0.0% | CRITICAL |
| `pull_ts` | Nullable(DateTime64(3)) | 12.26% | 0.0% | 0.0% | MEDIUM |
| `push_ts` | Nullable(DateTime64(3)) | 12.26% | 0.0% | 0.0% | MEDIUM |
| `q_ts` | Nullable(DateTime64(3)) | 12.26% | 0.0% | 0.0% | MEDIUM |
| `db_ts` | Nullable(DateTime64(3)) | 12.26% | 0.0% | 0.0% | MEDIUM |
| `v` | Nullable(Float64) | 6.42% | 0.0% | 0.0% | MEDIUM |
| `i_p` | Nullable(Float64) | 6.42% | 0.0% | 0.0% | MEDIUM |
| `pf` | Nullable(Float64) | 6.42% | 0.0% | 0.0% | MEDIUM |
| `wh_imp` | Nullable(Float64) | 6.42% | 0.0% | 0.0% | MEDIUM |
| `tamp_cnt` | Nullable(Int64) | 6.42% | 0.0% | 0.0% | MEDIUM |
| `wh_exp` | Nullable(Float64) | 6.42% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.smdata.t_event_tp_unmapped`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `evnt_mdm_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cum_vah_imp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `i_n` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `xmlfilename` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `log_seq_no` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `pf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mtr_typ` | Nullable(Int64) | 88.57% | 0.0% | 0.0% | CRITICAL |
| `phase` | Nullable(Int64) | 88.57% | 0.0% | 0.0% | CRITICAL |
| `mdas_ts` | Nullable(DateTime64(3)) | 88.57% | 0.0% | 0.0% | CRITICAL |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 65.95% | 0.0% | 0.0% | CRITICAL |
| `vah_exp` | Nullable(Float64) | 20.27% | 0.0% | 0.0% | HIGH |
| `vah_imp` | Nullable(Float64) | 20.26% | 0.0% | 0.0% | HIGH |
| `pull_ts` | Nullable(DateTime64(3)) | 11.43% | 0.0% | 0.0% | MEDIUM |
| `push_ts` | Nullable(DateTime64(3)) | 11.43% | 0.0% | 0.0% | MEDIUM |
| `q_ts` | Nullable(DateTime64(3)) | 11.43% | 0.0% | 0.0% | MEDIUM |
| `db_ts` | Nullable(DateTime64(3)) | 11.43% | 0.0% | 0.0% | MEDIUM |
| `wh_exp` | Nullable(Float64) | 10.11% | 0.0% | 0.0% | MEDIUM |
| `tamp_cnt` | Nullable(Int64) | 10.11% | 0.0% | 0.0% | MEDIUM |
| `pf_r` | Nullable(Float64) | 10.09% | 0.0% | 0.0% | MEDIUM |
| `pf_y` | Nullable(Float64) | 10.09% | 0.0% | 0.0% | MEDIUM |
| `pf_b` | Nullable(Float64) | 10.09% | 0.0% | 0.0% | MEDIUM |
| `wh_imp` | Nullable(Float64) | 2.55% | 0.0% | 0.0% | LOW |
| `v_b` | Nullable(Float64) | 2.54% | 0.0% | 0.0% | LOW |
| `v_y` | Nullable(Float64) | 2.51% | 0.0% | 0.0% | LOW |
| `v_r` | Nullable(Float64) | 2.49% | 0.0% | 0.0% | LOW |
| `i_r` | Nullable(Float64) | 2.49% | 0.0% | 0.0% | LOW |
| `i_y` | Nullable(Float64) | 2.49% | 0.0% | 0.0% | LOW |
| `i_b` | Nullable(Float64) | 2.49% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.t_fdr_bpp_collection`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `colltion` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cnsr_mwh` | Nullable(Float64) | 14.31% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.smdata.t_job_error`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `email_sent` | Nullable(UInt8) | 99.97% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.smdata.t_nw_bpp_cons`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `kwh_imp_8` | Nullable(Float64) | 4.47% | 0.0% | 95.53% | LOW |
| `kvah_imp_8` | Nullable(Float64) | 4.47% | 0.0% | 0.0% | LOW |
| `kwh_imp_7` | Nullable(Float64) | 4.21% | 0.0% | 1.2% | LOW |
| `kvah_imp_7` | Nullable(Float64) | 4.21% | 0.0% | 0.0% | LOW |
| `fr_md_kw_imp_ts` | Nullable(DateTime64(3)) | 0.49% | 0.0% | 0.0% | LOW |
| `fr_md_kva_imp_ts` | Nullable(DateTime64(3)) | 0.46% | 0.0% | 0.0% | LOW |
| `fr_kwh_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.22% | LOW |
| `ir_kwh_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.96% | LOW |
| `kwh_exp` | Nullable(Float64) | 0.0% | 0.0% | 96.48% | LOW |

### `epdatabank.smdata.t_nw_event_unmapped`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `evnt_mdm_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cum_vah_imp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `xmlfilename` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `log_seq_no` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `pf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mtr_typ` | Nullable(Int64) | 96.2% | 0.0% | 0.0% | CRITICAL |
| `phase` | Nullable(Int64) | 96.2% | 0.0% | 0.0% | CRITICAL |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 96.2% | 0.0% | 0.0% | CRITICAL |
| `mdas_ts` | Nullable(DateTime64(3)) | 96.2% | 0.0% | 0.0% | CRITICAL |
| `pull_ts` | Nullable(DateTime64(3)) | 3.8% | 0.0% | 0.0% | LOW |
| `push_ts` | Nullable(DateTime64(3)) | 3.8% | 0.0% | 0.0% | LOW |
| `q_ts` | Nullable(DateTime64(3)) | 3.8% | 0.0% | 0.0% | LOW |
| `db_ts` | Nullable(DateTime64(3)) | 3.8% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.t_nw_first_communication`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `kvah` | Nullable(Float64) | 0.02% | 0.0% | 0.0% | LOW |
| `kwh_exp` | Nullable(Float64) | 0.02% | 0.0% | 91.33% | LOW |
| `kvah_exp` | Nullable(Float64) | 0.02% | 0.0% | 0.0% | LOW |
| `kwh_imp` | Nullable(Float64) | 0.01% | 0.0% | 2.87% | LOW |

### `epdatabank.smdata.t_nw_lastcommunication`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `ds_id` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `kvah_exp` | Nullable(Float64) | 66.9% | 0.0% | 0.0% | CRITICAL |
| `kwh_exp` | Nullable(Float64) | 59.25% | 0.0% | 37.39% | CRITICAL |
| `kvah` | Nullable(Float64) | 50.02% | 0.0% | 0.0% | CRITICAL |
| `kwh` | Nullable(Float64) | 42.36% | 0.0% | 0.45% | HIGH |

### `epdatabank.smdata.t_oldmeter_to_sm`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `locationcode` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `locationname` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `poleno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `mobile` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_condition` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnaction_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnrating_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldyearofmfg` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldkvah` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmd` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldpf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldphaseid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldctmakeid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldctno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isoldmsnreplaced` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsndisposalslip_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnconsumption` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `nicserialno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isnewmsnprepaidtype` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnowner` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnhistoryno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnleftseal` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnrightseal` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnnicleftseal` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnnicrightseal` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmd` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newpf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newphaseid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newctmakeid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newctserialno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isnewmsninstall_diff_location` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isreading_accumulationcase` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ismsn_ct_replaced` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `consumer_name` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `tarrif` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `billingtype_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isoldmsn_inguarantee` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_guaranteedate` | Nullable(Date) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isservicecable_available` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `servicecabletype_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `servicecable_len` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `je_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `crew_signature` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `customer_signature` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `technician_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `other_materials` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `servicecablecore_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ispowercableused` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `powercablelen` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_guarantee_period_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_manufacturer_date` | Nullable(Date) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_store_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_return_condition_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `nsp_pushStatus` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `nsp_pushDatetime` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `nsp_pushRemark` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ischeckmtrvalidated` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnconditionphoto` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_offline` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_offline_date_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmeter_voltage2` | Nullable(Float64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `newmeter_voltage3` | Nullable(Float64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `newmeter_current2` | Nullable(Float64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `newmeter_current3` | Nullable(Float64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_voltage2` | Nullable(Float64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_voltage3` | Nullable(Float64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_current2` | Nullable(Float64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_current3` | Nullable(Float64) | 99.99% | 0.0% | 0.0% | CRITICAL |
| `newmsnboxseal4` | Nullable(String) | 99.91% | 0.0% | 0.0% | CRITICAL |
| `newmsnboxseal3` | Nullable(String) | 99.87% | 0.0% | 0.0% | CRITICAL |
| `metering_mode_changed` | Nullable(String) | 99.85% | 0.0% | 0.0% | CRITICAL |
| `newmeter_voltage1` | Nullable(Float64) | 99.83% | 0.0% | 0.0% | CRITICAL |
| `newmeter_current1` | Nullable(Float64) | 99.83% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_voltage1` | Nullable(Float64) | 99.83% | 0.0% | 0.0% | CRITICAL |
| `oldmeter_current1` | Nullable(Float64) | 99.83% | 0.0% | 0.0% | CRITICAL |
| `oldkwh_exp` | Nullable(Float64) | 99.68% | 0.0% | 0.05% | CRITICAL |
| `ct_coil1` | Nullable(String) | 99.54% | 0.0% | 0.0% | CRITICAL |
| `ct_coil2` | Nullable(String) | 99.54% | 0.0% | 0.0% | CRITICAL |
| `ct_coil3` | Nullable(String) | 99.54% | 0.0% | 0.0% | CRITICAL |
| `ct_coil4` | Nullable(String) | 99.54% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkva_ocr_remark` | Nullable(String) | 99.48% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkva_ocr_input_type` | Nullable(String) | 99.46% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkva_ocr_remark` | Nullable(String) | 99.46% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkva_ocr_input_type` | Nullable(String) | 99.44% | 0.0% | 0.0% | CRITICAL |
| `checkmeter_photo` | Nullable(String) | 99.41% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkvah_ocr_remark` | Nullable(String) | 99.33% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkvah_ocr_input_type` | Nullable(String) | 99.3% | 0.0% | 0.0% | CRITICAL |
| `changeslip_pdf_path` | Nullable(String) | 99.3% | 0.0% | 0.0% | CRITICAL |
| `ctrlcable_len` | Nullable(Float64) | 99.16% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkvah_ocr_remark` | Nullable(String) | 99.01% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkvah_ocr_input_type` | Nullable(String) | 98.98% | 0.0% | 0.0% | CRITICAL |
| `je_tblrefid` | Nullable(Int64) | 98.34% | 0.0% | 0.0% | CRITICAL |
| `isoldmeterreadingvisible` | Nullable(Int64) | 97.96% | 0.0% | 0.0% | CRITICAL |
| `terminalseal3` | Nullable(String) | 97.8% | 0.0% | 0.0% | CRITICAL |
| `ttb_seal2` | Nullable(String) | 97.44% | 0.0% | 0.0% | CRITICAL |
| `ttb_seal1` | Nullable(String) | 97.39% | 0.0% | 0.0% | CRITICAL |
| `oldmf` | Nullable(Float64) | 97.11% | 0.0% | 0.0% | CRITICAL |
| `newmf` | Nullable(Float64) | 97.06% | 0.0% | 0.0% | CRITICAL |
| `newmsnfinalkw_exp` | Nullable(Float64) | 92.62% | 0.0% | 0.0% | CRITICAL |
| `newkwh_exp` | Nullable(Float64) | 92.61% | 0.0% | 7.37% | CRITICAL |
| `newmeterinitialreadingkw_ocr_remark` | Nullable(String) | 92.28% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkwh_ocr_remark` | Nullable(String) | 92.14% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_boxno` | Nullable(String) | 92.1% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkw_ocr_input_type` | Nullable(String) | 92.03% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkwh_ocr_input_type` | Nullable(String) | 91.89% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkw_ocr_remark` | Nullable(String) | 89.24% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkw_ocr_input_type` | Nullable(String) | 88.96% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkwh_ocr_remark` | Nullable(String) | 88.91% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkwh_ocr_input_type` | Nullable(String) | 88.62% | 0.0% | 0.0% | CRITICAL |
| `oldmsnfinalkw_exp` | Nullable(Float64) | 86.8% | 0.0% | 0.0% | CRITICAL |
| `oldmsnfinalkvah_exp` | Nullable(Float64) | 86.8% | 0.0% | 0.0% | CRITICAL |
| `oldmsnfinalkva_exp` | Nullable(Float64) | 86.8% | 0.0% | 0.0% | CRITICAL |
| `new_kvah_photo` | Nullable(String) | 86.43% | 0.0% | 0.0% | CRITICAL |
| `new_kva_photo` | Nullable(String) | 86.43% | 0.0% | 0.0% | CRITICAL |
| `newmsnterminalseal2` | Nullable(String) | 83.79% | 0.0% | 0.0% | CRITICAL |
| `newkvah` | Nullable(Float64) | 82.52% | 0.0% | 0.0% | CRITICAL |
| `qciscritical` | Nullable(UInt8) | 81.51% | 0.0% | 0.0% | CRITICAL |
| `old_kva_photo` | Nullable(String) | 76.3% | 0.0% | 0.0% | CRITICAL |
| `old_kvah_photo` | Nullable(String) | 76.21% | 0.0% | 0.0% | CRITICAL |
| `IsOmdPush` | Nullable(Int64) | 74.67% | 0.0% | 0.0% | CRITICAL |
| `OmdPushTS` | Nullable(DateTime64(3)) | 74.67% | 0.0% | 0.0% | CRITICAL |
| `OmdPushRemark` | Nullable(String) | 74.67% | 0.0% | 0.0% | CRITICAL |
| `probus_conversion` | Nullable(Int64) | 72.03% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_contractor_return_remarks` | Nullable(String) | 10.24% | 58.25% | 0.0% | CRITICAL |
| `nsp2` | Nullable(String) | 67.35% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rssi` | Nullable(Int64) | 67.22% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rsrp` | Nullable(Int64) | 67.22% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rsrq` | Nullable(Int64) | 67.22% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rssnr` | Nullable(Int64) | 67.22% | 0.0% | 0.0% | CRITICAL |
| `nsp2_mpci` | Nullable(Int64) | 67.22% | 0.0% | 0.0% | CRITICAL |
| `old_sands_success` | Nullable(Int64) | 59.94% | 0.0% | 0.0% | CRITICAL |
| `new_sands_success` | Nullable(Int64) | 59.94% | 0.0% | 0.0% | CRITICAL |
| `isctcoilused` | Nullable(Int64) | 59.94% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_signed_loginrefid` | Nullable(Int64) | 59.11% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_signed_loginid` | Nullable(String) | 59.11% | 0.0% | 0.0% | CRITICAL |
| `oldmsn_signed_submission_ts` | Nullable(DateTime64(3)) | 59.11% | 0.0% | 0.0% | CRITICAL |
| `newmsnboxlowerseal` | Nullable(String) | 58.6% | 0.0% | 0.0% | CRITICAL |
| `qcids` | Nullable(String) | 46.63% | 0.0% | 0.0% | HIGH |
| `aiml_remaks` | Nullable(String) | 46.4% | 0.0% | 0.0% | HIGH |
| `is_alpc` | Nullable(Int64) | 45.83% | 0.0% | 0.0% | HIGH |
| `qccounter_ts` | Nullable(DateTime64(3)) | 27.91% | 0.0% | 0.0% | HIGH |
| `newmsnfinalkvah_exp` | Nullable(Float64) | 26.51% | 0.0% | 0.0% | HIGH |
| `newmsnfinalkva_exp` | Nullable(Float64) | 26.51% | 0.0% | 0.0% | HIGH |
| `qcremarks` | Nullable(String) | 25.72% | 0.0% | 0.0% | HIGH |
| `qcshort_remaks` | Nullable(String) | 25.72% | 0.0% | 0.0% | HIGH |
| `oldmsn_pdfid` | Nullable(Int64) | 13.54% | 0.0% | 0.0% | MEDIUM |
| `ischeckmeter` | Nullable(Int64) | 13.34% | 0.0% | 0.0% | MEDIUM |
| `isoldmsnreadingvisible` | Nullable(Int64) | 10.88% | 0.0% | 0.0% | MEDIUM |
| `oldmsn_contractor_loginrefid` | Nullable(Int64) | 10.24% | 0.0% | 0.0% | MEDIUM |
| `oldmsn_contractor_loginid` | Nullable(String) | 10.24% | 0.0% | 0.0% | MEDIUM |
| `oldmsn_contractor_submission_ts` | Nullable(DateTime64(3)) | 10.24% | 0.0% | 0.0% | MEDIUM |
| `newmsnboxupperseal` | Nullable(String) | 8.82% | 0.0% | 0.0% | MEDIUM |
| `l2_approver_remarks` | Nullable(String) | 0.15% | 8.21% | 0.0% | LOW |
| `remark` | Nullable(String) | 6.78% | 0.07% | 0.0% | MEDIUM |
| `oldmsnseal2` | Nullable(String) | 6.78% | 0.0% | 0.0% | MEDIUM |
| `oldmsnseal1` | Nullable(String) | 6.3% | 0.0% | 0.0% | MEDIUM |
| `oldkw_photo` | Nullable(String) | 1.54% | 0.0% | 0.0% | LOW |
| `oldkwh_photo` | Nullable(String) | 1.53% | 0.0% | 0.0% | LOW |
| `nsp1` | Nullable(String) | 1.49% | 0.0% | 0.0% | LOW |
| `nsp1_rssi` | Nullable(Int64) | 1.49% | 0.0% | 0.0% | LOW |
| `nsp1_rsrp` | Nullable(Int64) | 1.49% | 0.0% | 0.0% | LOW |
| `nsp1_rsrq` | Nullable(Int64) | 1.49% | 0.0% | 0.0% | LOW |
| `nsp1_rssnr` | Nullable(Int64) | 1.49% | 0.0% | 0.0% | LOW |
| `nsp1_mpci` | Nullable(Int64) | 1.49% | 0.0% | 0.0% | LOW |
| `oldkwh` | Nullable(Float64) | 1.4% | 0.0% | 1.53% | LOW |
| `oldkw` | Nullable(Float64) | 1.4% | 0.0% | 0.0% | LOW |
| `l3_approver_status` | Nullable(String) | 1.04% | 0.0% | 0.0% | LOW |
| `l3_approver_remarks` | Nullable(String) | 1.04% | 0.0% | 0.0% | LOW |
| `l3_approver_loginid` | Nullable(String) | 1.04% | 0.0% | 0.0% | LOW |
| `l3_approver_entry_ts` | Nullable(DateTime64(3)) | 1.04% | 0.0% | 0.0% | LOW |
| `l3_approver_loginrefid` | Nullable(Int64) | 1.02% | 0.0% | 0.0% | LOW |
| `isprocessed` | Nullable(UInt8) | 0.98% | 0.0% | 0.0% | LOW |
| `processed_remarks` | Nullable(String) | 0.98% | 0.0% | 0.0% | LOW |
| `processed_ts` | Nullable(DateTime64(3)) | 0.98% | 0.0% | 0.0% | LOW |
| `isoldnetmeter` | Nullable(UInt8) | 0.79% | 0.0% | 0.0% | LOW |
| `l1_approver_remarks` | Nullable(String) | 0.01% | 0.18% | 0.0% | LOW |
| `msnchangeslipphoto` | Nullable(String) | 0.18% | 0.0% | 0.0% | LOW |
| `PushStatus_TimeStamp` | Nullable(DateTime64(3)) | 0.18% | 0.0% | 0.0% | LOW |
| `PushStatus_Remark` | Nullable(String) | 0.18% | 0.0% | 0.0% | LOW |
| `l2_approver_status` | Nullable(String) | 0.15% | 0.0% | 0.0% | LOW |
| `l2_approver_loginid` | Nullable(String) | 0.15% | 0.0% | 0.0% | LOW |
| `l2_approver_entry_ts` | Nullable(DateTime64(3)) | 0.15% | 0.0% | 0.0% | LOW |
| `aprv_push_ts` | Nullable(DateTime64(3)) | 0.15% | 0.0% | 0.0% | LOW |
| `aprv_push_remark` | Nullable(String) | 0.15% | 0.0% | 0.0% | LOW |
| `l2_approver_loginrefid` | Nullable(Int64) | 0.14% | 0.0% | 0.0% | LOW |
| `newmeterboxtype_tblrefid` | Nullable(Int64) | 0.12% | 0.0% | 0.0% | LOW |
| `latitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |
| `longitude` | Nullable(Float64) | 0.06% | 0.0% | 0.0% | LOW |
| `isoldmsnmatched` | Nullable(UInt8) | 0.02% | 0.0% | 0.0% | LOW |
| `oldmsn_photo` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |
| `isoldterminalsealavailable` | Nullable(UInt8) | 0.02% | 0.0% | 0.0% | LOW |
| `isoldmsnbodysealavailable` | Nullable(UInt8) | 0.02% | 0.0% | 0.0% | LOW |
| `isoldcommunicationsealavailable` | Nullable(UInt8) | 0.02% | 0.0% | 0.0% | LOW |
| `isoldmsnboxavailable` | Nullable(UInt8) | 0.02% | 0.0% | 0.0% | LOW |
| `oldmsnfinalkvah` | Nullable(Float64) | 0.02% | 0.0% | 0.0% | LOW |
| `oldmsnfinalkva` | Nullable(Float64) | 0.02% | 0.0% | 0.0% | LOW |
| `oldmsn` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `oldmsnstatus_tblrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% | LOW |
| `oldmetertype_tblrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% | LOW |
| `oldmeterclass_tblrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% | LOW |
| `present_approval_level` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `present_approver_status` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `present_approver_loginid` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `present_approval_entry_ts` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% | LOW |
| `l1_approver_status` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `l1_approver_loginrefid` | Nullable(Int64) | 0.01% | 0.0% | 0.0% | LOW |
| `l1_approver_loginid` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `l1_approver_entry_ts` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% | LOW |
| `raw_push_ts` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% | LOW |
| `raw_push_remark` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |
| `newkwh` | Nullable(Float64) | 0.0% | 0.0% | 99.35% | LOW |

### `epdatabank.smdata.t_ondemand_nameplate`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `meterconstant` | Nullable(Int64) | 31.28% | 0.0% | 0.0% | HIGH |
| `jobn` | Nullable(String) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank.smdata.t_reportfilter_consumer`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `comm_cnt` | Nullable(Int64) | 67.48% | 0.0% | 0.0% | CRITICAL |

### `epdatabank.smdata.t_reportgeneration`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `Error` | Nullable(String) | 0.02% | 98.29% | 0.0% | CRITICAL |
| `Remark` | Nullable(String) | 43.38% | 1.26% | 0.0% | HIGH |
| `StartTime` | Nullable(DateTime64(3)) | 43.38% | 0.0% | 0.0% | HIGH |
| `ReportUrl` | Nullable(String) | 19.84% | 1.0% | 0.0% | MEDIUM |
| `DocumentPath` | Nullable(String) | 0.02% | 2.4% | 0.0% | LOW |
| `NetworkPath` | Nullable(String) | 0.02% | 2.4% | 0.0% | LOW |
| `fileSize` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |
| `UpdateDateTime` | Nullable(DateTime64(3)) | 0.02% | 0.0% | 0.0% | LOW |
| `LoginID` | Nullable(String) | 0.0% | 0.01% | 0.0% | LOW |

### `epdatabank.smdata.t_sla_dp`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `dlpcount` | Nullable(Int64) | 17.15% | 0.0% | 0.0% | MEDIUM |

### `epdatabank.smdata.t_smtosm_cnsr`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `old_kwh1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kwh2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kwh3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kvah1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kvah2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kvah3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kwh_exp1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kwh_exp2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kwh_exp3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kvah_exp1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kvah_exp2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `old_kvah_exp3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kwh1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kwh2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kwh3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kvah1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kvah2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kvah3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kwh_exp1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kwh_exp2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kwh_exp3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kvah_exp1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kvah_exp2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_kvah_exp3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l3_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l3_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l3_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l3_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l3_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l4_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_status` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_remarks` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_loginrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_loginid` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `l5_approver_entry_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `simnumber` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `locationcode` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `locationname` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnaction_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnrating_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldyearofmfg` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmd` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldpf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldphaseid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldctmakeid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldctno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isoldmsnreplaced` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsndisposalslip_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnconsumption` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `nicserialno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isnewmsnprepaidtype` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnowner` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnhistoryno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnleftseal` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnrightseal` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnnicleftseal` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnnicrightseal` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmd` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newpf` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newphaseid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newctmakeid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newctserialno` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isnewmsninstall_diff_location` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isreading_accumulationcase` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ismsn_ct_replaced` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isoldmsn_inguarantee` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `isservicecable_available` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `servicecabletype_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `servicecable_len` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `je_number` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `crew_signature` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `customer_signature` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `technician_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `other_materials` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `servicecablecore_tblrefid` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `ispowercableused` | Nullable(UInt8) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `powercablelen` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnfinalkvah` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnfinalkvah_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `newmsnfinalkvah_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `terminalseal3` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `checkmeter_photo` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `oldmsnconditionphoto` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_msn_kw` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `new_msn_kva` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `change_slip_Number` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_offline` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `is_offline_date_time` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `process_remark` | Nullable(String) | 99.93% | 0.0% | 0.0% | CRITICAL |
| `metering_mode_changed` | Nullable(String) | 99.9% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkva_ocr_remark` | Nullable(String) | 99.81% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkva_ocr_input_type` | Nullable(String) | 99.77% | 0.0% | 0.0% | CRITICAL |
| `old_kvah_exp_photo` | Nullable(String) | 99.67% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkvah_ocr_remark` | Nullable(String) | 99.67% | 0.0% | 0.0% | CRITICAL |
| `nsp2` | Nullable(String) | 99.65% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkva_ocr_remark` | Nullable(String) | 99.65% | 0.0% | 0.0% | CRITICAL |
| `new_kvah_exp_photo` | Nullable(String) | 99.64% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkvah_ocr_input_type` | Nullable(String) | 99.64% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkva_ocr_input_type` | Nullable(String) | 99.62% | 0.0% | 0.0% | CRITICAL |
| `new_kwh_exp_photo` | Nullable(String) | 99.6% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkvah_ocr_remark` | Nullable(String) | 99.5% | 0.0% | 0.0% | CRITICAL |
| `IsPrepaidProcessed` | Nullable(Int64) | 99.46% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkvah_ocr_input_type` | Nullable(String) | 99.44% | 0.0% | 0.0% | CRITICAL |
| `old_kwh_exp_photo` | Nullable(String) | 99.39% | 0.03% | 0.0% | CRITICAL |
| `newmsnboxseal4` | Nullable(String) | 99.22% | 0.0% | 0.0% | CRITICAL |
| `newmsnboxseal3` | Nullable(String) | 99.18% | 0.0% | 0.0% | CRITICAL |
| `old_md_kw` | Nullable(Float64) | 99.06% | 0.0% | 0.0% | CRITICAL |
| `old_md_kva` | Nullable(Float64) | 99.06% | 0.0% | 0.0% | CRITICAL |
| `premises_photo` | Nullable(String) | 99.06% | 0.0% | 0.0% | CRITICAL |
| `new_pf` | Nullable(Float64) | 99.06% | 0.0% | 0.0% | CRITICAL |
| `appversion` | Nullable(String) | 99.06% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkwh_ocr_remark` | Nullable(String) | 99.06% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkw_ocr_remark` | Nullable(String) | 99.06% | 0.0% | 0.0% | CRITICAL |
| `isold_ocr_validated` | Nullable(UInt8) | 99.05% | 0.0% | 0.0% | CRITICAL |
| `isnew_ocr_validated` | Nullable(UInt8) | 99.05% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkwh_ocr_input_type` | Nullable(String) | 99.03% | 0.0% | 0.0% | CRITICAL |
| `newmeterinitialreadingkw_ocr_input_type` | Nullable(String) | 99.03% | 0.0% | 0.0% | CRITICAL |
| `isold_terminalseal_available` | Nullable(UInt8) | 99.01% | 0.0% | 0.0% | CRITICAL |
| `isold_bodyseal_available` | Nullable(UInt8) | 99.01% | 0.0% | 0.0% | CRITICAL |
| `isold_boxseal_available` | Nullable(UInt8) | 99.01% | 0.0% | 0.0% | CRITICAL |
| `isoldbox_available` | Nullable(UInt8) | 99.01% | 0.0% | 0.0% | CRITICAL |
| `isoldbox_conditiongood` | Nullable(UInt8) | 99.01% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkwh_ocr_remark` | Nullable(String) | 98.73% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkw_ocr_remark` | Nullable(String) | 98.73% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkwh_ocr_input_type` | Nullable(String) | 98.68% | 0.0% | 0.0% | CRITICAL |
| `oldmeterfinalreadingkw_ocr_input_type` | Nullable(String) | 98.68% | 0.0% | 0.0% | CRITICAL |
| `oldmf` | Nullable(Float64) | 97.55% | 0.0% | 0.0% | CRITICAL |
| `ttb_seal2` | Nullable(String) | 95.04% | 0.0% | 0.0% | CRITICAL |
| `ttb_seal1` | Nullable(String) | 94.88% | 0.0% | 0.0% | CRITICAL |
| `newmf` | Nullable(Float64) | 94.4% | 0.0% | 0.0% | CRITICAL |
| `oldmsnfinalkw_exp` | Nullable(Float64) | 94.2% | 0.0% | 0.0% | CRITICAL |
| `oldmsnfinalkva_exp` | Nullable(Float64) | 94.2% | 0.0% | 0.0% | CRITICAL |
| `newmsnfinalkw_exp` | Nullable(Float64) | 94.2% | 0.0% | 0.0% | CRITICAL |
| `newmsnfinalkva_exp` | Nullable(Float64) | 94.2% | 0.0% | 0.0% | CRITICAL |
| `old_kvah_exp` | Nullable(Float64) | 93.89% | 0.0% | 0.0% | CRITICAL |
| `old_kwh_exp` | Nullable(Float64) | 93.86% | 0.0% | 1.54% | CRITICAL |
| `new_kwh_exp` | Nullable(Float64) | 93.6% | 0.0% | 6.4% | CRITICAL |
| `newmsnboxlowerseal` | Nullable(String) | 70.76% | 0.0% | 0.0% | CRITICAL |
| `old_kva_photo` | Nullable(String) | 67.76% | 0.0% | 0.0% | CRITICAL |
| `old_kvah_photo` | Nullable(String) | 64.45% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rssi` | Nullable(Int64) | 62.94% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rsrp` | Nullable(Int64) | 62.94% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rsrq` | Nullable(Int64) | 62.94% | 0.0% | 0.0% | CRITICAL |
| `nsp2_rssnr` | Nullable(Int64) | 62.94% | 0.0% | 0.0% | CRITICAL |
| `nsp2_mpci` | Nullable(Int64) | 62.94% | 0.0% | 0.0% | CRITICAL |
| `new_kva_photo` | Nullable(String) | 62.16% | 0.0% | 0.0% | CRITICAL |
| `newmsnterminalseal2` | Nullable(String) | 61.41% | 0.0% | 0.0% | CRITICAL |
| `new_kvah_photo` | Nullable(String) | 61.22% | 0.0% | 0.0% | CRITICAL |
| `new_kvah` | Nullable(Float64) | 59.64% | 0.0% | 0.0% | CRITICAL |
| `oldkw_photo` | Nullable(String) | 31.25% | 0.0% | 0.0% | HIGH |
| `old_kwh_photo` | Nullable(String) | 30.23% | 0.0% | 0.0% | HIGH |
| `old_kvah` | Nullable(Float64) | 28.65% | 0.0% | 0.0% | HIGH |
| `oldmsnseal2` | Nullable(String) | 26.29% | 0.0% | 0.0% | HIGH |
| `oldmsnseal1` | Nullable(String) | 20.41% | 0.0% | 0.0% | HIGH |
| `isoldmsnreadingvisible` | Nullable(Int64) | 17.94% | 0.0% | 0.0% | MEDIUM |
| `probus_conversion` | Nullable(Int64) | 17.89% | 0.0% | 0.0% | MEDIUM |
| `oldkw` | Nullable(Float64) | 12.6% | 0.0% | 0.0% | MEDIUM |
| `old_kwh` | Nullable(Float64) | 11.66% | 0.0% | 4.03% | MEDIUM |
| `remark` | Nullable(String) | 11.12% | 0.0% | 0.0% | MEDIUM |
| `l1_approver_remarks` | Nullable(String) | 0.38% | 9.86% | 0.0% | LOW |
| `newmsnboxupperseal` | Nullable(String) | 9.7% | 0.0% | 0.0% | MEDIUM |
| `isoldmeterreadingvisible` | Nullable(Int64) | 5.34% | 0.0% | 0.0% | MEDIUM |
| `isoldmsnbodysealavailable` | Nullable(UInt8) | 1.96% | 0.0% | 0.0% | LOW |
| `isoldcommunicationsealavailable` | Nullable(UInt8) | 1.96% | 0.0% | 0.0% | LOW |
| `isoldmsnboxavailable` | Nullable(UInt8) | 1.96% | 0.0% | 0.0% | LOW |
| `oldmsnstatus_tblrefid` | Nullable(Int64) | 1.96% | 0.0% | 0.0% | LOW |
| `oldmsn_guaranteedate` | Nullable(DateTime64(3)) | 1.96% | 0.0% | 0.0% | LOW |
| `oldmsnfinalkva` | Nullable(Float64) | 1.94% | 0.0% | 0.0% | LOW |
| `msnchangeslipphoto` | Nullable(String) | 1.74% | 0.0% | 0.0% | LOW |
| `processeddatetime` | Nullable(DateTime64(3)) | 1.23% | 0.0% | 0.0% | LOW |
| `l2_approver_status` | Nullable(String) | 1.2% | 0.0% | 0.0% | LOW |
| `l2_approver_remarks` | Nullable(String) | 1.2% | 0.0% | 0.0% | LOW |
| `l2_approver_loginid` | Nullable(String) | 1.2% | 0.0% | 0.0% | LOW |
| `l2_approver_entry_ts` | Nullable(DateTime64(3)) | 1.2% | 0.0% | 0.0% | LOW |
| `oldmetertype_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% | LOW |
| `oldmeterclass_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% | LOW |
| `oldmsnmakeid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% | LOW |
| `isoldnetmeter` | Nullable(UInt8) | 1.06% | 0.0% | 0.0% | LOW |
| `oldctratio_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% | LOW |
| `oldptratio_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% | LOW |
| `oldctratioext_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% | LOW |
| `oldptratioext_tblrefid` | Nullable(Int64) | 1.06% | 0.0% | 0.0% | LOW |
| `Ismeterinpremise` | Nullable(UInt8) | 1.06% | 0.0% | 0.0% | LOW |
| `isoldmsn_matched` | Nullable(UInt8) | 1.01% | 0.0% | 0.0% | LOW |
| `l2_approver_loginrefid` | Nullable(Int64) | 1.01% | 0.0% | 0.0% | LOW |
| `oldmsn` | Nullable(String) | 0.99% | 0.0% | 0.0% | LOW |
| `newmsnfinalkva` | Nullable(Float64) | 0.99% | 0.0% | 0.0% | LOW |
| `oldmsn_photo` | Nullable(String) | 0.95% | 0.0% | 0.0% | LOW |
| `ctrlcable_len` | Nullable(Float64) | 0.95% | 0.0% | 0.0% | LOW |
| `netid3` | Nullable(Int64) | 0.95% | 0.0% | 0.0% | LOW |
| `orgid` | Nullable(Int64) | 0.95% | 0.0% | 0.0% | LOW |
| `ischeckmeter` | Nullable(Int64) | 0.95% | 0.0% | 0.0% | LOW |
| `newmsn_evidence_photo` | Nullable(String) | 0.94% | 0.0% | 0.0% | LOW |
| `newkw` | Nullable(Float64) | 0.94% | 0.0% | 0.0% | LOW |
| `newkw_photo` | Nullable(String) | 0.94% | 0.0% | 0.0% | LOW |
| `newmsnmakeid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% | LOW |
| `newmeterboxtype_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% | LOW |
| `newctratio_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% | LOW |
| `newctratioext_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% | LOW |
| `newptratio_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% | LOW |
| `newmsnterminalseal` | Nullable(String) | 0.9% | 0.0% | 0.0% | LOW |
| `newmeterclass_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% | LOW |
| `isctrlcable_available` | Nullable(UInt8) | 0.9% | 0.0% | 0.0% | LOW |
| `isnewmsnboxavailable` | Nullable(Int64) | 0.9% | 0.0% | 0.0% | LOW |
| `newmsnseal_photo` | Nullable(String) | 0.9% | 0.0% | 0.0% | LOW |
| `newptratioext_tblrefid` | Nullable(Int64) | 0.9% | 0.0% | 0.0% | LOW |
| `isnewnetmeter` | Nullable(UInt8) | 0.9% | 0.0% | 0.0% | LOW |
| `nsp1` | Nullable(String) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_rssi` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_rsrp` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_rsrq` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_rssnr` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `nsp1_mpci` | Nullable(Int64) | 0.85% | 0.0% | 0.0% | LOW |
| `PushStatus_TimeStamp` | Nullable(DateTime64(3)) | 0.4% | 0.0% | 0.0% | LOW |
| `PushStatus_Remark` | Nullable(String) | 0.4% | 0.0% | 0.0% | LOW |
| `present_approver_loginid` | Nullable(String) | 0.38% | 0.0% | 0.0% | LOW |
| `present_approval_entry_ts` | Nullable(DateTime64(3)) | 0.38% | 0.0% | 0.0% | LOW |
| `present_approver_status` | Nullable(String) | 0.36% | 0.0% | 0.0% | LOW |
| `l1_approver_status` | Nullable(String) | 0.36% | 0.0% | 0.0% | LOW |
| `l1_approver_loginrefid` | Nullable(Int64) | 0.36% | 0.0% | 0.0% | LOW |
| `l1_approver_loginid` | Nullable(String) | 0.36% | 0.0% | 0.0% | LOW |
| `l1_approver_entry_ts` | Nullable(DateTime64(3)) | 0.36% | 0.0% | 0.0% | LOW |
| `is_aprv_push` | Nullable(Int64) | 0.36% | 0.0% | 0.0% | LOW |
| `aprv_push_ts` | Nullable(DateTime64(3)) | 0.36% | 0.0% | 0.0% | LOW |
| `aprv_push_remark` | Nullable(String) | 0.36% | 0.0% | 0.0% | LOW |
| `new_kvah_exp` | Nullable(Float64) | 0.35% | 0.0% | 0.0% | LOW |
| `oldmsn_condition` | Nullable(Int64) | 0.16% | 0.0% | 0.0% | LOW |
| `newmsn_photo` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |
| `new_kwh_photo` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |
| `loc_accuracy` | Nullable(Float64) | 0.02% | 0.0% | 0.0% | LOW |
| `new_kwh` | Nullable(Float64) | 0.0% | 0.0% | 98.53% | LOW |

### `epdatabank2.oracle.htconsumer_m_cellabs`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `TEMP_SUPPLY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `THIRD_PARTY` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `COL_SEGREGATED` | Nullable(String) | 96.32% | 0.0% | 0.0% | CRITICAL |
| `NET_METERING` | Nullable(String) | 89.94% | 0.0% | 0.0% | CRITICAL |
| `SMT_MTR` | Nullable(String) | 23.41% | 0.0% | 0.0% | HIGH |
| `METER_ID` | Nullable(String) | 10.79% | 0.0% | 0.0% | MEDIUM |
| `FLAG` | Nullable(String) | 10.2% | 0.0% | 0.0% | MEDIUM |
| `ADDRESS3` | Nullable(String) | 1.05% | 0.0% | 0.0% | LOW |
| `ADDRESS2` | Nullable(String) | 0.07% | 0.0% | 0.0% | LOW |
| `ADDRESS1` | Nullable(String) | 0.02% | 0.0% | 0.0% | LOW |

### `epdatabank2.smdata.t_bpp_tp`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cum_md_w_imp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cum_md_w_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cum_md_va_imp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `cum_md_va_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IsPushed` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IsBillingProcessed` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_8_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_8_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_reset_count` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `fundamental_kwh` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `pf_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `tamp_cnt` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `bill_cnt` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_ts` | Nullable(DateTime64(3)) | 95.82% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp` | Nullable(Float64) | 95.7% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_7_ts` | Nullable(DateTime64(3)) | 95.39% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_7_ts` | Nullable(DateTime64(3)) | 95.39% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_6_ts` | Nullable(DateTime64(3)) | 95.15% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_6_ts` | Nullable(DateTime64(3)) | 95.15% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_5_ts` | Nullable(DateTime64(3)) | 95.13% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_1_ts` | Nullable(DateTime64(3)) | 95.12% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_1_ts` | Nullable(DateTime64(3)) | 95.12% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_5_ts` | Nullable(DateTime64(3)) | 95.12% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_7` | Nullable(Float64) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_7` | Nullable(Float64) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_2_ts` | Nullable(DateTime64(3)) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_4_ts` | Nullable(DateTime64(3)) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_7` | Nullable(Float64) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_2_ts` | Nullable(DateTime64(3)) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_4_ts` | Nullable(DateTime64(3)) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_7` | Nullable(Float64) | 95.09% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_3_ts` | Nullable(DateTime64(3)) | 95.05% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_3_ts` | Nullable(DateTime64(3)) | 95.05% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_ts` | Nullable(DateTime64(3)) | 94.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_1` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_2` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_3` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_4` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_5` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_6` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_1` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_2` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_3` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_4` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_5` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_6` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_1` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_2` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_3` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_4` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_5` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_6` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_1` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_2` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_3` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_4` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_5` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_6` | Nullable(Float64) | 94.82% | 0.0% | 0.0% | CRITICAL |
| `md_w_imp_8_ts` | Nullable(DateTime64(3)) | 72.07% | 0.0% | 0.0% | CRITICAL |
| `md_va_imp_8_ts` | Nullable(DateTime64(3)) | 72.07% | 0.0% | 0.0% | CRITICAL |
| `mdas_ts` | Nullable(DateTime64(3)) | 16.58% | 0.0% | 0.0% | MEDIUM |
| `phase` | Nullable(Int64) | 14.77% | 0.0% | 0.0% | MEDIUM |
| `mtr_typ` | Nullable(Int64) | 14.76% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_6_ts` | Nullable(DateTime64(3)) | 9.3% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_6_ts` | Nullable(DateTime64(3)) | 8.66% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_7_ts` | Nullable(DateTime64(3)) | 8.33% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_7_ts` | Nullable(DateTime64(3)) | 7.7% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_5_ts` | Nullable(DateTime64(3)) | 5.32% | 0.0% | 0.0% | MEDIUM |
| `wh_imp_8` | Nullable(Float64) | 5.21% | 0.0% | 0.0% | MEDIUM |
| `vah_imp_8` | Nullable(Float64) | 5.21% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_8` | Nullable(Float64) | 5.21% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_8` | Nullable(Float64) | 5.21% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_5_ts` | Nullable(DateTime64(3)) | 5.08% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_2_ts` | Nullable(DateTime64(3)) | 5.0% | 0.0% | 0.0% | LOW |
| `md_w_imp_3_ts` | Nullable(DateTime64(3)) | 4.93% | 0.0% | 0.0% | LOW |
| `md_w_imp_1_ts` | Nullable(DateTime64(3)) | 4.83% | 0.0% | 0.0% | LOW |
| `md_va_imp_1_ts` | Nullable(DateTime64(3)) | 4.56% | 0.0% | 0.0% | LOW |
| `md_va_imp_2_ts` | Nullable(DateTime64(3)) | 4.53% | 0.0% | 0.0% | LOW |
| `md_va_imp_3_ts` | Nullable(DateTime64(3)) | 4.44% | 0.0% | 0.0% | LOW |
| `md_w_imp_4_ts` | Nullable(DateTime64(3)) | 4.18% | 0.0% | 0.0% | LOW |
| `md_va_imp_4_ts` | Nullable(DateTime64(3)) | 3.99% | 0.0% | 0.0% | LOW |
| `md_w_imp_ts` | Nullable(DateTime64(3)) | 2.85% | 0.0% | 0.0% | LOW |
| `md_va_imp_ts` | Nullable(DateTime64(3)) | 2.68% | 0.0% | 0.0% | LOW |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 1.81% | 0.0% | 0.0% | LOW |
| `wh_imp_7` | Nullable(Float64) | 0.27% | 0.0% | 0.0% | LOW |
| `vah_imp_7` | Nullable(Float64) | 0.27% | 0.0% | 0.0% | LOW |
| `md_w_imp_7` | Nullable(Float64) | 0.27% | 0.0% | 0.0% | LOW |
| `md_va_imp_7` | Nullable(Float64) | 0.27% | 0.0% | 0.0% | LOW |

### `epdatabank2.smdata.t_nw_bpp`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `tag` | Nullable(String) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `fundamental_kwh` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IsPushed` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `IsBillingProcessed` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_8_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_8_ts` | Nullable(DateTime64(3)) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `md_reset_count` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t1` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t2` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t3` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t4` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t5` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t6` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t7` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t8` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `pf_exp` | Nullable(Float64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `tamp_cnt` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `bill_cnt` | Nullable(Int64) | 100.0% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_7_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_7_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_imp_8_ts` | Nullable(DateTime64(3)) | 99.18% | 0.0% | 0.0% | CRITICAL |
| `md_va_imp_8_ts` | Nullable(DateTime64(3)) | 99.18% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_1_ts` | Nullable(DateTime64(3)) | 96.6% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_1_ts` | Nullable(DateTime64(3)) | 96.6% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_6_ts` | Nullable(DateTime64(3)) | 96.54% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_6_ts` | Nullable(DateTime64(3)) | 96.54% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_2_ts` | Nullable(DateTime64(3)) | 96.53% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_2_ts` | Nullable(DateTime64(3)) | 96.53% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_5_ts` | Nullable(DateTime64(3)) | 96.5% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_5_ts` | Nullable(DateTime64(3)) | 96.5% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_3_ts` | Nullable(DateTime64(3)) | 96.48% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_3_ts` | Nullable(DateTime64(3)) | 96.48% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_4_ts` | Nullable(DateTime64(3)) | 96.47% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_4_ts` | Nullable(DateTime64(3)) | 96.47% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_ts` | Nullable(DateTime64(3)) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_ts` | Nullable(DateTime64(3)) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `cum_md_w_imp` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `cum_md_w_exp` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `cum_md_va_imp` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `cum_md_va_exp` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_1` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_2` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_3` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_4` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_5` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_6` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_1` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_2` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_3` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_4` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_5` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_6` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_1` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_2` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_3` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_4` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_5` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_6` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_1` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_2` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_3` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_4` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_5` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_6` | Nullable(Float64) | 96.43% | 0.0% | 0.0% | CRITICAL |
| `mdas_ts` | Nullable(DateTime64(3)) | 91.06% | 0.0% | 0.0% | CRITICAL |
| `mtr_typ` | Nullable(Int64) | 91.05% | 0.0% | 0.0% | CRITICAL |
| `phase` | Nullable(Int64) | 91.05% | 0.0% | 0.0% | CRITICAL |
| `md_w_imp_7_ts` | Nullable(DateTime64(3)) | 7.78% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_7_ts` | Nullable(DateTime64(3)) | 7.62% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_6_ts` | Nullable(DateTime64(3)) | 5.21% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_6_ts` | Nullable(DateTime64(3)) | 5.06% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_5_ts` | Nullable(DateTime64(3)) | 4.5% | 0.0% | 0.0% | LOW |
| `md_w_imp_2_ts` | Nullable(DateTime64(3)) | 4.46% | 0.0% | 0.0% | LOW |
| `md_w_imp_1_ts` | Nullable(DateTime64(3)) | 4.43% | 0.0% | 0.0% | LOW |
| `md_va_imp_2_ts` | Nullable(DateTime64(3)) | 4.38% | 0.0% | 0.0% | LOW |
| `md_va_imp_5_ts` | Nullable(DateTime64(3)) | 4.36% | 0.0% | 0.0% | LOW |
| `md_va_imp_1_ts` | Nullable(DateTime64(3)) | 4.35% | 0.0% | 0.0% | LOW |
| `md_w_imp_3_ts` | Nullable(DateTime64(3)) | 4.14% | 0.0% | 0.0% | LOW |
| `md_va_imp_3_ts` | Nullable(DateTime64(3)) | 4.07% | 0.0% | 0.0% | LOW |
| `md_w_imp_4_ts` | Nullable(DateTime64(3)) | 3.94% | 0.0% | 0.0% | LOW |
| `md_va_imp_4_ts` | Nullable(DateTime64(3)) | 3.85% | 0.0% | 0.0% | LOW |
| `wh_imp_8` | Nullable(Float64) | 3.57% | 0.0% | 0.0% | LOW |
| `vah_imp_8` | Nullable(Float64) | 3.57% | 0.0% | 0.0% | LOW |
| `md_w_imp_8` | Nullable(Float64) | 3.57% | 0.0% | 0.0% | LOW |
| `md_va_imp_8` | Nullable(Float64) | 3.57% | 0.0% | 0.0% | LOW |
| `wh_imp_7` | Nullable(Float64) | 3.53% | 0.0% | 0.0% | LOW |
| `vah_imp_7` | Nullable(Float64) | 3.53% | 0.0% | 0.0% | LOW |
| `md_w_imp_7` | Nullable(Float64) | 3.53% | 0.0% | 0.0% | LOW |
| `md_va_imp_7` | Nullable(Float64) | 3.53% | 0.0% | 0.0% | LOW |
| `md_w_imp_ts` | Nullable(DateTime64(3)) | 1.08% | 0.0% | 0.0% | LOW |
| `md_va_imp_ts` | Nullable(DateTime64(3)) | 1.0% | 0.0% | 0.0% | LOW |
| `wh_imp_3` | Nullable(Float64) | 0.04% | 0.0% | 0.0% | LOW |
| `vah_imp_3` | Nullable(Float64) | 0.04% | 0.0% | 0.0% | LOW |
| `wh_imp_5` | Nullable(Float64) | 0.01% | 0.0% | 0.0% | LOW |
| `vah_imp_5` | Nullable(Float64) | 0.01% | 0.0% | 0.0% | LOW |
| `mdm_entry_ts` | Nullable(DateTime64(3)) | 0.01% | 0.0% | 0.0% | LOW |

### `epdatabank2.smdata.t_nw_cbpp`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `md_w_imp_8_ts` | Nullable(DateTime64(3)) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `md_va_imp_8_ts` | Nullable(DateTime64(3)) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `tag` | Nullable(String) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `fundamental_kwh` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `IsPushed` | Nullable(Int64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `IsBillingProcessed` | Nullable(Int64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_8` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_8` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_8_ts` | Nullable(DateTime64(3)) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_8` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_8` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_8_ts` | Nullable(DateTime64(3)) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `md_reset_count` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t1` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t2` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t3` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t4` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t5` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t6` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t7` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q1_t8` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t1` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t2` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t3` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t4` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t5` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t6` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t7` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q2_t8` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t1` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t2` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t3` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t4` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t5` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t6` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t7` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q3_t8` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t1` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t2` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t3` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t4` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t5` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t6` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t7` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `varh_q4_t8` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `pf_exp` | Nullable(Float64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `tamp_cnt` | Nullable(Int64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `bill_cnt` | Nullable(Int64) | 100.03% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_1_ts` | Nullable(DateTime64(3)) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_2_ts` | Nullable(DateTime64(3)) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_7_ts` | Nullable(DateTime64(3)) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_1_ts` | Nullable(DateTime64(3)) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_2_ts` | Nullable(DateTime64(3)) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_7_ts` | Nullable(DateTime64(3)) | 99.97% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `cum_md_w_imp` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `cum_md_w_exp` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `cum_md_va_imp` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `cum_md_va_exp` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_1` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_2` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_3` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_4` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_5` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_6` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `wh_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_1` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_2` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_3` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_4` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_5` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_6` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `vah_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_3_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_4_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_5_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_6_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_1` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_2` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_3` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_4` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_5` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_6` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_1` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_2` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_3` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_3_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_4` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_4_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_5` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_5_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_6` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_6_ts` | Nullable(DateTime64(3)) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_va_exp_7` | Nullable(Float64) | 99.96% | 0.0% | 0.0% | CRITICAL |
| `md_w_imp_6_ts` | Nullable(DateTime64(3)) | 5.92% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_6_ts` | Nullable(DateTime64(3)) | 5.81% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_1_ts` | Nullable(DateTime64(3)) | 5.74% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_1_ts` | Nullable(DateTime64(3)) | 5.67% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_2_ts` | Nullable(DateTime64(3)) | 5.47% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_2_ts` | Nullable(DateTime64(3)) | 5.4% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_5_ts` | Nullable(DateTime64(3)) | 5.35% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_5_ts` | Nullable(DateTime64(3)) | 5.27% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_3_ts` | Nullable(DateTime64(3)) | 5.08% | 0.0% | 0.0% | MEDIUM |
| `md_va_imp_3_ts` | Nullable(DateTime64(3)) | 5.01% | 0.0% | 0.0% | MEDIUM |
| `md_w_imp_4_ts` | Nullable(DateTime64(3)) | 4.91% | 0.0% | 0.0% | LOW |
| `md_va_imp_4_ts` | Nullable(DateTime64(3)) | 4.75% | 0.0% | 0.0% | LOW |
| `md_w_imp_7_ts` | Nullable(DateTime64(3)) | 3.31% | 0.0% | 0.0% | LOW |
| `md_va_imp_7_ts` | Nullable(DateTime64(3)) | 3.19% | 0.0% | 0.0% | LOW |
| `md_w_imp_ts` | Nullable(DateTime64(3)) | 1.69% | 0.0% | 0.0% | LOW |
| `md_va_imp_ts` | Nullable(DateTime64(3)) | 1.51% | 0.0% | 0.0% | LOW |
| `wh_imp_8` | Nullable(Float64) | 0.07% | 0.0% | 0.0% | LOW |
| `vah_imp_8` | Nullable(Float64) | 0.07% | 0.0% | 0.0% | LOW |
| `md_w_imp_8` | Nullable(Float64) | 0.07% | 0.0% | 0.0% | LOW |
| `md_va_imp_8` | Nullable(Float64) | 0.07% | 0.0% | 0.0% | LOW |
| `wh_imp_3` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |
| `vah_imp_3` | Nullable(Float64) | 0.03% | 0.0% | 0.0% | LOW |

### `eplogs.hyperdx_sessions`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `TraceId` | String | 0.0% | 100.16% | 0.0% | CRITICAL |
| `SpanId` | String | 0.0% | 100.16% | 0.0% | CRITICAL |
| `SeverityText` | LowCardinality(String) | 0.0% | 100.16% | 0.0% | CRITICAL |
| `ResourceSchemaUrl` | LowCardinality(String) | 0.0% | 100.16% | 0.0% | CRITICAL |
| `ScopeSchemaUrl` | LowCardinality(String) | 0.0% | 100.16% | 0.0% | CRITICAL |
| `EventName` | String | 0.0% | 100.16% | 0.0% | CRITICAL |

### `eplogs.otel_traces`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `TraceState` | String | 0.0% | 100.18% | 0.0% | CRITICAL |
| `StatusMessage` | String | 0.0% | 100.18% | 0.0% | CRITICAL |
| `ParentSpanId` | String | 0.0% | 65.85% | 0.0% | CRITICAL |
| `ScopeVersion` | String | 0.0% | 13.01% | 0.0% | LOW |

### `epreports.oracle.daily_consumption_negcount`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `day22_units` | Float64 | 0.0% | 0.0% | 10.11% | LOW |
| `day23_units` | Float64 | 0.0% | 0.0% | 10.35% | LOW |
| `day24_units` | Float64 | 0.0% | 0.0% | 10.53% | LOW |
| `day25_units` | Float64 | 0.0% | 0.0% | 11.22% | LOW |
| `day26_units` | Float64 | 0.0% | 0.0% | 11.22% | LOW |
| `day27_units` | Float64 | 0.0% | 0.0% | 11.55% | LOW |
| `day28_units` | Float64 | 0.0% | 0.0% | 13.56% | LOW |
| `day29_units` | Float64 | 0.0% | 0.0% | 19.89% | LOW |
| `day30_units` | Float64 | 0.0% | 0.0% | 19.47% | LOW |
| `day31_units` | Float64 | 0.0% | 0.0% | 44.03% | LOW |
| `day32_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `tot_month_units` | Float64 | 0.0% | 0.0% | 10.77% | LOW |

### `epreports.oracle.feeder_dtr_smart_summary_total`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `perc_scs` | Nullable(Float64) | 0.02% | 0.0% | 0.0% | LOW |

### `epreports.oracle.monthly_consumption_2025`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `jan_units` | Float64 | 0.0% | 0.0% | 77.81% | LOW |
| `feb_units` | Float64 | 0.0% | 0.0% | 68.32% | LOW |
| `mar_units` | Float64 | 0.0% | 0.0% | 59.18% | LOW |
| `apr_units` | Float64 | 0.0% | 0.0% | 51.25% | LOW |
| `may_units` | Float64 | 0.0% | 0.0% | 48.42% | LOW |
| `jun_units` | Float64 | 0.0% | 0.0% | 45.0% | LOW |
| `jul_units` | Float64 | 0.0% | 0.0% | 41.95% | LOW |
| `aug_units` | Float64 | 0.0% | 0.0% | 39.8% | LOW |
| `sep_units` | Float64 | 0.0% | 0.0% | 38.82% | LOW |
| `oct_units` | Float64 | 0.0% | 0.0% | 37.33% | LOW |
| `nov_units` | Float64 | 0.0% | 0.0% | 35.68% | LOW |
| `dec_units` | Float64 | 0.0% | 0.0% | 25.41% | LOW |

### `epreports.oracle.monthly_consumption_2026`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `jan_units` | Float64 | 0.0% | 0.0% | 26.58% | LOW |
| `feb_units` | Float64 | 0.0% | 0.0% | 21.13% | LOW |
| `mar_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `apr_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `may_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `jun_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `jul_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `aug_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `sep_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `oct_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `nov_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |
| `dec_units` | Float64 | 0.0% | 0.0% | 100.0% | LOW |

### `epreports.oracle.phase_reversal_events`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `net_metering` | LowCardinality(String) | 0.0% | 46.06% | 0.0% | HIGH |
| `mtr_typ` | LowCardinality(String) | 0.0% | 38.7% | 0.0% | HIGH |

### `epreports.oracle.sm_panchayatraj_data`

| Column | Type | NULL % | Empty % | Zero % | Severity |
|--------|------|--------|---------|--------|----------|
| `tsmonth` | String | 0.0% | 96.78% | 0.0% | CRITICAL |
| `ts_dd` | Nullable(DateTime('Asia/Kolkata')) | 3.22% | 0.0% | 0.0% | LOW |

