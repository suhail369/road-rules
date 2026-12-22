import { defineConfig } from "@playwright/test";

/** Serves the finished build in dist/, so run `npm run build` first (npm run test:e2e does). */
const port = Number(process.env.PORT ?? 4173);

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 30_000,
  reporter: "line",
  use: { baseURL: `http://localhost:${port}` },
  // SERVER=running: use a preview server that is already up, so several runs can share it.
  webServer: process.env.SERVER === "running" ? undefined : {
    command: `npx vite preview --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
