import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

export function loadEnvFile(relativePath) {
  const content = readFileSync(path.join(process.cwd(), relativePath), "utf8");
  const env = {};

  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const match = trimmed.match(/^([\w.]+)\s*=\s*(.*)$/);
    if (!match) continue;

    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    env[match[1]] = value;
  }

  return env;
}

export async function startServer({ port, env = {} }) {
  const baseUrl = `http://127.0.0.1:${port}`;

  const server = spawn(
    "npx",
    ["next", "start", "--port", String(port), "--hostname", "127.0.0.1"],
    { detached: true, stdio: "ignore", env: { ...process.env, ...env } },
  );

  const deadline = Date.now() + 60_000;
  let ready = false;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {
      // Servidor ainda não subiu; tenta de novo.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  if (!ready) {
    throw new Error(
      "O servidor não respondeu a tempo. Rode os testes com `npm test` (ele faz o build antes).",
    );
  }

  return {
    baseUrl,
    stop() {
      if (!server) return;

      try {
        // Encerra o processo do servidor e todo o grupo dele.
        process.kill(-server.pid, "SIGTERM");
      } catch {
        server.kill("SIGTERM");
      }
    },
  };
}
