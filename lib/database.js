import pg from "pg";

export function getDatabaseConfig(env = process.env) {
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
