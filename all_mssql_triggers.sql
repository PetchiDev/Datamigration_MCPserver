-- ALL TRIGGERS CONVERTED FOR MSSQL
USE [migratedatabase];
GO

-- 1. update_updated_at_column (Functionality implemented directly in triggers)
-- No T-SQL function needed, we use direct TRIGGER logic.

-- 2. Trigger: update_graph_search_vector
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_graph_nodes_search_vector') DROP TRIGGER [trg_graph_nodes_search_vector];
GO
CREATE TRIGGER [trg_graph_nodes_search_vector]
ON [graph_nodes]
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    -- MERGE logic for Postgres ON CONFLICT
    MERGE INTO graph_search_index AS target
    USING (SELECT id, label, CAST(properties AS NVARCHAR(MAX)) as props FROM inserted) AS source
    ON (target.node_id = source.id)
    WHEN MATCHED THEN
        UPDATE SET 
            search_vector = source.label + ' ' + source.props,
            indexed_at = GETDATE()
    WHEN NOT MATCHED THEN
        INSERT (node_id, search_vector, indexed_at)
        VALUES (source.id, source.label + ' ' + source.props, GETDATE());
END;
GO

-- 3. Trigger: update_api_key_usage
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_rate_limit_api_usage') DROP TRIGGER [trg_rate_limit_api_usage];
GO
CREATE TRIGGER [trg_rate_limit_api_usage]
ON [rate_limit_tracking]
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE api_keys
    SET last_used_at = GETDATE()
    FROM api_keys
    JOIN inserted i ON api_keys.id = i.api_key_id
    WHERE i.api_key_id IS NOT NULL;
END;
GO

-- 4. Trigger: log_conflict_resolution
IF EXISTS (SELECT * FROM sys.triggers WHERE name = 'trg_metadata_conflict_log') DROP TRIGGER [trg_metadata_conflict_log];
GO
CREATE TRIGGER [trg_metadata_conflict_log]
ON [metadata_conflicts]
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO conflict_resolution_history (conflict_id, action_type, performed_by, old_value, new_value, notes)
    SELECT 
        i.id,
        CASE 
            WHEN d.id IS NULL THEN 'assigned'
            WHEN d.conflict_status <> i.conflict_status THEN 'status_changed'
            ELSE 'updated'
        END,
        COALESCE(i.resolved_by, i.assigned_to, 1),
        CAST(d.existing_value AS NVARCHAR(MAX)),
        CAST(i.new_value AS NVARCHAR(MAX)),
        i.resolution_notes
    FROM inserted i
    LEFT JOIN deleted d ON i.id = d.id;
END;
GO

-- 5. Standard Updated At Triggers
-- Generated for all tables having updated_at
DECLARE @TableName NVARCHAR(128);
DECLARE table_cursor CURSOR FOR 
SELECT t.name 
FROM sys.tables t 
JOIN sys.columns c ON t.object_id = c.object_id 
WHERE c.name = 'updated_at';

OPEN table_cursor;
FETCH NEXT FROM table_cursor INTO @TableName;

WHILE @@FETCH_STATUS = 0
BEGIN
    DECLARE @SQL NVARCHAR(MAX);
    SET @SQL = '
    IF EXISTS (SELECT * FROM sys.triggers WHERE name = ''trg_'' + @TableName + ''_update_at'') 
        EXEC(''DROP TRIGGER trg_'' + @TableName + ''_update_at'');
    
    EXEC(''CREATE TRIGGER trg_'' + @TableName + ''_update_at 
    ON ['' + @TableName + ''] 
    AFTER UPDATE 
    AS 
    BEGIN 
        SET NOCOUNT ON; 
        UPDATE ['' + @TableName + ''] 
        SET updated_at = GETDATE() 
        FROM ['' + @TableName + ''] t 
        JOIN inserted i ON t.id = i.id; 
    END'');';
    
    EXEC sp_executesql @SQL, N'@TableName NVARCHAR(128)', @TableName;
    FETCH NEXT FROM table_cursor INTO @TableName;
END;

CLOSE table_cursor;
DEALLOCATE table_cursor;
GO
