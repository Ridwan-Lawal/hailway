# Hailway · Integrated acceptance 016

**Recommendation** — Present locally on a rehearsed device. Get approval and verify access restrictions before a hosted preview. This is a demonstration with fictional contacts, generated imagery and sample fares.

## Visual review

[Desktop walkthrough · 28.68 s](../015/desktop.mp4) · [Mobile walkthrough · 26.76 s](../015/mobile.mp4) · [Vehicle study](../015/fleet-study.webp) · [Measurements](measurements.json) · [Release commands](release.md)

The unedited 015 recordings show the normal successful path. They predate the expiry guard and image delivery adjustment. The screens below are fresh production captures of 016 in Chrome with reduced motion, local fonts and decoded images. The dedicated mobile and desktop expiry screens use a simulated clock for the boundary case. Playback observations used real time.

| Screen | Desktop | Mobile |
| --- | --- | --- |
| Homepage | [1440](home-1440.jpg) | [390](home-390.jpg) |
| Fleet | [1440](fleet-1440.jpg) | [390](fleet-390.jpg) |
| Services | [1440](services-1440.jpg) | [390](services-390.jpg) |
| About | [1440](about-1440.jpg) | [390](about-390.jpg) |
| Contact preview | [1440](contact-1440.jpg) | [390](contact-390.jpg) |
| FAQs | [1440](faq-1440.jpg) | [390](faq-390.jpg) |
| Your journey | [1440](book-1440.jpg) | [390](book-390.jpg) |
| Compare | [1440](vehicle-1440.jpg) | [390](vehicle-390.jpg) |
| Selection | [1440](selected-1440.jpg) | [390](selected-390.jpg) |
| Review | [1440](review-1440.jpg) | [390](review-390.jpg) |
| Completion | [1440](complete-1440.jpg) | [390](complete-390.jpg) |
| Empty review | [1440](review-recovery-1440.jpg) | [390](review-recovery-390.jpg) |
| Expired pickup | [1440](expired-1440.jpg) | [390](expired-390.jpg) |
| Unsupported journey | [1440](unsupported-1440.jpg) | [390](unsupported-390.jpg) |

[Phone menu](menu-390.jpg) · 320 px with 200% root text and forced colours — [Menu](enlarged-menu-320.jpg), [selection](enlarged-selected-320.jpg), [review](enlarged-review-320.jpg), [expiry](enlarged-expired-320.jpg).

The short homepage introduction leaves the comparison action in reach on the 390 px phone. Alternating photography on Fleet makes the larger passenger van easy to distinguish from the dark saloon and white hybrid. Services uses the darker terminal panorama while About shows the passenger with luggage. The quieter review gives priority to journey details and the whole-car price. The mobile menu uses its own dark surface, with the main action below the destinations. Contact and FAQ work without sending an enquiry.

| Before | After | Why |
| --- | --- | --- |
| A valid selection could be completed at or after pickup | The action rechecks the resolved instant, removes stale totals and directs focus to a recovery heading. Editing retains the journey. | Enforce the same strict future rule as entry even after a long pause. |
| Narrow comparison rows fetched three original 960 px files | The browser chooses from responsive variants. Fleet and review retain the original WebPs. | Avoid competing with form JavaScript while keeping vehicle detail. |

## 80-second presentation

| Time | Demonstrate |
| --- | --- |
| 0–10 s | Open the homepage. Introduce London airport transfers and explain that this is a private sample. |
| 10–23 s | Compare Heathrow Terminal 5 to Paddington. Point out the £70, £95 and £90 whole-car fares. |
| 23–35 s | Select Executive, review the date, London time, bags and total. Choose Edit journey. |
| 35–49 s | Enter four passengers and three bags. Show that only the people carrier fits. |
| 49–64 s | Edit, switch to Gatwick South to Victoria, compare again and select the £110 people carrier. Review and complete the demo. Read the no-booking and no-payment statement. |
| 64–80 s | Open Contact and a fictional preview. Show the FAQ. Explain where the operator would supply real tariffs, contacts, pickup terms, confirmation and payment policies. |

## Hosted verification after authorisation

1. Follow the [protected preview procedure](../../../README.md#protected-vercel-preview-after-approval). Verify the project, Preview environment and approved reviewers. From a signed-out window, check all routes, a JS chunk, an original photo and the actual `/_next/image` URL. Stop if any protected content is exposed. Test authorised access separately.
2. Confirm noindex and nofollow on all eight destinations, correct browser history, working menu and skip links, local fonts, one appropriate approach crop, sharp vehicle thumbnails and a clean console.
3. Check the London date seven days ahead, 10:30, two passengers and two bags. Exercise both route examples. Test invalid time, zero bags, excessive seats and bags, reverse direction, changing class, editing each field and refreshing review. Check direct review recovery and local completion. An elapsed pickup must require another comparison.
4. Confirm all contacts stay local and selection data stays out of requests and URLs. Check keyboard focus, reduced motion and ordinary playback. Revoke temporary access when agreed. Never promote this preview.

## Remaining device and business checks

- **Android Chrome** — Check native date and time pickers, keyboard dismissal, zoom, rotation, TalkBack reading order and radio selection. Repeat the trip with a slow connection.
- **iPhone Safari** — Check safe areas and menu scrolling, VoiceOver focus and announcements, native London time entry, swipe Back, reflow and Reduce Motion. Repeat with a non-UK device timezone.
- **Operator** — Confirm identity and real channels, image and brand rights, actual cars and capacities, service area, route prices and inclusions, airport meeting and waiting rules, changes, cancellations, refunds, payment methods, staff confirmation, eligibility to operate and privacy terms.

## Acceptance evidence

The production build generated eight static customer routes. All 83 unit and 33 Chrome browser tests passed with one worker. The two new tests cover pickup expiry at and beyond the London instant and successful, correctly sized phone image decoding without duplicate downloads. Token consistency, ESLint, Next.js type generation, TypeScript, formatting and Git whitespace checks passed. The fixture, lockfile and dependencies did not change.

The production width checks covered 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px. No horizontal overflow or page errors were recorded in 111 layout observations and 29 further checks at 320 and 768 px with 200% root text and forced colours. Keyboard testing covered skip links, native radios, dialog focus and Escape, first invalid field focus, contact and FAQ disclosures, the recovery action and selection. The ordered progress control identifies the current step. These checks do not establish WCAG conformance.

### Performance on the local production server

Chrome 153, Linux, Next.js 16.5.1. Values below are lab medians of three runs per column. The controlled comparison on a 390 × 844 phone used fresh browser sessions, DPR 2, 4× CPU slowdown, 150 ms latency, 1.6 Mbps down and 750 Kbps up. Chrome requested the original 960 px fleet images while form JavaScript was downloading. With the comparison sizes set, Chrome chose 384 px derivatives. The first sample in the new set included thumbnail generation.

| Targeted phone check | Before | After |
| --- | ---: | ---: |
| Vehicle transfers combined | 244,962 B | 41,930 B |
| All encoded subresources | 570,278 B | 367,439 B |
| Last script response | 2,535 ms | 2,256 ms |
| First enabled form input | 3,532 ms | 3,180 ms |

Final Chrome DevTools Lighthouse 13.4.1 Navigation audits used simulated desktop and mobile throttling with storage reset. Scores are out of 100. A restarted audit batch retained its completed samples. The machine was under memory pressure, with substantial variability on mobile.

| Homepage | Performance | Accessibility | Best practices | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 100 | 100 | 100 | 0.79 s | 28.5 ms | 0 |
| Mobile | 75 | 100 | 100 | 3.92 s | 422.5 ms | 0 |

The mobile scores were 75, 75 and 90. Simulated mobile misses the preferred 90, 2.5 s and 200 ms performance targets. The previous 011 homepage scored 88. JavaScript execution, remaining image delivery and render-blocking work merit monitoring on real devices. SEO was 63 with indexing deliberately disabled.

Separate production probes used the same slow phone settings as the controlled comparison, plus unthrottled desktop (1440 × 900) and phone (390 × 844) at DPR 1. Each run waited for enabled inputs, fonts and 1.4 s, then sampled a 2.2 s scroll and immediate submission. Performance traces and simulated Lighthouse timings are different measurements.

| Median in ms | Desktop | Phone | Slow phone |
| --- | ---: | ---: | ---: |
| LCP | 296 | 208 | 1,524 |
| First enabled form input | 500 | 450 | 3,296 |
| Initial main thread tasks | 628 | 677 | 2,244 |
| Opening p95 frame interval | 17 | 17 | 33 |
| Scroll p95 frame interval | 17 | 17 | 17 |
| Submit to next sampled frame with focused results | 13 | 17 | 57 |

CLS was zero. Encoded homepage JS was 189,186 bytes, up 261 bytes from 015. Compared with 015, slow-phone input readiness improved from 3,736 ms but the slow opening p95 rose from 17 ms to 33 ms. The form still requires hydration. Submitting during animation does not wait for the entrance to settle.

### Browsers and motion

- Chrome 153 served all eight direct visits with HTTP 200 and noindex, nofollow. Eleven original brand, photo and icon responses matched local files byte for byte. The two local font transfers totalled 49,256 bytes. The thumbnail test verified image decoding at DPR 2. The review and dedicated fleet retain the original artwork.
- Passive frame samples in development and production captured about 72 px of headline movement on desktop and 36 px on mobile on fresh, cached and cache-cleared visits. A slow reload also showed travel at both widths. Production image translation peaked near 66 px and 11 px. The Fleet page showed up to 159 px and 75 px of vehicle movement. The phone menu moved 36 px and booking progress moved 12 px. Input, comparison and selection were exercised without seeking or pausing timelines. The tests also interrupt reveals, navigate, change motion preference, scroll rapidly and check the stationary alternative.
- Firefox 157 at 1366 px and WebKitGTK at 390 px completed the £70 default comparison, focused results, selected and reviewed Executive at £95, finished the demonstration and opened an FAQ answer without horizontal overflow. WebKitGTK used the Temporal fallback. These are targeted browser checks. The first Firefox shutdown interrupted a script after the checks finished. A second run allowed the page to settle before exit and did not repeat that warning. Physical devices, Apple Safari and screen readers remain unverified.
