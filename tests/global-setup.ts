import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";
import type { TestProject } from "vitest/node";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const envFile = fileURLToPath(new URL("../.env.development", import.meta.url));

if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}
const nextBin = fileURLToPath(
  new URL("../node_modules/next/dist/bin/next", import.meta.url),
);
const npmBin = process.platform === "win32" ? "npm.cmd" : "npm";
const serverStartTimeoutMs = 60_000;
const serverStopTimeoutMs = 5_000;

let server: ChildProcess | undefined;

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const socket = createServer();

    socket.unref();
    socket.on("error", reject);
    socket.listen(0, "127.0.0.1", () => {
      const address = socket.address();

      if (address === null || typeof address === "string") {
        socket.close(() =>
          reject(new Error("Não foi possível obter uma porta livre.")),
        );
        return;
      }

      const { port } = address;
      socket.close(() => resolve(port));
    });
  });
}

async function waitForServer(
  url: string,
  child: ChildProcess,
  getSpawnError: () => Error | undefined,
) {
  const deadline = Date.now() + serverStartTimeoutMs;

  while (Date.now() < deadline) {
    const spawnError = getSpawnError();

    if (spawnError) {
      throw new Error(`Falha ao iniciar o servidor: ${spawnError.message}`, {
        cause: spawnError,
      });
    }

    if (child.exitCode !== null || child.signalCode !== null) {
      throw new Error(
        `O servidor encerrou antes de responder (código: ${child.exitCode}, sinal: ${child.signalCode}).`,
      );
    }

    try {
      await fetch(url, { signal: AbortSignal.timeout(2_000) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${serverStartTimeoutMs}ms.`);
}

async function stopServer() {
  const child = server;

  if (!child || child.exitCode !== null || child.signalCode !== null) {
    server = undefined;
    return;
  }

  const pid = child.pid;

  if (pid === undefined) {
    server = undefined;
    return;
  }

  const exited = new Promise<void>((resolve) => {
    child.once("exit", () => resolve());
  });

  try {
    if (process.platform === "win32") {
      child.kill("SIGTERM");
    } else {
      process.kill(-pid, "SIGTERM");
    }
  } catch {
    child.kill("SIGTERM");
  }

  const timedOut = await Promise.race([
    exited.then(() => false),
    new Promise<boolean>((resolve) =>
      setTimeout(() => resolve(true), serverStopTimeoutMs),
    ),
  ]);

  if (timedOut) {
    try {
      if (process.platform === "win32") {
        child.kill("SIGKILL");
      } else {
        process.kill(-pid, "SIGKILL");
      }
    } catch {
      // O processo já pode ter sido finalizado.
    }

    await exited;
  }

  server = undefined;
}

export async function setup(project: TestProject) {
  execFileSync(npmBin, ["run", "build"], {
    cwd: projectRoot,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_TELEMETRY_DISABLED: "1",
    },
  });

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  const child = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(port)],
    {
      cwd: projectRoot,
      stdio: "inherit",
      env: {
        ...process.env,
        NEXT_TELEMETRY_DISABLED: "1",
      },
      detached: process.platform !== "win32",
    },
  );

  let spawnError: Error | undefined;

  child.once("error", (error) => {
    spawnError = error;
  });

  server = child;

  try {
    await waitForServer(baseUrl, child, () => spawnError);
  } catch (error) {
    await stopServer();
    throw error;
  }

  project.provide("baseUrl", baseUrl);
}

export async function teardown() {
  await stopServer();
}
