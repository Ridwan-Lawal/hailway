# Hailway — implementation milestones

Version 2 · Full product plan; start with one demonstrable slice

Use [spec.md](spec.md) as the behaviour contract, [design.md](design.md) for screens and [validation.md](validation.md) for proof. Business decisions in [decisions.md](decisions.md) block live activation at the named stage. Continue approved demo and sandbox work with explicit fixtures.

## M0 — Engineering foundation

- [x] 001 — Repository discovery. Reviewed the starter, project handoff, tool availability and reference images. The installed design-engineering skill is `emil-design-eng`.
- [x] 002 — Creative exploration. Reviewed two standalone studies at 390 and 1440 px. See [the approved direction](decisions.md).
- [x] 003 — Engineering foundation. Reconciled Next.js instructions and configured pnpm scripts, Prettier and Vitest. Verified a frozen install, lint, type generation from missing declarations, TypeScript, formatting and production build. The starter returned HTTP 200 on `/` in development and production. Vitest found no tests. No feature behaviour has been verified.

Verified 12 December 2026 with Node.js 24.21.0, pnpm 12.8.1, Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.3 and ESLint 10.16.0. The initial scope is `demo`. No live mode is configured.

## M1 — Homepage and sample comparison

**Deliverable:** a prospect-reviewable public interface using synthetic routes and prices. Review each task separately.

- [x] 004 — Implemented the visual foundation and reconciled [design.md](design.md). Verified token generation and consistency, three contrast tests, lint, typecheck and formatting. Inspected the [Next.js specimen](references/design-system/) in Chrome from 320 to 1920 px, including focus, selection, disabled and invalid states, reduced motion and narrow reflow with 200% text size.
- [x] 004B — Token consistency, lint, type generation, TypeScript, formatting, three contrast tests and Git whitespace checks passed. Only `/` appears in the generated application routes. Verified the existing specimen PNGs at 1440, 390 and 320 px.
- [x] 004B production build — Passed before asset preparation with 6.9 GiB free.
- [x] 004 creative approval — Confirmed by the developer in Prompt 005.
- [x] 005 — Prepared the demo identity, favicon, two approach crops, optional arrivals image and three separate vehicle illustrations. See the [asset review](references/asset-review/index.html), [desktop](references/asset-review/assets-1440.png), [mobile](references/asset-review/assets-390.png) and [manifest](references/asset-review/manifest.md). Verified seven Chrome widths, file integrity, token consistency, lint, typecheck, formatting, three tests, final build and whitespace. The production server returned all ten files byte-for-byte and excluded the review routes.
- [x] 005 review — Reviewed before Prompt 006. Operator identity, imagery, visible manufacturer details and usage rights still require confirmation before public release.
- [x] 006 — Implemented the header, skip link, editorial hero and read-only sample journey. Inspected the Next.js production page in Chrome at 320, 390, 768, 1024, 1440 and 1920 px. Verified keyboard focus, 200% text, single-crop requests and the image failure fallback. Token consistency, lint, typecheck, formatting, three contrast tests, build and whitespace passed. Review the [phone](references/homepage-review/006/homepage-390.png), [tablet](references/homepage-review/006/homepage-768.png) and [desktop](references/homepage-review/006/homepage-1440.png) captures before Prompt 007.
- [x] 007 — Implemented the sample journey form, example route switch and London pickup validation. Editing any field clears the validated snapshot. Verified keyboard flow, first-error focus, correction, value preservation, clock changes and device time zones in Chrome. Inspected 320, 390, 768, 1024, 1440 and 1920 px layouts and checked reflow at 200% text size. Token consistency, lint, typecheck, formatting, 50 tests (47 journey and 3 contrast), static production build and whitespace passed. Review the [desktop](references/homepage-review/007/homepage-1440.png), [tablet](references/homepage-review/007/homepage-768.png), [phone](references/homepage-review/007/homepage-390.png), [errors](references/homepage-review/007/validation-errors-390.png) and [validation acknowledgement](references/homepage-review/007/validated-390.png) before Prompt 008.
- [x] 008 — Implemented directional demo fares, independent capacity checks, single selection and the sample summary. All 83 Vitest tests and 7 Playwright tests passed, including clearing every result on edits, keyboard selection and narrow reflow. Verified token consistency, lint, typecheck, formatting, production build and whitespace. Reviewed Chrome at 320, 390, 768, 1024, 1440 and 1920 px with reflow checks at 200% text size. See the [fleet](references/homepage-review/008/initial-1440.png), [desktop comparison](references/homepage-review/008/comparison-1440.png), [desktop selection](references/homepage-review/008/selected-1440.png), [mobile comparison](references/homepage-review/008/comparison-390.png), [mobile selection](references/homepage-review/008/selected-390.png), [unsupported direction](references/homepage-review/008/unsupported-390.png) and [no fit](references/homepage-review/008/no-fit-390.png).
- [x] 009 — Completed homepage navigation, the three journey steps, arrivals photography, local WhatsApp, telephone and email disclosures, comparison fallback links and the footer. Verified keyboard navigation, retained values and selection, and no contact submission. Reviewed Chrome at 320, 390, 768, 1024, 1440 and 1920 px and checked 200% text reflow. Token consistency, lint, typecheck, formatting, 83 unit tests, production build, 12 Playwright tests and whitespace checks passed. Review the [desktop](references/homepage-review/009/homepage-1440.png), [tablet](references/homepage-review/009/homepage-768.png), [phone](references/homepage-review/009/homepage-390.png), [contact disclosure](references/homepage-review/009/contact-390.png) and [unsupported route](references/homepage-review/009/unsupported-390.png) before Prompt 010.
- [x] 010 — Implemented scoped GSAP entrances, one-shot scroll sequences and interruptible CSS feedback. Verified submission during motion, editing, rapid comparisons, focus, anchor jumps, resizing, runtime preference changes, development remount cleanup and marketing content without JavaScript. Reviewed production Chrome at 320, 390, 768, 1024, 1440 and 1920 px with narrow reflow checks at 200% text size. Token consistency, lint, typecheck, formatting, 83 unit tests, production build, 18 Playwright tests and whitespace checks passed. Review the [frames and performance measurements](references/homepage-review/010/README.md) before Prompt 011. The opening costs additional main thread time and 49,970 compressed JS bytes.
- [x] 011 — Completed the local M1 audit and [review package](references/homepage-review/011/README.md). Verified the frozen install, token consistency, lint, typecheck, formatting, 83 unit tests, build, 22 Chrome tests and whitespace. Checked ten widths and 200% text enlargement, forced colours, keyboard, axe, reduced motion, Firefox and WebKitGTK smoke scenarios. Mobile Lighthouse performance reached 88 with 2.94 s LCP and 301 ms blocking. See the report for the isolated throttled timeout.
- [x] 014 — Reproduced skipped openings and offscreen reveals. Removed elapsed-time seeking, kept the server layout visible and introduced cars and steps individually. Verified real-time development and production playback, the production build, token consistency, lint, typecheck, formatting, 83 unit tests and 24 Chrome tests. The [motion review](references/homepage-review/014/README.md) includes continuous recordings and performance trade-offs. Creative approval remains pending.
- [ ] External review — Confirm presenting device, Safari and screen-reader behaviour, hosting approval, image usage and private access before sharing a URL. No deployment or M2 work approved.

**Meaningful checks:** eligible/ineligible classes, fixture directionality, unsupported route, all classes too small, empty/fractional counts, Pakistan midnight and calendar rollover, changed inputs clearing results, and sample selection. Do not invent artificial loading delays to make local fixture access seem remote.

**Exit:** a visitor can compare the first route, change the party to four passengers/three bags, understand why the people carrier fits, and try the second route. Provide captures and the exact verification results. This satisfies the immediate design demonstration; broader production planning remains available.

## M2 — Persist one request end to end

**Deliverable:** guest request → stored record → staff view → guest acknowledgement in a sandbox.

1. Add schema migrations, server validation and the pricing service. Publish explicit sandbox tariffs; keep demo fixtures isolated.
2. Implement canonical location/zone selection, quote snapshots/expiry and passenger details/review. Add the unsupported-route enquiry and manager manual-offer path.
3. Create idempotent requests, booking revisions, audit facts and an outbox entry in one transaction. Implement the acknowledgement projection and scoped guest access.
4. Add invite-only staff authentication and roles. Enforce server checks before building privileged actions. Add request list/detail and search/pagination.
5. Run the notification worker using test delivery; simulate a mail failure and recover it through the outbox.

**Exit:** reloading after submission shows the same request; a double click/retry cannot create duplicates; a mail outage leaves the request available to staff; a different guest cannot retrieve it. No online payment is collected before acceptance.

## M3 — Operate a journey reliably

**Deliverable:** staff can confirm, schedule, amend and close a one-way transfer.

1. Add true sandbox driver/vehicle resources and blackouts. Build conflict constraints and the acceptance transaction before exposing the Confirm action.
2. Implement reviewed occupied intervals and assignment; add manual confirmation/decline, audit history and notification jobs. Confirming creates the cash/online obligation separately.
3. Implement the day schedule as a clear list, assisted phone/WhatsApp/email entry, driver-detail release and internal notes.
4. Add manager tariff draft/validation/preview/publication. Verify old submitted/accepted prices remain unchanged.
5. Add pending amendment/cancellation requests, passenger agreement to revised offers, atomic reservation replacement, completion and no-show records. Add cash collection and auditable correction.
6. Add the operational exception queue and reconciliation actions needed before real staff depend on the application.

**Exit:** two concurrent requests cannot take the same driver or vehicle over overlapping occupied intervals; a conflict rolls back the entire confirmation. A failed amendment leaves the existing confirmed trip intact. Assisted entries use the same rules. Cancellation releases reservations while keeping financial history.

**Business gate:** actual roster/outsourcing model, territory, tariffs, intervals, response handling and confirmation-before-payment rule must be approved before an operational pilot with real passengers. Named-resource assumptions must match how the business works.

## M4 — Money and requested payment methods

**Deliverable:** verified online payment plus cash tracking, with recoverable errors.

1. Verify the operator's merchant entity/account and which requested methods can be enabled. Keep a record of tested cards, PayPal and wallet eligibility; do not assume a second integration.
2. Implement versioned obligations, charge adjustments, approved collection instructions, local attempts, one-active-attempt protection and stable provider idempotency. Create checkout only from a current payable instruction and server balance; collection may continue after operational completion without changing journey state.
3. Implement raw-body signed webhooks, durable event deduplication, transaction identity checks and canonical-state reconciliation. Handle provider timeouts and unordered events.
4. Build processing/failure/paid states and receipts. Keep ride commitment independent of payment. Add staff collection reminders without automatic unpaid cancellation.
5. Implement manager-authorized refunds, partial refunds, waived charges, approved cancellation/no-show fee instructions, correction flows and overpayment/late-payment exceptions. Test cancellation and price amendments while checkout/payment is in progress.

**Exit:** complete one cash and one online journey; run the meaningful payment failure matrix; demonstrate no duplicate ride or charge during retries. Requested methods are either verified or recorded as an explicit unresolved client decision. Use only test accounts/transactions for this milestone unless live testing is separately authorized.

## M5 — Launch and handover

**Deliverable:** the agreed operator service, with verified content and support ownership.

1. Resolve the launch-blocking decision register. Replace Hailway branding, sample prices, sample capacities, contacts and unapproved policies. Complete privacy and booking terms appropriate to the operator's actual regime.
2. Confirm resource roster, booking response responsibility, driver-detail delivery process and assisted channel procedure. Train staff with realistic scenarios.
3. Review the required public policy/contact/coverage content. Do not generate dozens of airport/route SEO pages before genuine coverage and demand are established.
4. Configure operator-owned domain, mail authentication, production merchant settings, secrets, database, worker schedule and alerts. Validate ongoing hosting/provider costs with the owner.
5. Run focused accessibility/mobile/performance checks, private-cache and authorization checks, critical end-to-end flows, webhook reconciliation and a backup restore into isolation.
6. Record release commit, migration versions, environment settings, verified capabilities, rollback/forward-fix procedure, operational contacts and unresolved nonblocking issues.
7. Obtain the owner's approval of the concrete working release and operating policies before switching on real bookings and charges. Deploy according to the user's existing authorization; do not re-ask for actions already approved.

**Exit:** every release gate in validation is satisfied, the actual service can be operated without the developer interpreting ambiguous screens, and an accountable person owns each failure queue.

## Later backlog — choose by evidence

| Candidate | Trigger for considering it |
|---|---|
| Return trips and extra stops | Repeated real enquiries; operator supplies independent leg/stop pricing and cancellation rules |
| Address autocomplete / routing | Measured address friction or scheduling workload justifies provider costs and data flow |
| Automated flight monitoring | Owner approves delay/waiting policies and a reliable data source |
| WhatsApp/SMS notifications and ingestion | Real communication volume and approved accounts/workflows justify integration |
| Customer/corporate accounts | Repeat bookings or account billing create a demonstrated need |
| Driver portal/live tracking | Driver operations justify permissions, device/location handling and support |
| Automatic acceptance/dispatch | Complete, accurate resource availability and tested hold/commit logic exist |
| AI assistance | A specific human-reviewed task has measurable value; pricing/payment decisions stay deterministic |

## Working cadence for Codex

Implement one vertical slice, verify its high-risk behavior and report the result before starting the next slice. Report changed files, visible behavior, checks actually run, known limitations and the next task. Update task status with evidence; never mark the entire milestone done from a screenshot or a successful build alone. Keep the scope small enough that the developer can review the code and explain its important decisions.

## Prompt 015 — Customer demonstration

- [x] A — Verified the M1 tag and existing development motion at 390 and 1440 px. Added shared layout, in-memory session and typed fictional contact configuration. No change to the fare fixture.
- [x] B — Generated a matched three-vehicle set, aligned and exported individual WebPs, checked the warm-white comparison and recorded provenance. Terminal photographs retained.
- [x] C — Added shared navigation, native mobile dialog, footer and distinct Fleet, Services and About layouts. Connected homepage service navigation. Browser review follows in G.
- [x] D — Connected the shared draft and comparison to /book and /book/review, with local completion, editing, selection changes and missing-session recovery. Validation and eligibility are shared with the homepage.
- [x] E — Shared native contact previews and the FAQ use fictional details only. Added Contact links for unsupported and no-fit journeys. FAQ payment options are proposed.
- [x] F — Shared motion tokens and scoped GSAP media contexts now drive editorial entries, fleet subjects and booking progress. Added native dialog animation and reduced-motion styles. First development walkthrough reached completion. Final checks and adjustments follow in G.
- [x] G — Built all eight public routes. Token check, lint, types, formatting, 83 unit tests, 31 Chrome browser tests and Git whitespace check passed. Verified ordinary GSAP playback in development and production, both review paths, reduced motion, eight viewport widths, 200% forced-colour reflow, nine served assets and Firefox and WebKitGTK smoke journeys. See [screens, recordings, measurements and limitations](references/homepage-review/015/README.md). Physical devices, Safari, assistive technology, creative review, asset clearance and deployment approval remain open.

## Prompt 016 — Integrated acceptance

- [x] Reproduced and blocked completion at or after pickup. Preserved the editable draft, cleared the vehicle and comparison, focused recovery and tested resubmission.
- [x] Reduced comparison photograph transfers at phone dimensions. Verified decoded resolution, original asset integrity and earlier form readiness across repeated throttled runs.
- [x] Verified the production build, eight routes, keyboard interaction, motion, enlarged forced-colour layouts and [final review evidence](references/homepage-review/016/README.md). Token, lint, type, formatting, 83 unit tests, 33 Chrome tests and Git whitespace checks passed. Firefox and WebKitGTK smoke journeys passed.
- [x] Prepared the [checkpoint commands](references/homepage-review/016/release.md), rehearsal sequence and protected-preview checklist. The M1 tag is unchanged.
- [ ] External review, physical devices, Safari and screen readers, approval to commit, operator and asset clearance, private hosting approval and hosted checks. Slow-phone performance remains below target. No deployment or operational work has begun.

## Prompt 015B — Islamabad demonstration

- [x] Localised all eight routes, updated the two directional fares and retained seat and luggage limits. Replaced the former market’s time utilities with service-zone validation and seven-day calendar defaults.
- [x] Prepared the yellow taxi, graphite executive and white passenger van, plus four illustrative airport scenes. Verified responsive comparisons after fixing stale optimiser URLs and contact contrast.
- [x] Added labelled developer WhatsApp links and kept the example email local. Verified the greeting through interception without sending a message.
- [x] Passed token, lint, type, formatting, unit (89), production build, Chrome browser (36) and whitespace checks. Recorded [screens, motion and verification](references/homepage-review/015B/README.md).
- [ ] Obtain creative review before the next acceptance pass. Deployment and operator-dependent functionality require separate approval.

## Prompt 016 — Islamabad acceptance

- [x] Confirmed the original M1 commit and tag. Reproduced a partial obstruction of the fleet action at 768 px. Changed the tablet contact placement and added an edge hit test that failed on the previous build and passed after correction.
- [x] Verified eight production routes, six route and class combinations through restart, both reverse journeys, playback, intercepted WhatsApp requests and responsive layouts. Passed 89 unit tests and 37 Chrome browser tests. See [review evidence](references/homepage-review/016/islamabad/README.md).
- [x] Prepared the [local release proposal and protected hosting checklist](references/homepage-review/016/islamabad/release.md).
- [ ] Obtain authorisation for a checkpoint and separately for any hosted preview. Verify devices and assistive technology with a reviewer. No operational work authorised.
