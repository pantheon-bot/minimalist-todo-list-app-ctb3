import { NextResponse } from 'next/server';
import { readFileSync } from 'fs';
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
    const migrationPath = join(process.cwd(), 'migrations', '001_create_todos_table.sql');
    const sql = readFileSync(migrationPath, 'utf-8');

    // Split by semicolon and execute each statement
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const results = [];
    for (const statement of statements) {
      await pool.query(statement);
      results.push('Statement executed');
    }

    await pool.end();

    return NextResponse.json({
      success: true,
      message: 'Migration completed successfully',
      statements: results.length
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
