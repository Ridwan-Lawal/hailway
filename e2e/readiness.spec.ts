import { test, expect } from "@playwright/test";

for (const mode of ["browser", "polyfill"]) {
  test(`Pakistan validation and recovery with ${mode} time handling`, async ({
    page,
  }) => {
    if (mode === "polyfill") {
      await page.addInitScript(() =>
        Object.defineProperty(globalThis, "Temporal", { value: undefined }),
      );
    }
    await page.clock.setFixedTime(new Date("2026-12-13T12:00:00Z"));
    await page.goto("/");
    const date = page.getByLabel("Pickup date");
    const time = page.getByLabel("Pickup time");
    const submit = page.getByRole("button", { name: "Compare fares" });
    await expect(date).toHaveValue("2026-12-20");
    await page.getByLabel("Pickup", { exact: true }).selectOption("");
    await submit.click();
    await expect(page.locator("#originId")).toBeFocused();
    await expect(page.locator("#originId")).toHaveAccessibleDescription(
      /Choose a pickup/,
    );
    await page.locator("#originId").selectOption("islamabad_airport");
    for (const [day, local, reason] of [
      ["2026-12-13", "11:59", "later pickup"],
      ["2026-12-13", "17:00", "later pickup"],
      ["2026-12-13", "", "valid pickup"],
    ]) {
      await date.fill(day);
      await time.fill(local);
      await submit.click();
      await expect(time).toBeFocused();
      await expect(time).toHaveAccessibleDescription(new RegExp(reason));
      await expect(page.getByRole("radio")).toHaveCount(0);
    }
    await date.fill("2027-10-31");
    await time.fill("01:30");
    await submit.click();
    await expect(page.locator("#vehicles")).toBeFocused();
    await expect(page.locator(".journey-details")).toContainText(
      "31 Oct 2027, 01:30 Pakistan time",
    );
    await expect(page.getByRole("radio")).toHaveCount(3);
  });
}

test("independent capacity explanations, edits and contact stay local", async ({
  page,
  baseURL,
}) => {
  const unexpected: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (
      request.method() !== "GET" ||
      url.origin !== new URL(baseURL!).origin ||
      ["fetch", "xhr", "ping"].includes(request.resourceType()) ||
      url.searchParams.has("originId")
    ) {
      unexpected.push(request.resourceType());
    }
  });
  await page.goto("/");
  const compare = page.getByRole("button", { name: "Compare fares" });
  for (const [passengers, bags, reason] of [
    ["4", "0", "Too few seats."],
    ["2", "3", "Too little luggage space."],
    ["4", "3", "Too few seats and too little luggage space."],
  ]) {
    await page.getByLabel("Passengers").fill(passengers);
    await page.getByLabel("Bags").fill(bags);
    await expect(page.locator("#selection")).toHaveCount(0);
    await compare.click();
    await expect(page.getByText(reason, { exact: true })).toHaveCount(2);
    await page.getByRole("radio", { name: "Choose People carrier" }).check();
    await expect(page.locator("#selection")).toContainText(
      "Sample selection only. No ride has been booked.",
    );
  }
  await page.locator('footer a[href="#contact"]').click();
  for (const channel of await page.locator("summary").all())
    await channel.press("Enter");
  await expect(page.locator("details[open]")).toHaveCount(1);
  expect(unexpected).toEqual([]);
});

test("forced colours show one wrapped location at enlarged text sizes", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/");
  await page.addStyleTag({ content: "html {font-size:200%}" });
  const pickup = page.getByLabel("Pickup", { exact: true });
  await pickup.selectOption("blue_area");
  await page.evaluate(() => document.fonts.ready);
  await pickup.blur();
  await expect(pickup).toHaveValue("blue_area");
  const field = pickup.locator("..");
  await expect(field.locator("span").last()).toHaveText("Blue Area, Islamabad");
  // Clearing just the native option's paint must not change the wrapped value.
  const visible = await field.screenshot();
  await pickup.evaluate((node: HTMLSelectElement) => {
    node.selectedOptions[0].textContent = "";
  });
  expect((await field.screenshot()).equals(visible)).toBe(true);
});
