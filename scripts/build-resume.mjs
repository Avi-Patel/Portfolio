import { spawn } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

import { DOCUMENTS } from "./sync-resume.mjs";

const PORT = Number(process.env.RESUME_PORT ?? 3977);
const ORIGIN = `http://localhost:${PORT}`;
const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const NEXT_BIN = resolve("node_modules/next/dist/bin/next");
const skipBuild = process.argv.includes("--skip-build");

const run = (command, args) =>
  new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, { stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", (code) =>
      code === 0
        ? resolvePromise()
        : reject(new Error(`${command} ${args.join(" ")} exited with code ${code}`))
    );
  });

const waitForServer = async (url, timeoutMs = 60_000) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await sleep(500);
  }
  throw new Error(`Timed out waiting for ${url}`);
};

if (!skipBuild) {
  await run(process.execPath, [NEXT_BIN, "build"]);
}

const server = spawn(process.execPath, [NEXT_BIN, "start", "-p", String(PORT)], {
  stdio: "ignore",
  detached: true,
});

try {
  await waitForServer(`${ORIGIN}${DOCUMENTS[0].page}`);
  for (const { page, file } of DOCUMENTS) {
    const output = resolve(file);
    const profileDir = mkdtempSync(join(tmpdir(), "resume-chrome-"));
    try {
      await run(CHROME, [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        `--user-data-dir=${profileDir}`,
        "--no-pdf-header-footer",
        "--virtual-time-budget=10000",
        `--print-to-pdf=${output}`,
        `${ORIGIN}${page}`,
      ]);
    } finally {
      rmSync(profileDir, { recursive: true, force: true });
    }
    copyFileSync(output, resolve("public", file));
    console.log(`Wrote ${output} (${Math.round(statSync(output).size / 1024)} KB)`);
  }
} finally {
  process.kill(-server.pid, "SIGTERM");
}
