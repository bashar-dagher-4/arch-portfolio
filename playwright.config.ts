import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://localhost:3100";

export default defineConfig({
  testDir: "tests/e2e",
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL, trace: "retain-on-failure" },
  // Tests run against the production build: `pnpm build` first.
  webServer: { command: "pnpm start -p 3100", url: baseURL, reuseExistingServer: !process.env.CI },
  projects: [
    { name: "desktop-chromium", use: devices["Desktop Chrome"] },
    { name: "mobile-chromium", use: devices["Pixel 7"] },
    { name: "mobile-webkit", use: devices["iPhone 14"] },
  ],
});
