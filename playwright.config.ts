import { defineConfig } from "@playwright/test";
export default defineConfig({
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: true,
  },
  use: {
    baseURL: "http://localhost:5173",
    channel: process.env.CI ? undefined : "chrome",
  },
  projects: [1440, 820, 390, 320].map((width) => ({
    name: String(width),
    use: { viewport: { width, height: 900 } },
  })),
});
