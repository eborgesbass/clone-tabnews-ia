import { Pool, type QueryResultRow } from "pg";

declare global {
  var __databasePool: Pool | undefined;
}

function createPool(): Pool {
  return new Pool({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT ?? 5432),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 5_000,
  });
}

function getPool(): Pool {
  if (!globalThis.__databasePool) {
    globalThis.__databasePool = createPool();
  }

  return globalThis.__databasePool;
}

export const database = {
  query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    values?: unknown[],
  ) {
    return getPool().query<T>(text, values);
  },
};
