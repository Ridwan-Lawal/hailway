import { readFile, writeFile } from "node:fs/promises";
import { format } from "prettier";
import tokens from "../data/tokens.json" with { type: "json" };

const output = new URL("../src/styles/tokens.css", import.meta.url);
const { palette, colour, typography, motion, spacing } = tokens;

function properties(
  prefix: string,
  values: Record<string, string | number>,
  unit = "",
) {
  return Object.entries(values)
    .map(([name, value]) => `--${prefix}-${name}: ${value}${unit};`)
    .join("\n");
}

const colours = Object.entries(colour).map(([role, name]) => {
  const colour = palette[name as keyof typeof palette];
  if (!colour) throw new Error(`Unknown palette entry for ${role}: ${name}`);
  return `--color-${role}: ${colour};`;
});

const types = Object.entries(typography).map(
  ([role, style]) => `
  @utility type-${role} {
    font-family: var(--font-${style.font});
    font-size: ${style.size};
    font-weight: ${style.weight};
    line-height: ${style.line};
    letter-spacing: ${style.tracking};
    ${role === "price" ? "font-variant-numeric: tabular-nums;" : ""}
  }`,
);

const { unit, ...spaces } = spacing;
const css = await format(
  `
  /* Generated from data/tokens.json by pnpm tokens. Do not edit. */
  @theme static {
    ${colours.join("\n")}
    ${properties("font", tokens.font)}
    --spacing: ${unit};
    ${properties("spacing", spaces)}
    ${properties("container", tokens.container)}
    ${properties("breakpoint", tokens.breakpoint)}
    ${properties("radius", tokens.radius)}
    ${properties("ease", motion.ease)}
  }

  :root {
    ${properties("stroke", tokens.border)}
    ${properties("duration", motion.durationMs, "ms")}
    ${properties("travel", motion.travelPx, "px")}
  }

  @media (prefers-reduced-motion: reduce) {
    :root {
      ${Object.keys(motion.durationMs)
        .map((key) => `--duration-${key}: 0ms;`)
        .join("\n")}
      ${Object.keys(motion.travelPx)
        .map((key) => `--travel-${key}: 0px;`)
        .join("\n")}
    }
  }

  ${types.join("\n")}
`,
  { parser: "css" },
);

if (process.argv.includes("--check")) {
  if ((await readFile(output, "utf8")) !== css) {
    throw new Error("Generated theme is stale. Run pnpm tokens.");
  }
} else {
  await writeFile(output, css);
}
