import pg from "pg";

function getConfigFromUrl(databaseUrl) {
  const url = new URL(databaseUrl);
  const sslmode = url.searchParams.get("sslmode");

  const config = {
    host: url.hostname,
    port: Number(url.port || 5432),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ""),
  };

  // Suporte a SSL: o sslmode da URL define a negociação da conexão.
  if (sslmode && sslmode !== "disable") {
    config.ssl =
      sslmode === "verify-ca" || sslmode === "verify-full"
        ? {}
        : { rejectUnauthorized: false };
  }

  return config;
}

export function getDatabaseConfig(env = process.env) {
  if (env.DATABASE_URL) {
    return getConfigFromUrl(env.DATABASE_URL);
  }

  return {
    host: env.POSTGRES_HOST ?? "127.0.0.1",
    port: Number(env.POSTGRES_PORT ?? 5432),
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
  };
}

export function createPool(env = process.env) {
  return new pg.Pool(getDatabaseConfig(env));
}
