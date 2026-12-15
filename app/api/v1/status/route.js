import { createPool } from "../../../../lib/database";

export const dynamic = "force-dynamic";

const pool = createPool();

export async function GET() {
  const { rows } = await pool.query(`
    select
      version() as version,
      current_setting('max_connections')::int as max_connections,
      (select count(*)::int
         from pg_stat_activity
        where backend_type = 'client backend') as opened_connections
  `);
  const { max_connections, opened_connections } = rows[0];

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: {
        // DEMO: versão errada de propósito, para reprovar o teste E2E.
        version: "PostgreSQL 0.0 (errada de propósito)",
        max_connections,
        opened_connections,
      },
    },
  });
}
