import process from "node:process";
import { defineConfig } from "@playwright/test";

// biome-ignore lint/style/noProcessEnv: Acceptance may target the deployed site instead of a local preview.
// biome-ignore lint/complexity/useLiteralKeys: Keep index-signature access compatible with strict TypeScript.
const externalBase = process.env["FAMILY_BASE_URL"];

export default defineConfig({
  testDir: "./test/e2e",
  outputDir: "./test/.results",
  timeout: 30_000,
  fullyParallel: true,
  workers: 2,
  reporter: "list",
  use: {
    baseURL: externalBase ?? "http://127.0.0.1:5393",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true } },
  ],
  webServer: externalBase
    ? undefined
    : {
        command: "pnpm exec vite preview --host 127.0.0.1 --port 5393 --strictPort",
        url: "http://127.0.0.1:5393",
        reuseExistingServer: false,
      },
});
