# Hailway · Islamabad final acceptance

**Ready for a rehearsed private demonstration.** Hosting, source handoff and a release checkpoint require separate approval. Use these Islamabad captures in place of the earlier market review one directory above.

[Desktop walkthrough · 28.88 s](desktop.mp4) · [Mobile walkthrough · 26.36 s](mobile.mp4) · [Release and protected preview instructions](release.md)

Both recordings show the production application in Chrome, in real time at 25 fps. The sequence opens the homepage, browses the fleet, switches to F-7 Markaz, chooses Executive, reviews PKR 5,000, completes the demo and opens the email disclosure. No timeline seeking. Stills use reduced motion and decoded photos, with full-page captures except for the menu, contact focus and scroll-position checks.

| View | 1440 px | 390 px |
|---|---|---|
| Homepage | [Desktop](home-1440.jpg) | [Phone](home-390.jpg) |
| Our fleet | [Desktop](fleet-1440.jpg) | [Phone](fleet-390.jpg) |
| Services | [Desktop](services-1440.jpg) | [Phone](services-390.jpg) |
| About | [Desktop](about-1440.jpg) | [Phone](about-390.jpg) |
| Contact | [Desktop](contact-1440.jpg) | [Phone](contact-390.jpg) |
| FAQ | [Desktop](faq-1440.jpg) | [Phone](faq-390.jpg) |
| Journey entry | [Desktop](book-1440.jpg) | [Phone](book-390.jpg) |
| Blue Area | [Desktop](vehicle-1440.jpg) | [Phone](vehicle-390.jpg) |
| F-7 Markaz | [Desktop](f7-markaz-1440.jpg) | [Phone](f7-markaz-390.jpg) |
| Selection | [Desktop](selected-1440.jpg) | [Phone](selected-390.jpg) |
| Review | [Desktop](review-1440.jpg) | [Phone](review-390.jpg) |
| Completion | [Desktop](complete-1440.jpg) | [Phone](complete-390.jpg) |
| Direct review recovery | [Desktop](review-recovery-1440.jpg) | [Phone](review-recovery-390.jpg) |
| Expired pickup | [Desktop](expired-1440.jpg) | [Phone](expired-390.jpg) |
| Unsupported direction | [Desktop](unsupported-1440.jpg) | [Phone](unsupported-390.jpg) |
| No suitable vehicle | [Desktop](no-fit-1440.jpg) | [Phone](no-fit-390.jpg) |
| Cinematic service | [Desktop](service-1440.jpg) | [Phone](service-390.jpg) |

[Menu](menu-390.jpg) · [Tablet fleet](fleet-target-768.jpg) · [Tablet service](service-1024.jpg) · [Keyboard focus](whatsapp-1280.jpg) · [200% forced-colour selection](enlarged-selected-320.jpg)

## What changed

The yellow roof-sign taxi connects the airport approach to the standard class. The dark sedan and white van are visually distinct. The luggage and family scenes explain the difference in space. The home comparison and the dedicated booking screen share the same decisions, while the full fleet page explains use cases. No new visual system or booking steps were needed.

At 768 px the floating developer contact covered approximately 73 px of the last Compare fares action. The middle of the button remained clickable, so a conventional click check missed the defect. The shortcut now stays in flow on tablets, hides on narrow screens and floats from a 75rem container width on editorial routes. A new test checks both ends of the control, including doubled text. It failed on the original build and passed on the final one. A separate scroll sweep found no control overlap on Fleet, Services or About at 13 widths each.

## Acceptance evidence

- [Routes and assets](routes.json) show HTTP 200 on all eight routes, en-PK, noindex and nofollow, no development overlays, decoded images and 11 byte-matched brand and photo files. No old market text was found in rendered copy, titles, descriptions or application source. Checks of internal review and file paths returned 404. The sample data is deliberately available to the client.
- [Journey checks](journeys.json) covered all six airport fare and class combinations through local completion and restart plus two unsupported returns. The fixture checksum did not change. Blue Area fares in class order are PKR 3,000 / 4,500 / 5,500. F-7 Markaz fares are PKR 3,500 / 5,000 / 6,500. Tests include Pakistan midnight, seven-day rollover, UTC+05:00, independent capacity limits, editing, history, direct recovery and pickup expiry.
- [Contact interception](whatsapp.json) verified the developer link across all routes including both exception states, menu and floating shortcut. No automatic external requests. One Enter key activation yielded a GET with only the requested greeting and no body or referrer, intercepted before network transmission. No message was sent. The account and delivery are unverified. Email stays illustrative.
- [Normal motion](playback.json) captured actual intermediate transforms during fresh, cached, hard and slower reloads and internal navigation. Slower runs used 4× CPU slowdown, 150 ms latency and 200,000 bytes/s downstream. Headline travel was about 72 px desktop and 36 px phone. Fleet page vehicle travel reached 159 and 75 px, the phone menu 36 px and progress markers 12 px. [Service samples](service-motion.json) show the mask opening and scale settling on wheel scroll. The peak field in the main log measures translation only.
- [Layout checks](layout.json) cover 115 states at 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px, plus 29 at 320 and 768 with forced colours and doubled root text. No horizontal overflow or page errors were recorded.
- [Accessibility checks](accessibility.json) report no automated violations in 23 axe-core 4.14.1 scans. Contrast needed manual review for the decorative arrow and cinematic text over the mask. The inverse foreground and secondary copy measure 17.0:1 and 11.9:1 on solid carbon. The masked edge varies with the photograph and was inspected visually. Keyboard, error focus, native radios, menu dismissal, focus restoration, disclosures, reduced motion and changing preferences are covered by the browser suite. This is not a WCAG certification.
- The production build, token check, ESLint, type check, formatter, 89 unit tests, 37 Chrome tests and Git whitespace check passed. Firefox 157 at 1366 px and WebKitGTK at 390 px exercised entry, default PKR 3,000 comparison, Executive review at PKR 4,500, completion and FAQ. Chrome 153 ran the full suite. Physical phones, Safari and assistive technology remain untested.

## Performance

[Six local Lighthouse 13.4.1 runs](lighthouse.json) used the production homepage in Chrome DevTools with simulated throttling. Each row shows medians of three alternating runs. These are laboratory measurements.

| Profile | Performance scores | Accessibility | Best practices | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| Desktop · 40 ms RTT, 10,240 Kbps, 1× CPU | 100 / 100 / 100 | 100 | 100 | 0.78 s | 20 ms | 0 |
| Mobile · 150 ms RTT, 1,638 Kbps, 4× CPU | 74 / 90 / 90 | 100 | 100 | 2.87 s | 268 ms | 0 |

Mobile still exceeds the preferred 2.5 s LCP and 200 ms TBT budgets. The slowest run reached 3.69 s and 617 ms. Lighthouse flagged main-thread work, unused JavaScript and image delivery. Rehearse on the presentation device. Keep the recordings available if the connection is unreliable. Indexing restrictions were retained.

## Client walkthrough

| Time | Demonstration |
|---|---|
| 0–10 s | Show the taxi approach and explain the Islamabad airport pickup concept. |
| 10–25 s | Compare the default Blue Area journey. Point out Pakistan time and the three illustrative whole-car totals. |
| 25–40 s | Select the yellow taxi. Edit to four passengers and three bags. Show the old price clearing and the van as the only fit after comparison. |
| 40–55 s | Switch to F-7 Markaz. Compare, select the van at PKR 6,500 and open review. |
| 55–65 s | Complete the demo. Read “No ride has been booked and no payment has been taken.” |
| 65–80 s | Show Contact without launching a chat. Explain which details, tariffs, real booking operations and payment arrangements still require the operator. |

Confirm brand and image rights, actual vehicles and capacity, operator contacts, service boundaries, meeting points, hours, directional tariffs and charges, cancellation and waiting policies, dispatch responsibility and payment terms before operational work. Follow the [device and hosting checklist](release.md#hosted-acceptance) before sharing.
