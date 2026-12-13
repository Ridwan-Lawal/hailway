# Hailway motion review

[Desktop, 1440 × 900](desktop.mp4) · [Mobile, 390 × 844](mobile.mp4) · [Playback samples and benchmark runs](measurements.json)

Both recordings start in a fresh Chrome context on the local production site. Follow the first scroll to the three cars, the link back to the journey, Compare fares, Executive selection, the steps, arrivals and the WhatsApp disclosure. Playwright supplied mouse and wheel input on desktop and touch gestures and taps on mobile. The video recorder ran continuously at normal speed. FFmpeg encoded the recordings as 25 fps H.264 without edits. The videos show the experience. Frame intervals were measured separately without recording.

## Why the old entrance went missing

The controller used elapsed time since first contentful paint as the GSAP playhead. At 480 ms it skipped the opening entirely. Below that cutoff, the strongly decelerating curve had often spent almost all its travel before the first animated frame. In a fresh development visit the first paint arrived at 528 ms and the first enabled form input at 1,164 ms. No title or photo transform followed. On an unthrottled production phone the title had 0.46 px of travel left. Both slow production profiles skipped the opening.

The selectors matched and the observer ran. On desktop the third car started at y = 1,358 px in a 900 px viewport because the first row triggered the whole group. The third step had the same problem. Reduced motion was off. No evidence pointed to a CSS override or early cleanup. Prompt 011 documented the skip and grouped observer. The checkpoint alone cannot establish when the skip was introduced. Earlier controlled-clock recordings could demonstrate a timeline even when an ordinary visit skipped it.

## Final treatment

A trial masked entrance could still cover already painted content on a warm reload. Chrome sometimes published the paint timestamp several frames late. The final sequence always starts at the visible server layout, independently of paint timing. The lines lean in the direction of travel, then brake as the car settles. On phones the last two words move as one when they share a baseline. The crop stays within the image frame. The form remains stationary. Deep links below the opening and restored scroll positions keep the visitor's place.

The fleet moves in the opposite direction. Each car enters on its own, with a shorter movement for its name. Numbers lift as their explanations slide in. The full-bleed photograph opens from the right against carbon as its edge enters view. The trigger starts earlier than the padded car images to avoid showing an exposed band of the photo before the wipe. A single native observer suffices for the one-time entrances. No pinning, scroll handler or scrub is needed. Fares, validation and selection are independent of playback.

## Reproduction and evidence

Use Node 24, the locked pnpm dependencies and Chrome with reduced motion off. Run `pnpm dev`, then repeat with `pnpm build` and `pnpm start` on a separate port. Start at the top of / in a fresh browser context. Reload normally, then reload with cache cleared and disabled. To exercise late hydration, apply 4× CPU slowdown, 150 ms latency, 1.6 Mbps down and 750 Kbps up. Scroll progressively, pausing after the first car, then advance to the third car. Repeat with an anchor jump, rapid scroll and a motion preference change while the image is moving.

A passive requestAnimationFrame probe sampled computed transforms, opacity, masks and positions during real visits. It never set the clock or invoked GSAP. The fresh runs used 120 px wheel steps about 126 ms apart. In the JSON, `ready` is the first enabled input observed, a proxy for hydration. Times are milliseconds from navigation. `changes` contains elements with changed styles. Each recorded series includes a count of distinct samples and peak movement in CSS pixels. Selected series retain representative raw samples with time, matrix, clip path, opacity and viewport top. A missing series means no movement observed in that run, including offscreen sections on reloads without scrolling.

| First headline peak, CSS px | Development 1440 | Development 390 | Production 1440 | Production 390 |
| --- | ---: | ---: | ---: | ---: |
| Previous fresh visit | 0 | 0 | 1.16 | 0.46 |
| Fresh | 72.00 | 35.98 | 71.96 | 36.00 |
| Cached reload | 71.97 | 36.00 | 71.98 | 36.00 |
| Cache cleared and disabled | 72.00 | 35.99 | 71.98 | 36.00 |
| Throttled reload | — | — | 71.99 | 36.00 |

Across both widths the last car started in view at y = 758 px on desktop and 797 px on mobile. Its horizontal travel was about 109 and 48 px. The development probe used the existing Next dev server. Production used next start on loopback. The throttled playback runs used DPR 1. The performance runs below used DPR 2 for the throttled profile.

With the browser clock running, the production check jumped to Vehicles by keyboard during the entrance, verified focus and the outline, interrupted an active fleet reveal with reduced motion, resumed normal preferences, scrolled rapidly, opened a disclosure and returned to the top. At 320, 390, 768, 1024, 1440 and 1920 px there were no page errors, horizontal overflow or residual transforms and masks after the sequences settled. Initial reduced motion, no-JavaScript marketing content and editing during comparison are also covered by the existing regression suite.

Two additional Chrome tests in [playback.spec.ts](../../../e2e/playback.spec.ts) check motion during real time, including a reload, a pause at the first vehicle and a deliberately delayed script response on a phone viewport. The tests fail if the measured movement is negligible, the form transforms, a mask covers the opening or the last vehicle misses its turn. All 83 unit tests and 24 browser tests passed on the final build. An earlier run under load missed the short CSS animation in an existing paused-clock test. It passed in isolation and on the final full run without changing that test. Mobile runs emulate Chrome touch input. Physical devices, Safari, Firefox and screen readers were outside this playback check.

## Performance

Compare with the [direct measurements for 011](../011/README.md#direct-chrome-measurements). Local Linux, Next.js production, headless Chrome 153.0.8010.36, fresh contexts, en-GB and Europe/London, reduced motion off. The table uses three runs per profile from a newly launched browser process. The JSON also preserves three earlier runs per profile in fresh contexts in the browser process used for the recordings. No performance run had recording enabled. Desktop and phone use DPR 1. Throttled phone uses DPR 2 with the throttling above. Initial sample ends 1.4 seconds after enabled inputs and fonts. Opening p95 covers first contentful paint to one second after readiness. Scroll p95 uses the same synthetic 2.2 s document traversal as 011 for comparison. This traversal is separate from the recordings and regular wheel visits. Submit measures the interval to a sampled frame with focused results and prices. These are local lab metrics. No Lighthouse rerun or field measurements.

| Median, 011 → 014 | Desktop | Mobile | Throttled mobile |
| --- | ---: | ---: | ---: |
| Largest contentful paint, ms | 284 → 232 | 184 → 168 | 2104 → 1648 |
| Cumulative layout shift | 0 → 0 | 0 → 0 | 0 → 0 |
| Requests | 17 → 18 | 17 → 19 | 17 → 17 |
| Encoded JS, bytes | 183174 → 183268 | 183174 → 183268 | 183174 → 183268 |
| First enabled input, ms | 470 → 431 | 398 → 357 | 3398 → 3778 |
| Initial main thread task time, ms | 534 → 582 | 524 → 628 | 1477 → 2500 |
| Initial script time, ms | 107 → 106 | 101 → 114 | 278 → 439 |
| Opening p95 interval, ms | 17 → 17 | 17 → 17 | 17 → 17 |
| Scroll p95 interval, ms | 17 → 17 | 17 → 17 | 17 → 17 |
| Scroll task time, ms | 243 → 628 | 373 → 708 | 879 → 1384 |
| Submit to next sampled frame, ms | 11 → 34 | 20 → 30 | 46 → 69 |
### Reading the numbers

- Desktop opening p95 varied. The earlier batch had a median of 33 ms on desktop and 17 ms on both mobile profiles. The isolated batch had 17 ms medians across all three. One of the six throttled scroll runs measured 33 ms. These are frame interval percentiles, not a constant frame rate guarantee.
- More main-thread work is the clearest cost, especially on the throttled profile. The old late-load profile often measured a skipped opening. The final profile runs the entrance and more individually timed reveals. The full difference cannot be attributed to animation from these runs alone. The budget to revisit on lower-powered devices is the overlapping image and text work during fast scrolling.
- The transfer increase is 94 encoded JavaScript bytes. Chrome sometimes requested the existing lazy arrivals image and inverse footer logo during initial load. Each visit requested a single approach crop. No new dependencies or production assets were added.
- The performance JSON uses `cpu` and `scrollCPU` for Chrome task time in ms. The `blocking` field estimates long-task excess after first paint. It is not a Lighthouse TBT score. `afterRecording` holds the earlier batch. A faster local LCP does not establish a field improvement.

Creative sign-off is pending. Review the two clips at normal speed and check the actual presentation device with its usual motion preference before sharing.
