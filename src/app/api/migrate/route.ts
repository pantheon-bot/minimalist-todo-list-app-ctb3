import { NextResponse } from 'next/server';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { createPool } from 'mysql2/promise';

export async function POST() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: 'DATABASE_URL not configured' }, { status: 500 });
  }

  const pool = createPool({
    uri: process.env.DATABASE_URL,
    ssl: {
      minVersion: 'TLSv1.2',
    }
  });

  try {
    const migrationsDir = join(process.cwd(), 'migrations');
    const migrationFiles = readdirSync(migrationsDir)
      .filter(f => f.endsWith('.sql'))
      .sort();

    const results = [];
    for (const file of migrationFiles) {
      const migrationPath = join(migrationsDir, file);
      const sql = readFileSync(migrationPath, 'utf-8');

      // Split by semicolon and execute each statement
      const statements = sql
        .split(';')
        .map(s => s.trim())
        .filter(s => s.length > 0);

      for (const statement of statements) {
        try {
          await pool.query(statement);
          results.push(`${file}: Statement executed`);
        } catch (error) {
          // Ignore duplicate errors (already migrated)
          if (error instanceof Error && (
            error.message.includes('Duplicate column name') ||
            error.message.includes('Duplicate key name') ||
            error.message.includes('index already exist') ||
            error.message.includes('already exists')
          )) {
            results.push(`${file}: Skipped (already applied)`);
          } else {
            throw error;
          }
        }
      }
    }

    await pool.end();

    return NextResponse.json({
      success: true,
      message: 'Migrations completed successfully',
      results
    });
  } catch (error) {
    await pool.end();
    console.error('Migration failed:', error);
    return NextResponse.json({
      error: 'Migration failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
