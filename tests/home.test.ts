import { describe, expect, inject, it, vi } from "vitest";

const baseUrl = inject("baseUrl");
const variavelNaoUsada = "valor";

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

describe("verificações temporárias", () => {
  it("usa um mock", () => {
    const mock = vi.fn(() => 200);

    expect(mock()).toBe(200);
  });

  it("possui um expect que nunca é executado", () => {
    const status = 200;

    if (status === 500) {
      expect(status).toBe(500);
    }
  });
});
