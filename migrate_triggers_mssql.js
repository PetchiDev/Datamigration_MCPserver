import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFINITIONS_FILE = path.join(__dirname, 'postgres_definitions.json');
const OUTPUT_SQL_FILE = path.join(__dirname, 'mssql_triggers.sql');

function convertTrigger(trigger, functions) {
    const { table_name, trigger_name, event, definition, timing } = trigger;

    // Extract function name from definition e.g. "EXECUTE FUNCTION update_updated_at_column()"
    const funcMatch = definition.match(/FUNCTION\s+([\w_]+)\(\)/i);
    const funcName = funcMatch ? funcMatch[1] : null;

    if (!funcName) return `-- Could not parse function name for trigger ${trigger_name}\n`;

    // Special handling for the very common update_updated_at_column
    if (funcName === 'update_updated_at_column') {
        const mssqlTriggerName = `trg_${table_name}_update_at`;
        return `
-- Auto-migrated Trigger for ${table_name}
IF EXISTS (SELECT * FROM sys.triggers WHERE name = '${mssqlTriggerName}')
    DROP TRIGGER [${mssqlTriggerName}];
GO

CREATE TRIGGER [${mssqlTriggerName}]
ON [${table_name}]
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE [${table_name}]
    SET updated_at = GETDATE()
    FROM [${table_name}] t
    JOIN inserted i ON t.id = i.id; -- Assumes 'id' is the PK
END;
GO
`;
    }

    // For other triggers, we provide a template and the original source as comments
    const funcDef = functions.find(f => f.function_name === funcName);
    const originalSource = funcDef ? funcDef.definition : 'Source not found';

    return `
-- TODO: Manual conversion required for complex logic
-- Trigger: ${trigger_name} on table ${table_name}
-- Original PG Logic: 
/*
${originalSource}
*/
`;
}

async function migrateTriggers() {
    if (!fs.existsSync(DEFINITIONS_FILE)) {
        console.error('Error: Definitions file not found. Run extract_triggers.js first.');
        process.exit(1);
    }

    const data = JSON.parse(fs.readFileSync(DEFINITIONS_FILE, 'utf8'));
    let mssqlSql = `USE [migratedatabase];\nGO\n\n`;

    console.log('Converting triggers to T-SQL...');

    // Deduplicate triggers by name + table (Postgres might have both INSERT and UPDATE triggers pointing to same function)
    const processed = new Set();

    for (const trigger of data.triggers) {
        const key = `${trigger.table_name}_${trigger.trigger_name}`;
        if (processed.has(key)) continue;

        mssqlSql += convertTrigger(trigger, data.functions);
        processed.add(key);
    }

    fs.writeFileSync(OUTPUT_SQL_FILE, mssqlSql);
    console.log(`MSSQL triggers script generated: ${OUTPUT_SQL_FILE}`);
}

migrateTriggers();
