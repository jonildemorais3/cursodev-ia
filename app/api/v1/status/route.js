import { createPool } from "../../../../lib/database";

export const dynamic = "force-dynamic";

const pool = createPool();

export async function GET() {
  try {
    const { rows } = await pool.query(`
      select
        version() as version,
        current_setting('max_connections')::int as max_connections,
        (select count(*)::int from pg_stat_activity) as opened_connections
    `);
    const { version, max_connections, opened_connections } = rows[0];

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database: {
          version,
          max_connections,
          opened_connections,
        },
      },
    });
  } catch (error) {
    return Response.json(
      {
        error: "Falha ao consultar o banco de dados",
        detail: String(error?.message ?? error),
        has_database_url: Boolean(process.env.DATABASE_URL),
      },
      { status: 503 },
    );
  }
}
