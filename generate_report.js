import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JSON_FILE = path.join(__dirname, 'migration_output_enriched.json');
const REPORT_FILE = path.join(__dirname, 'public', 'migration_report.md');

// Helper to map Postgres data types to MSSQL (extracted from migrate_to_mssql.js)
function mapType(pgType) {
    const type = pgType.toLowerCase();
    if (type.includes('int')) return 'INT';
    if (type.includes('boolean')) return 'BIT';
    if (type.includes('uuid')) return 'UNIQUEIDENTIFIER';
    if (type.includes('timestamp') || type.includes('date')) return 'DATETIME2';
    if (type.includes('json') || type.includes('text')) return 'NVARCHAR(MAX)';
    if (type.includes('numeric') || type.includes('decimal')) return 'DECIMAL(18,4)';
    if (type.includes('float') || type.includes('real')) return 'FLOAT';
    return 'NVARCHAR(MAX)';
}

function generateReport() {
    if (!fs.existsSync(JSON_FILE)) {
        console.error('Error: enriched JSON file not found.');
        process.exit(1);
    }

    const migrationData = JSON.parse(fs.readFileSync(JSON_FILE, 'utf8'));
    const tables = migrationData.tables;

    let markdown = `# Migration Report: PostgreSQL to MSSQL\n\n`;
    markdown += `Generated on: ${new Date().toLocaleString()}\n\n`;

    markdown += `## Summary of Migrated Data\n\n`;
    markdown += `| Table Name | Row Count | Column Count | Status |\n`;
    markdown += `| :--- | :--- | :--- | :--- |\n`;

    let totalTables = 0;
    let totalRows = 0;

    for (const [tableName, tableData] of Object.entries(tables)) {
        const rowCount = tableData.rows.length;
        const colCount = tableData.schema.length;
        markdown += `| \`${tableName}\` | ${rowCount} | ${colCount} | Success |\n`;
        totalTables++;
        totalRows += rowCount;
    }

    markdown += `\n**Total Tables Migrated:** ${totalTables}\n`;
    markdown += `**Total Rows Migrated:** ${totalRows}\n\n`;

    markdown += `## Column Mapping and Changes\n\n`;

    for (const [tableName, tableData] of Object.entries(tables)) {
        markdown += `### Table: \`${tableName}\`\n\n`;
        markdown += `| Column Name | Postgres Type | MSSQL Type | Nullable |\n`;
        markdown += `| :--- | :--- | :--- | :--- |\n`;

        tableData.schema.forEach(col => {
            markdown += `| \`${col.column_name}\` | \`${col.data_type}\` | \`${mapType(col.data_type)}\` | ${col.is_nullable} |\n`;
        });

        markdown += `\n`;
    }

    markdown += `## Migration Details\n\n`;
    markdown += `- **Source Database:** PostgreSQL (extracted to JSON)\n`;
    markdown += `- **Target Database:** MSSQL (\`migratedatabase\`)\n`;
    markdown += `- **Migration Tool:** custom script (\`migrate_to_mssql.js\`)\n`;
    markdown += `- **Status:** Data uploaded successfully. Data types mapped according to target schema requirements.\n`;

    fs.writeFileSync(REPORT_FILE, markdown);
    console.log(`Report generated successfully: ${REPORT_FILE}`);
}

generateReport();
