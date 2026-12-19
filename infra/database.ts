import { Pool, type QueryResultRow } from "pg";

declare global {
  var __databasePool: Pool | undefined;
}

function createSslConfig(connectionString: string | undefined) {
  const ssl = process.env.POSTGRES_SSL;

  if (ssl === "true") {
    return { rejectUnauthorized: false };
  }

  if (ssl === "false") {
    return false;
  }

  if (connectionString) {
    const sslMode = new URL(connectionString).searchParams.get("sslmode");
    return sslMode === "disable" ? false : { rejectUnauthorized: false };
  }

  return undefined;
}

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  const commonOptions = {
    ssl: createSslConfig(connectionString),
    connectionTimeoutMillis: 5_000,
  };

  if (connectionString) {
    return new Pool({
      connectionString,
      ...commonOptions,
    });
  }

  return new Pool({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT ?? 5432),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    ...commonOptions,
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
