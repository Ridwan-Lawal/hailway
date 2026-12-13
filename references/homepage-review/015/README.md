# Hailway · Customer preview 015

Watch the [desktop walkthrough](desktop.mp4) (1440 × 900, 28.68 s) or [phone walkthrough](mobile.mp4) (390 × 844, 26.76 s). Both are uninterrupted 25 fps recordings of the local Next.js production build in Chrome with normal motion. Playwright used browser clicks, wheel or touch input and reading pauses. The recordings start on a new page, enter Fleet, scroll past the vehicles, compare the second example route, select Executive, review, finish the demo and open a fictional contact channel. No timeline seeking, animation controls or time compression.

## Screens

These captures use reduced motion to review the stationary layout. Full-page capture waits for local image decoding. The [vehicle study](fleet-study.webp) compares the three new subjects. See the [asset manifest](../../asset-review/manifest.md) for provenance.

| Screen | Desktop | Mobile |
| --- | --- | --- |
| Home | [1440](home-1440.jpg) | [390](home-390.jpg) |
| Our fleet | [1440](fleet-1440.jpg) | [390](fleet-390.jpg) |
| Services | [1440](services-1440.jpg) | [390](services-390.jpg) |
| About | [1440](about-1440.jpg) | [390](about-390.jpg) |
| Contact preview | [1440](contact-1440.jpg) | [390](contact-390.jpg) |
| FAQ disclosures | [1440](faq-1440.jpg) | [390](faq-390.jpg) |
| Journey | [1440](book-1440.jpg) | [390](book-390.jpg) |
| Compare | [1440](vehicle-1440.jpg) | [390](vehicle-390.jpg) |
| Selection | [1440](selected-1440.jpg) | [390](selected-390.jpg) |
| Review | [1440](review-1440.jpg) | [390](review-390.jpg) |
| Demo complete | [1440](complete-1440.jpg) | [390](complete-390.jpg) |
| Empty review | [1440](review-recovery-1440.jpg) | [390](review-recovery-390.jpg) |
| Unsupported journey | [1440](unsupported-1440.jpg) | [390](unsupported-390.jpg) |

Additional views include the [menu](menu-390.jpg), [stationary selection](reduced-motion-390.jpg) and forced colours with 200% root text at 320 px for the [menu](enlarged-menu-320.jpg), [comparison](enlarged-selected-320.jpg) and [review](enlarged-review-320.jpg).

## Interaction and accessibility

The [measurement file](measurements.json) includes 108 production layout observations at eight widths from 320 to 1920 px and 28 enlarged, forced-colour observations at 320 and 768 px. There were no page errors or horizontal bounds failures in these sweeps. The measurements check rendered bounds, not every possible combination of device and font settings. The mobile menu, long location text, selected outline and booking steps were reviewed separately. Keep native browser date and time formatting in the inputs. The review uses British dates and London time.

Chrome coverage includes keyboard focus, Escape, restoring focus and scrolling, route history, edits during motion, review recovery, local-only contact previews and completion. Parallel Chrome runs produced timeouts under memory pressure. One worker keeps playback checks isolated without changing assertions or timeouts. Firefox 157 at 1366 px and WebKitGTK at 390 px both returned £70 on the default comparison, focused the results, reviewed Executive at £95, completed and opened a FAQ answer. WebKitGTK exercised the Temporal fallback. These were smoke tests. Verify physical devices, Apple Safari and assistive technology separately.

In both development and production, passive frame sampling observed headline travel of about 72 px on desktop and 36 px on mobile on fresh, cached, cache-cleared and CPU/network-throttled loads. The production desktop photo reached scale 1.14 with about 66 px of translation. The fleet subjects travelled up to 159 px on desktop and 75 px on mobile. The menu and booking progress marker moved 36 px and 12 px respectively. No page exceptions occurred during those journeys. With reduced motion enabled, a separate phone check sampled at least 64 frames per route on seven pages including the vehicle choice. Sampled subjects stayed stationary and no running CSS animations were detected.

## Local performance

Chrome 153.0.8010.36, headless Linux, local production server. Medians of three fresh browser contexts per homepage profile. Desktop 1440 × 900 and phone 390 × 844 use DPR 1 without throttling. The slow phone uses DPR 2, 4× CPU slowdown, 150 ms latency, 1.6 Mbps down and 750 Kbps up. Development playback probes used a higher 9.6 Mbps down for unoptimised chunks. Frame probes use requestAnimationFrame. Only the performance scroll measurement used a fixed 2.2 s sweep. Times below are milliseconds comparing [014](../014/measurements.json) with 015. These are local observations, not Lighthouse scores or field data.

| Median | Desktop | Phone | Slow phone |
| --- | ---: | ---: | ---: |
| Largest contentful paint | 232 → 232 | 168 → 164 | 1648 → 1512 |
| First enabled input | 431 → 379 | 357 → 364 | 3778 → 3736 |
| Initial main thread tasks | 582 → 579 | 628 → 634 | 2500 → 2321 |
| Opening and scroll p95 interval | 17 → 17 | 17 → 17 | 17 → 17 |
| Scroll task time | 628 → 690 | 708 → 788 | 1384 → 1362 |
| Submit to next sampled frame with results and focus | 34 → 31 | 30 → 34 | 69 → 57 |
| Requests | 18 → 20 | 19 → 21 | 17 → 19 |

CLS was zero in every run. The first desktop run had a 50 ms opening p95. Median JS rose from 183,268 to 188,925 encoded bytes as shared navigation, session state and links were added. Compared with [011](../011/README.md) (183,174 bytes, 17 ms intervals), the slow phone still uses more main-thread time (2,321 vs 1,477 ms) and takes longer to enable the form (3,736 vs 3,398 ms). The older slow profile had only two successful runs. Machine load and browser differences limit attribution. Retest slow devices before presenting. Avoid prefetching every page or hiding the form for an entrance.

Direct desktop visits measured 189,056 bytes of JS for /book, 184,635 for /book/review, and 181,554 each for /fleet, /services, /about, /contact and /faq. The 180,604 bytes in common include the framework and motion runtime, not just the layout. Fonts totalled 49,256 bytes. The homepage requested one appropriate approach crop. Fleet images use fixed 960 × 540 WebPs with reserved proportions and below-fold lazy loading. Chrome can still fetch nearby images early.

One desktop navigation pass measured 178 ms from click to a frame containing the new Fleet heading, 69 ms each for Services and About, 57 ms for Contact, 79 ms for booking and 62 ms for a second Fleet visit. These are single samples on localhost. All eight routes returned 200 and carried noindex and nofollow. Nine brand and photo responses matched the local production files byte for byte. Access control and creative approval remain separate decisions.
