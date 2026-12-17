import { beforeAll, describe, expect, inject, it } from "vitest";

const baseUrl = inject("baseUrl");

type StatusResponse = {
  updated_at: string;
  dependencies: {
    database: {
      version: string;
      max_connections: number;
      opened_connections: number;
    };
  };
};

describe("GET /api/v1/status", () => {
  let response: Response;
  let body: StatusResponse;

  beforeAll(async () => {
    response = await fetch(new URL("/api/v1/status", baseUrl));
    body = (await response.json()) as StatusResponse;
  });

  it("retorna 200", () => {
    expect(response.status).toBe(200);
  });

  it("retorna a data e hora atual em updated_at", () => {
    expect(typeof body.updated_at).toBe("string");

    const updatedAt = new Date(body.updated_at);

    expect(Number.isNaN(updatedAt.getTime())).toBe(false);
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(10_000);
  });

  it("retorna a versão, o máximo e as conexões abertas do banco", () => {
    const database = body.dependencies.database;

    expect(database.version).toMatch(/^19\.0/);
    expect(Number.isInteger(database.max_connections)).toBe(true);
    expect(database.max_connections).toBeGreaterThan(0);
    expect(Number.isInteger(database.opened_connections)).toBe(true);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
  });

  it("retorna dados do banco", () => {
    const { version } = body.dependencies.database;

    if (!version) {
      throw new Error("Versão do banco não informada.");
    }
  });
});
