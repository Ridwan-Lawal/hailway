# Hailway motion review

These frames come from the production homepage in Chrome. The Playwright clock samples early frames that can pass before hydration on a slower device. The comparison frame holds the supporting text in its 220 ms entrance. The price and eligibility are already final. The capture date is fixed for the example.

| Moment | Desktop | Phone |
| --- | --- | --- |
| First lines and approach | [1440 px](01-approach-1440.jpg) | [390 px](01-approach-390.jpg) |
| Headline settling | [1440 px](02-type-1440.jpg) | [390 px](02-type-390.jpg) |
| Fleet entrance | [1440 px](03-fleet-1440.jpg) | [390 px](03-fleet-390.jpg) |
| Fleet at rest | [1440 px](04-cars-1440.jpg) | [390 px](04-cars-390.jpg) |
| Sample comparison | [1440 px](05-fares-1440.jpg) | [390 px](05-fares-390.jpg) |
| Saloon selected | [1440 px](06-selection-1440.jpg) | [390 px](06-selection-390.jpg) |
| Journey steps | [1440 px](07-steps-1440.jpg) | [390 px](07-steps-390.jpg) |
| Arrivals opening | [1440 px](08-arrivals-1440.jpg) | [390 px](08-arrivals-390.jpg) |
| Arrivals midpoint | [1440 px](09-arrivals-1440.jpg) | [390 px](09-arrivals-390.jpg) |
| Arrivals at rest | [1440 px](10-service-1440.jpg) | [390 px](10-service-390.jpg) |
| Complete page with selection | [1440 px](homepage-1440.jpg) | [390 px](homepage-390.jpg) |

## Measurements

Medians of three fresh local headless Chrome contexts at each size, without network or CPU throttling. The desktop viewport was 1440 × 900 and the phone viewport was 390 × 844. Each run waited for an enabled input, fonts and another 1.4 seconds, then scrolled the page over 2.2 seconds using animation frames. Times are in milliseconds. Initial task and script time come from Chrome DevTools Protocol. The heap sample follows forced garbage collection. Frame intervals measure requestAnimationFrame cadence and cannot establish actual display frame rates.

| Measure | Desktop before | Desktop after | Phone before | Phone after |
| --- | ---: | ---: | ---: | ---: |
| Initial requests including document | 16 | 16 | 16 | 16 |
| Initial encoded JS bytes | 194,900 | 244,870 | 194,900 | 244,870 |
| Largest contentful paint | 236 | 316 | 184 | 200 |
| Cumulative layout shift | 0 | 0 | 0 | 0 |
| Initial main thread task time | 397 | 629 | 408 | 599 |
| Initial script time | 107 | 194 | 109 | 172 |
| Scroll task time | 86 | 301 | 97 | 559 |
| Opening frame interval, p95 | 17 | 33 | 17 | 33 |
| Scroll frame interval, p95 | 17 | 17 | 17 | 17 |
| Long tasks across the run | 2 | 3 | 2 | 2 |
| JS heap after scroll, MiB | 4.13 | 4.95 | 4.13 | 4.94 |

Every run requested one matching approach crop. The sum of individually gzipped production JS chunks grew from 234,527 to 284,497 bytes. The 49,970-byte increase also appears in the initial transfer. GSAP, ScrollTrigger, CustomEase and the React integration add parsing and setup work. Reveal frames also take main thread time. Local scheduling and image decoding vary, so these small samples cannot isolate a causal LCP difference.

The first implementation applied the existing layered mask to a moving photograph. Desktop scroll p95 reached 67 ms. Isolating the mask and replacing it with one equivalent alpha gradient brought p95 back to 17 ms. The reveal now opens on the rear light, opposite the approach image. The fleet grille appears first. Step numbers stay intact to keep the explanation easy to read.

Ten live reduced-motion cycles retained 511 DOM nodes and 372 JS event listeners in the instrumented production page. The homepage resize observer count alternated between one and zero. A development remount also disconnected the old observer. A longer session and real mobile hardware would give better evidence about sustained memory and opening smoothness.
