import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByLabel("Pickup date")).toBeEnabled();
});

async function follow(
  page: Page,

  name: string,
  target: string,
) {
  const link = page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name, exact: true });
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(target)).toBeFocused();
  await expect(page.locator(target)).toBeInViewport();
}

for (const width of [390, 1440]) {
  test(`navigation preserves the submitted journey and selection at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();

    await follow(page, "Journey", "#journey");
    await page.getByText("Switch example route").click();
    await page.getByLabel("Pickup time").fill("17:45");
    await page.getByLabel("Passengers").fill("4");
    await page.getByLabel("Bags").fill("3");
    await page.getByRole("button", { name: "Compare fares" }).click();
    await page.getByRole("radio", { name: "Choose People carrier" }).check();
    const summary = page.getByRole("region", { name: "Your selection" });
    await expect(summary).toContainText("PKR 6,500");
    const values = () =>
      page
        .locator("form")
        .evaluate((form: HTMLFormElement) =>
          Object.fromEntries(new FormData(form)),
        );
    const draft = await values();
    await follow(page, "Vehicles", "#vehicles");
    await follow(page, "How it works", "#how-it-works");
    await follow(page, "Contact", "#contact");
    await page.getByRole("link", { name: "Compare cars" }).click();
    await expect(page.locator("#vehicles")).toBeFocused();
    await follow(page, "Journey", "#journey");
    await page.getByRole("link", { name: "Back to top" }).click();
    await expect(page.locator("#top")).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(0);
    expect(await values()).toEqual(draft);
    await expect(
      page.getByRole("radio", { name: "Choose People carrier" }),
    ).toBeChecked();
    await expect(summary).toContainText("PKR 6,500");
    await expect(summary).toContainText("17:45 Pakistan time");
    await expect(summary).toContainText("4 passengers · 3 bags");
  });
}

test("contact examples open and close from the keyboard without sending any details", async ({
  page,
}) => {
  await follow(page, "Contact", "#contact");
  const section = page.getByRole("region", { name: "Going somewhere else?" });
  await expect(section.locator("summary .type-h4")).toHaveText([
    "Example email",
  ]);
  const requests: string[] = [];
  page.on("request", (request) => {
    if (
      request.method() !== "GET" ||
      ["document", "xhr", "fetch", "ping"].includes(request.resourceType())
    )
      requests.push(request.url());
  });
  await page.keyboard.press("Tab");
  const contact = section.getByRole("link", { name: /Demo WhatsApp/ });
  await expect(contact).toBeFocused();
  await expect(contact).toHaveCSS("outline-style", "solid");
  for (const row of await section.locator("details").all()) {
    const trigger = row.locator("summary");
    await page.keyboard.press("Tab");
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveCSS("outline-style", "solid");
    await expect(row.locator("p")).toBeHidden();
    await page.keyboard.press("Enter");
    await expect(row.locator("p")).toBeVisible();
    await expect(row.locator("p")).toContainText(/pickup|travel/i);
    await page.keyboard.press("Space");
    await expect(row.locator("p")).toBeHidden();
  }
  await expect(section.locator("form,input,textarea,button")).toHaveCount(0);
  await expect(
    page.locator(
      "a[href]:not([href^='#']):not([href^='/']):not([href^='https://wa.me/']),a[href^='//']",
    ),
  ).toHaveCount(0);
  expect(requests).toEqual([]);
});

for (const reason of ["unsupported direction", "no vehicle fits"]) {
  test(`${reason} offers local contact guidance and preserves the journey`, async ({
    page,
  }) => {
    if (reason === "unsupported direction") {
      await page
        .getByLabel("Pickup", { exact: true })
        .selectOption("blue_area");
      await page.getByLabel("Drop-off").selectOption("islamabad_airport");
    } else {
      await page.getByLabel("Bags").fill("8");
    }
    await page.getByRole("button", { name: "Compare fares" }).click();
    const fleet = page.getByRole("region", { name: "Choose your car." });
    await expect(fleet).toContainText(
      reason === "unsupported direction"
        ? "no sample fare"
        : "None of the sample vehicles",
    );
    await expect(fleet.getByRole("radio")).toHaveCount(0);
    await expect(
      fleet.getByRole("link", { name: /Demo WhatsApp/ }),
    ).toHaveAttribute("href", /^https:\/\/wa\.me\/2349058972790\?text=/);
    await fleet.getByRole("link", { name: "Contact options" }).click();
    await expect(page.locator("#contact")).toBeFocused();
    await page.getByText("Example email", { exact: true }).click();
    await expect(page.locator("details[open] p")).toBeVisible();
    await fleet.getByRole("link", { name: "Edit journey" }).click();
    await expect(page.locator("#journey")).toBeFocused();
    if (reason === "unsupported direction") {
      await expect(page.getByLabel("Pickup", { exact: true })).toHaveValue(
        "blue_area",
      );
      await expect(page.getByLabel("Drop-off")).toHaveValue(
        "islamabad_airport",
      );
    } else await expect(page.getByLabel("Bags")).toHaveValue("8");
  });
}
