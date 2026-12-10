import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("GET /api/v1/status retorna 200 com data atual e informações do banco", async () => {
  const response = await fetch(`${baseUrl}/api/v1/status`);
  expect(response.status).toBe(200);

  const responseBody = await response.json();

  const parsedUpdatedAt = new Date(responseBody.updated_at).toISOString();
  expect(responseBody.updated_at).toBe(parsedUpdatedAt);

  expect(responseBody.dependencies.database.version).toBe("19.0");
  expect(responseBody.dependencies.database.max_connections).toBe(100);
  expect(responseBody.dependencies.database.opened_connections).toBe(1);
});

test("teste sem expect para validar regra do ESLint", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
