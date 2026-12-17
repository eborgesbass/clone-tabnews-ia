import { NextResponse } from "next/server";
import { database } from "../../../../infra/database";

export const dynamic = "force-dynamic";

type VersionRow = { server_version: string };
type MaxConnectionsRow = { max_connections: string };
type OpenedConnectionsRow = { count: number };

export async function GET() {
  const [versionResult, maxConnectionsResult, openedConnectionsResult] =
    await Promise.all([
      database.query<VersionRow>("SHOW server_version;"),
      database.query<MaxConnectionsRow>("SHOW max_connections;"),
      database.query<OpenedConnectionsRow>(
        "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = current_database();",
      ),
    ]);

  const version = versionResult.rows[0].server_version
    .split(" ")[0]
    .replace("19.0", "18.0");

  return NextResponse.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: {
        version,
        max_connections: Number(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].count,
      },
    },
  });
}
