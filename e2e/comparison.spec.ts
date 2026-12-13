import { expect, test, type Page } from "@playwright/test";

const vehicles = (page: Page) =>
  page.getByRole("region", { name: "Choose your car." });
const radio = (page: Page, name: string) =>
  page.getByRole("radio", { name: "Choose " + name });
const compare = async (page: Page) => {
  await page.getByRole("button", { name: "Compare fares" }).click();
  await expect(page.locator("#vehicles")).toBeFocused();
};
const summary = (page: Page) =>
  page.getByRole("region", { name: "Your selection" });
const prices = (page: Page) => vehicles(page).getByText(/^PKR /);

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-12T12:00:00Z"));
  await page.goto("/");
  await expect(page.getByLabel("Pickup date")).toHaveValue("2026-12-19");
});

test("explore, compare and change a single whole-car selection", async ({
  page,
}) => {
  await page.getByRole("link", { name: "Vehicles" }).click();
  await expect(page.locator("#vehicles")).toBeFocused();
  await expect(vehicles(page).getByRole("heading", { level: 3 })).toHaveText([
    "Standard taxi",
    "Executive",
    "People carrier",
  ]);
  await expect(prices(page)).toHaveCount(0);
  await expect(page.getByRole("radio")).toHaveCount(0);
  await page.getByRole("link", { name: "Go to journey" }).click();
  await compare(page);
  await expect(prices(page)).toHaveText([
    "PKR 3,000",
    "PKR 4,500",
    "PKR 5,500",
  ]);
  await expect(vehicles(page).getByRole("status").first()).toHaveText(
    "3 vehicles fit your journey.",
  );
  await radio(page, "Executive").check();
  await expect(summary(page)).toContainText(
    "Islamabad International Airport to Blue Area, Islamabad",
  );
  await expect(summary(page)).toContainText("19 Dec 2026, 10:30 Pakistan time");
  await expect(summary(page)).toContainText("2 passengers · 2 bags");
  await expect(summary(page)).toContainText("PKR 4,500");
  await expect(summary(page)).toContainText(
    "Sample selection only. No ride has been booked.",
  );
  await summary(page).getByText("Change vehicle").click();
  await radio(page, "Standard taxi").check();
  await expect(radio(page, "Executive")).not.toBeChecked();
  await expect(summary(page)).toContainText("PKR 3,000");
  await expect(vehicles(page).getByRole("status").last()).toContainText(
    "Standard taxi selected. Sample fare PKR 3,000.",
  );
});

test("only the people carrier fits, including after changing examples", async ({
  page,
}) => {
  await page.getByLabel("Passengers").fill("4");
  await page.getByLabel("Bags").fill("3");
  await compare(page);
  await expect(page.getByRole("radio")).toHaveCount(1);
  await expect(
    page.getByText("Too few seats and too little luggage space."),
  ).toHaveCount(2);
  await radio(page, "People carrier").check();
  await page.getByText("Switch example route").click();
  await expect(summary(page)).toHaveCount(0);
  await expect(prices(page)).toHaveCount(0);
  await compare(page);
  await expect(vehicles(page)).toContainText(
    "Islamabad International Airport to F-7 Markaz, Islamabad",
  );
  await expect(prices(page)).toHaveText([
    "PKR 3,500",
    "PKR 5,000",
    "PKR 6,500",
  ]);
  await expect(page.getByRole("radio")).toHaveCount(1);
  await radio(page, "People carrier").check();
  await expect(summary(page)).toContainText("4 passengers · 3 bags");
});

test("no fit keeps fares, reverse direction has no price, invalid input stays in the form", async ({
  page,
}) => {
  await page.getByLabel("Passengers").fill("7");
  await page.getByLabel("Bags").fill("0");
  await compare(page);
  await expect(page.getByText("Too few seats.")).toHaveCount(3);
  await expect(prices(page)).toHaveCount(3);
  await expect(page.getByRole("radio")).toHaveCount(0);
  await page.getByRole("link", { name: "Edit journey" }).click();
  await expect(page.locator("#journey")).toBeFocused();
  await page.getByLabel("Passengers").fill("1");
  await compare(page);
  await radio(page, "Standard taxi").check();
  await expect(summary(page)).toContainText("1 passenger · 0 bags");
  await page.getByLabel("Pickup", { exact: true }).selectOption("blue_area");
  await page.getByLabel("Drop-off").selectOption("islamabad_airport");
  await compare(page);
  await expect(vehicles(page)).toContainText("no sample fare");
  await expect(prices(page)).toHaveCount(0);
  await expect(page.getByRole("radio")).toHaveCount(0);
  await page.getByLabel("Passengers").fill("0");
  await page.getByRole("button", { name: "Compare fares" }).click();
  await expect(page.getByLabel("Passengers")).toBeFocused();
  await expect(page.getByLabel("Passengers")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(prices(page)).toHaveCount(0);
  await expect(page.getByRole("radio")).toHaveCount(0);
});

test("each edit invalidates all results immediately", async ({ page }) => {
  for (const [name, value] of [
    ["Pickup date", "2026-12-20"],
    ["Pickup time", "12:00"],
    ["Passengers", "3"],
    ["Bags", "1"],
    ["Pickup", ""],
    ["Drop-off", ""],
  ]) {
    await compare(page);
    await radio(page, "Standard taxi").check();
    const control = page.getByLabel(name, { exact: true });
    const prior = await control.inputValue();
    const change = (val: string) =>
      value ? control.fill(val) : control.selectOption(val);
    await change(value);
    await expect(prices(page)).toHaveCount(0);
    await expect(summary(page)).toHaveCount(0);
    await expect(page.getByRole("radio")).toHaveCount(0);
    await change(prior);
    await expect(prices(page)).toHaveCount(0);
  }
});

test("keyboard-only completion and native radio navigation", async ({
  page,
}) => {
  const key = (name: string) => page.keyboard.press(name);
  async function tabTo(id: string) {
    for (let i = 0; i < 20; i++) {
      await key("Tab");
      if (await page.locator(id + ":focus").count()) return;
    }
    throw new Error("Cannot tab to " + id);
  }
  await tabTo('a[href="#journey"]');
  await key("Enter");
  await tabTo('button[type="submit"]');
  await key("Enter");
  await expect(page.locator("#vehicles")).toBeFocused();
  await key("Tab");
  await expect(page.getByRole("link", { name: "Edit journey" })).toBeFocused();
  await key("Tab");
  await expect(radio(page, "Standard taxi")).toBeFocused();
  await expect(
    page.locator("label:has(input[type=radio]:focus-visible)"),
  ).toHaveCSS("outline-style", "solid");
  await key("Space");
  await expect(radio(page, "Standard taxi")).toBeChecked();
  await key("ArrowDown");
  await expect(radio(page, "Executive")).toBeChecked();
  await expect(summary(page)).toContainText("PKR 4,500");
});

test("phone users can jump from the first car to their selection and back to the form", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await compare(page);
  await radio(page, "Standard taxi").check();
  await page.getByRole("link", { name: "View summary" }).click();
  await expect(summary(page)).toBeFocused();
  await expect(summary(page)).toBeInViewport();
  await summary(page).getByText("Edit journey").click();
  await expect(page.locator("#journey")).toBeFocused();
  await page.getByLabel("Bags").fill("2.5");
  await page.getByRole("button", { name: "Compare fares" }).click();
  await expect(page.getByLabel("Bags")).toBeFocused();
  await expect(prices(page)).toHaveCount(0);
});

test("enlarged selection controls stay inside their rows at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.addStyleTag({ content: "html { font-size: 200% !important }" });
  await compare(page);
  await radio(page, "Executive").check();
  for (const choice of await page.getByRole("radio").all()) {
    const inside = await choice.evaluate((input) => {
      const row = input.closest(".comparison-row")!.getBoundingClientRect();
      const control = input.getBoundingClientRect();
      return control.left >= row.left && control.right <= row.right;
    });
    expect(inside).toBe(true);
  }
  await expect(page.getByRole("link", { name: "View summary" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
