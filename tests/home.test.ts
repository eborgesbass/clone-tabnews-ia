import { describe, expect, inject, it } from "vitest";

const baseUrl = inject("baseUrl");

describe("página inicial", () => {
  it("retorna 200 e exibe 'Em construção'", async () => {
    const response = await fetch(baseUrl);

    expect(response.status).toBe(200);
    await expect(response.text()).resolves.toContain("Em construção");
  });
});

describe("rota inexistente", () => {
  it("retorna 404", async () => {
    const response = await fetch(new URL("/rota-que-nao-existe", baseUrl));

    expect(response.status).toBe(404);
  });
});
