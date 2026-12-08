import { spawn } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const PORT = 3100;
const BASE_URL = `http://127.0.0.1:${PORT}`;

let server;

async function waitForServer(timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(BASE_URL);
      if (response.ok) return;
    } catch {
      // Servidor ainda não subiu; tenta de novo.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  throw new Error(
    "O servidor não respondeu a tempo. Rode os testes com `npm test` (ele faz o build antes).",
  );
}

beforeAll(async () => {
  server = spawn(
    "npx",
    ["next", "start", "--port", String(PORT), "--hostname", "127.0.0.1"],
    { detached: true, stdio: "ignore" },
  );

  await waitForServer();
});

afterAll(() => {
  if (!server) return;

  try {
    // Encerra o processo do servidor e todo o grupo dele.
    process.kill(-server.pid, "SIGTERM");
  } catch {
    server.kill("SIGTERM");
  }
});

describe("página inicial (servidor de produção)", () => {
  it("retorna 200 e mostra 'Em Construção'", async () => {
    const response = await fetch(BASE_URL);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });

  it("retorna 404 para um endereço que não existe", async () => {
    const response = await fetch(`${BASE_URL}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
