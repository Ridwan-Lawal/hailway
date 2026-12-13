import { expect, test, type Page } from "@playwright/test";

declare global {
  interface Window {
    playback: {
      title: number;
      scale: number;
      car: number;
      frames: number;
      settled: boolean;
      remasked: boolean;
      formMoved: boolean;
    };
  }
}

test.use({ reducedMotion: "no-preference" });

// Sample rendered styles starting before hydration. No GSAP references,
// clock overrides or seeking. Keep peaks so slow test runners can't miss them.
async function observePlayback(page: Page) {
  await page.addInitScript(() => {
    const playback: Window["playback"] = {
      title: 0,
      scale: 1,
      car: 0,
      frames: 0,
      settled: false,
      remasked: false,
      formMoved: false,
    };

    window.playback = playback;
    function transform(selector: string) {
      const node = document.querySelector(selector);
      if (!node) return;
      const value = getComputedStyle(node).transform;
      if (value !== "none") return new DOMMatrixReadOnly(value);
    }
    requestAnimationFrame(function read() {
      const title = transform("#hero-title > span");
      const photo = transform("picture img");
      if (title)
        playback.title = Math.max(
          playback.title,
          Math.hypot(title.m41, title.m42),
        );
      if (photo) {
        playback.scale = Math.max(playback.scale, photo.a);
        if (photo.a > 1.03) playback.frames++;
      }
      if (playback.frames && !title && !photo) playback.settled = true;
      if (!playback.settled) {
        for (const el of document.querySelectorAll(
          "#hero-title > span, picture",
        )) {
          if (getComputedStyle(el).clipPath !== "none")
            playback.remasked = true;
        }
      }
      if (transform("#journey") || transform("form")) playback.formMoved = true;
      const last = ".comparison-row:last-child img";
      const car = transform(last);
      if (
        car &&
        document.querySelector(last)!.getBoundingClientRect().top < innerHeight
      ) {
        playback.car = Math.max(playback.car, Math.abs(car.m41));
      }
      requestAnimationFrame(read);
    });
  });
}

function snapshot(page: Page) {
  return page.evaluate(() => window.playback);
}

async function checkOpening(page: Page) {
  await expect(page.getByLabel("Pickup date")).toBeEnabled();
  await expect.poll(async () => (await snapshot(page)).settled).toBe(true);
  const metrics = await snapshot(page);
  expect(metrics.frames).toBeGreaterThan(3);
  expect(metrics.title).toBeGreaterThan(8);
  expect(metrics.scale).toBeGreaterThan(1.06);
  expect(metrics.formMoved).toBe(false);
  expect(metrics.remasked).toBe(false);
}

test("normal playback moves the title, photograph and each arriving vehicle", async ({
  page,
}) => {
  await observePlayback(page);
  await page.goto("/");
  await checkOpening(page);
  await page.reload();
  await checkOpening(page);
  const cars = page.locator(".comparison-row img");
  // Pause with just the first car visible. The last must get its own turn.
  await page.mouse.wheel(0, (await cars.first().boundingBox())!.y - 450);
  await expect(cars.first()).toBeInViewport();
  await expect(cars.first()).not.toHaveCSS("transform", "none");
  await expect(cars.first()).toHaveCSS("transform", "none");
  await expect(cars.last()).not.toBeInViewport();
  await page.mouse.wheel(0, 450);
  await expect(cars.last()).toBeInViewport();
  await expect.poll(async () => (await snapshot(page)).car).toBeGreaterThan(25);
});

test("a phone that paints well before hydration still plays a visible entrance", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await observePlayback(page);
  // Allow a real paint before releasing script responses. The browser and
  // animation clocks keep running while the network is held.
  let release!: () => void;
  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/*.js", async (route) => {
    await pending;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "commit" });
  await expect(page.locator("#hero-title")).toBeVisible();
  await page.waitForFunction(() => {
    const paint = performance.getEntriesByName("first-contentful-paint")[0];
    return paint && performance.now() - paint.startTime > 600;
  });
  await expect(page.getByLabel("Pickup date")).toBeDisabled();
  release();
  await checkOpening(page);
});
