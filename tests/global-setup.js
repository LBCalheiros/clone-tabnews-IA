import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";

async function getAvailablePort() {
  const server = createServer();

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const { port } = server.address();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });

  return port;
}

async function stopServer(server) {
  if (server.exitCode !== null || server.signalCode !== null) return;

  const exited = new Promise((resolve) => server.once("exit", resolve));
  server.kill("SIGTERM");
  await exited;
}

export default async function setup({ provide }) {
  if (existsSync(".env.development")) {
    process.loadEnvFile(".env.development");
  }

  const port = await getAvailablePort();
  const server = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      String(port),
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );

  let serverError = "";
  server.stderr.setEncoding("utf8");
  server.stderr.on("data", (chunk) => {
    serverError = `${serverError}${chunk}`.slice(-2000);
  });

  const baseUrl = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    if (server.exitCode !== null || server.signalCode !== null) {
      throw new Error(`O servidor encerrou ao iniciar.\n${serverError}`);
    }

    try {
      const response = await fetch(baseUrl);
      if (response.status === 200) break;
    } catch {
      // O servidor ainda está inicializando.
    }

    await delay(250);
  }

  try {
    const response = await fetch(baseUrl);
    if (response.status !== 200) {
      throw new Error(`O servidor respondeu ${response.status} ao iniciar.`);
    }
  } catch (error) {
    await stopServer(server);
    throw new Error(`Não foi possível iniciar o servidor.\n${serverError}`, {
      cause: error,
    });
  }

  provide("baseUrl", baseUrl);

  return async () => {
    await stopServer(server);
  };
}
