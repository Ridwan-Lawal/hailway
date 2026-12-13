import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:35608";

export default defineConfig({
  testDir: "./e2e",
  // Concurrent Chrome processes can starve the real-time playback probes.
  workers: 1,
  use: {
    baseURL,
    channel: "chrome",
    locale: "en-PK",
    timezoneId: "Asia/Karachi",
    reducedMotion: "reduce",
  },
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 35608",
    url: baseURL,
  },
});
