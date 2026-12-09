import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("a home responde 200 e informa que está em construção", async () => {
  const response = await fetch(baseUrl);
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch(/em construção/i);
  expect(html).toMatch(/theme-toggle/i);
});

test("um endereço inexistente responde 404", async () => {
  const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

  expect(response.status).toBe(404);
});
