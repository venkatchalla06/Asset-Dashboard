-- ============================================================
-- CORRECTIVE ACTION SQL SCRIPTS
-- Generated: 2026-04-06 15:57:43
-- IMPORTANT: Review each script before execution. Read-only checks included.
-- ============================================================

-- **************************************************************
-- SECTION 1: EMPTY TABLES (require full re-ingestion)
-- **************************************************************

-- Table: coe_analytics.analysis_user.disconnection_details_error
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `coe_analytics`.`analysis_user.disconnection_details_error`;

-- Table: coe_analytics.analysis_user.fct_meter_events
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `coe_analytics`.`analysis_user.fct_meter_events`;

-- Table: epdatabank.oracle.fdr_dtr_msn_chng
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`oracle.fdr_dtr_msn_chng`;

-- Table: epdatabank.oracle.invoice_test
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`oracle.invoice_test`;

-- Table: epdatabank.oracle.sm_dtr_materials_utilised
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`oracle.sm_dtr_materials_utilised`;

-- Table: epdatabank.smdata.dtr_loads_t_inpcmview
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.dtr_loads_t_inpcmview`;

-- Table: epdatabank.smdata.r_consumermeterlot_details
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.r_consumermeterlot_details`;

-- Table: epdatabank.smdata.sm_invoice_master
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.sm_invoice_master`;

-- Table: epdatabank.smdata.t_error_data
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.t_error_data`;

-- Table: epdatabank.smdata.t_ht_monthlyconsumption
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.t_ht_monthlyconsumption`;

-- Table: epdatabank.smdata.t_nameplate
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.t_nameplate`;

-- Table: epdatabank.smdata.t_nw_nameplate
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.t_nw_nameplate`;

-- Table: epdatabank.smdata.t_nw_ondemand_nameplate
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.t_nw_ondemand_nameplate`;

-- Table: epdatabank.smdata.t_nw_outage_report
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.t_nw_outage_report`;

-- Table: epdatabank.smdata.t_sla_bpp
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank`.`smdata.t_sla_bpp`;

-- Table: epdatabank2.smdata.t_error_data
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `epdatabank2`.`smdata.t_error_data`;

-- Table: eplogs.otel_metrics_exponential_histogram
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `eplogs`.`otel_metrics_exponential_histogram`;

-- Table: eplogs.otel_metrics_gauge
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `eplogs`.`otel_metrics_gauge`;

-- Table: eplogs.otel_metrics_histogram
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `eplogs`.`otel_metrics_histogram`;

-- Table: eplogs.otel_metrics_sum
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `eplogs`.`otel_metrics_sum`;

-- Table: eplogs.otel_metrics_summary
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `eplogs`.`otel_metrics_summary`;

-- Table: pg_ccc_user.air_dummy
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`air_dummy`;

-- Table: pg_ccc_user.air_pollution_json
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`air_pollution_json`;

-- Table: pg_ccc_user.air_quality
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`air_quality`;

-- Table: pg_ccc_user.air_quality_index_json
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`air_quality_index_json`;

-- Table: pg_ccc_user.air_quality_mq
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`air_quality_mq`;

-- Table: pg_ccc_user.airquality_observed
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`airquality_observed`;

-- Table: pg_ccc_user.alert_t_bkp
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`alert_t_bkp`;

-- Table: pg_ccc_user.app_version_info
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`app_version_info`;

-- Table: pg_ccc_user.atcs_traffic_alerts
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`atcs_traffic_alerts`;

-- Table: pg_ccc_user.bin_demographic
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`bin_demographic`;

-- Table: pg_ccc_user.bininfo
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`bininfo`;

-- Table: pg_ccc_user.binmaster
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`binmaster`;

-- Table: pg_ccc_user.bus_tracking
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`bus_tracking`;

-- Table: pg_ccc_user.ccms_test
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`ccms_test`;

-- Table: pg_ccc_user.cg_req_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`cg_req_t`;

-- Table: pg_ccc_user.com_abs_eff
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`com_abs_eff`;

-- Table: pg_ccc_user.compliant_details_tt
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`compliant_details_tt`;

-- Table: pg_ccc_user.compliant_sla
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`compliant_sla`;

-- Table: pg_ccc_user.covid_details_m
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`covid_details_m`;

-- Table: pg_ccc_user.crime_information
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`crime_information`;

-- Table: pg_ccc_user.curr_play_msg_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`curr_play_msg_t`;

-- Table: pg_ccc_user.customer_m
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`customer_m`;

-- Table: pg_ccc_user.daily_weather
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`daily_weather`;

-- Table: pg_ccc_user.device_details
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`device_details`;

-- Table: pg_ccc_user.dim_airpollution
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dim_airpollution`;

-- Table: pg_ccc_user.dim_bindetails
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dim_bindetails`;

-- Table: pg_ccc_user.dim_datetime1
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dim_datetime1`;

-- Table: pg_ccc_user.dim_nature
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dim_nature`;

-- Table: pg_ccc_user.dim_revenue
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dim_revenue`;

-- Table: pg_ccc_user.dim_section
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dim_section`;

-- Table: pg_ccc_user.dim_swm_vehicle
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dim_swm_vehicle`;

-- Table: pg_ccc_user.dim_swm_vendor
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dim_swm_vendor`;

-- Table: pg_ccc_user.document_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`document_t`;

-- Table: pg_ccc_user.dorscon_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dorscon_t`;

-- Table: pg_ccc_user.drool_airquality
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`drool_airquality`;

-- Table: pg_ccc_user.dummy_cg_sla
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`dummy_cg_sla`;

-- Table: pg_ccc_user.ecb_details
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`ecb_details`;

-- Table: pg_ccc_user.emp_master
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`emp_master`;

-- Table: pg_ccc_user.employee_device_details
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`employee_device_details`;

-- Table: pg_ccc_user.emr_call_box
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`emr_call_box`;

-- Table: pg_ccc_user.env_downtime_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`env_downtime_t`;

-- Table: pg_ccc_user.etoilet_feedback
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`etoilet_feedback`;

-- Table: pg_ccc_user.fb1
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`fb1`;

-- Table: pg_ccc_user.fct_airpollution
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`fct_airpollution`;

-- Table: pg_ccc_user.fct_bincollection
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`fct_bincollection`;

-- Table: pg_ccc_user.fct_compliants
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`fct_compliants`;

-- Table: pg_ccc_user.fct_pi_trans_data
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`fct_pi_trans_data`;

-- Table: pg_ccc_user.fct_revenue
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`fct_revenue`;

-- Table: pg_ccc_user.fct_smartbin
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`fct_smartbin`;

-- Table: pg_ccc_user.fct_swm_vehicle
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`fct_swm_vehicle`;

-- Table: pg_ccc_user.garbage_collection_details_l
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`garbage_collection_details_l`;

-- Table: pg_ccc_user.garbagepointinfo
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`garbagepointinfo`;

-- Table: pg_ccc_user.grivencecelldata
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`grivencecelldata`;

-- Table: pg_ccc_user.grivencecelldata_bkp
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`grivencecelldata_bkp`;

-- Table: pg_ccc_user.ibts_assign_details
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`ibts_assign_details`;

-- Table: pg_ccc_user.ibts_buses_h
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`ibts_buses_h`;

-- Table: pg_ccc_user.ibts_route_details
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`ibts_route_details`;

-- Table: pg_ccc_user.ibts_routes
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`ibts_routes`;

-- Table: pg_ccc_user.inc_category_m
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`inc_category_m`;

-- Table: pg_ccc_user.itiget_fuelalerts
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`itiget_fuelalerts`;

-- Table: pg_ccc_user.itiget_location
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`itiget_location`;

-- Table: pg_ccc_user.itiget_route
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`itiget_route`;

-- Table: pg_ccc_user.itiget_vehicles
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`itiget_vehicles`;

-- Table: pg_ccc_user.lake_water_quality
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`lake_water_quality`;

-- Table: pg_ccc_user.location
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`location`;

-- Table: pg_ccc_user.mobile_colldetails_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`mobile_colldetails_t`;

-- Table: pg_ccc_user.mode_type_m
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`mode_type_m`;

-- Table: pg_ccc_user.notification_history
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`notification_history`;

-- Table: pg_ccc_user.paecb_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`paecb_t`;

-- Table: pg_ccc_user.pas_call_log
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`pas_call_log`;

-- Table: pg_ccc_user.pas_status_log
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`pas_status_log`;

-- Table: pg_ccc_user.patrol_vehicles_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`patrol_vehicles_t`;

-- Table: pg_ccc_user.pbs_utilisation_alerts
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`pbs_utilisation_alerts`;

-- Table: pg_ccc_user.policecrimedata
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`policecrimedata`;

-- Table: pg_ccc_user.population
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`population`;

-- Table: pg_ccc_user.power_outage_details
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`power_outage_details`;

-- Table: pg_ccc_user.property_tax_efficiency
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`property_tax_efficiency`;

-- Table: pg_ccc_user.propertytax_pay_details
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`propertytax_pay_details`;

-- Table: pg_ccc_user.push_notifications_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`push_notifications_t`;

-- Table: pg_ccc_user.quarantine_tracker
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`quarantine_tracker`;

-- Table: pg_ccc_user.registeredlocations
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`registeredlocations`;

-- Table: pg_ccc_user.resource_tour_log
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`resource_tour_log`;

-- Table: pg_ccc_user.resource_tour_m
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`resource_tour_m`;

-- Table: pg_ccc_user.resource_tour_role_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`resource_tour_role_t`;

-- Table: pg_ccc_user.revenue_recommendations
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`revenue_recommendations`;

-- Table: pg_ccc_user.rfinfo
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`rfinfo`;

-- Table: pg_ccc_user.segment_test
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`segment_test`;

-- Table: pg_ccc_user.smart_bin_abstract
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`smart_bin_abstract`;

-- Table: pg_ccc_user.smart_vehicle_m
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`smart_vehicle_m`;

-- Table: pg_ccc_user.smart_vehicle_status
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`smart_vehicle_status`;

-- Table: pg_ccc_user.smart_water_meter
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`smart_water_meter`;

-- Table: pg_ccc_user.sms_email_track
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`sms_email_track`;

-- Table: pg_ccc_user.social_media
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`social_media`;

-- Table: pg_ccc_user.sop_act_config
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`sop_act_config`;

-- Table: pg_ccc_user.streetlight_alerts
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`streetlight_alerts`;

-- Table: pg_ccc_user.streetlight_control_cabinet
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`streetlight_control_cabinet`;

-- Table: pg_ccc_user.streetlight_group
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`streetlight_group`;

-- Table: pg_ccc_user.streetlight_model
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`streetlight_model`;

-- Table: pg_ccc_user.sub_segment_cfg_test
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`sub_segment_cfg_test`;

-- Table: pg_ccc_user.sub_segment_cfg_test_2024_01
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`sub_segment_cfg_test_2024_01`;

-- Table: pg_ccc_user.sub_segment_cfg_test_default
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`sub_segment_cfg_test_default`;

-- Table: pg_ccc_user.swm_dashboard_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`swm_dashboard_t`;

-- Table: pg_ccc_user.swm_user_collection_charges
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`swm_user_collection_charges`;

-- Table: pg_ccc_user.swm_vehicle_distance
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`swm_vehicle_distance`;

-- Table: pg_ccc_user.twitter_analysis
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`twitter_analysis`;

-- Table: pg_ccc_user.vehicle_fuel_track_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`vehicle_fuel_track_t`;

-- Table: pg_ccc_user.vehicle_location_details_0603
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`vehicle_location_details_0603`;

-- Table: pg_ccc_user.vehicle_master
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`vehicle_master`;

-- Table: pg_ccc_user.vehicle_model
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`vehicle_model`;

-- Table: pg_ccc_user.vehicle_track_t_h
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`vehicle_track_t_h`;

-- Table: pg_ccc_user.vehiclestop_det_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`vehiclestop_det_t`;

-- Table: pg_ccc_user.vmd_prerecorded_video
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`vmd_prerecorded_video`;

-- Table: pg_ccc_user.waste_container_h
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`waste_container_h`;

-- Table: pg_ccc_user.waste_container_isle
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`waste_container_isle`;

-- Table: pg_ccc_user.waste_container_model
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`waste_container_model`;

-- Table: pg_ccc_user.water_scada_t
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`water_scada_t`;

-- Table: pg_ccc_user.water_tax_efficiency
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`water_tax_efficiency`;

-- Table: pg_ccc_user.wifi_interface
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_ccc_user`.`wifi_interface`;

-- Table: pg_common_user.category_master
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_common_user`.`category_master`;

-- Table: pg_common_user.designation_master
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_common_user`.`designation_master`;

-- Table: pg_common_user.rbac_resource_authentication
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_common_user`.`rbac_resource_authentication`;

-- Table: pg_common_user.rbac_resource_permission
-- Action: Full re-ingestion required from source.
-- Verify: SELECT count() FROM `pg_common_user`.`rbac_resource_permission`;

-- **************************************************************
-- SECTION 2: STALE DATA TABLES (max date older than 2024)
-- **************************************************************

-- Table: clickhouse.COMMON_MASTER.LTBILL_DETAILS_T
-- Latest data date: 2022-06-30 | Rows: 17,900,000
-- Action: Backfill all records with BLISSUE_DT > '2022-06-30' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`BLISSUE_DT`), max(`BLISSUE_DT`), count() FROM `clickhouse`.`COMMON_MASTER.LTBILL_DETAILS_T`;

-- Table: clickhouse.common_master.nctcategory_m
-- Latest data date: 2021-04-01 11:32:36.000 | Rows: 146
-- Action: Backfill all records with CREATE_DATE > '2021-04-01 11:32:36.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`CREATE_DATE`), max(`CREATE_DATE`), count() FROM `clickhouse`.`common_master.nctcategory_m`;

-- Table: coe_analytics.analysis_user.feeder_master
-- Latest data date: 2017-04-05 00:00:00.000 | Rows: 16
-- Action: Backfill all records with create_date > '2017-04-05 00:00:00.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `coe_analytics`.`analysis_user.feeder_master`;

-- Table: coe_analytics.pgsql.feeder_master
-- Latest data date: 2017-04-05 00:00:00.000 | Rows: 16
-- Action: Backfill all records with create_date > '2017-04-05 00:00:00.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `coe_analytics`.`pgsql.feeder_master`;

-- Table: epdatabank.oracle.cm_complaint
-- Latest data date: 2022-04-07 19:05:23.000 | Rows: 10,000
-- Action: Backfill all records with COMPLAINT_REG_DT > '2022-04-07 19:05:23.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`COMPLAINT_REG_DT`), max(`COMPLAINT_REG_DT`), count() FROM `epdatabank`.`oracle.cm_complaint`;

-- Table: epdatabank.oracle.cmtcategory_m
-- Latest data date: 2021-04-01 11:32:36.000 | Rows: 146
-- Action: Backfill all records with CREATE_DATE > '2021-04-01 11:32:36.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`CREATE_DATE`), max(`CREATE_DATE`), count() FROM `epdatabank`.`oracle.cmtcategory_m`;

-- Table: epdatabank.oracle.cmtofficetype_m
-- Latest data date: 2013-12-04 10:07:44.000 | Rows: 9
-- Action: Backfill all records with CREATE_DATE > '2013-12-04 10:07:44.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`CREATE_DATE`), max(`CREATE_DATE`), count() FROM `epdatabank`.`oracle.cmtofficetype_m`;

-- Table: epdatabank.oracle.complaint_type
-- Latest data date: 2017-09-14 12:24:38.000 | Rows: 16
-- Action: Backfill all records with CREATE_DATE > '2017-09-14 12:24:38.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`CREATE_DATE`), max(`CREATE_DATE`), count() FROM `epdatabank`.`oracle.complaint_type`;

-- Table: epdatabank.oracle.dedicated_dtr_report
-- Latest data date: 0 | Rows: 4,058
-- Action: Backfill all records with TOT_DTR > '0' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`TOT_DTR`), max(`TOT_DTR`), count() FROM `epdatabank`.`oracle.dedicated_dtr_report`;

-- Table: epdatabank.oracle.nctcategory_m
-- Latest data date: 2022-04-01 00:00:00.000 | Rows: 41
-- Action: Backfill all records with CREATE_DATE > '2022-04-01 00:00:00.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`CREATE_DATE`), max(`CREATE_DATE`), count() FROM `epdatabank`.`oracle.nctcategory_m`;

-- Table: epdatabank.oracle.substation_m
-- Latest data date: 2020-06-20 19:39:42.000 | Rows: 1,020
-- Action: Backfill all records with UPDATE_DATE > '2020-06-20 19:39:42.000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`UPDATE_DATE`), max(`UPDATE_DATE`), count() FROM `epdatabank`.`oracle.substation_m`;

-- Table: pg_ccc_user.abb_plact_rep_apr_2016
-- Latest data date: 2023-07-18 22:54:07.660000 | Rows: 626
-- Action: Backfill all records with createdon > '2023-07-18 22:54:07.660000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`createdon`), max(`createdon`), count() FROM `pg_ccc_user`.`abb_plact_rep_apr_2016`;

-- Table: pg_ccc_user.activity_m_bkp
-- Latest data date: 2021-12-15 10:21:57.117000 | Rows: 110
-- Action: Backfill all records with create_date > '2021-12-15 10:21:57.117000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`activity_m_bkp`;

-- Table: pg_ccc_user.adaptive_traffic
-- Latest data date: 2023-11-01 21:41:36.409198 | Rows: 661,387
-- Action: Backfill all records with create_date > '2023-11-01 21:41:36.409198' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`adaptive_traffic`;

-- Table: pg_ccc_user.air_pollution_280624
-- Latest data date: 2023-12-30 23:30:00.000000 | Rows: 436,037
-- Action: Backfill all records with taken_dt > '2023-12-30 23:30:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`taken_dt`), max(`taken_dt`), count() FROM `pg_ccc_user`.`air_pollution_280624`;

-- Table: pg_ccc_user.atcs_traffic_signal_static
-- Latest data date: 2019-01-14 12:05:47.000000 | Rows: 459,003
-- Action: Backfill all records with configurationdate > '2019-01-14 12:05:47.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`configurationdate`), max(`configurationdate`), count() FROM `pg_ccc_user`.`atcs_traffic_signal_static`;

-- Table: pg_ccc_user.atcs_transaction_data
-- Latest data date: 2019-11-23 12:59:33.000000 | Rows: 82,676
-- Action: Backfill all records with transactiondate > '2019-11-23 12:59:33.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`transactiondate`), max(`transactiondate`), count() FROM `pg_ccc_user`.`atcs_transaction_data`;

-- Table: pg_ccc_user.atcs_transport_static_data
-- Latest data date: 2018-12-13 16:07:41.000000 | Rows: 4,454
-- Action: Backfill all records with creationdate > '2018-12-13 16:07:41.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`creationdate`), max(`creationdate`), count() FROM `pg_ccc_user`.`atcs_transport_static_data`;

-- Table: pg_ccc_user.authorization_tokens
-- Latest data date: 2018-09-25 13:55:24.000000 | Rows: 63
-- Action: Backfill all records with access_time > '2018-09-25 13:55:24.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`access_time`), max(`access_time`), count() FROM `pg_ccc_user`.`authorization_tokens`;

-- Table: pg_ccc_user.birth_death_records_t
-- Latest data date: 2019-09-13 03:03:00.131000 | Rows: 525
-- Action: Backfill all records with create_date > '2019-09-13 03:03:00.131000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`birth_death_records_t`;

-- Table: pg_ccc_user.budget_details_t
-- Latest data date: 2023-07-11 23:47:10.040000 | Rows: 3,890
-- Action: Backfill all records with create_date > '2023-07-11 23:47:10.040000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`budget_details_t`;

-- Table: pg_ccc_user.ccc_property
-- Latest data date: 2017-11-01 18:15:28.064000 | Rows: 1
-- Action: Backfill all records with create_date > '2017-11-01 18:15:28.064000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`ccc_property`;

-- Table: pg_ccc_user.cercallowablecosts
-- Latest data date: 2023 | Rows: 80
-- Action: Backfill all records with Year > '2023' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`Year`), max(`Year`), count() FROM `pg_ccc_user`.`cercallowablecosts`;

-- Table: pg_ccc_user.challan_transaction_t
-- Latest data date: 2019-02-28 16:00:00.000000 | Rows: 126
-- Action: Backfill all records with duedate > '2019-02-28 16:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`duedate`), max(`duedate`), count() FROM `pg_ccc_user`.`challan_transaction_t`;

-- Table: pg_ccc_user.citydashboard_m
-- Latest data date: 2021-04-12 14:15:17.313000 | Rows: 19
-- Action: Backfill all records with create_date > '2021-04-12 14:15:17.313000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`citydashboard_m`;

-- Table: pg_ccc_user.click_to_call
-- Latest data date: 2023-10-19 14:38:40.810000 | Rows: 3
-- Action: Backfill all records with create_date > '2023-10-19 14:38:40.810000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`click_to_call`;

-- Table: pg_ccc_user.cmtcategory_m
-- Latest data date: 2021-04-01 11:32:36.000000 | Rows: 146
-- Action: Backfill all records with create_date > '2021-04-01 11:32:36.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`cmtcategory_m`;

-- Table: pg_ccc_user.cmtofficetype_m
-- Latest data date: 2013-12-04 10:07:44.000000 | Rows: 9
-- Action: Backfill all records with create_date > '2013-12-04 10:07:44.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`cmtofficetype_m`;

-- Table: pg_ccc_user.com_sla_delay
-- Latest data date: 2021-04-28 15:30:38.000000 | Rows: 55
-- Action: Backfill all records with status_date > '2021-04-28 15:30:38.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`status_date`), max(`status_date`), count() FROM `pg_ccc_user`.`com_sla_delay`;

-- Table: pg_ccc_user.compliant_details_t_0103_b
-- Latest data date: 2023-12-31 00:00:00.000000 | Rows: 44,502
-- Action: Backfill all records with com_dt > '2023-12-31 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`com_dt`), max(`com_dt`), count() FROM `pg_ccc_user`.`compliant_details_t_0103_b`;

-- Table: pg_ccc_user.compliant_details_t_bkp
-- Latest data date: 2019-04-04 12:00:17.393000 | Rows: 385
-- Action: Backfill all records with com_dt > '2019-04-04 12:00:17.393000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`com_dt`), max(`com_dt`), count() FROM `pg_ccc_user`.`compliant_details_t_bkp`;

-- Table: pg_ccc_user.covid_data
-- Latest data date: 2021-05-19 00:00:00.000000 | Rows: 471
-- Action: Backfill all records with DATE > '2021-05-19 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`DATE`), max(`DATE`), count() FROM `pg_ccc_user`.`covid_data`;

-- Table: pg_ccc_user.crime_abs_data
-- Latest data date: 2022-12-05 19:44:52.000000 | Rows: 12,264
-- Action: Backfill all records with create_date > '2022-12-05 19:44:52.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`crime_abs_data`;

-- Table: pg_ccc_user.criticalequipmenthistory
-- Latest data date: 2023-04-28 | Rows: 8,199
-- Action: Backfill all records with Notification Dt# > '2023-04-28' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`Notification Dt#`), max(`Notification Dt#`), count() FROM `pg_ccc_user`.`criticalequipmenthistory`;

-- Table: pg_ccc_user.demand_taxdetails_t
-- Latest data date: 2023-01-12 00:00:00.000000 | Rows: 10,761
-- Action: Backfill all records with assessmentdate > '2023-01-12 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`assessmentdate`), max(`assessmentdate`), count() FROM `pg_ccc_user`.`demand_taxdetails_t`;

-- Table: pg_ccc_user.device_details_t_0603
-- Latest data date: 2021-12-19 11:20:49.000000 | Rows: 222,235
-- Action: Backfill all records with date_time > '2021-12-19 11:20:49.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`date_time`), max(`date_time`), count() FROM `pg_ccc_user`.`device_details_t_0603`;

-- Table: pg_ccc_user.device_specifications
-- Latest data date: 2017-08-10 05:30:00.000000 | Rows: 3
-- Action: Backfill all records with date_provisioned > '2017-08-10 05:30:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`date_provisioned`), max(`date_provisioned`), count() FROM `pg_ccc_user`.`device_specifications`;

-- Table: pg_ccc_user.dim_time
-- Latest data date: 2020-12-31 00:00:00.000000 | Rows: 4,018
-- Action: Backfill all records with time_id > '2020-12-31 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`time_id`), max(`time_id`), count() FROM `pg_ccc_user`.`dim_time`;

-- Table: pg_ccc_user.dim_time_hr
-- Latest data date: 2020-12-31 23:00:00.000000 | Rows: 33,432
-- Action: Backfill all records with time_id > '2020-12-31 23:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`time_id`), max(`time_id`), count() FROM `pg_ccc_user`.`dim_time_hr`;

-- Table: pg_ccc_user.disease_outbreak
-- Latest data date: 2020-06-02 17:47:00.278000 | Rows: 1
-- Action: Backfill all records with create_date > '2020-06-02 17:47:00.278000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`disease_outbreak`;

-- Table: pg_ccc_user.disease_outbreak_track
-- Latest data date: 2020-06-02 17:47:01.753000 | Rows: 1
-- Action: Backfill all records with create_date > '2020-06-02 17:47:01.753000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`disease_outbreak_track`;

-- Table: pg_ccc_user.email_sms_config
-- Latest data date: 2023-10-31 12:57:18.050000 | Rows: 5
-- Action: Backfill all records with create_date > '2023-10-31 12:57:18.050000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`email_sms_config`;

-- Table: pg_ccc_user.env_hours_login
-- Latest data date: 2019-09-13 11:00:00.564000 | Rows: 19
-- Action: Backfill all records with login_date > '2019-09-13 11:00:00.564000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`login_date`), max(`login_date`), count() FROM `pg_ccc_user`.`env_hours_login`;

-- Table: pg_ccc_user.event_details
-- Latest data date: 2017-12-17 00:00:00.000000 | Rows: 2
-- Action: Backfill all records with start_time > '2017-12-17 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`start_time`), max(`start_time`), count() FROM `pg_ccc_user`.`event_details`;

-- Table: pg_ccc_user.expenditure_details_t
-- Latest data date: 2023-07-11 00:00:00.000000 | Rows: 44,203
-- Action: Backfill all records with collection_dt > '2023-07-11 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`collection_dt`), max(`collection_dt`), count() FROM `pg_ccc_user`.`expenditure_details_t`;

-- Table: pg_ccc_user.facebook_t
-- Latest data date: 2023-04-07 00:00:00.000000 | Rows: 69
-- Action: Backfill all records with create_date > '2023-04-07 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`facebook_t`;

-- Table: pg_ccc_user.fg_dictionary_elements
-- Latest data date: 2020-04-24 19:49:15.357000 | Rows: 5
-- Action: Backfill all records with create_date > '2020-04-24 19:49:15.357000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`fg_dictionary_elements`;

-- Table: pg_ccc_user.flood_info
-- Latest data date: 2018-06-28 12:00:00.000000 | Rows: 10,988
-- Action: Backfill all records with recorded_time > '2018-06-28 12:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`recorded_time`), max(`recorded_time`), count() FROM `pg_ccc_user`.`flood_info`;

-- Table: pg_ccc_user.fuel_theft_filling_t
-- Latest data date: 2022-11-14 11:44:19.000000 | Rows: 300,962
-- Action: Backfill all records with startdatetime > '2022-11-14 11:44:19.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`startdatetime`), max(`startdatetime`), count() FROM `pg_ccc_user`.`fuel_theft_filling_t`;

-- Table: pg_ccc_user.fuel_theft_filling_t_0103
-- Latest data date: 2023-12-31 18:39:21.000000 | Rows: 47,230
-- Action: Backfill all records with startdatetime > '2023-12-31 18:39:21.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`startdatetime`), max(`startdatetime`), count() FROM `pg_ccc_user`.`fuel_theft_filling_t_0103`;

-- Table: pg_ccc_user.garbage_collection_details_0103
-- Latest data date: 2023-04-20 10:20:32.000000 | Rows: 6,566
-- Action: Backfill all records with in_date > '2023-04-20 10:20:32.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`in_date`), max(`in_date`), count() FROM `pg_ccc_user`.`garbage_collection_details_0103`;

-- Table: pg_ccc_user.grievances_sla
-- Latest data date: 2021-01-20 10:24:14.426331 | Rows: 102
-- Action: Backfill all records with create_date > '2021-01-20 10:24:14.426331' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`grievances_sla`;

-- Table: pg_ccc_user.group_alert
-- Latest data date: 2021-04-03 16:15:10.000000 | Rows: 137
-- Action: Backfill all records with alert_timestamp > '2021-04-03 16:15:10.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`alert_timestamp`), max(`alert_timestamp`), count() FROM `pg_ccc_user`.`group_alert`;

-- Table: pg_ccc_user.guard_tour_log
-- Latest data date: 2023-10-23 13:41:51.000000 | Rows: 85
-- Action: Backfill all records with start_time > '2023-10-23 13:41:51.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`start_time`), max(`start_time`), count() FROM `pg_ccc_user`.`guard_tour_log`;

-- Table: pg_ccc_user.guard_tour_m
-- Latest data date: 2023-09-27 13:03:01.491000 | Rows: 10
-- Action: Backfill all records with create_date > '2023-09-27 13:03:01.491000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`guard_tour_m`;

-- Table: pg_ccc_user.guard_tour_role_t
-- Latest data date: 2023-10-05 18:13:11.469000 | Rows: 38
-- Action: Backfill all records with create_date > '2023-10-05 18:13:11.469000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`guard_tour_role_t`;

-- Table: pg_ccc_user.holiday_master
-- Latest data date: 2021-11-04 00:00:00.000000 | Rows: 72
-- Action: Backfill all records with from_date > '2021-11-04 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`from_date`), max(`from_date`), count() FROM `pg_ccc_user`.`holiday_master`;

-- Table: pg_ccc_user.holiday_type_m
-- Latest data date: 2020-12-11 14:48:41.984000 | Rows: 20
-- Action: Backfill all records with create_date > '2020-12-11 14:48:41.984000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`holiday_type_m`;

-- Table: pg_ccc_user.household_propertytax
-- Latest data date: 2023-05-29 14:38:08.000000 | Rows: 23,357
-- Action: Backfill all records with transactiondate > '2023-05-29 14:38:08.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`transactiondate`), max(`transactiondate`), count() FROM `pg_ccc_user`.`household_propertytax`;

-- Table: pg_ccc_user.ibts_bus_stops
-- Latest data date: 2018-07-17 12:50:02.477000 | Rows: 4
-- Action: Backfill all records with create_date > '2018-07-17 12:50:02.477000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`ibts_bus_stops`;

-- Table: pg_ccc_user.ibts_buses
-- Latest data date: 2020-02-14 23:23:09.384000 | Rows: 94,536
-- Action: Backfill all records with create_date > '2020-02-14 23:23:09.384000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`ibts_buses`;

-- Table: pg_ccc_user.itiget_route_0103
-- Latest data date: 2022-03-11 13:00:13.613000 | Rows: 12,109
-- Action: Backfill all records with create_date > '2022-03-11 13:00:13.613000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`itiget_route_0103`;

-- Table: pg_ccc_user.itiget_vehicles_0603
-- Latest data date: 2022-02-16 00:00:00.000000 | Rows: 500
-- Action: Backfill all records with iticreated_at > '2022-02-16 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`iticreated_at`), max(`iticreated_at`), count() FROM `pg_ccc_user`.`itiget_vehicles_0603`;

-- Table: pg_ccc_user.itigettrip_details
-- Latest data date: 2019-09-26 14:45:10.000000 | Rows: 2,766
-- Action: Backfill all records with scheduledate > '2019-09-26 14:45:10.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`scheduledate`), max(`scheduledate`), count() FROM `pg_ccc_user`.`itigettrip_details`;

-- Table: pg_ccc_user.itigettrip_details_0103
-- Latest data date: 2021-06-19 06:00:10.000000 | Rows: 11,203
-- Action: Backfill all records with scheduledate > '2021-06-19 06:00:10.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`scheduledate`), max(`scheduledate`), count() FROM `pg_ccc_user`.`itigettrip_details_0103`;

-- Table: pg_ccc_user.kpi_config
-- Latest data date: 2023-10-31 12:59:45.711000 | Rows: 15
-- Action: Backfill all records with create_date > '2023-10-31 12:59:45.711000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`kpi_config`;

-- Table: pg_ccc_user.modelmetrics
-- Latest data date: 2022-09-16 11:32:09.403000 | Rows: 2,760
-- Action: Backfill all records with lastupdated > '2022-09-16 11:32:09.403000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`lastupdated`), max(`lastupdated`), count() FROM `pg_ccc_user`.`modelmetrics`;

-- Table: pg_ccc_user.o_mcost
-- Latest data date: 2023-2024 | Rows: 78
-- Action: Backfill all records with Financial year > '2023-2024' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`Financial year`), max(`Financial year`), count() FROM `pg_ccc_user`.`o_mcost`;

-- Table: pg_ccc_user.over_head_tank
-- Latest data date: 2022-12-30 23:00:00.000000 | Rows: 313,971
-- Action: Backfill all records with create_date > '2022-12-30 23:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`over_head_tank`;

-- Table: pg_ccc_user.pas_ecb_vmd
-- Latest data date: 2019-07-26 10:35:23.278000 | Rows: 3
-- Action: Backfill all records with create_date > '2019-07-26 10:35:23.278000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`pas_ecb_vmd`;

-- Table: pg_ccc_user.pbs_ridetransactiondata
-- Latest data date: 2023-10-30 18:24:31.000000 | Rows: 381,236
-- Action: Backfill all records with lend_time > '2023-10-30 18:24:31.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`lend_time`), max(`lend_time`), count() FROM `pg_ccc_user`.`pbs_ridetransactiondata`;

-- Table: pg_ccc_user.pbs_usermaster
-- Latest data date: 2020-09-26 16:12:13.000000 | Rows: 6,352
-- Action: Backfill all records with registerdate > '2020-09-26 16:12:13.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`registerdate`), max(`registerdate`), count() FROM `pg_ccc_user`.`pbs_usermaster`;

-- Table: pg_ccc_user.pbsuserpaymentdata
-- Latest data date: 2023-12-05 09:55:07.000000 | Rows: 122,984
-- Action: Backfill all records with pay_time > '2023-12-05 09:55:07.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`pay_time`), max(`pay_time`), count() FROM `pg_ccc_user`.`pbsuserpaymentdata`;

-- Table: pg_ccc_user.pgrs_complaint_details_t
-- Latest data date: 2019-09-13 00:00:00.000000 | Rows: 226,184
-- Action: Backfill all records with com_date > '2019-09-13 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`com_date`), max(`com_date`), count() FROM `pg_ccc_user`.`pgrs_complaint_details_t`;

-- Table: pg_ccc_user.pm10_prediction
-- Latest data date: 2023-12-26 23:00:00.000000 | Rows: 1,854
-- Action: Backfill all records with timestamp > '2023-12-26 23:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`timestamp`), max(`timestamp`), count() FROM `pg_ccc_user`.`pm10_prediction`;

-- Table: pg_ccc_user.pump_station
-- Latest data date: 2023-12-28 23:00:00.000000 | Rows: 276,772
-- Action: Backfill all records with create_date > '2023-12-28 23:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`pump_station`;

-- Table: pg_ccc_user.rain_info
-- Latest data date: 2019-11-29 14:00:00.000000 | Rows: 10,954
-- Action: Backfill all records with recorded_time > '2019-11-29 14:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`recorded_time`), max(`recorded_time`), count() FROM `pg_ccc_user`.`rain_info`;

-- Table: pg_ccc_user.revenue_det_t
-- Latest data date: 2023-07-12 00:00:00.000000 | Rows: 765,573
-- Action: Backfill all records with trans_date > '2023-07-12 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`trans_date`), max(`trans_date`), count() FROM `pg_ccc_user`.`revenue_det_t`;

-- Table: pg_ccc_user.rlvd_echallan
-- Latest data date: 2022-05-18 23:50:01.555000 | Rows: 3,588
-- Action: Backfill all records with create_date > '2022-05-18 23:50:01.555000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`rlvd_echallan`;

-- Table: pg_ccc_user.roadsweeping_vehicles_t
-- Latest data date: 2023-12-31 23:30:02.772000 | Rows: 116,127
-- Action: Backfill all records with create_date > '2023-12-31 23:30:02.772000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`roadsweeping_vehicles_t`;

-- Table: pg_ccc_user.roadsweeping_vehicles_t_0103_b
-- Latest data date: 2023-12-31 23:30:02.772000 | Rows: 116,127
-- Action: Backfill all records with create_date > '2023-12-31 23:30:02.772000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`roadsweeping_vehicles_t_0103_b`;

-- Table: pg_ccc_user.route_details
-- Latest data date: 2018-06-27 17:31:16.097000 | Rows: 419,869
-- Action: Backfill all records with create_date > '2018-06-27 17:31:16.097000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`route_details`;

-- Table: pg_ccc_user.samples_tested
-- Latest data date: 2021-05-02 19:16:00.000000 | Rows: 404
-- Action: Backfill all records with tdate > '2021-05-02 19:16:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`tdate`), max(`tdate`), count() FROM `pg_ccc_user`.`samples_tested`;

-- Table: pg_ccc_user.segment_cfg_0103
-- Latest data date: 2021-03-14 23:09:22.467000 | Rows: 54
-- Action: Backfill all records with create_date > '2021-03-14 23:09:22.467000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`segment_cfg_0103`;

-- Table: pg_ccc_user.segment_cfg_0103_b
-- Latest data date: 2022-12-28 18:14:27.025000 | Rows: 6,063
-- Action: Backfill all records with create_date > '2022-12-28 18:14:27.025000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`segment_cfg_0103_b`;

-- Table: pg_ccc_user.segment_wise_downtime
-- Latest data date: 2021-08-03 11:44:05.340000 | Rows: 18,294
-- Action: Backfill all records with uptime > '2021-08-03 11:44:05.340000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`uptime`), max(`uptime`), count() FROM `pg_ccc_user`.`segment_wise_downtime`;

-- Table: pg_ccc_user.segmentewiseeventdetails
-- Latest data date: 2022-07-12 12:07:54.000000 | Rows: 90
-- Action: Backfill all records with event_time > '2022-07-12 12:07:54.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`event_time`), max(`event_time`), count() FROM `pg_ccc_user`.`segmentewiseeventdetails`;

-- Table: pg_ccc_user.segmentwiseanalysisalerts
-- Latest data date: 2020-12-29 09:41:03.697000 | Rows: 218
-- Action: Backfill all records with create_date > '2020-12-29 09:41:03.697000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`segmentwiseanalysisalerts`;

-- Table: pg_ccc_user.segmentwisecontrolledstatus
-- Latest data date: 2020-12-07 09:53:56.357000 | Rows: 1
-- Action: Backfill all records with eventtime > '2020-12-07 09:53:56.357000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`eventtime`), max(`eventtime`), count() FROM `pg_ccc_user`.`segmentwisecontrolledstatus`;

-- Table: pg_ccc_user.segmentwisemastercount
-- Latest data date: 2020-06-07 23:54:06.289000 | Rows: 29,353
-- Action: Backfill all records with create_date > '2020-06-07 23:54:06.289000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`segmentwisemastercount`;

-- Table: pg_ccc_user.shift_based_delay
-- Latest data date: 2018-06-27 17:02:03.177000 | Rows: 8,240
-- Action: Backfill all records with create_date > '2018-06-27 17:02:03.177000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`shift_based_delay`;

-- Table: pg_ccc_user.sla_hours
-- Latest data date: 2018-05-15 16:09:03.000000 | Rows: 97
-- Action: Backfill all records with create_date > '2018-05-15 16:09:03.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`sla_hours`;

-- Table: pg_ccc_user.slr_plantgen_enrgy
-- Latest data date: 2021-04-11 00:00:00.000000 | Rows: 30
-- Action: Backfill all records with maker_dttm > '2021-04-11 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`maker_dttm`), max(`maker_dttm`), count() FROM `pg_ccc_user`.`slr_plantgen_enrgy`;

-- Table: pg_ccc_user.smart_air_quality
-- Latest data date: 2018-05-09 18:35:26.660000 | Rows: 86,483
-- Action: Backfill all records with taken_dt > '2018-05-09 18:35:26.660000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`taken_dt`), max(`taken_dt`), count() FROM `pg_ccc_user`.`smart_air_quality`;

-- Table: pg_ccc_user.smart_parking
-- Latest data date: 2023-12-31 00:00:00.000000 | Rows: 4,386
-- Action: Backfill all records with create_date > '2023-12-31 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`smart_parking`;

-- Table: pg_ccc_user.smart_street_light
-- Latest data date: 2023-10-10 09:55:39.000000 | Rows: 48
-- Action: Backfill all records with received_dt > '2023-10-10 09:55:39.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`received_dt`), max(`received_dt`), count() FROM `pg_ccc_user`.`smart_street_light`;

-- Table: pg_ccc_user.smartmeter_billdata
-- Latest data date: 2021-08-18 05:07:59.000000 | Rows: 20,635
-- Action: Backfill all records with billingtime > '2021-08-18 05:07:59.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`billingtime`), max(`billingtime`), count() FROM `pg_ccc_user`.`smartmeter_billdata`;

-- Table: pg_ccc_user.smartmeter_loadprofile
-- Latest data date: 2021-04-19 11:00:00.000000 | Rows: 270,648
-- Action: Backfill all records with loadtime > '2021-04-19 11:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`loadtime`), max(`loadtime`), count() FROM `pg_ccc_user`.`smartmeter_loadprofile`;

-- Table: pg_ccc_user.smartmeter_m
-- Latest data date: 2022-05-26 09:01:39.849000 | Rows: 100
-- Action: Backfill all records with modifiedtime > '2022-05-26 09:01:39.849000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`modifiedtime`), max(`modifiedtime`), count() FROM `pg_ccc_user`.`smartmeter_m`;

-- Table: pg_ccc_user.smartmeterdevicegroup
-- Latest data date: 2020-11-16 20:36:59.442000 | Rows: 8
-- Action: Backfill all records with create_date > '2020-11-16 20:36:59.442000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`smartmeterdevicegroup`;

-- Table: pg_ccc_user.smartmetermetatags
-- Latest data date: 2021-08-10 14:50:29.000000 | Rows: 46
-- Action: Backfill all records with create_date > '2021-08-10 14:50:29.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`smartmetermetatags`;

-- Table: pg_ccc_user.smartmetertemplates
-- Latest data date: 2020-11-16 21:11:34.045000 | Rows: 82
-- Action: Backfill all records with create_date > '2020-11-16 21:11:34.045000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`smartmetertemplates`;

-- Table: pg_ccc_user.smartparking_t
-- Latest data date: 2019-04-13 17:42:00.000000 | Rows: 95
-- Action: Backfill all records with in_time > '2019-04-13 17:42:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`in_time`), max(`in_time`), count() FROM `pg_ccc_user`.`smartparking_t`;

-- Table: pg_ccc_user.smartparking_t_bkp
-- Latest data date: 2019-04-16 14:22:57.000000 | Rows: 83
-- Action: Backfill all records with in_time > '2019-04-16 14:22:57.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`in_time`), max(`in_time`), count() FROM `pg_ccc_user`.`smartparking_t_bkp`;

-- Table: pg_ccc_user.smartpole_wifi_t
-- Latest data date: 2018-07-24 23:45:10.000000 | Rows: 1,854
-- Action: Backfill all records with create_date > '2018-07-24 23:45:10.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`smartpole_wifi_t`;

-- Table: pg_ccc_user.stationcapacities
-- Latest data date: 2023 | Rows: 130
-- Action: Backfill all records with Year > '2023' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`Year`), max(`Year`), count() FROM `pg_ccc_user`.`stationcapacities`;

-- Table: pg_ccc_user.stationcapacities_new
-- Latest data date: 2023 | Rows: 130
-- Action: Backfill all records with Year > '2023' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`Year`), max(`Year`), count() FROM `pg_ccc_user`.`stationcapacities_new`;

-- Table: pg_ccc_user.tradelicence_t
-- Latest data date: 2023-02-01 11:39:54.676000 | Rows: 10
-- Action: Backfill all records with create_date > '2023-02-01 11:39:54.676000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`tradelicence_t`;

-- Table: pg_ccc_user.tradelicence_t_0103_b
-- Latest data date: 2023-02-01 11:39:54.676000 | Rows: 61
-- Action: Backfill all records with create_date > '2023-02-01 11:39:54.676000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`tradelicence_t_0103_b`;

-- Table: pg_ccc_user.traffic_congestion
-- Latest data date: 2023-12-28 23:00:00.000000 | Rows: 970,080
-- Action: Backfill all records with time_id > '2023-12-28 23:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`time_id`), max(`time_id`), count() FROM `pg_ccc_user`.`traffic_congestion`;

-- Table: pg_ccc_user.ucc_consumer_m
-- Latest data date: 1900-01-01 00:00:00.000000 | Rows: 5,293
-- Action: Backfill all records with last_transaction_date > '1900-01-01 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`last_transaction_date`), max(`last_transaction_date`), count() FROM `pg_ccc_user`.`ucc_consumer_m`;

-- Table: pg_ccc_user.ucc_consumer_m_0103
-- Latest data date: 1900-01-01 00:00:00.000000 | Rows: 19,039
-- Action: Backfill all records with last_transaction_date > '1900-01-01 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`last_transaction_date`), max(`last_transaction_date`), count() FROM `pg_ccc_user`.`ucc_consumer_m_0103`;

-- Table: pg_ccc_user.vehicle_dashboard_data
-- Latest data date: 2023-09-19 15:02:05.755000 | Rows: 1,125
-- Action: Backfill all records with create_date > '2023-09-19 15:02:05.755000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`vehicle_dashboard_data`;

-- Table: pg_ccc_user.vehicle_dashboard_data_0603
-- Latest data date: 2023-09-19 15:02:05.755000 | Rows: 1,125
-- Action: Backfill all records with create_date > '2023-09-19 15:02:05.755000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`vehicle_dashboard_data_0603`;

-- Table: pg_ccc_user.vehicle_fuel_details
-- Latest data date: 2021-12-11 11:43:00.000000 | Rows: 224
-- Action: Backfill all records with purchase_date > '2021-12-11 11:43:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`purchase_date`), max(`purchase_date`), count() FROM `pg_ccc_user`.`vehicle_fuel_details`;

-- Table: pg_ccc_user.vehicle_fuel_details_0603
-- Latest data date: 2021-12-11 11:50:00.000000 | Rows: 39,024
-- Action: Backfill all records with purchase_date > '2021-12-11 11:50:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`purchase_date`), max(`purchase_date`), count() FROM `pg_ccc_user`.`vehicle_fuel_details_0603`;

-- Table: pg_ccc_user.vehicle_routecoverage
-- Latest data date: 2023-09-18 00:00:00.000000 | Rows: 1,534
-- Action: Backfill all records with vr_date > '2023-09-18 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`vr_date`), max(`vr_date`), count() FROM `pg_ccc_user`.`vehicle_routecoverage`;

-- Table: pg_ccc_user.vehicle_routecoverage_0603
-- Latest data date: 2023-09-19 00:00:00.000000 | Rows: 907,302
-- Action: Backfill all records with vr_date > '2023-09-19 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`vr_date`), max(`vr_date`), count() FROM `pg_ccc_user`.`vehicle_routecoverage_0603`;

-- Table: pg_ccc_user.vehiclevoilation_det
-- Latest data date: 2023-12-22 15:04:19.000000 | Rows: 888,227
-- Action: Backfill all records with timestamp > '2023-12-22 15:04:19.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`timestamp`), max(`timestamp`), count() FROM `pg_ccc_user`.`vehiclevoilation_det`;

-- Table: pg_ccc_user.vmd_device_status
-- Latest data date: 2023-10-18 10:28:01.000000 | Rows: 2
-- Action: Backfill all records with last_connected > '2023-10-18 10:28:01.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`last_connected`), max(`last_connected`), count() FROM `pg_ccc_user`.`vmd_device_status`;

-- Table: pg_ccc_user.vmd_livemessage
-- Latest data date: 2020-06-05 21:35:06.622000 | Rows: 152
-- Action: Backfill all records with create_date > '2020-06-05 21:35:06.622000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`vmd_livemessage`;

-- Table: pg_ccc_user.vmd_prerecorded_msgs
-- Latest data date: 2020-06-19 17:44:59.341000 | Rows: 24
-- Action: Backfill all records with create_date > '2020-06-19 17:44:59.341000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_ccc_user`.`vmd_prerecorded_msgs`;

-- Table: pg_ccc_user.weather_data
-- Latest data date: 2021-12-31 23:30:00.000000 | Rows: 7,316
-- Action: Backfill all records with from_date > '2021-12-31 23:30:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`from_date`), max(`from_date`), count() FROM `pg_ccc_user`.`weather_data`;

-- Table: pg_ccc_user.weather_details_t
-- Latest data date: 2021-05-07 06:33:00.000000 | Rows: 7,432
-- Action: Backfill all records with meta_lastupdate > '2021-05-07 06:33:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`meta_lastupdate`), max(`meta_lastupdate`), count() FROM `pg_ccc_user`.`weather_details_t`;

-- Table: pg_common_user.business_hours
-- Latest data date: 2018-11-02 17:48:24.413000 | Rows: 28
-- Action: Backfill all records with create_date > '2018-11-02 17:48:24.413000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`business_hours`;

-- Table: pg_common_user.cons_category_m
-- Latest data date: 2017-04-05 00:00:00.000000 | Rows: 3
-- Action: Backfill all records with create_date > '2017-04-05 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`cons_category_m`;

-- Table: pg_common_user.dtr_master
-- Latest data date: 2017-04-05 00:00:00.000000 | Rows: 328
-- Action: Backfill all records with create_date > '2017-04-05 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`dtr_master`;

-- Table: pg_common_user.feeder_master
-- Latest data date: 2017-04-05 00:00:00.000000 | Rows: 16
-- Action: Backfill all records with create_date > '2017-04-05 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`feeder_master`;

-- Table: pg_common_user.fin_yr_m
-- Latest data date: 2017-04-28 12:47:45.000000 | Rows: 6
-- Action: Backfill all records with create_date > '2017-04-28 12:47:45.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`fin_yr_m`;

-- Table: pg_common_user.global_param_m
-- Latest data date: 2017-09-19 12:44:36.101000 | Rows: 7
-- Action: Backfill all records with create_date > '2017-09-19 12:44:36.101000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`global_param_m`;

-- Table: pg_common_user.group_area_mapping
-- Latest data date: 2020-04-21 11:57:56.068000 | Rows: 2,235
-- Action: Backfill all records with create_date > '2020-04-21 11:57:56.068000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`group_area_mapping`;

-- Table: pg_common_user.project_group_m
-- Latest data date: 2020-04-21 11:56:40.211000 | Rows: 74
-- Action: Backfill all records with create_date > '2020-04-21 11:56:40.211000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`project_group_m`;

-- Table: pg_common_user.rbac_object_m
-- Latest data date: 2018-04-09 13:00:00.000000 | Rows: 4
-- Action: Backfill all records with create_date > '2018-04-09 13:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`rbac_object_m`;

-- Table: pg_common_user.rbac_object_type_m
-- Latest data date: 2019-10-23 14:44:36.889000 | Rows: 4
-- Action: Backfill all records with create_date > '2019-10-23 14:44:36.889000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`rbac_object_type_m`;

-- Table: pg_common_user.substation_master
-- Latest data date: 2017-04-05 00:00:00.000000 | Rows: 3
-- Action: Backfill all records with create_date > '2017-04-05 00:00:00.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`create_date`), max(`create_date`), count() FROM `pg_common_user`.`substation_master`;

-- Table: pg_common_user.user_master
-- Latest data date: 2010-07-06 12:03:05.000000 | Rows: 2,192
-- Action: Backfill all records with login_time > '2010-07-06 12:03:05.000000' from source Oracle/Postgres
-- Backfill check query:
SELECT min(`login_time`), max(`login_time`), count() FROM `pg_common_user`.`user_master`;

-- **************************************************************
-- SECTION 3: CROSS-DATABASE SYNC GAPS (partial ingestion)
-- **************************************************************

-- Target: coe_analytics.pgsql.bill_consumption_data
-- Missing rows: 2,665,582
-- Status: ⚠️ Missing 2,665,582 rows (99.2%)
-- Action: Re-sync from source truth for `bill_consumption_data` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.bill_consumption_data`;

-- Target: coe_analytics.pgsql.bill_consumption_data_h
-- Missing rows: 105,343,526
-- Status: ⚠️ Missing 105,343,526 rows (98.7%)
-- Action: Re-sync from source truth for `bill_consumption_data_h` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.bill_consumption_data_h`;

-- Target: coe_analytics.pgsql.billing_details
-- Missing rows: 51,200,322
-- Status: ⚠️ Missing 51,200,322 rows (96.8%)
-- Action: Re-sync from source truth for `billing_details` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.billing_details`;

-- Target: coe_analytics.pgsql.disconnection_details
-- Missing rows: 1,515,714
-- Status: ⚠️ Missing 1,515,714 rows (99.7%)
-- Action: Re-sync from source truth for `disconnection_details` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.disconnection_details`;

-- Target: coe_analytics.analysis_user.dtr_asset_data
-- Missing rows: 11
-- Status: ⚠️ Missing 11 rows (0.3%)
-- Action: Re-sync from source truth for `dtr_asset_data` entity
SELECT count() AS live_count FROM `coe_analytics`.`analysis_user.dtr_asset_data`;

-- Target: pg_ccc_user.dtr_asset_data
-- Missing rows: 5
-- Status: ⚠️ Missing 5 rows (0.2%)
-- Action: Re-sync from source truth for `dtr_asset_data` entity
SELECT count() AS live_count FROM `pg_ccc_user`.`dtr_asset_data`;

-- Target: coe_analytics.analysis_user.dtr_demand_mape
-- Missing rows: 37,871
-- Status: ⚠️ Missing 37,871 rows (41.1%)
-- Action: Re-sync from source truth for `dtr_demand_mape` entity
SELECT count() AS live_count FROM `coe_analytics`.`analysis_user.dtr_demand_mape`;

-- Target: coe_analytics.analysis_user.dtr_failure_details
-- Missing rows: 1
-- Status: ⚠️ Missing 1 rows (0.7%)
-- Action: Re-sync from source truth for `dtr_failure_details` entity
SELECT count() AS live_count FROM `coe_analytics`.`analysis_user.dtr_failure_details`;

-- Target: coe_analytics.pgsql.dtr_load_forecast
-- Missing rows: 5,012,794
-- Status: ⚠️ Missing 5,012,794 rows (22.6%)
-- Action: Re-sync from source truth for `dtr_load_forecast` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.dtr_load_forecast`;

-- Target: coe_analytics.analysis_user.dtr_load_mape
-- Missing rows: 903,844
-- Status: ⚠️ Missing 903,844 rows (31.3%)
-- Action: Re-sync from source truth for `dtr_load_mape` entity
SELECT count() AS live_count FROM `coe_analytics`.`analysis_user.dtr_load_mape`;

-- Target: epdatabank.smdata.dtr_loads_t_inpcmview
-- Missing rows: 17,139,534
-- Status: ⚠️ Missing 17,139,534 rows (100.0%)
-- Action: Re-sync from source truth for `dtr_loads_t_inpcmview` entity
SELECT count() AS live_count FROM `epdatabank`.`smdata.dtr_loads_t_inpcmview`;

-- Target: pg_common_user.dtr_master
-- Missing rows: 343,003
-- Status: ⚠️ Missing 343,003 rows (99.9%)
-- Action: Re-sync from source truth for `dtr_master` entity
SELECT count() AS live_count FROM `pg_common_user`.`dtr_master`;

-- Target: coe_analytics.analysis_user.dtr_peakdemand_forecast
-- Missing rows: 373,532
-- Status: ⚠️ Missing 373,532 rows (36.0%)
-- Action: Re-sync from source truth for `dtr_peakdemand_forecast` entity
SELECT count() AS live_count FROM `coe_analytics`.`analysis_user.dtr_peakdemand_forecast`;

-- Target: coe_analytics.pgsql.dtr_peakdemand_model_data
-- Missing rows: 26,889,859
-- Status: ⚠️ Missing 26,889,859 rows (95.6%)
-- Action: Re-sync from source truth for `dtr_peakdemand_model_data` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.dtr_peakdemand_model_data`;

-- Target: coe_analytics.analysis_user.fdr_dtr_m
-- Missing rows: 104
-- Status: ⚠️ Missing 104 rows (0.0%)
-- Action: Re-sync from source truth for `fdr_dtr_m` entity
SELECT count() AS live_count FROM `coe_analytics`.`analysis_user.fdr_dtr_m`;

-- Target: coe_analytics.analysis_user.feeder_master
-- Missing rows: 4,698
-- Status: ⚠️ Missing 4,698 rows (99.7%)
-- Action: Re-sync from source truth for `feeder_master` entity
SELECT count() AS live_count FROM `coe_analytics`.`analysis_user.feeder_master`;

-- Target: coe_analytics.pgsql.feeder_master
-- Missing rows: 4,698
-- Status: ⚠️ Missing 4,698 rows (99.7%)
-- Action: Re-sync from source truth for `feeder_master` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.feeder_master`;

-- Target: pg_ccc_user.feeder_master
-- Missing rows: 170
-- Status: ⚠️ Missing 170 rows (3.6%)
-- Action: Re-sync from source truth for `feeder_master` entity
SELECT count() AS live_count FROM `pg_ccc_user`.`feeder_master`;

-- Target: pg_common_user.feeder_master
-- Missing rows: 4,698
-- Status: ⚠️ Missing 4,698 rows (99.7%)
-- Action: Re-sync from source truth for `feeder_master` entity
SELECT count() AS live_count FROM `pg_common_user`.`feeder_master`;

-- Target: coe_analytics.pgsql.final_dtr_demand_block_model_data_p
-- Missing rows: 1,255,853,178
-- Status: ⚠️ Missing 1,255,853,178 rows (93.6%)
-- Action: Re-sync from source truth for `final_dtr_demand_block_model_data_p` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.final_dtr_demand_block_model_data_p`;

-- Target: clickhouse.COMMON_MASTER.LTBILL_DETAILS_T
-- Missing rows: 322,133,894
-- Status: ⚠️ Missing 322,133,894 rows (94.7%)
-- Action: Re-sync from source truth for `ltbill_details_t` entity
SELECT count() AS live_count FROM `clickhouse`.`COMMON_MASTER.LTBILL_DETAILS_T`;

-- Target: pg_ccc_user.ltbill_details_t
-- Missing rows: 339,750,300
-- Status: ⚠️ Missing 339,750,300 rows (99.9%)
-- Action: Re-sync from source truth for `ltbill_details_t` entity
SELECT count() AS live_count FROM `pg_ccc_user`.`ltbill_details_t`;

-- Target: coe_analytics.pgsql.meter_master
-- Missing rows: 213,699
-- Status: ⚠️ Missing 213,699 rows (28.7%)
-- Action: Re-sync from source truth for `meter_master` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.meter_master`;

-- Target: pg_ccc_user.meter_master
-- Missing rows: 213,699
-- Status: ⚠️ Missing 213,699 rows (28.7%)
-- Action: Re-sync from source truth for `meter_master` entity
SELECT count() AS live_count FROM `pg_ccc_user`.`meter_master`;

-- Target: coe_analytics.analysis_user.office_master
-- Missing rows: 44
-- Status: ⚠️ Missing 44 rows (0.8%)
-- Action: Re-sync from source truth for `office_master` entity
SELECT count() AS live_count FROM `coe_analytics`.`analysis_user.office_master`;

-- Target: coe_analytics.pgsql.office_master
-- Missing rows: 41
-- Status: ⚠️ Missing 41 rows (0.7%)
-- Action: Re-sync from source truth for `office_master` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.office_master`;

-- Target: epdatabank.oracle.office_master
-- Missing rows: 5,435
-- Status: ⚠️ Missing 5,435 rows (94.1%)
-- Action: Re-sync from source truth for `office_master` entity
SELECT count() AS live_count FROM `epdatabank`.`oracle.office_master`;

-- Target: epdatalake.office_master
-- Missing rows: 5,435
-- Status: ⚠️ Missing 5,435 rows (94.1%)
-- Action: Re-sync from source truth for `office_master` entity
SELECT count() AS live_count FROM `epdatalake`.`office_master`;

-- Target: pg_ccc_user.office_master
-- Missing rows: 5,436
-- Status: ⚠️ Missing 5,436 rows (94.1%)
-- Action: Re-sync from source truth for `office_master` entity
SELECT count() AS live_count FROM `pg_ccc_user`.`office_master`;

-- Target: coe_analytics.pgsql.outages
-- Missing rows: 1,590,800,814
-- Status: ⚠️ Missing 1,590,800,814 rows (99.7%)
-- Action: Re-sync from source truth for `outages` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.outages`;

-- Target: pg_ccc_user.outages
-- Missing rows: 1,590,800,814
-- Status: ⚠️ Missing 1,590,800,814 rows (99.7%)
-- Action: Re-sync from source truth for `outages` entity
SELECT count() AS live_count FROM `pg_ccc_user`.`outages`;

-- Target: coe_analytics.pgsql.parent_info
-- Missing rows: 6,428,381
-- Status: ⚠️ Missing 6,428,381 rows (86.3%)
-- Action: Re-sync from source truth for `parent_info` entity
SELECT count() AS live_count FROM `coe_analytics`.`pgsql.parent_info`;

-- Target: pg_ccc_user.parent_info
-- Missing rows: 6,428,381
-- Status: ⚠️ Missing 6,428,381 rows (86.3%)
-- Action: Re-sync from source truth for `parent_info` entity
SELECT count() AS live_count FROM `pg_ccc_user`.`parent_info`;

