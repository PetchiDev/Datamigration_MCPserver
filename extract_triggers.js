import pkg from 'pg';
const { Client } = pkg;
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = {
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'password@1',
    database: 'AImetadata',
};

async function extractDefinitions() {
    const client = new Client(config);
    try {
        await client.connect();
        console.log('Connected to PostgreSQL for definition extraction...');

        const output = {
            triggers: [],
            functions: []
        };

        // 1. Extract Triggers
        console.log('Extracting triggers...');
        const triggerRes = await client.query(`
            SELECT 
                event_object_table AS table_name,
                trigger_name,
                event_manipulation AS event,
                action_statement AS definition,
                action_timing AS timing
            FROM information_schema.triggers
            WHERE trigger_schema = 'public';
        `);
        output.triggers = triggerRes.rows;

        // 2. Extract Functions (specifically the ones used by triggers usually have special return types)
        console.log('Extracting functions...');
        const functionRes = await client.query(`
            SELECT 
                p.proname AS function_name,
                pg_get_functiondef(p.oid) AS definition
            FROM pg_proc p
            JOIN pg_namespace n ON p.pronamespace = n.oid
            WHERE n.nspname = 'public';
        `);
        output.functions = functionRes.rows;

        const outputPath = path.join(__dirname, 'postgres_definitions.json');
        fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
        console.log(`Definitions saved to ${outputPath}`);
        console.log(`Found ${output.triggers.length} triggers and ${output.functions.length} functions.`);

    } catch (err) {
        console.error('Extraction failed:', err.message);
    } finally {
        await client.end();
    }
}

extractDefinitions();
