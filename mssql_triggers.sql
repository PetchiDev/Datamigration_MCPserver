USE [migratedatabase];
GO


-- TODO: Manual conversion required for complex logic
-- Trigger: trigger_update_graph_search_vector on table graph_nodes
-- Original PG Logic: 
/*
CREATE OR REPLACE FUNCTION public.update_graph_search_vector()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
        BEGIN
            -- Update search vector when node is created or updated
            INSERT INTO graph_search_index (node_id, search_vector, indexed_at)
            VALUES (
                NEW.id,
                to_tsvector('english', COALESCE(NEW.label, '') || ' ' || COALESCE(NEW.properties::text, '')),
                CURRENT_TIMESTAMP
            )
            ON CONFLICT (node_id) 
            DO UPDATE SET 
                search_vector = to_tsvector('english', COALESCE(NEW.label, '') || ' ' || COALESCE(NEW.properties::text, '')),
                indexed_at = CURRENT_TIMESTAMP;
            
            RETURN NEW;
        END;
        $function$

*/

-- TODO: Manual conversion required for complex logic
-- Trigger: trigger_update_api_key_usage on table rate_limit_tracking
-- Original PG Logic: 
/*
CREATE OR REPLACE FUNCTION public.update_api_key_usage()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
        BEGIN
            -- Update last_used_at when rate limit record is created/updated
            IF NEW.api_key_id IS NOT NULL THEN
                UPDATE api_keys 
                SET last_used_at = CURRENT_TIMESTAMP 
                WHERE id = NEW.api_key_id;
            END IF;
            
            RETURN NEW;
        END;
        $function$

*/

-- TODO: Manual conversion required for complex logic
-- Trigger: trigger_log_conflict_resolution on table metadata_conflicts
-- Original PG Logic: 
/*
CREATE OR REPLACE FUNCTION public.log_conflict_resolution()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
        DECLARE
            action VARCHAR(50);
            old_val JSONB;
            new_val JSONB;
        BEGIN
            -- Determine action type based on what changed
            IF TG_OP = 'INSERT' THEN
                action := 'assigned';
                new_val := jsonb_build_object('status', NEW.conflict_status, 'assigned_to', NEW.assigned_to);
            ELSIF OLD.conflict_status != NEW.conflict_status THEN
                action := 'status_changed';
                old_val := jsonb_build_object('status', OLD.conflict_status);
                new_val := jsonb_build_object('status', NEW.conflict_status);
            ELSIF OLD.assigned_to IS DISTINCT FROM NEW.assigned_to THEN
                action := 'assigned';
                old_val := jsonb_build_object('assigned_to', OLD.assigned_to);
                new_val := jsonb_build_object('assigned_to', NEW.assigned_to);
            ELSIF NEW.resolved_at IS NOT NULL AND OLD.resolved_at IS NULL THEN
                action := CASE NEW.conflict_status 
                    WHEN 'resolved' THEN 'resolved'
                    WHEN 'rejected' THEN 'rejected'
                    ELSE 'status_changed'
                END;
                new_val := jsonb_build_object('resolved_by', NEW.resolved_by, 'resolved_at', NEW.resolved_at);
            ELSE
                RETURN NEW; -- No significant change
            END IF;
            
            -- Insert history record
            INSERT INTO conflict_resolution_history (
                conflict_id, action_type, performed_by, old_value, new_value, notes
            ) VALUES (
                NEW.id, 
                action, 
                COALESCE(NEW.resolved_by, NEW.assigned_to, 1), -- Default to system user if unknown
                old_val, 
                new_val,
                NEW.resolution_notes
            );
            
            RETURN NEW;
        END;
        $function$

*/

-- Auto-migrated Trigger for media_assets
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_media_assets_update_at')
    DROP TRIGGER [trg_media_assets_update_at];
GO

CREATE TRIGGER [trg_media_assets_update_at]
ON [media_assets]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [media_assets]
    SET updated_at = GETDATE()
    FROM [media_assets] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO

-- Auto-migrated Trigger for metadata_records
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_metadata_records_update_at')
    DROP TRIGGER [trg_metadata_records_update_at];
GO

CREATE TRIGGER [trg_metadata_records_update_at]
ON [metadata_records]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [metadata_records]
    SET updated_at = GETDATE()
    FROM [metadata_records] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO

-- Auto-migrated Trigger for users
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_users_update_at')
    DROP TRIGGER [trg_users_update_at];
GO

CREATE TRIGGER [trg_users_update_at]
ON [users]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [users]
    SET updated_at = GETDATE()
    FROM [users] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO

-- Auto-migrated Trigger for ai_workflows
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_ai_workflows_update_at')
    DROP TRIGGER [trg_ai_workflows_update_at];
GO

CREATE TRIGGER [trg_ai_workflows_update_at]
ON [ai_workflows]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [ai_workflows]
    SET updated_at = GETDATE()
    FROM [ai_workflows] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO

-- Auto-migrated Trigger for graph_nodes
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_graph_nodes_update_at')
    DROP TRIGGER [trg_graph_nodes_update_at];
GO

CREATE TRIGGER [trg_graph_nodes_update_at]
ON [graph_nodes]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [graph_nodes]
    SET updated_at = GETDATE()
    FROM [graph_nodes] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO

-- Auto-migrated Trigger for sync_schedules
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_sync_schedules_update_at')
    DROP TRIGGER [trg_sync_schedules_update_at];
GO

CREATE TRIGGER [trg_sync_schedules_update_at]
ON [sync_schedules]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [sync_schedules]
    SET updated_at = GETDATE()
    FROM [sync_schedules] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO

-- Auto-migrated Trigger for lifecycle_rules
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_lifecycle_rules_update_at')
    DROP TRIGGER [trg_lifecycle_rules_update_at];
GO

CREATE TRIGGER [trg_lifecycle_rules_update_at]
ON [lifecycle_rules]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [lifecycle_rules]
    SET updated_at = GETDATE()
    FROM [lifecycle_rules] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO

-- Auto-migrated Trigger for asset_migration_records
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_asset_migration_records_update_at')
    DROP TRIGGER [trg_asset_migration_records_update_at];
GO

CREATE TRIGGER [trg_asset_migration_records_update_at]
ON [asset_migration_records]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [asset_migration_records]
    SET updated_at = GETDATE()
    FROM [asset_migration_records] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO

-- Auto-migrated Trigger for sso_providers
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_sso_providers_update_at')
    DROP TRIGGER [trg_sso_providers_update_at];
GO

CREATE TRIGGER [trg_sso_providers_update_at]
ON [sso_providers]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [sso_providers]
    SET updated_at = GETDATE()
    FROM [sso_providers] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO
