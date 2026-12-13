# Hailway demo asset manifest

Open [the review sheet](index.html) directly from the checkout. It uses the local fonts and a snapshot of the approved type and spacing values. The [1440 px](assets-1440.png) and [390 px](assets-390.png) captures show the two crops. This sheet is separate from application routes. Its illustrative selection uses the [demo fixture](../../data/demo-fares.json).

## Deliverables

Paths are relative to the repository root. Dimensions are intrinsic pixels or SVG viewBox units. File sizes are bytes. Positions refer to CSS object-position.

| File | Format | Dimensions | Bytes | Placement and crop | Loading |
|---|---|---:|---:|---|---|
| `public/brand/logo.svg` | SVG | 196 × 40 | 2338 | Primary on light, 4.9:1, contain centred | Normal, visible at the top |
| `public/brand/logo-inverse.svg` | SVG | 196 × 40 | 2338 | Warm white on carbon, 4.9:1, contain centred | Defer below fold |
| `public/brand/mark.svg` | SVG | 48 × 32 | 214 | Compact carbon H, 3:2, contain centred | Only where used |
| `src/app/favicon.ico` | ICO with PNG frames | 16, 32, 48 square | 2375 | Tab icon, centred 1:1 | App Router metadata |
| `public/images/hero/approach-desktop.webp` | WebP | 2098 × 750 | 136894 | Main panorama, 2.80:1, 55% 56% | Eager, high priority when visible |
| `public/images/hero/approach-mobile.webp` | WebP | 1168 × 500 | 75148 | Narrow panorama, 2.34:1, 55% 56% | Same slot, below 45 rem |
| `public/images/hero/arrivals.webp` | WebP | 1923 × 818 | 205098 | Optional evening section, 2.35:1 or 1.55:1 on mobile, 100% 50% | Lazy only if used |
| `public/images/vehicles/saloon.webp` | WebP with alpha | 960 × 540 | 71306 | Saloon comparison, 16:9, contain centred | Lazy below fold |
| `public/images/vehicles/executive.webp` | WebP with alpha | 960 × 540 | 74098 | Executive comparison, 16:9, contain centred | Lazy below fold |
| `public/images/vehicles/people-carrier.webp` | WebP with alpha | 960 × 540 | 84094 | People carrier comparison, 16:9, contain centred | Lazy below fold |

## Origin and usage limits

- **Identity.** Authored for this demo from the slanted H in [Direction B](../design-exploration/direction-b.html). The new H has a rising crossbar and a separate parallel stroke. Both lockups use outlined Space Grotesk at weight 650 with adjusted tracking, drawn from the [local font](../../src/app/fonts/space-grotesk.ttf) under the [SIL OFL 1.1](../../src/app/fonts/OFL.txt). No external font reference in the SVGs. The favicon rasterises the mark on vermilion. Use the full lockup from 120 px wide, or the mark at 16 px and above. Confirm name, identity and trademark clearance with the operator before publication.
- **Photography.** The source comments in [Direction A](../design-exploration/direction-a.html) and [Direction B](../design-exploration/direction-b.html) attribute all three originals to OpenAI image generation in Prompt 002. They illustrate vehicle classes and a generic terminal. No actual fleet, airport location, facility, affiliation or model is confirmed. No new images were generated or purchased.
- **Approach.** [Original](../design-exploration/approach.webp) retained byte-for-byte for desktop. The sharp silver body and coherent wheel proportions hold against the blurred terminal. Warm light and the red architectural stripe complement the headline. Small wheel details are indistinct. For mobile, extract 1752 × 750 at (324, 0), resize proportionally to 1168 × 500 and encode at WebP quality 91. The tighter crop retains both bumpers, the control tower and space ahead of the car.
- **Arrivals.** [Original](../design-exploration/arrivals.webp) retained byte-for-byte. The darker three-quarter view, lit canopy and reflected tail lights provide an optional change of pace near contact information. Keep the car on the right. Omit this image if it adds no context.
- **Vehicles.** Extracted from [cars.webp](../design-exploration/cars.webp) at native scale. Source rectangles (x, y, width, height) are (30, 0, 960, 505), (35, 512, 960, 495) and (38, 1024, 960, 512) in table order. Place at y offsets 28, 45 and 5 on equal canvases. Convert the edge-connected light background to transparency, retaining soft contact shadows. WebP quality 94 with lossless alpha. All face left with similar studio lighting. The lower edges at alpha ≥ 200 land at y 490, 490 and 489. Use the same rendered width for each. The taller people carrier stays visibly larger.
- **Clearance.** Badges and recognisable styling remain visible, particularly on the fleet grilles. Keep labels generic and mark examples as illustrative. Commercial usage rights and brand clearance have not been verified. Confirm rights, suitability, vehicle representations and use of visible manufacturer details before public release. Replace with cleared operator photography where necessary.

## Implementation guidance for later tasks

- Reserve each slot using intrinsic dimensions and matching CSS aspect ratios. For the hero use one `picture` with a mobile source below 45 rem and a desktop fallback. Use the local WebPs directly or produce both source sets with `getImageProps` from `next/image`. Set eager loading and high fetch priority on the single visible hero if it is the LCP candidate. Avoid preloading both variants.
- The marketing frame uses `sizes="(min-width: 100rem) 92rem, (max-width: 25rem) calc(100vw - 2rem), 92vw"`. For vehicle rows use `next/image` with 960 × 540 dimensions, object-fit contain and a size matching the actual slot, initially `(min-width: 100rem) 24rem, (min-width: 45rem) 24vw, 90vw`. Verify the eventual layout and network requests before tuning. Compare optimised output against the supplied WebPs to avoid unnecessary recompression.
- Keep the headline and vermilion full stop in live text. Use concise image alternatives for information, empty alternatives for decorative images and repeated class illustrations beside equivalent labels. Give the linked logo a single accessible name.
- For future GSAP work, reveal the photo within its existing frame and settle any subtle transform within the crop margins. Keep headline lines independent. Stagger the three vehicle images using the shared motion values. Preserve row positions on fare changes and update totals, focus and selection immediately. Scope and clean up animations on unmount or interruption. Under reduced motion show the complete static composition immediately.
