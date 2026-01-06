# Migration Report: PostgreSQL to MSSQL

Generated on: 6/1/2026, 10:21:32 am

## Summary of Migrated Data

| Table Name | Row Count | Column Count | Status |
| :--- | :--- | :--- | :--- |
| `migration_history` | 14 | 6 | Success |
| `graph_relationships` | 0 | 8 | Success |
| `graph_search_index` | 0 | 4 | Success |
| `asset_migration_records` | 4 | 10 | Success |
| `asset_versions` | 0 | 9 | Success |
| `media_assets` | 4 | 15 | Success |
| `metadata_records` | 9 | 13 | Success |
| `controller_executions` | 0 | 15 | Success |
| `action_records` | 0 | 11 | Success |
| `system_logs` | 0 | 9 | Success |
| `ai_workflows` | 5 | 11 | Success |
| `asset_workflow_executions` | 0 | 11 | Success |
| `graph_nodes` | 0 | 8 | Success |
| `user_sessions` | 0 | 8 | Success |
| `access_logs` | 0 | 10 | Success |
| `users` | 7 | 17 | Success |
| `api_keys` | 1 | 12 | Success |
| `rate_limit_tracking` | 0 | 7 | Success |
| `metadata_conflicts` | 0 | 13 | Success |
| `conflict_resolution_history` | 0 | 8 | Success |
| `metadata_version_history` | 0 | 11 | Success |
| `sync_schedules` | 6 | 10 | Success |
| `lifecycle_rules` | 4 | 11 | Success |
| `asset_tags` | 6 | 7 | Success |
| `deployment_records` | 0 | 10 | Success |
| `v_api_usage_stats` | 0 | 9 | Success |
| `data_sovereignty_compliance` | 0 | 7 | Success |
| `v_active_assets_with_metadata` | 4 | 11 | Success |
| `v_workflow_execution_status` | 0 | 11 | Success |
| `v_conflict_summary` | 0 | 12 | Success |
| `sso_login_attempts` | 0 | 10 | Success |
| `sso_providers` | 4 | 7 | Success |

**Total Tables Migrated:** 32
**Total Rows Migrated:** 68

## Column Mapping and Changes

### Table: `migration_history`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `migration_file` | `character varying` | `NVARCHAR(MAX)` | NO |
| `executed_at` | `timestamp with time zone` | `DATETIME2` | NO |
| `execution_time_ms` | `integer` | `INT` | YES |
| `status` | `character varying` | `NVARCHAR(MAX)` | NO |
| `error_message` | `text` | `NVARCHAR(MAX)` | YES |

### Table: `graph_relationships`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `relationship_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `source_node_id` | `integer` | `INT` | NO |
| `target_node_id` | `integer` | `INT` | NO |
| `relationship_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `properties` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `weight` | `numeric` | `DECIMAL(18,4)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `graph_search_index`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `node_id` | `integer` | `INT` | NO |
| `search_vector` | `tsvector` | `NVARCHAR(MAX)` | YES |
| `indexed_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `asset_migration_records`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `asset_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `controller_version` | `character varying` | `NVARCHAR(MAX)` | NO |
| `synchronisation_date` | `timestamp without time zone` | `DATETIME2` | NO |
| `media_asset_name` | `character varying` | `NVARCHAR(MAX)` | NO |
| `media_asset_source` | `character varying` | `NVARCHAR(MAX)` | NO |
| `direction` | `character varying` | `NVARCHAR(MAX)` | NO |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `asset_versions`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `asset_id` | `integer` | `INT` | NO |
| `version_number` | `integer` | `INT` | NO |
| `hash_value` | `character varying` | `NVARCHAR(MAX)` | NO |
| `storage_location` | `text` | `NVARCHAR(MAX)` | NO |
| `file_size_bytes` | `bigint` | `INT` | YES |
| `change_description` | `text` | `NVARCHAR(MAX)` | YES |
| `created_by` | `integer` | `INT` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `media_assets`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `asset_name` | `character varying` | `NVARCHAR(MAX)` | NO |
| `asset_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `file_format` | `character varying` | `NVARCHAR(MAX)` | NO |
| `file_size_bytes` | `bigint` | `INT` | YES |
| `storage_location` | `text` | `NVARCHAR(MAX)` | NO |
| `source_system` | `character varying` | `NVARCHAR(MAX)` | NO |
| `hash_value` | `character varying` | `NVARCHAR(MAX)` | NO |
| `current_version` | `integer` | `INT` | NO |
| `is_active` | `boolean` | `BIT` | NO |
| `lifecycle_status` | `character varying` | `NVARCHAR(MAX)` | YES |
| `archived_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `metadata_records`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `asset_id` | `integer` | `INT` | NO |
| `metadata_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `metadata_key` | `character varying` | `NVARCHAR(MAX)` | NO |
| `metadata_value` | `jsonb` | `NVARCHAR(MAX)` | NO |
| `confidence_score` | `numeric` | `DECIMAL(18,4)` | YES |
| `ai_workflow_id` | `integer` | `INT` | YES |
| `version` | `integer` | `INT` | NO |
| `is_enriched` | `boolean` | `BIT` | NO |
| `is_manual` | `boolean` | `BIT` | NO |
| `status` | `character varying` | `NVARCHAR(MAX)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `controller_executions`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `execution_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `controller_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `controller_name` | `character varying` | `NVARCHAR(MAX)` | NO |
| `controller_version` | `character varying` | `NVARCHAR(MAX)` | NO |
| `execution_status` | `character varying` | `NVARCHAR(MAX)` | NO |
| `start_time` | `timestamp without time zone` | `DATETIME2` | NO |
| `end_time` | `timestamp without time zone` | `DATETIME2` | YES |
| `duration_ms` | `integer` | `INT` | YES |
| `error_message` | `text` | `NVARCHAR(MAX)` | YES |
| `retry_count` | `integer` | `INT` | YES |
| `max_retries` | `integer` | `INT` | YES |
| `is_async` | `boolean` | `BIT` | NO |
| `parent_execution_id` | `integer` | `INT` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `action_records`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `action_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `execution_id` | `integer` | `INT` | YES |
| `asset_id` | `integer` | `INT` | YES |
| `action_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `action_description` | `text` | `NVARCHAR(MAX)` | YES |
| `source_location` | `text` | `NVARCHAR(MAX)` | YES |
| `destination_location` | `text` | `NVARCHAR(MAX)` | YES |
| `status` | `character varying` | `NVARCHAR(MAX)` | NO |
| `metadata` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `system_logs`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `log_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `log_level` | `character varying` | `NVARCHAR(MAX)` | NO |
| `component` | `character varying` | `NVARCHAR(MAX)` | NO |
| `execution_id` | `integer` | `INT` | YES |
| `message` | `text` | `NVARCHAR(MAX)` | NO |
| `stack_trace` | `text` | `NVARCHAR(MAX)` | YES |
| `metadata` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `ai_workflows`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `workflow_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `workflow_name` | `character varying` | `NVARCHAR(MAX)` | NO |
| `workflow_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `applicable_modalities` | `ARRAY` | `NVARCHAR(MAX)` | NO |
| `workflow_definition` | `jsonb` | `NVARCHAR(MAX)` | NO |
| `is_active` | `boolean` | `BIT` | NO |
| `preprocessing_rules` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `created_by` | `integer` | `INT` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `asset_workflow_executions`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `execution_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `asset_id` | `integer` | `INT` | NO |
| `workflow_id` | `integer` | `INT` | NO |
| `execution_status` | `character varying` | `NVARCHAR(MAX)` | NO |
| `start_time` | `timestamp without time zone` | `DATETIME2` | NO |
| `end_time` | `timestamp without time zone` | `DATETIME2` | YES |
| `duration_ms` | `integer` | `INT` | YES |
| `output_metadata` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `error_details` | `text` | `NVARCHAR(MAX)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `graph_nodes`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `node_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `node_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `asset_id` | `integer` | `INT` | YES |
| `label` | `character varying` | `NVARCHAR(MAX)` | NO |
| `properties` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `user_sessions`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `session_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `user_id` | `integer` | `INT` | NO |
| `session_token` | `character varying` | `NVARCHAR(MAX)` | NO |
| `ip_address` | `inet` | `NVARCHAR(MAX)` | YES |
| `user_agent` | `text` | `NVARCHAR(MAX)` | YES |
| `expires_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `access_logs`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `log_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `user_id` | `integer` | `INT` | YES |
| `access_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `endpoint` | `character varying` | `NVARCHAR(MAX)` | YES |
| `http_method` | `character varying` | `NVARCHAR(MAX)` | YES |
| `request_payload` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `response_status` | `integer` | `INT` | YES |
| `ip_address` | `inet` | `NVARCHAR(MAX)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `users`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `sso_id` | `character varying` | `NVARCHAR(MAX)` | NO |
| `email` | `character varying` | `NVARCHAR(MAX)` | NO |
| `full_name` | `character varying` | `NVARCHAR(MAX)` | YES |
| `user_role` | `character varying` | `NVARCHAR(MAX)` | NO |
| `is_active` | `boolean` | `BIT` | NO |
| `last_login` | `timestamp with time zone` | `DATETIME2` | YES |
| `created_at` | `timestamp with time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp with time zone` | `DATETIME2` | NO |
| `sso_provider` | `character varying` | `NVARCHAR(MAX)` | YES |
| `sso_subject` | `character varying` | `NVARCHAR(MAX)` | YES |
| `sso_metadata` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `profile_picture_url` | `text` | `NVARCHAR(MAX)` | YES |
| `department` | `character varying` | `NVARCHAR(MAX)` | YES |
| `organization` | `character varying` | `NVARCHAR(MAX)` | YES |
| `email_verified` | `boolean` | `BIT` | YES |

### Table: `api_keys`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `key_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `user_id` | `integer` | `INT` | NO |
| `api_key_hash` | `character varying` | `NVARCHAR(MAX)` | NO |
| `key_name` | `character varying` | `NVARCHAR(MAX)` | YES |
| `permissions` | `jsonb` | `NVARCHAR(MAX)` | NO |
| `rate_limit_per_minute` | `integer` | `INT` | YES |
| `rate_limit_per_hour` | `integer` | `INT` | YES |
| `is_active` | `boolean` | `BIT` | NO |
| `expires_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `last_used_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `rate_limit_tracking`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `api_key_id` | `integer` | `INT` | YES |
| `user_id` | `integer` | `INT` | YES |
| `window_start` | `timestamp without time zone` | `DATETIME2` | NO |
| `window_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `request_count` | `integer` | `INT` | NO |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `metadata_conflicts`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `conflict_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `asset_id` | `integer` | `INT` | NO |
| `metadata_key` | `character varying` | `NVARCHAR(MAX)` | NO |
| `existing_value` | `jsonb` | `NVARCHAR(MAX)` | NO |
| `new_value` | `jsonb` | `NVARCHAR(MAX)` | NO |
| `conflict_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `conflict_status` | `character varying` | `NVARCHAR(MAX)` | YES |
| `assigned_to` | `integer` | `INT` | YES |
| `resolution_notes` | `text` | `NVARCHAR(MAX)` | YES |
| `resolved_by` | `integer` | `INT` | YES |
| `resolved_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `conflict_resolution_history`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `conflict_id` | `integer` | `INT` | NO |
| `action_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `performed_by` | `integer` | `INT` | NO |
| `old_value` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `new_value` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `notes` | `text` | `NVARCHAR(MAX)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `metadata_version_history`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `asset_id` | `integer` | `INT` | NO |
| `metadata_record_id` | `integer` | `INT` | NO |
| `version_number` | `integer` | `INT` | NO |
| `previous_value` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `new_value` | `jsonb` | `NVARCHAR(MAX)` | NO |
| `change_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `changed_by` | `integer` | `INT` | YES |
| `change_reason` | `character varying` | `NVARCHAR(MAX)` | YES |
| `conflict_id` | `integer` | `INT` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `sync_schedules`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `schedule_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `source_system` | `character varying` | `NVARCHAR(MAX)` | NO |
| `sync_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `interval_minutes` | `integer` | `INT` | NO |
| `is_active` | `boolean` | `BIT` | NO |
| `last_run_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `next_run_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `lifecycle_rules`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `rule_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `rule_name` | `character varying` | `NVARCHAR(MAX)` | NO |
| `asset_type` | `character varying` | `NVARCHAR(MAX)` | YES |
| `source_system` | `character varying` | `NVARCHAR(MAX)` | YES |
| `action_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `condition_rules` | `jsonb` | `NVARCHAR(MAX)` | NO |
| `retention_days` | `integer` | `INT` | YES |
| `is_active` | `boolean` | `BIT` | NO |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `asset_tags`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `asset_id` | `integer` | `INT` | NO |
| `tag_key` | `character varying` | `NVARCHAR(MAX)` | NO |
| `tag_value` | `character varying` | `NVARCHAR(MAX)` | NO |
| `tag_category` | `character varying` | `NVARCHAR(MAX)` | YES |
| `created_by` | `integer` | `INT` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `deployment_records`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `deployment_uuid` | `uuid` | `UNIQUEIDENTIFIER` | NO |
| `controller_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `deployment_method` | `character varying` | `NVARCHAR(MAX)` | NO |
| `deployment_status` | `character varying` | `NVARCHAR(MAX)` | NO |
| `version` | `character varying` | `NVARCHAR(MAX)` | NO |
| `infrastructure_code_version` | `character varying` | `NVARCHAR(MAX)` | YES |
| `deployed_by` | `character varying` | `NVARCHAR(MAX)` | YES |
| `deployed_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `rollback_at` | `timestamp without time zone` | `DATETIME2` | YES |

### Table: `v_api_usage_stats`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `email` | `character varying` | `NVARCHAR(MAX)` | YES |
| `user_role` | `character varying` | `NVARCHAR(MAX)` | YES |
| `access_type` | `character varying` | `NVARCHAR(MAX)` | YES |
| `request_count` | `bigint` | `INT` | YES |
| `success_count` | `bigint` | `INT` | YES |
| `error_count` | `bigint` | `INT` | YES |
| `first_request` | `timestamp without time zone` | `DATETIME2` | YES |
| `last_request` | `timestamp without time zone` | `DATETIME2` | YES |
| `request_date` | `timestamp without time zone` | `DATETIME2` | YES |

### Table: `data_sovereignty_compliance`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `asset_id` | `integer` | `INT` | NO |
| `data_region` | `character varying` | `NVARCHAR(MAX)` | NO |
| `compliance_status` | `boolean` | `BIT` | NO |
| `regulation_references` | `jsonb` | `NVARCHAR(MAX)` | YES |
| `last_verified_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `v_active_assets_with_metadata`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | YES |
| `uuid` | `uuid` | `UNIQUEIDENTIFIER` | YES |
| `asset_name` | `character varying` | `NVARCHAR(MAX)` | YES |
| `asset_type` | `character varying` | `NVARCHAR(MAX)` | YES |
| `source_system` | `character varying` | `NVARCHAR(MAX)` | YES |
| `current_version` | `integer` | `INT` | YES |
| `lifecycle_status` | `character varying` | `NVARCHAR(MAX)` | YES |
| `file_size_bytes` | `bigint` | `INT` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `metadata` | `jsonb` | `NVARCHAR(MAX)` | YES |

### Table: `v_workflow_execution_status`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | YES |
| `execution_uuid` | `uuid` | `UNIQUEIDENTIFIER` | YES |
| `asset_name` | `character varying` | `NVARCHAR(MAX)` | YES |
| `asset_type` | `character varying` | `NVARCHAR(MAX)` | YES |
| `workflow_name` | `character varying` | `NVARCHAR(MAX)` | YES |
| `workflow_type` | `character varying` | `NVARCHAR(MAX)` | YES |
| `execution_status` | `character varying` | `NVARCHAR(MAX)` | YES |
| `start_time` | `timestamp without time zone` | `DATETIME2` | YES |
| `end_time` | `timestamp without time zone` | `DATETIME2` | YES |
| `duration_ms` | `integer` | `INT` | YES |
| `calculated_duration_ms` | `numeric` | `DECIMAL(18,4)` | YES |

### Table: `v_conflict_summary`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | YES |
| `conflict_uuid` | `uuid` | `UNIQUEIDENTIFIER` | YES |
| `asset_name` | `character varying` | `NVARCHAR(MAX)` | YES |
| `asset_type` | `character varying` | `NVARCHAR(MAX)` | YES |
| `metadata_key` | `character varying` | `NVARCHAR(MAX)` | YES |
| `conflict_type` | `character varying` | `NVARCHAR(MAX)` | YES |
| `conflict_status` | `character varying` | `NVARCHAR(MAX)` | YES |
| `assigned_to_name` | `character varying` | `NVARCHAR(MAX)` | YES |
| `resolved_by_name` | `character varying` | `NVARCHAR(MAX)` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `resolved_at` | `timestamp without time zone` | `DATETIME2` | YES |
| `resolution_time_hours` | `numeric` | `DECIMAL(18,4)` | YES |

### Table: `sso_login_attempts`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `sso_provider` | `character varying` | `NVARCHAR(MAX)` | NO |
| `sso_subject` | `character varying` | `NVARCHAR(MAX)` | YES |
| `email` | `character varying` | `NVARCHAR(MAX)` | YES |
| `ip_address` | `inet` | `NVARCHAR(MAX)` | YES |
| `user_agent` | `text` | `NVARCHAR(MAX)` | YES |
| `success` | `boolean` | `BIT` | NO |
| `error_message` | `text` | `NVARCHAR(MAX)` | YES |
| `user_id` | `integer` | `INT` | YES |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |

### Table: `sso_providers`

| Column Name | Postgres Type | MSSQL Type | Nullable |
| :--- | :--- | :--- | :--- |
| `id` | `integer` | `INT` | NO |
| `provider_name` | `character varying` | `NVARCHAR(MAX)` | NO |
| `provider_type` | `character varying` | `NVARCHAR(MAX)` | NO |
| `is_active` | `boolean` | `BIT` | NO |
| `configuration` | `jsonb` | `NVARCHAR(MAX)` | NO |
| `created_at` | `timestamp without time zone` | `DATETIME2` | NO |
| `updated_at` | `timestamp without time zone` | `DATETIME2` | NO |

## Migration Details

- **Source Database:** PostgreSQL (extracted to JSON)
- **Target Database:** MSSQL (`migratedatabase`)
- **Migration Tool:** custom script (`migrate_to_mssql.js`)
- **Status:** Data uploaded successfully. Data types mapped according to target schema requirements.
