import { afterAll, beforeAll, describe, expect, it } from "vitest";
import pg from "pg";
import { getDatabaseConfig } from "../lib/database.js";
import { loadEnvFile, startServer } from "./helpers.js";

const PORT = 3101;

let server;
let client;

beforeAll(async () => {
  const env = loadEnvFile(".env.development");
  server = await startServer({ port: PORT, env });

  client = new pg.Client(getDatabaseConfig(env));
  await client.connect();
});

afterAll(async () => {
  await client?.end();
  server?.stop();
});

describe("rota /api/v1/status (servidor e banco de verdade)", () => {
  it("retorna a data/hora atual e o status do banco de dados", async () => {
    const response = await fetch(`${server.baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    // Data e hora atual.
    expect(typeof body.updated_at).toBe("string");
    const updatedAt = Date.parse(body.updated_at);
    expect(Number.isNaN(updatedAt)).toBe(false);
    expect(Math.abs(Date.now() - updatedAt)).toBeLessThan(60_000);

    // Banco de verdade: os valores batem com uma consulta direta ao banco.
    const database = body.dependencies.database;
    const { rows } = await client.query(`
      select
        version() as version,
        current_setting('max_connections')::int as max_connections
    `);

    expect(database.version).toBe(rows[0].version);
    expect(database.version).toMatch(/^PostgreSQL \d+/);
    expect(database.max_connections).toBe(rows[0].max_connections);

    expect(Number.isInteger(database.opened_connections)).toBe(true);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  });
});
