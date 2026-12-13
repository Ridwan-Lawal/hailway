# Hailway · M1 client review

**Conditionally ready for a private walkthrough.** Use the verified local build for a guided presentation. Rehearse on the presentation device first. No deployment has been made. See [preview instructions](../../../README.md#protected-vercel-preview-after-approval) for the access checks required before sharing.

## Production captures

[Watch the 5.9-second motion study](motion.mp4) · [Tablet homepage at 768 px](homepage-768.jpg) · [Forced colours at 320 px and 200% text](forced-colours-320.jpg)

| View | Desktop 1440 px | Phone 390 px |
| --- | --- | --- |
| Complete homepage | [Desktop](homepage-1440.jpg) | [Phone](homepage-390.jpg) |
| Compare fares | [Desktop](comparison-1440.jpg) | [Phone](comparison-390.jpg) |
| Selection summary | [Desktop](selected-1440.jpg) | [Phone](selected-390.jpg) |
| Unsupported direction | [Desktop](unsupported-1440.jpg) | [Phone](unsupported-390.jpg) |
| No suitable vehicle | [Desktop](no-fit-1440.jpg) | [Phone](no-fit-390.jpg) |
| Open contact disclosure | [Desktop](contact-1440.jpg) | [Phone](contact-390.jpg) |
| Reduced motion with selection | [Desktop](reduced-1440.jpg) | [Phone](reduced-390.jpg) |

The clip assembles 118 production frames at 20 fps with a controlled clock, cuts between sections and short holds. It shows design intent. Frame timing measurements below come from separate real-time runs.

## Five-minute demonstration

1. Show the responsive masthead and opening photograph. Explain that the name and generated images are illustrative.
2. Review Heathrow Terminal 5 to Paddington Station, seven London calendar days ahead at 10:30, with two passengers and two bags.
3. Compare whole-car sample fares of £70, £95 and £90. Explain why checking a route and checking capacity are separate decisions.
4. Choose Executive and open the summary. Point out “Sample selection only. No ride has been booked.”
5. Choose Edit journey. Increase the party to four and luggage to three. The previous fares and choice clear as soon as the journey changes.
6. Compare again. Only the people carrier fits. The other classes remain visible with reasons. This says nothing about live availability.
7. Switch examples and compare Gatwick South Terminal to Victoria Station. Counts stay unchanged. The sample fares are £90, £120 and £110.
8. Open the contact examples. WhatsApp, telephone and email explain what to have ready. Nothing is sent.
9. Discuss operator-approved tariffs, actual capacity, staff confirmation and scheduling, passenger communication and payment as future commissioned work. No operational booking, assignment or payment happens today.

Before going live, confirm identity and rights to imagery, contact destinations, service area, fleet, baggage definitions, directional rates and inclusions, staffing, buffers, acceptance and payment timing, airport waiting rules, cancellations and refunds, merchant ownership, privacy and terms. See [business decisions](../../../decisions.md).

## Performance

[Individual runs, request paths and Lighthouse settings](measurements.json). Local Linux, Node 24.21.0, pnpm 12.8.1, Next 16.5.1 production server on loopback, headless Chrome 153.0.8010.36. These are laboratory measurements. Browser scheduling, local network emulation and CPU contention can vary.

### Chrome DevTools Lighthouse 13.4.1

Run a fresh production build, serve locally and use Navigation mode with storage reset, simulated throttling and the default desktop and mobile profiles. Medians of three independent runs per profile per build. Desktop uses 40 ms RTT, 10,240 Kbps and 1× CPU. Mobile uses 150 ms RTT, 1,638.4 Kbps and 4× CPU slowdown.

| Profile | Performance | Accessibility | Best practices | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop before | 100 | 100 | 100 | 0.80 s | 0 | 31 ms |
| Desktop after | 100 | 100 | 100 | 0.79 s | 0 | 28 ms |
| Mobile before | 83 | 100 | 100 | 3.55 s | 0 | 336.5 ms |
| Mobile after | 88 | 100 | 100 | 2.94 s | 0 | 301 ms |

Mobile performance, LCP and blocking time miss the preferred 90, 2.5 s and 200 ms. The three final mobile performance scores were 90, 88 and 85. Lighthouse still identified JavaScript execution, unused code and image delivery as opportunities. SEO remained 63 with the deliberate indexing restriction.

### Direct Chrome measurements

Fresh contexts, en-GB, London timezone, no motion reduction. Observe paint, layout shifts without recent input, long tasks and requestAnimationFrame gaps from navigation. Wait for an enabled input, fonts and 1.4 seconds, then scroll top to bottom over 2.2 seconds. Read DevTools Performance metrics before and after the scroll. Submit and verify focused, priced results on the next animation frame. The opening sample runs from first contentful paint through one second after readiness. Use resource timing encoded body sizes for JS. The JSON blocking estimate sums long task excess over 50 ms after first paint during loading. Use Lighthouse above for TBT.

| Median before → after | Desktop 1440 × 900 | Mobile 390 × 844 | Throttled mobile 390 × 844 |
| --- | ---: | ---: | ---: |
| LCP, ms | 232 → 284 | 180 → 184 | 2416 → 2104 |
| CLS | 0 → 0 | 0 → 0 | 0.0065 → 0 |
| Initial requests | 16 → 17 | 16 → 17 | 16 → 17 |
| Encoded JS, bytes | 244870 → 183174 | 244870 → 183174 | 244870 → 183174 |
| First enabled input, ms | 474 → 470 | 422 → 398 | 4135 → 3398 |
| Initial main thread task time, ms | 550 → 534 | 521 → 524 | 1800 → 1477 |
| Initial script time, ms | 159 → 107 | 161 → 101 | 531 → 278 |
| Opening p95 frame interval, ms | 17 → 17 | 17 → 17 | 17 → 17 |
| Scroll p95 frame interval, ms | 17 → 17 | 17 → 17 | 17 → 17 |
| Scroll task time, ms | 225 → 243 | 307 → 373 | 980 → 879 |
| Submit to next sampled frame, ms | 18 → 11 | 20 → 20 | 83 → 46 |

Desktop and phone use DPR 1 with no throttling. Throttled mobile uses DPR 2, 4× CPU slowdown, 150 ms latency, 1.6 Mbps down and 750 Kbps up. Three runs per cell except final throttled mobile. Its third attempt timed out waiting 30 seconds for an enabled field across a session interruption. Three additional instrumented runs completed without page or request errors. The median includes all five completed samples. The timeout remains unexplained.

The earlier 33 ms opening p95 did not reproduce in this baseline. The higher unthrottled scroll task time and desktop LCP deserve monitoring. The measured benefit is less transferred JS and less script execution, particularly on throttled mobile. Late hydration deliberately skips the entrance so a smooth loading interval alone cannot prove the animation played.

Each fresh visit requested one appropriate approach image and two local fonts. Responsive preload lets the browser discover the image before the scripts. The approved Space Grotesk weight fell from 64,568 to 19,968 encoded bytes. Geist remained 29,288 bytes. Native Temporal avoids downloading the polyfill in Chrome and Firefox. WebKitGTK exercised the fallback. One additional small chunk request accompanies the split. The GSAP curves and both photographic moments remain. Native intersection tracking handles the three single-entry reveals without global scroll listeners or resize refreshes.

## Accessibility and visual review

Reviewed the complete page at 320, 360, 390, 430, 720, 768, 1024, 1280, 1440 and 1920 px. No page overflow at ordinary or 200% text sizes. Primary controls retain at least 48 px height. At 390 px, Compare fares ends near y=843. The layout moves from stacked to side-by-side without losing the car silhouette. The narrowest selection rows wrap the people carrier label and keep the price beside its choice. Forced colours previously painted a second location underneath the enlarged wrapping label. The correction keeps the native control, label, selected value and focus ring.

- axe-core 4.14.1 checked WCAG A/AA tags through 2.2 and best practices on the default form, selected comparison and invalid form with an open disclosure at 390 and 1440 px. Zero violations. Desktop contrast over arrivals required manual review.
- With the service copy hidden temporarily in Chrome, background samples across the text rectangles at eight widths gave minimum ratios of 4.98:1 for the light headline, 11.05:1 for body text and 17.02:1 for the link. The vermilion stop is decorative. Token tests cover control, error and focus contrasts.
- Checked landmarks, heading order, accessible names, error descriptions, live status content, image alternatives and native controls. A keyboard-only pass used the skip link, submitted the journey, changed all three radio choices, opened the summary and a disclosure, and returned to the top. Tests also cover mid-animation edits, anchors, reduced motion, resizing and no-JavaScript marketing content.
- No screen-reader speech or physical-device testing was completed. Browser accessibility trees and axe checks cannot establish full [WCAG 2.2](https://www.w3.org/TR/WCAG22/) conformance.

## Compatibility and privacy

| Environment | Verification |
| --- | --- |
| Chrome 153 | 22 Playwright tests, ten widths, motion, keyboard, axe and direct diagnostics |
| Firefox 157 | Headless WebDriver at 1440 px and 540 px, with reduced motion on the narrower run |
| WebKitGTK 2.52.6 | GTK virtual display at 390 and 1024 px, software rendering. Apple Safari remains untested. |

Firefox and WebKitGTK smoke checks exercised the responsive crop, native date/time values, London clock gaps and overlaps, comparison focus and price, radio selection, luggage edits, stale-result removal, a native disclosure, final motion styles and overflow. They used scripted DOM actions. Only Chrome received the full keyboard and regression suite.

No application secrets or remote integrations were found in the reviewed source, public assets or compiled client patterns. The locked dependency audit reported zero advisories. Observed requests were local reads. Contact and fare actions sent no journey data. No cookies or persistent browser storage were observed in the local workflow. The page returned 200, unknown paths and review paths returned 404, and metadata retained noindex and nofollow. Hosting access control is separate.

### Before presenting on a device

- On iPhone Safari and Android Chrome, open the protected link on mobile data. Check portrait, landscape, text enlargement, native pickers, image selection and first form readiness.
- With VoiceOver or TalkBack, follow the labels, trigger an error, compare, change radio choices and confirm the status and summary are spoken. Check native disclosure state and focus return.
- Toggle reduced motion, jump between anchors and edit during comparisons. Check for stale results, scroll jumps and console errors.
- Verify signed-out access is denied before sharing. Keep a local demonstration available.

### Remaining findings

- **P0** — No confirmed blocking defect in the local demonstration. External access remains unauthorised.
- **P1** — Mobile lab performance misses the preferred targets. Rehearse under the client’s network conditions and check the isolated readiness timeout. Safari, assistive technology and hosted access are pending verification.
- **P2** — Monitor desktop LCP and unthrottled scroll work on real hardware. The original opening slowdown did not reproduce.
- **Deferred** — Operator approvals, licensed assets for publication and all operational systems.
