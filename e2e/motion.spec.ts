import { expect, test, type Page } from "@playwright/test";
import { motion } from "../data/tokens.json";

test.use({ reducedMotion: "no-preference" });

const hero = "picture img";
const cars = ".comparison-row img";
const arrivals = '[aria-labelledby="service-title"] img';
const targets = [
  hero,
  "picture",
  "#hero-title > span",
  "#hero-title + p",
  "header nav",
  cars,
  ".comparison-row h3",
  "li > span",
  "li h3",
  "li p",
  arrivals,
  "#service-title > span",
].join(", ");

async function start(page: Page) {
  // Advance real GSAP callbacks one frame at a time, even on a slow runner.
  await page.clock.install({ time: new Date("2026-12-13T12:00:00Z") });
  await page.clock.pauseAt(new Date("2026-12-13T12:00:10Z"));
  await page.goto("/");
  await expect(page.getByLabel("Pickup date")).toHaveValue("2026-12-20");
  await page.clock.runFor(64);
}

async function settled(page: Page) {
  await expect
    .poll(() =>
      page.locator(targets).evaluateAll((nodes) =>
        nodes
          .filter((el) => {
            const { transform, opacity, clipPath } = getComputedStyle(el);
            return (
              transform !== "none" || opacity !== "1" || clipPath !== "none"
            );
          })
          .map((el) => el.tagName),
      ),
    )
    .toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
}

test("submit, select and edit during the opening and comparison feedback", async ({
  page,
}) => {
  await start(page);
  await expect(page.locator(hero)).not.toHaveCSS("transform", "none");
  await page.locator("button[type=submit]").press("Enter");
  await expect(page.locator("#vehicles")).toBeFocused();
  // CSS animations follow the compositor clock. Hold the supporting details mid-entry.
  const animation = await page
    .locator(".journey-details")
    .evaluateHandle((el) => {
      const [entry] = el.getAnimations();
      entry.pause();
      return entry;
    });
  expect(await page.locator(".type-price").allTextContents()).toEqual([
    "PKR 3,000",
    "PKR 4,500",
    "PKR 5,500",
  ]);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(
    page.locator("label:has(input[type=radio]:focus-visible)"),
  ).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Space");
  await expect(page.locator("#selection")).toContainText("PKR 3,000");
  await page.getByLabel("Bags").fill("3");
  expect(
    await page
      .locator("#selection, .type-price, .journey-details, input[type=radio]")
      .count(),
  ).toBe(0);
  expect(await animation.evaluate((entry) => entry.playState)).toBe("idle");
  await page.clock.runFor(motion.durationMs.cinematic);
  await expect(page.locator(".type-price")).toHaveCount(0);
});

test("repeated comparisons use the latest route and capacity immediately", async ({
  page,
}) => {
  await start(page);
  const submit = () =>
    page
      .locator("form")
      .evaluate((form) => (form as HTMLFormElement).requestSubmit());
  await submit();
  await page.getByText("Switch example route").press("Enter");
  await page.getByLabel("Passengers").fill("4");
  await submit();
  await submit();
  expect(await page.locator(".type-price").allTextContents()).toEqual([
    "PKR 3,500",
    "PKR 5,000",
    "PKR 6,500",
  ]);
  await expect(page.getByRole("radio")).toHaveAccessibleName(
    "Choose People carrier",
  );
  await page.getByLabel("Passengers").fill("0");
  await submit();
  await expect(page.getByLabel("Passengers")).toBeFocused();
  await expect(page.locator(".type-price")).toHaveCount(0);
});

test("anchors, rapid scroll and resizing leave the content visible", async ({
  page,
}) => {
  await start(page);
  await expect(page.locator(hero)).not.toHaveCSS("transform", "none");
  await page.locator('footer a[href="#vehicles"]').press("Enter");
  await expect(page.locator("#vehicles")).toBeFocused();
  await expect(page.locator("#vehicles")).toHaveCSS("outline-style", "solid");
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await page.clock.runFor(48);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.runFor(motion.durationMs.cinematic);
  await settled(page);
  await page.evaluate(() => scrollTo(0, 0));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.clock.runFor(96);
  await settled(page);
  await expect(page.locator(hero)).toBeInViewport();
});

test("changing the preference interrupts active reveals without replaying them", async ({
  page,
}) => {
  await start(page);
  await page.evaluate(() =>
    document.querySelector("#vehicles")!.scrollIntoView(),
  );
  await page.clock.runFor(64);
  await expect(page.locator(cars).first()).not.toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.runFor(80);
  await settled(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.runFor(96);
  await settled(page);
  await page
    .locator(arrivals)
    .evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.clock.runFor(96);
  await expect(page.locator(arrivals)).not.toHaveCSS("clip-path", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.runFor(96);
  await settled(page);
});

test("reduced motion keeps immediate prices and native disclosure behaviour", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await start(page);
  await settled(page);
  await page.locator("button[type=submit]").press("Enter");
  await expect(page.locator(".type-price").first()).toHaveText("PKR 3,000");
  await expect(page.locator(".journey-details")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.locator("summary").first().press("Space");
  await expect(page.locator("details[open] p")).toBeVisible();
  await page.clock.runFor(96);
  await settled(page);
});

test.describe("server content", () => {
  test.use({ javaScriptEnabled: false });
  test("marketing, links and disclosures work without hydration", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("#hero-title")).toBeVisible();
    await page.locator('footer a[href="#contact"]').click();
    await expect(page.locator("#contact")).toBeInViewport();
    await page.locator("summary").first().press("Enter");
    await expect(page.locator("details[open] p")).toBeVisible();
    await settled(page);
  });
});
