import pkg from 'pg';
const { Client } = pkg;
import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = {
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'password@1',
    database: 'AImetadata',
};

async function migrate() {
    const client = new Client(config);
    try {
        console.log('Connecting to PostgreSQL...');
        await client.connect();
        console.log('Connected successfully!');

        // Get list of all tables in the public schema
        const tablesRes = await client.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
        `);
        const tables = tablesRes.rows.map(row => row.table_name);
        console.log(`Found ${tables.length} tables.`);

        const migrationData = {
            tables: {}
        };

        for (const table of tables) {
            console.log(`Processing table: ${table}...`);

            // Get data
            const dataRes = await client.query(`SELECT * FROM "${table}"`);

            // Get Schema (Columns and types)
            const schemaRes = await client.query(`
                SELECT column_name, data_type, is_nullable
                FROM information_schema.columns
                WHERE table_schema = 'public' AND table_name = '${table}'
                ORDER BY ordinal_position
            `);

            migrationData.tables[table] = {
                rows: dataRes.rows,
                schema: schemaRes.rows
            };
        }

        const outputPath = path.join(__dirname, 'migration_output_enriched.json');
        fs.writeFileSync(outputPath, JSON.stringify(migrationData, null, 2));
        console.log(`Extraction completed! Data and schema saved to ${outputPath}`);

    } catch (err) {
        console.error('Extraction failed:', err.message);
        process.exit(1);
    } finally {
        await client.end();
    }
}

migrate();
