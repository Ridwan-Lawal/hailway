# Validation, release gates, and recovery

## 1. Contract under test

This plan tests the proposed first production release, not merely a convincing demonstration. The default is manual operator acceptance. Accepting a request commits the ride immediately, changes its booking state to `CONFIRMED`, and reserves both a named vehicle and a named driver for a reviewed busy interval, including operational buffers. Cash may remain due until the journey, or the passenger may pay through hosted checkout after acceptance. Payment is **not** a prerequisite for service confirmation in this default. Payment failure or expiry does not automatically cancel the booking or release either resource. Obtain the operator’s approval of this commercial rule before enabling live bookings.

Canonical booking states are `REQUESTED`, `CONFIRMED`, `DECLINED`, `CANCELLED`, `COMPLETED`, and `NO_SHOW`. Track the assignment separately. Payment-obligation states are `CASH_DUE`, `ONLINE_DUE`, `PROCESSING`, `PAID`, `REFUND_PENDING`, `PARTIALLY_REFUNDED`, `REFUNDED`, `NOT_DUE`, and `EXCEPTION`; attempt failure belongs to the individual payment attempt. If an attempt fails and no other attempt succeeded or remains active, an online obligation returns to `ONLINE_DUE`. Requests awaiting operator acceptance have no payable obligation yet. A refund does not itself determine booking state. Zero charge after an unpaid waiver is `NOT_DUE`, not paid/refunded.

Release evidence should demonstrate these invariants across the application and database boundaries. Prefer a small set of realistic scenarios over implementation-shaped unit tests or a large collection of superficial assertions.

## 2. Acceptance and integration matrix

Use a deterministic clock and realistic, explicitly fictional fixtures. Maintain at least two vehicle classes, two drivers, an asymmetric route pair, a route with no price, and two competing requests. Run mutation and concurrency tests against PostgreSQL, not an in-memory substitute.

| Area and scenario | Required result | Evidence |
|---|---|---|
| Directional pricing | Airport-to-zone and zone-to-airport use their own published rules. A missing direction produces a manual-quote outcome. | Pricing integration test |
| Unknown or ambiguous route | No inferred price, guessed mileage fee, or successful PKR 0 quote. The passenger receives a useful fallback. | Integration and passenger E2E |
| Capacity filtering | Passenger and luggage requirements are both satisfied. A vehicle that cannot carry the submitted load cannot be selected or accepted. | Domain and API checks |
| Quote expiry or edited journey | Server rejects expired/mismatched quote identifiers and provides a repricing path; preserved input remains available. | Integration test |
| Fare integrity | Browser edits to amount, currency, vehicle class, or fare-rule version cannot alter the authoritative charge. Accepted fare and terms remain snapshotted. | API integration test |
| Pakistan time | Booking inputs use `Asia/Karachi`, independent of device/server timezone. Nonexistent local times are rejected; repeated times require explicit resolution. | Midnight, rollover and future boundaries |
| Duplicate submission | A repeated submission key returns the same request; using it with a different payload fails clearly. | Concurrent API test |
| Manual-channel entry | Staff enter phone, WhatsApp, and email journeys with their source recorded; the same validation, pricing, and reservation rules apply. | Staff E2E |
| Vehicle or driver conflict | Concurrent acceptance cannot allocate either named resource to overlapping busy intervals. Touching endpoints follow the documented half-open interval rule. | Parallel database test |
| Atomic assignment | If either resource conflicts, neither reservation nor the confirmation/outbox event commits. The request remains actionable. | Transaction rollback test |
| Invalid occupied interval / physical capacity | Empty, reversed or pickup-excluding intervals fail; required components and actual vehicle capacities cannot be bypassed. | API/database checks |
| Confirmed-journey changes | An edit request preserves the committed journey. After repricing, passenger agreement, and resource validation, the replacement commits atomically or the original survives intact. | Integration and staff E2E |
| Cancellation or decline | Only permitted actors can transition the booking. Cancellation releases committed resources transactionally and records an audit entry; refunds follow their own policy. | Integration test |
| Notification failure | Booking changes and an outbox item commit together. Provider failure cannot erase the booking; retry does not send a second confirmation after recorded delivery. | Fault-injection integration test |
| Creator access during email outage | Successful submission creates a scoped guest session; the submitting browser can still view the request. References/idempotency keys alone grant no access. | Passenger E2E |
| Manual-quote conversion | Secure current offer acceptance creates one ordinary request; expired/replaced offers and repeat acceptance cannot create a second booking. | Enquiry-to-request E2E |

For time handling, store the intended local datetime, IANA zone, resolved offset, and UTC instant. Check local midnight on both sides of a calendar boundary and summer and winter offsets of +05:00. Retain generic gap and overlap handling without assuming annual clock changes. See the [IANA timezone database](https://www.iana.org/time-zones) and [Temporal’s ambiguity explanation](https://tc39.es/proposal-temporal/docs/timezone.html).

## 3. Payment race and recovery matrix

Validate payments in the provider sandbox using the selected account and actual enabled methods. Every online obligation is tied to the accepted booking version, currency, and outstanding amount. A guest payment link must grant access only to that booking’s payment operation.

| Failure or race | Required behavior |
|---|---|
| Forged success URL | A redirect or client-reported success cannot mark an obligation `PAID`. Display an awaiting-verification state until trusted server evidence resolves it. |
| Duplicate webhook | Verify the signature; deduplicate provider event IDs and financial transaction identifiers. One capture creates one ledger entry and one resulting notification. |
| Delayed/out-of-order events | Reconcile provider state and existing ledger entries; an old failure cannot overwrite a successful payment. Do not rely on delivery order. |
| Two checkout requests | A database uniqueness rule and transactional ownership produce one active payment attempt/session for the obligation. Retries reuse the existing attempt. |
| Provider-create timeout | Keep the attempt unresolved with its idempotency key. Reconcile or retry the same provider operation before permitting a new session; never assume the timeout means creation failed. |
| Failed/expired attempt | Return to `ONLINE_DUE` only after establishing that no successful or still-active attempt remains. Preserve the `CONFIRMED` ride and its reservations. |
| Old payment after cancellation | Record the actual event against the invalidated instruction, leave the booking `CANCELLED`, and surface an `EXCEPTION` for reconciliation/refund. Never recreate a reservation. |
| Amendment during checkout | Pause/expire/reconcile the earlier attempt before applying a financial revision. Increment the obligation version. A late old-version event remains a financial fact and triggers reconciliation. |
| Unpaid cancellation, no fee | Apply an audited charge adjustment to zero. Show `NOT_DUE`; retain original history without inventing a payment/refund. |
| Approved cancellation/no-show fee | A manager authorizes a new versioned collection instruction. Collection affects the fee balance only and cannot restore service. |
| No-show during open checkout | Marking no-show pauses collection and invalidates the original instruction. Reconcile existing attempts/receipts before issuing the approved fee instruction. |
| Payment after completion | A current approved outstanding balance can be paid while the journey remains `COMPLETED`. A stale instruction cannot collect an obsolete amount. |
| Partial refund followed by fare increase | Charge adjustments and ledger facts produce the correct new balance; a historical refunded/paid label cannot hide money now due. |
| Amount/currency mismatch or overpayment | Preserve the evidence, prevent automatic fulfilment changes, and surface `EXCEPTION`. Resolve through the provider ledger and an audited staff action. |
| Refund timeout/duplicate refund request | Keep `REFUND_PENDING` until reconciled. Retry with the same refund idempotency key; do not initiate a second refund. |
| Staff records cash while online payment is unresolved | Block conflicting settlement or require reconciliation first. If both payments occurred externally, record both and escalate the excess. |

Stripe documents [raw-body signature verification, duplicate delivery, and unordered events](https://docs.stripe.com/webhooks), plus [idempotent API requests](https://docs.stripe.com/api/idempotent_requests). These provider features supplement application transactions and uniqueness constraints. Persist unresolved external operations and provide reconciliation; an in-process retry alone is insufficient.

## 4. Security and passenger experience

Protect staff routes and every staff mutation with server-side authentication and explicit roles. Test unauthenticated access, a lower-privilege role invoking an owner action, and attempts to retrieve another passenger’s booking. A visible booking reference is not a secret. Guest management/payment links require strong scoped tokens, bounded validity, and revocation where appropriate. Store token hashes and prevent tokens from leaking into analytics or ordinary application logs.

Validate inputs on the server, enforce allowed transitions, and apply CSRF protection or equivalent origin/session controls to browser mutations. Webhooks use provider-signature verification. Rate-limit public quote/request/token endpoints and test that throttling gives a recoverable message. Keep provider secrets and staff credentials server-only. Avoid logging addresses, passenger notes, full payment payloads, or sensitive query strings unnecessarily. Verify error monitoring redaction and backup access.

Passenger E2E coverage should follow one complete cash journey and one online-payment journey, including operator acceptance. Cover keyboard navigation, labelled fields, visible error summaries, retained input, focus after step changes, narrow mobile layouts, and recovery from address/provider failure. The booking form and fare results must remain usable with reduced motion enabled and without decorative animation completing. GSAP setup/cleanup must survive navigation and component remounts. Use [GSAP’s React guidance](https://gsap.com/resources/React/) and reduced-motion support when implementing these checks.

## 5. Demo and production gates

The demo gate requires a responsive homepage, useful sample fare comparisons, honest example labels, working navigation, visible validation, keyboard use, and reduced-motion behavior. It must not accept real money or imply a live reservation. A successful demonstration is not evidence that production operations are ready.

### M1 evidence, 13 December 2026

See the [audit, cross-browser matrix and device checklist](references/homepage-review/011/README.md) and [raw measurements](references/homepage-review/011/measurements.json). From a fresh production build run `pnpm test` and `pnpm test:e2e`. Verified 83 unit tests and 22 Chrome scenarios. The new checks exercise both Temporal implementations, past and invalid London journeys, recovery from clock changes, independent capacity failures, local-only interactions and forced-colour reflow. The lockfile installed unchanged in a separate clean directory. No dependency advisories were returned by `pnpm audit`.

The local demonstration is conditionally ready. Mobile performance remains below the preferred gate and one throttled readiness timeout did not reproduce. Neither a screen reader nor Apple Safari was verified. The [protected preview procedure](README.md#protected-vercel-preview-after-approval) requires explicit approval before upload and a signed-out denial check before sharing.

### Customer application evidence — Prompt 015

See the [route screenshots, real-time recordings and production measurements](references/homepage-review/015/README.md). Run the existing commands above on a fresh build. Playwright uses one worker to keep the local browser sessions within memory limits. The 31 Chrome tests include the original journeys, two real-playback regressions and seven multi-page cases. The 83 domain and contrast tests remain intact.

1. Visit each of the eight routes directly. Verify the heading, active navigation, noindex and nofollow. Open the mobile menu by keyboard, dismiss it with Escape, check focus and scroll restoration, navigate and use Back and Forward.
2. Compare the default trip from home. Select Executive, review it, change class, edit one field and go Back. Stale totals and completion must be unavailable. Reopening or refreshing review without a selection must offer a new journey.
3. From /book switch examples, enter four passengers and three bags, and compare. Only the people carrier fits. Check the fare against the fixture. Revisit steps using history, complete locally, read the disclosure and start again. Check the network for journey data, external requests and form submissions.
4. Intercept the WhatsApp destination in the browser before activation. Check the fixed greeting and the absence of automatic requests. Exercise the email preview and FAQ disclosures. Repeat with reduced motion and keyboard only. Check actual nonzero transforms on fresh, reloaded and slow visits with motion enabled. Verify cleanup after changing routes or motion preference.

The Chrome width sweep covered 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px. A second pass applied 200% root text size and forced colours at 320 and 768 px. Firefox and WebKitGTK each completed a local booking and FAQ smoke check. Repeat on physical iPhone Safari and Android Chrome, checking native date and time controls, pinch zoom, menu scroll restoration, VoiceOver or TalkBack focus and announcements, and touch selection. Automated and desktop browser checks alone cannot establish WCAG conformance.

### Production gate

The production gate requires the meaningful integration/E2E cases above to pass in a production-like environment, plus these reviewed records:

- Operator approval of confirmation/payment timing, service area, vehicle capacities, named-resource availability process, busy-interval buffers, fare tables, and cancellation/refund rules.
- Actual operator identity, contact details, approved public claims, privacy information, and customer-facing terms. Remove example fares, fabricated reviews, and placeholder contact channels.
- Merchant onboarding and enabled payment methods verified; sandbox/live separation, webhook secrets, payout ownership, and refund permissions checked.
- Staff accounts provisioned with the required roles; booking, payment-exception, and notification-failure views usable by the people operating the service.
- Monitoring and alerts tested for booking failures, webhook/reconciliation backlog, outbox failures, and resource conflicts. Assign an owner and response process for each.
- A backup restoration drill completed, with recorded recovery time and acceptable data-loss target; restored payment state reconciled with the provider before accepting new writes.
- Deployment migration, rollback, and maintenance procedures rehearsed. Protect reservations and the payment ledger during recovery.

## 6. Operational recovery and sign-off

Keep a short runbook for four practical incidents: notification outage, payment uncertainty, scheduling conflict, and database recovery. Each entry identifies the staff-visible symptom, responsible person, safe temporary behavior, reconciliation steps, and evidence required to close the incident. Do not solve a notification outage by deleting/recreating bookings or solve uncertain payment by asking the passenger to pay again immediately.

After restoration, reconcile external payments and replay only unprocessed durable work with idempotency protection. Check future confirmed reservations against the authoritative schedule before reopening bookings. Release sign-off records the deployed version, tested scenarios, known limitations, operator decisions, and recovery-drill result. Stop optional testing once these gates are satisfied; broaden tests only for a concrete unresolved risk.

### Integrated acceptance · Prompt 016

See the [historical captures and acceptance notes](references/homepage-review/016/README.md) and [release allowlist](references/homepage-review/016/release.md). The original 83 unit and 31 browser tests still pass. Two additional Chrome cases check decoded vehicle thumbnail resolution and transfer paths, and revalidate the pickup on completion. With a July pickup at 10:30 British Summer Time, an attempt at 09:30 UTC must fail. A later attempt against another expired selection must also fail. Check focus, cleared prices, preserved inputs including zero bags, a later valid pickup, a fresh choice and successful local completion.

For a protected preview, test signed-out denial of the optimised image endpoint as well as pages, direct assets and scripts. Device and assistive-technology review remain outstanding.

## Current demonstration market · Prompt 015B

The [Islamabad evidence](references/homepage-review/015B/README.md) supersedes earlier geography and contact expectations. Check the default seven-day offset at 18:59:59 and 19:00 UTC with device zones west and east of Pakistan. A 10:30 pickup expires at 05:30 UTC. Verify the seasonal offset stays +05:00. Compare each airport direction against the PKR fixture in display order. Reverse trips have no price. Four passengers with three bags can choose only the van.

Keep network interception active for WhatsApp tests. Require deliberate activation, the authorised developer destination, a static greeting only and no referrer. No contact details or journey fields should be submitted automatically. Keep the email illustrative. Local results include 89 unit tests and 36 Chrome browser tests plus narrower Firefox and WebKitGTK smoke checks. Physical devices, assistive technology and account ownership or delivery are outside this verification.

## Final Islamabad acceptance · Prompt 016

Use the [final review](references/homepage-review/016/islamabad/README.md) and [hosted checks](references/homepage-review/016/islamabad/release.md#hosted-acceptance). The earlier acceptance entry in this file refers to the previous market. The fare fixture remains unchanged from 015B.

At 768 px scroll the last fleet action to the bottom edge. Both ends must still hit Compare fares. Repeat at 390, 960 and 1440 px, then 1536 px with doubled text. Verify the WhatsApp action sits in normal flow on tablets and floats on wider editorial pages. Block outbound requests in automation. Verify the developer link contains just the static greeting.

All eight required engineering checks passed with 89 unit tests and 37 production Chrome tests. The Firefox and WebKitGTK checks cover the default fare, Executive review, completion and FAQ. Check real devices, assistive technology, protection and hosted performance separately.
