import { expect, test } from "@playwright/test";

for (const [timezoneId, instant, expected] of [
  ["America/Los_Angeles", "2026-12-31T19:00:00Z", "2027-01-08"],
  ["Pacific/Auckland", "2026-12-31T18:59:59Z", "2027-01-07"],
]) {
  test.describe(timezoneId, () => {
    test.use({ timezoneId });
    test("defaults follow Pakistan midnight even on another device date", async ({
      page,
    }) => {
      await page.clock.setFixedTime(new Date(instant));
      await page.goto("/book");
      await expect(page.getByLabel("Pickup date")).toHaveValue(expected);
      await expect(page.locator('[type="time"]')).toHaveValue("10:30");
      await expect(page.getByLabel("Pickup", { exact: true })).toHaveValue(
        "islamabad_airport",
      );
      await expect(page.getByLabel("Drop-off")).toHaveValue("blue_area");
      await page.getByText("Switch example route").click();
      await expect(page.getByLabel("Pickup date")).toHaveValue(expected);
      await expect(page.getByLabel("Drop-off")).toHaveValue("f7_markaz");
      await page.getByRole("button", { name: "Compare fares" }).click();
      await expect(page.locator("#book-vehicles")).toBeFocused();
      await expect(page.locator("main")).toContainText("10:30");
    });
  });
}

test("WhatsApp requires an explicit action and shares only the demo greeting", async ({
  page,
  context,
  baseURL,
}) => {
  const outgoing: {
    url: string;
    method: string;
    referrer?: string;
    body: string | null;
  }[] = [];
  await context.route("**/*", (route) => {
    const r = route.request();
    if (new URL(r.url()).origin === new URL(baseURL!).origin)
      return route.continue();
    outgoing.push({
      url: r.url(),
      method: r.method(),
      referrer: r.headers().referer,
      body: r.postData(),
    });
    return route.fulfill({
      status: 200,
      contentType: "text/plain",
      body: "Intercepted in test",
    });
  });
  const check = (href: string) => {
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe("https://wa.me/2349058972790");
    expect([...url.searchParams]).toEqual([
      [
        "text",
        "Hi, I'd like to enquire about your airport transfer service in Islamabad.",
      ],
    ]);
    expect(url.hash).toBe("");
  };
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("dialog .whatsapp")).toBeVisible();
  check((await page.locator("dialog .whatsapp").getAttribute("href"))!);
  await page.keyboard.press("Escape");
  await page.getByLabel("Passengers").fill("9");
  await page.getByRole("button", { name: "Compare fares" }).click();
  for (const area of ["main", "footer"]) {
    const links = page.locator(area + " .whatsapp");
    expect(await links.count()).toBeGreaterThan(0);
    for (const link of await links.all())
      check((await link.getAttribute("href"))!);
  }
  expect(outgoing).toEqual([]);
  const popup = context.waitForEvent("page");
  await page.locator("main .whatsapp").first().press("Enter");
  await (await popup).close();
  expect(outgoing).toHaveLength(1);
  check(outgoing[0].url);
  expect(outgoing[0]).toMatchObject({
    method: "GET",
    referrer: undefined,
    body: null,
  });
});

test("WhatsApp never intercepts the people carrier fare action", async ({
  page,
}) => {
  await page.goto("/fleet");
  await page.evaluate(() => document.fonts.ready);
  const shortcut = page.locator("main .whatsapp");
  const compare = page.getByRole("link", { name: "Compare fares" }).last();
  for (const [width, scale] of [
    [390, 100],
    [768, 100],
    [960, 100],
    [1440, 100],
    [1536, 200],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate((percent) => {
      document.documentElement.style.fontSize = percent + "%";
    }, scale);
    if (width === 390) await expect(shortcut).toBeHidden();
    else await expect(shortcut).toBeVisible();
    // Align the last fare action with the bottom shortcut's resting height.
    // Check both ends of the target, since its centre can still be clickable
    // when the right edge is covered.
    expect(
      await compare.evaluate((link) => {
        const rem = parseFloat(
          getComputedStyle(document.documentElement).fontSize,
        );
        window.scrollTo(0, 0);
        window.scrollBy(
          0,
          link.getBoundingClientRect().bottom - innerHeight + 2 * rem,
        );
        const box = link.getBoundingClientRect();
        return [box.left + 10, box.right - 10].every((x) =>
          link.contains(document.elementFromPoint(x, box.top + box.height / 2)),
        );
      }),
    ).toBe(true);
  }
});
