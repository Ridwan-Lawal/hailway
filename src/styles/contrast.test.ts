import { expect, test } from "vitest";
import { palette, colour } from "../../data/tokens.json";

type Role = keyof typeof colour;

function luminance(role: Role) {
  const hex = palette[colour[role] as keyof typeof palette];
  const channel = (start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function check(foreground: Role, background: Role, minimum: number) {
  const [a, b] = [luminance(foreground), luminance(background)];
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  expect(ratio, `${foreground} on ${background}`).toBeGreaterThanOrEqual(
    minimum,
  );
}

test("normal text stays legible across light surfaces and selected rows", () => {
  for (const surface of [
    "background",
    "surface",
    "secondary-surface",
    "selected-surface",
  ] as const) {
    for (const role of [
      "foreground",
      "muted-foreground",
      "error",
      "warning",
      "success",
    ] as const) {
      check(role, surface, 4.5);
    }
  }
});

test("actions and inverse text retain contrast in their supported states", () => {
  check("primary-action-foreground", "primary-action", 4.5);
  check("primary-action-foreground", "primary-action-hover", 4.5);
  check("secondary-action-foreground", "secondary-action", 4.5);
  check("secondary-action-foreground", "muted-foreground", 4.5);
  check("disabled-foreground", "disabled-surface", 4.5);
  check("inverse-foreground", "inverse-background", 4.5);
  check("inverse-muted", "inverse-background", 4.5);
});

test("control boundaries and focus rings remain distinct from adjacent surfaces", () => {
  for (const surface of [
    "background",
    "surface",
    "secondary-surface",
    "selected-surface",
  ] as const) {
    check("control-border", surface, 3);
    check("focus", surface, 3);
  }
  check("inverse-focus", "inverse-background", 3);
});
