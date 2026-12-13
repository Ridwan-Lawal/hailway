import { test, expect, type Page } from "@playwright/test";

const routes = [
  "/",
  "/fleet",
  "/about",
  "/services",
  "/contact",
  "/faq",
  "/book",
  "/book/review",
];
const compare = (page: Page) =>
  page.getByRole("button", { name: "Compare fares" }).click();
const link = (page: Page, name: string) =>
  page.getByRole("link", { name, exact: true });
const select = (page: Page, car: string) =>
  page.getByRole("radio", { name: "Choose " + car }).check();

test.describe("phone comparison photography", () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });

  test("loads sharp thumbnails without also fetching the full fleet images", async ({
    page,
  }) => {
    const originals: string[] = [];
    page.on("request", (request) => {
      const { pathname } = new URL(request.url());
      if (
        pathname.startsWith("/images/vehicles/") ||
        /\/media\/(saloon|executive|people-carrier)\./.test(pathname)
      )
        originals.push(pathname);
    });
    await page.goto("/");
    await compare(page);
    const photos = page.locator(".comparison-row img");
    await expect(photos).toHaveCount(3);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      const { pixels, needed } = await photo.evaluate(
        async (img: HTMLImageElement) => {
          await img.decode();
          const bitmap = await createImageBitmap(img);
          const pixels = bitmap.width;
          bitmap.close();
          return { pixels, needed: img.clientWidth * devicePixelRatio };
        },
      );
      expect(pixels).toBeGreaterThanOrEqual(needed);
      expect(pixels).toBeLessThan(960);
    }
    expect(originals).toEqual([]);
  });
});

test("direct routes render a labelled main heading, private metadata and appropriate active navigation", async ({
  page,
}) => {
  for (const path of routes) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator("meta[name=robots]")).toHaveAttribute(
      "content",
      /noindex.*nofollow/,
    );
    if (path !== "/faq")
      await expect(page.locator(".mast a[aria-current=page]")).toHaveAttribute(
        "href",
        path === "/book/review" ? "/book" : path,
      );
    await expect(page.locator("main")).not.toHaveText("");
  }
  await expect(
    page.getByRole("heading", { name: "Start with a journey." }),
  ).toBeVisible();
  await link(page, "Plan a journey").click();
  await expect(page.getByLabel("Pickup date")).toBeEnabled();
});

test("mobile dialog keyboard, escape, navigation and history", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  const dialog = page.getByRole("dialog");
  await menu.press("Enter");
  await expect(dialog.getByText("Close")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByText("Home", { exact: true })).toBeFocused();
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  await menu.press("Space");
  await dialog.getByText("Our fleet").press("Enter");
  await expect(page).toHaveURL("/fleet");
  await expect(dialog).toHaveCount(0);
  await menu.click();
  await expect(dialog.locator("[aria-current]")).toHaveText("Our fleet");
  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.goForward();
  await expect(
    page.getByRole("heading", { name: "Space to travel." }),
  ).toBeVisible();
});

test("home selection continues to review, changes class and clears on edit", async ({
  page,
}) => {
  await page.goto("/");
  await compare(page);
  await select(page, "Executive");
  await link(page, "View summary").click();
  await link(page, "Review journey").click();
  await expect(page).toHaveURL("/book/review");
  await expect(page.getByText("Total sample fare")).toBeVisible();
  await expect(page.locator("main .type-price:visible")).toHaveText(
    "PKR 4,500",
  );
  await page.goBack();
  await expect(page.locator("#selection")).toBeVisible();
  await expect(
    page.getByRole("radio", { name: "Choose Executive" }),
  ).toBeChecked();
  await page.goForward();
  await link(page, "Change vehicle").click();
  await expect(
    page.getByRole("radio", { name: "Choose Executive" }),
  ).toBeChecked();
  await select(page, "Standard taxi");
  await link(page, "Review journey").click();
  await expect(page.getByText("Total sample fare")).toBeVisible();
  await expect(page.locator("main .type-price:visible")).toHaveText(
    "PKR 3,000",
  );
  await link(page, "Edit journey").click();
  await page.getByRole("spinbutton", { name: "Bags" }).fill("3");
  await page.goBack();
  await expect(
    page.getByRole("heading", { name: "Start with a journey." }),
  ).toBeVisible();
  await expect(page.locator("main .type-price:visible")).toHaveCount(0);
});

test("booking keeps draft across history, gates capacity, and completes only in memory", async ({
  page,
  baseURL,
}) => {
  const violations: string[] = [];
  page.on("request", (r) => {
    const url = new URL(r.url());
    if (
      url.origin !== new URL(baseURL!).origin ||
      r.method() !== "GET" ||
      r.postData() ||
      /islamabad_airport|blue_area|f7_markaz|passengers|people_carrier|pickupLocal/i.test(
        r.url(),
      )
    )
      violations.push(url.pathname);
  });
  await page.goto("/book");
  await page.getByText("Switch example route").click();
  await page.getByLabel("Passengers").fill("4");
  await page.getByRole("spinbutton", { name: "Bags" }).fill("3");
  await compare(page);
  await expect(page.locator("#book-vehicles")).toBeFocused();
  await expect(page.getByRole("radio")).toHaveCount(1);
  await expect(page.locator(".comparison-row .type-price")).toHaveText([
    "PKR 3,500",
    "PKR 5,000",
    "PKR 6,500",
  ]);
  await select(page, "People carrier");
  await link(page, "Review journey").click();
  await expect(page.getByText("Total sample fare")).toBeVisible();
  await expect(page.locator("main .type-price:visible")).toHaveText(
    "PKR 6,500",
  );
  await page.goBack();
  await expect(page.getByRole("radio")).toBeChecked();
  await page.goBack();
  await expect(page.getByLabel("Bags")).toHaveValue("3");
  await page.goForward();
  await expect(page.getByRole("radio")).toBeChecked();
  await link(page, "Review journey").click();
  await page.getByText("Complete demo").click();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(
    page.getByText("No ride has been booked and no payment has been taken."),
  ).toBeVisible();
  await link(page, "Start another journey").click();
  await expect(page.getByLabel("Passengers")).toHaveValue("2");
  await expect(page.getByLabel("Pickup", { exact: true })).toHaveValue(
    "islamabad_airport",
  );
  expect(violations).toEqual([]);
});

test("review refresh forgets a valid selection", async ({ page }) => {
  await page.goto("/book");
  await compare(page);
  await select(page, "Executive");
  await link(page, "Review journey").click();
  await expect(page.getByText("Complete demo")).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Start with a journey." }),
  ).toBeVisible();
  await expect(page.getByText("Complete demo")).toHaveCount(0);
});

test("completion rechecks the Pakistan instant and keeps the draft for a fresh comparison", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2027-07-01T08:00:00Z"));
  await page.goto("/book");
  const bags = page.getByRole("spinbutton", { name: "Bags" });
  await bags.fill("0");
  const time = page.getByLabel("Pickup time");
  const complete = page.getByRole("button", { name: "Complete demo" });
  for (const instant of ["05:30:00", "05:32:00"]) {
    await compare(page);
    await select(page, "Executive");
    await link(page, "Review journey").click();
    await expect(complete).toBeVisible();
    // 10:30 in Pakistan is 05:30 UTC in July. Check equality, then a late click.
    await page.clock.setFixedTime(new Date(`2027-07-08T${instant}Z`));
    await complete.click();
    await expect(
      page.getByRole("heading", { name: "Choose a later pickup." }),
    ).toBeFocused();
    await expect(complete).toHaveCount(0);
    await expect(page.locator(".type-price:visible")).toHaveCount(0);
    await link(page, "Edit journey").click();
    await expect(bags).toHaveValue("0");
    await expect(page.getByLabel("Pickup date")).toHaveValue("2027-07-08");
    await compare(page);
    await expect(time).toBeFocused();
    await expect(time).toHaveAccessibleDescription(/later pickup/);
    await time.fill(instant === "05:30:00" ? "10:31" : "10:45");
  }
  await compare(page);
  await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
  await select(page, "Standard taxi");
  await link(page, "Review journey").click();
  await complete.click();
  await expect(page.getByText("Start another journey")).toBeVisible();
});

test("contact requires deliberate activation and FAQ disclosures work without motion", async ({
  page,
}) => {
  await page.goto("/contact");
  const calls: string[] = [];
  page.on("request", (r) => {
    const url = new URL(r.url());
    if (
      url.origin !== new URL(page.url()).origin ||
      url.pathname !== "/favicon.ico" ||
      r.method() !== "GET"
    )
      calls.push(r.url());
  });
  await expect(page.locator("main")).toContainText("developer");
  await expect(page.locator("main")).toContainText("+234 905 897 2790");
  await expect(page.locator("main")).toContainText("bookings@hailway.example");
  await expect(
    page.locator(
      'a[href^="tel:"],a[href^="mailto:"],a[href^="http"]:not([href^="https://wa.me/"]),a[href^="//"],form',
    ),
  ).toHaveCount(0);
  for (const trigger of await page.locator("summary").all())
    await trigger.press("Enter");
  await expect(page.locator("details[open]")).toHaveCount(1);
  expect(calls).toEqual([]);
  await link(page, "Read the FAQs").click();
  await expect(page.getByRole("heading", { name: "Trip FAQs." })).toBeVisible();
  await expect(page.locator("main summary:visible")).toHaveCount(9);
  await page
    .locator("summary")
    .filter({ hasText: "How would I pay?" })
    .press("Space");
  await expect(page.locator("details[open]:visible p")).toContainText(
    "Proposed options",
  );
  await expect(page.locator("h1:visible")).toHaveCSS("transform", "none");
});

test("actual route entry moves the fleet, cleans up on navigation and honours preference changes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    requestAnimationFrame(function sample() {
      const image = document.querySelector("[data-car] img");
      if (
        image &&
        image.getBoundingClientRect().width &&
        new DOMMatrixReadOnly(
          getComputedStyle(image).transform === "none"
            ? undefined
            : getComputedStyle(image).transform,
        ).m41 > 20
      )
        document.documentElement.dataset.moving = "true";
      requestAnimationFrame(sample);
    });
  });
  await page.goto("/");
  await expect(page.getByLabel("Pickup date")).toBeEnabled();
  await page.locator('.mast [href="/fleet"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-moving", "true");
  await page.locator('.mast [href="/about"]').click();
  await expect(page.locator("main [data-pan]:visible")).not.toHaveCSS(
    "transform",
    "none",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("main [data-pan]:visible")).toHaveCSS(
    "transform",
    "none",
  );
  await page.goBack();
  await expect(page.locator("[data-car] img:visible").first()).toHaveCSS(
    "transform",
    "none",
  );
  await expect(page.locator("main [style*='clip-path:']")).toHaveCount(0);
});
