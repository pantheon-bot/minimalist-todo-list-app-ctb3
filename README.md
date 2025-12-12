This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Todo List App

This project includes a minimalist todo-list application with the following features:
- ✅ Create new todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Persistent storage in TiDB Cloud database
- ✅ Clean, minimalist UI with shadcn/ui components

### Running the App

1. **Set up environment variables**: Create a `.env.local` file with your TiDB Cloud connection string:
   ```bash
   DATABASE_URL=mysql://[user]:[password]@[host]/[database]
   ```

2. **Run database migration**: The todos table needs to be created before first use. Run the migration:
   ```bash
   curl -X POST http://localhost:3000/api/migrate
   ```
   Or use the migration script:
   ```bash
   npx tsx scripts/migrate.ts
   ```

3. **Start the dev server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to use the todo app.

### Database Schema

The app uses a single `todos` table with the following structure:
- `id` (bigint, primary key, auto-increment)
- `title` (varchar(255), required)
- `completed` (boolean, default: false)
- `created_at` (timestamp, auto-generated)
- `updated_at` (timestamp, auto-updated)

See `migrations/001_create_todos_table.sql` for the full schema definition.

## Database Configuration

This template uses TiDB Cloud Serverless with the following stack:
- **mysql2** - MySQL client for Node.js with connection pooling
- **Kysely** - Type-safe SQL query builder with full TypeScript support
- **MysqlDialect** - Kysely's MySQL dialect for query generation

The database connection requires TLS 1.2+ for secure communication with TiDB Cloud. See `src/lib/db/db.ts` for the connection configuration.

## Learn More

To learn more about this template, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [TiDB Cloud Starter Documents](https://docs.pingcap.com/tidbcloud/) - learn about TiDB Cloud.
  - [Vector search in TiDB](https://pingcap.github.io/ai/guides/vector-search/#__tabbed_1_2)
- [Kysely](https://kysely.dev/) - the type-safe SQL query builder for TypeScript
- [mysql2](https://github.com/sidorares/node-mysql2) - MySQL client for Node.js
- [shadcn/ui](https://ui.shadcn.com/) - a popular UI library for React.
