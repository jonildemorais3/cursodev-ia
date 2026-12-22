import { createPool, getDatabaseConfig } from "../../../../lib/database";

export const dynamic = "force-dynamic";

let pool;

function describeTarget() {
  try {
    const { host, port, database } = getDatabaseConfig();
    return `${host}:${port}/${database ?? ""}`;
  } catch {
    return null;
  }
}

function describeError(error) {
  const causes = Array.isArray(error?.errors)
    ? error.errors.map((cause) => String(cause?.message || cause))
    : undefined;

  return {
    error: "Falha ao consultar o banco de dados",
    detail: String(error?.message ?? error),
    error_name: error?.name ?? null,
    error_code: error?.code ?? null,
    error_errno: error?.errno ?? null,
    error_syscall: error?.syscall ?? null,
    error_causes: causes,
    database_target: describeTarget(),
    has_database_url: Boolean(process.env.DATABASE_URL),
  };
}

export async function GET() {
  try {
    pool ??= createPool();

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
    return Response.json(describeError(error), { status: 503 });
  }
}
