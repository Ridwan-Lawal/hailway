import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:35608";

export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL,
    channel: "chrome",
    locale: "en-GB",
    timezoneId: "Europe/London",
    reducedMotion: "reduce",
  },
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 35608",
    url: baseURL,
  },
});
