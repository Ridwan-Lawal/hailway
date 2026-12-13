# Visual foundation specimen

Review the [desktop](specimen-1440.png), [mobile](specimen-390.png) and [narrow](specimen-320.png) captures. The specimen groups examples by design role. Its reading order and illustrative brand mark are for review only.

[page.tsx](page.tsx) uses the real application layout, local fonts, generated CSS theme and Tailwind utilities. The sample vehicle, capacity and fare come from [demo-fares.json](../../data/demo-fares.json). The generated arrivals and cars images come from the [earlier design studies](../design-exploration/). Production imagery still needs review and clearance.

## Reproduce locally

1. Use a disposable copy of the project with its current dependencies, data and references available. Keep the working checkout untouched.
2. In that copy only, copy this folder’s `page.tsx` over `src/app/page.tsx`. Relative imports expect that location. Set `devIndicators: false` in the copy’s Next config to hide the development badge.
3. Run `node node_modules/next/dist/bin/next dev --hostname 127.0.0.1` from the copy. Visit the root URL and wait for fonts, images and hydration before capturing full pages at 1440, 390 and 320 CSS pixels.
4. Check Tab focus, hover, native disclosure and selection, then repeat with reduced motion and enlarged text. The hover and focus swatches illustrate fixed states. Action buttons and invalid values are examples without a booking workflow. Native date and time formatting depends on browser settings.
5. Stop the temporary server and discard the copy. Keep the specimen outside the application routes.
