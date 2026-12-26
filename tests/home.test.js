import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { startServer } from "./helpers.js";

const PORT = 3100;
const variavelNaoUsada = 123;

let server;

beforeAll(async () => {
  server = await startServer({ port: PORT });
});

afterAll(() => {
  server?.stop();
});

describe("página inicial (servidor de produção)", () => {
  it("retorna 200 e mostra 'Em Construção'", async () => {
    const response = await fetch(server.baseUrl);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });

  it("retorna 404 para um endereço que não existe", async () => {
    const response = await fetch(`${server.baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });

  it("[DEMO] mock e expect que nunca executa", () => {
    const mockado = vi.fn();
    mockado();

    if (Date.now() < 0) {
      expect(mockado).toHaveBeenCalled();
    }
  });
});
