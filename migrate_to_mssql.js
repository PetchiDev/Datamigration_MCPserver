import mssql from 'mssql';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseConfig = {
    user: 'sa',
    password: 'Password@1',
    server: 'KIS-KIT008',
    options: {
        encrypt: false,
        trustServerCertificate: true,
    }
};

const TARGET_DB = 'migratedatabase';
const JSON_FILE = path.join(__dirname, 'migration_output_enriched.json');

// Helper to map Postgres data types to MSSQL
function mapType(pgType) {
    const type = pgType.toLowerCase();
    if (type.includes('int')) return 'INT';
    if (type.includes('boolean')) return 'BIT';
    if (type.includes('uuid')) return 'UNIQUEIDENTIFIER';
    if (type.includes('timestamp') || type.includes('date')) return 'DATETIME2';
    if (type.includes('json') || type.includes('text')) return 'NVARCHAR(MAX)';
    if (type.includes('numeric') || type.includes('decimal')) return 'DECIMAL(18,4)';
    if (type.includes('float') || type.includes('real')) return 'FLOAT';
    return 'NVARCHAR(MAX)'; // Default
}

async function migrate() {
    if (!fs.existsSync(JSON_FILE)) {
        console.error('Error: enriched JSON file not found. Run postgres extraction first.');
        process.exit(1);
    }

    const migrationData = JSON.parse(fs.readFileSync(JSON_FILE, 'utf8'));
    const tables = migrationData.tables;

    try {
        console.log(`Connecting to MSSQL 'master' to ensure '${TARGET_DB}' exists...`);
        const pool = await mssql.connect({ ...baseConfig, database: 'master' });

        await pool.request().query(`
            IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = '${TARGET_DB}')
            BEGIN
                CREATE DATABASE [${TARGET_DB}]
            END
        `);
        console.log(`Database '${TARGET_DB}' is ready.`);
        await mssql.close();

        console.log(`Connecting to '${TARGET_DB}'...`);
        const targetPool = await mssql.connect({ ...baseConfig, database: TARGET_DB });
        console.log(`Connected to '${TARGET_DB}' successfully!`);

        for (const [tableName, tableData] of Object.entries(tables)) {
            const { rows, schema } = tableData;
            console.log(`Processing table: ${tableName} (${rows.length} rows, ${schema.length} columns)`);

            // 1. Schema Mapping: Create Table Based on Postgres Metadata
            const columnDefs = schema.map(col => {
                const type = mapType(col.data_type);
                const nullable = col.is_nullable === 'YES' ? 'NULL' : 'NOT NULL';
                return `[${col.column_name}] ${type} ${nullable}`;
            }).join(', ');

            console.log(`Creating table [${tableName}] if not exists...`);
            // We drop and recreate for a clean "full" migration if the user is asking "what happened to other tables"
            await targetPool.request().query(`
                IF EXISTS (SELECT * FROM sysobjects WHERE name='${tableName}' AND xtype='U')
                DROP TABLE [${tableName}]
                
                CREATE TABLE [${tableName}] (${columnDefs})
            `);

            // 2. Data Cleaning & Migration
            if (rows.length > 0) {
                console.log(`Inserting ${rows.length} rows into [${tableName}]...`);

                for (const row of rows) {
                    const columnNames = Object.keys(row).map(c => `[${c}]`).join(', ');
                    const values = Object.entries(row).map(([key, v]) => {
                        if (v === null) return 'NULL';

                        // Check if the column is a BIT (boolean) type in our mapping
                        const colSchema = schema.find(s => s.column_name === key);
                        const mappedType = colSchema ? mapType(colSchema.data_type) : '';

                        if (mappedType === 'BIT') return v ? 1 : 0;
                        if (typeof v === 'string') return `'${v.replace(/'/g, "''")}'`;
                        if (typeof v === 'object') return `'${JSON.stringify(v).replace(/'/g, "''")}'`;
                        return v;
                    }).join(', ');

                    await targetPool.request().query(`INSERT INTO [${tableName}] (${columnNames}) VALUES (${values})`);
                }
            } else {
                console.log(`Table [${tableName}] created (empty).`);
            }
        }

        console.log(`Overall migration to '${TARGET_DB}' completed for ${Object.keys(tables).length} tables!`);

        // 3. Trigger Migration (New Step)
        console.log('Starting automatic trigger migration...');
        const triggerSqlPath = path.join(__dirname, 'all_mssql_triggers.sql');
        if (fs.existsSync(triggerSqlPath)) {
            const triggerSql = fs.readFileSync(triggerSqlPath, 'utf8');
            // Split by GO and filter out empty strings to execute separately
            const statements = triggerSql.split(/\nGO\s*\n|\nGO$/i).filter(s => s.trim() !== '');
            for (const stmt of statements) {
                if (stmt.trim()) {
                    await targetPool.request().query(stmt);
                }
            }
            console.log('Triggers migrated and deployed successfully!');
        } else {
            console.warn('Warning: all_mssql_triggers.sql not found. Triggers NOT migrated.');
        }

    } catch (err) {
        console.error('Migration failed:', err.message);
    } finally {
        await mssql.close();
    }
}

migrate();
