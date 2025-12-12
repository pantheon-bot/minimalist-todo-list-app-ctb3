import { readFileSync } from 'fs';
import { join } from 'path';
import { createPool } from 'mysql2/promise';

async function runMigration() {
  const pool = createPool({
    uri: process.env.DATABASE_URL!,
    ssl: {
      minVersion: 'TLSv1.2',
    }
  });

  try {
    console.log('Running migration: 001_create_todos_table.sql');

    const migrationPath = join(process.cwd(), 'migrations', '001_create_todos_table.sql');
    const sql = readFileSync(migrationPath, 'utf-8');

    // Split by semicolon and execute each statement
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    for (const statement of statements) {
      await pool.query(statement);
      console.log('✓ Executed statement');
    }

    console.log('✓ Migration completed successfully');
  } catch (error) {
    console.error('✗ Migration failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigration();
