# Hailway — architecture and contracts

Version 2 · Proposed baseline · Read [spec.md](spec.md) for product semantics

## 1. Recommended shape

Use one Next.js/TypeScript application containing the public website, staff workspace and server endpoints, backed by PostgreSQL. Keep business rules in server-only modules so they can be tested and later moved without rewriting pages. This fits the proposed workload and the developer's existing Next.js skills; it is a recommendation, not a fact about an unseen repository.

| Layer | Selected baseline | Reason / boundary |
|---|---|---|
| Web and server | Next.js App Router, TypeScript, Node.js runtime for domain routes | Shared application, server-rendered public content, server-only integrations |
| Styling | Tailwind CSS plus project tokens | Consistent authored components, not template-wide visual conventions |
| Forms and validation | React Hook Form where useful; Zod schemas on the server | Accessible stateful booking forms; client checks are convenience only |
| Motion | GSAP and `@gsap/react` | Scoped public-site motion; application state owns prices and decisions |
| Persistence | PostgreSQL; Drizzle ORM and explicit SQL migrations | Transactions, constraints, auditable data; SQL for reservation exclusions |
| Staff authentication | Better Auth, invite-only credential sign-in with verified email and TOTP | Server-managed sessions, tested library primitives; no public staff signup |
| Online payment | Stripe-hosted Checkout, subject to merchant eligibility | Keep sensitive card entry with the provider; assess eligible PayPal/wallets |
| Email | Resend adapter, operator-owned domain; replaceable provider interface | Transactional templates, delivery tracking and retries |
| Jobs | PostgreSQL outbox plus a bounded scheduled worker | Durable retry work without a separate message broker initially |
| Development | pnpm, ESLint, Prettier; local Postgres if needed | Preserve established developer workflow |
| Verification | Vitest for domain behavior; Playwright for critical journeys | Focus on money, reservations, states and usability |
| Hosting | Vercel application plus managed PostgreSQL; worker deployment chosen with actual delivery frequency | Validate commercial plan, cron frequency, connection limits, backups and region before launch |

Pin mutually compatible stable versions when Codex inspects the real repository. Do not replace an established equivalent solely to match this table. Record material changes in the decision register. There is no present requirement for a separate Express/NestJS deployment, Redis/BullMQ, vector database, AI framework or microservices.

Next.js provides HTTP handlers but does not make work durable after a response or remove the need for authorization. A worker must actually run and be monitored. If the chosen host cannot process the outbox at the agreed frequency, use a small continuous worker or managed job runner; do not pretend a post-response callback is a job queue. Sources: [sources.md](sources.md).

## 2. Module boundaries

| Module | Owns |
|---|---|
| `features/journey` | Input validation, Pakistan time interpretation, endpoints, passenger and bag counts |
| `features/pricing` | Tariff lookup, immutable quote creation, manual offers, eligibility |
| `features/bookings` | Requests, transitions, revisions, changes/cancellation and staff actions |
| `features/scheduling` | Driver/vehicle roster, busy intervals, blackouts, atomic reservations |
| `features/payments` | Obligations, attempts, ledger, provider events, refunds and reconciliation |
| `features/notifications` | Template data, outbox jobs, delivery retry and staff failure visibility |
| `features/staff` | Roles, permitted actions, secure application screens |
| `lib/integrations` | Email, payment and optional address adapters |
| `lib/db`, `lib/auth`, `lib/config` | Infrastructure and validated private configuration |

The static demo initialises its pickup date after hydration using Islamabad calendar days. `validateJourney(input, now)` uses native Temporal when present and dynamically imports `@js-temporal/polyfill` otherwise to reject skipped and repeated local times and resolve a future instant. The root layout wraps server-rendered content with [BookingProvider](src/features/booking/session.tsx). Both entry points share one in-memory draft. Only the submitted state holds a validated journey and optional class ID. Editing discards both in the same state update. Review derives the suitable option and its fare from that snapshot. At completion, compare the immutable Pakistan pickup instant with the current browser clock. If pickup is no longer in the future, discard the comparison, focus recovery and keep the draft. A successful completion clears the draft and comparison. The eventual server must independently revalidate all time and quote limits. Refresh starts a fresh session. No personal data, storage, query string or server handoff is involved.

BookingSteps uses browser history and a subscribed fragment to switch between entry and choice. `#choose` requires a current submission. Browser Back and Forward can restore a step without putting trip data in history. Native fragment entries are synchronised with the router to preserve Back across pages. Dedicated IDs avoid collisions with retained homepage controls. Review renders recovery when the selection is absent.

Shared header and footer surround all routes. Marketing pages pass server content through the scoped PageMotion client boundary. Breakpoint and motion preference changes revert the context. Step changes rebuild it, and cleanup also disconnects row observers. Shared motion helpers register GSAP, while homepage choreography remains in its own route. Native dialog and disclosure controls handle the menu, email and FAQs. The shared WhatsApp anchor has an explicit external destination, no referrer and no access to booking state. It opens only on activation.

[Regional configuration](src/lib/demo.ts) owns the city, country, locale, time label, service timezone, currency and demo contacts. Airport naming comes from the location fixture. Schema 3 checks currency, minor unit and timezone against these settings. Store pricesMinor in integer paisa and format PKR at the display boundary. Static vehicle imports give the image optimiser distinct source URLs as photography changes.

For M1, `features/pricing` checks the local fixture on module load. Configuration defects throw `InvalidFareFixture`. The pure `compareFares` function returns priced options, a supported route with no fit, or an unsupported direction. These client-side results are illustrative. M2 must validate inputs against the server clock and resolve authoritative prices and eligibility on the server.

The server page passes its sections as children to [HomeMotion](src/features/home/home-motion.tsx). A scoped `useGSAP` context owns the opening and one-shot reveals. The opening runs from the visible server layout at hydration. Paint timing can be reported late, so it never controls the playhead or triggers a new mask over readable content. Deep links to later sections and restored scroll positions bypass the opening.

One IntersectionObserver tracks each fleet photo, numbered step, service title and arrivals image. Reflow follows the browser's own layout. Each subject runs once as it enters view. Only siblings crossing together stagger. This keeps the last car from completing its entrance below the viewport. No pinning or continuous scroll tracking is needed. Callbacks register timelines with the active `gsap.matchMedia` context so changes to breakpoints and motion preferences revert them. Cleanup disconnects observation and drops pending callbacks.

The controller reads timing, travel and breakpoint values from [tokens](data/tokens.json) and converts the CSS Bézier control points for CustomEase. No hidden initial CSS is required. React focuses committed comparisons in a layout effect. Short CSS feedback belongs to the rendered nodes so removing stale results cancels their feedback without an exit queue.

Route handlers parse input, authenticate, invoke one service operation and serialize a response. They do not duplicate pricing or transition rules. Server components call server services directly rather than making an unnecessary HTTP request back to their own application. Public browsing data can be cached; quotes, personal records, staff responses and guest sessions require explicit private/no-store handling.

## 3. Data model

All IDs are opaque UUIDs unless the auth provider requires another format. References displayed to humans are nonsecret lookup labels. Use UTC timestamps for instants and retain original Islamabad local input where meaning depends on it. Currency is `PKR`; monetary fields store integer paisa with validated safe ranges. Financial corrections add records instead of deleting evidence.

| Entity | Essential fields and integrity |
|---|---|
| `Location` / `FareZone` | Canonical ID, type, label, terminal or normalized approved postcode zone, enabled flag; free address text alone cannot select a tariff |
| `VehicleClass` | Name, passenger limit, standard-bag limit/definition, display order, enabled flag |
| `TariffVersion` | Draft/published/retired, version, author, published timestamp, policy version; published content immutable |
| `FareRule` | Tariff version, origin, destination, vehicle class, paisa, effective pickup interval, explicit inclusion line items; overlapping active matches rejected |
| `Quote` / `QuoteOption` | Canonical journey, fingerprint, server expiry, source `tariff` or `manual`, amounts and policy snapshots, eligible class options; immutable |
| `QuoteEnquiry` | Unsupported/special journey, contact, reason, staff review state; no fictitious total; manager offer becomes a `Quote` |
| `Booking` | Unique reference, current revision, state, source, booker/traveller contact, payment preference, optimistic version, timestamps |
| `BookingRevision` | Immutable trip, quote/price/policy snapshots, accepted agreement evidence, local/UTC timing, full addresses; historical revisions retained |
| `ChangeRequest` | Booking, kind `amend` or `cancel`, requested details, proposed revision, policy effects, agreement evidence, pending/applied/rejected state |
| `Resource` | Kind `vehicle` or `driver`, enabled status; vehicle class/registration and actual passenger/bag limits, or driver identity/licence fields; actual vehicle capacities must satisfy advertised class minimums; sensitive fields private |
| `Assignment` | Booking revision, chosen driver/vehicle, reviewed busy interval, rationale, passenger-details release timestamp |
| `ResourceReservation` | Resource, booking revision or blackout reason, start/end, active flag; no active overlaps per resource |
| `PaymentObligation` | Booking, accepted booking revision, version, base charge, currency, method preference, projected state, collection pause and optional due date; absent until acceptance |
| `ChargeAdjustment` | Obligation/version, signed paisa adjustment, policy, actor, reason, accepted revision/agreement evidence; immutable; resulting charge cannot be negative |
| `CollectionInstruction` | Obligation version, booking revision, positive amount/context, authorized/invalidated state, manager authorization where required; cancellation/no-show fees require a new instruction |
| `PaymentAttempt` | Obligation + instruction/version, local attempt ID, provider object IDs, requested amount, status, idempotency key; one unresolved attempt per obligation |
| `PaymentTransaction` | Append-only received/refunded/corrected cash or provider amounts, external unique identity, actor/time, related attempt; immutable financial facts |
| `RefundAttempt` | Original transaction, amount, reason, requested/processing/succeeded/failed/unknown, unique provider refund identity |
| `ProviderEvent` | Provider + unique event ID, verified timestamp, processing state, minimized payload/reference, failure count |
| `NotificationOutbox` | Unique business event + recipient + template version, pending/leased/sent/failed, next attempt, attempt count, lease expiry, sanitized error |
| `AuditEvent` | Actor, action, entity/version, time, reason and redacted before/after; append-only for staff actions |
| `GuestGrant` | Hashed high-entropy token, target kind/ID (booking or enquiry/offer), scope, expiry, consumed/revoked state; raw tokens never persisted in logs |
| `GuestSession` | Hashed opaque cookie token, one target/scope, expiry and revocation; created for a submitting browser or by a valid grant exchange |
| `IdempotencyRecord` | Actor/session scope + operation + key, request hash, result identity, response state; same key/different request rejected |

The auth library owns its required user/session/verification/2FA tables. Domain roles are explicit (`manager`, `dispatcher`) and allowlisted; an authenticated user is not automatically staff. The first manager is provisioned by a controlled setup command, with no seeded password in Git.

### Reservation invariant

Every confirmed active trip has both a driver and vehicle reservation for the reviewed occupied interval. Blackout/maintenance/absence periods use the same resource reservation mechanism. A half-open interval `[start,end)` permits adjacency after all required buffers have already been included. Enforce non-null timestamps, `start < end`, inclusion of pickup, nonnegative preparation/wait/turnaround, positive journey duration and coverage of the approved components. Record reviewed overrides; never allow an empty interval to bypass conflicts.

Implement a PostgreSQL exclusion constraint using a `tstzrange` and `btree_gist`, or an equivalently proven serializable locking design if the chosen host lacks the required extension. Migration review and concurrency tests must prove enforcement on both resources. The application must not claim automatic route feasibility: traffic, airport waiting and repositioning require dispatcher review in this baseline.

In one database transaction: lock the booking/version; validate the proposed state and resources; insert both reservations; create the assignment; move to `CONFIRMED`; create the payment obligation; append the audit event and outbox jobs. A conflict with either resource rolls back everything. Reassign/amend by replacing both reservations and the revision in one transaction, preserving the old agreement if the replacement fails.

## 4. API conventions

Use JSON, server Zod validation, structured error codes, a correlation ID and explicit permission checks. Side-effecting customer/staff mutations require an idempotency key; staff revision-changing operations also supply `expectedVersion`. Cookie-authenticated mutations require origin/CSRF protections. Browser field values never establish totals, roles, resource availability or payment success.

Error shape:

```json
{"error":{"code":"QUOTE_EXPIRED","message":"Your fare has expired. Compare again.","fieldErrors":{},"retryable":false},"requestId":"opaque-correlation-id"}
```

Use `422` for field validation, `401/403` for auth, `404` for absent/inaccessible records without revealing ownership, `409` for stale versions/conflicts/quote expiry, `429` for throttling and `503` for a temporary dependency outage. Unsupported routes and no fitting class are valid quote outcomes, returned as `200` with an explicit result kind. Do not conflate configuration faults with a customer error.

### Public and guest endpoints

| Method / endpoint | Input / output | Boundary |
|---|---|---|
| `GET /api/locations?q=` | Enabled canonical locations/zones | Throttled; no general user search |
| `POST /api/quotes` | Journey input → `priced`, `unsupported`, or `no_fit`; priced result has quote ID, expiry and options | Server resolves prices; no PII required |
| `POST /api/quote-enquiries` | Journey + contact → enquiry reference and scoped creator session | Idempotent, throttled, no fare promise |
| `POST /api/bookings` | Quote ID, option ID, matching journey fingerprint, full addresses, contact, payment preference, policy consent → reference, `REQUESTED` and scoped creator session cookie | Same logical submission returns same booking within its browser/actor scope; never creates checkout here |
| `POST /api/guest/exchange` | One-use grant → scoped secure cookie session | No PII returned before valid exchange; token removed from browser location |
| `GET /api/guest/booking` | Session → allowed booking projection | Exactly one booking; no staff notes or unrestricted traveller access |
| `POST /api/guest/change-requests` | Proposed amendment or cancellation → pending request | Does not mutate confirmed trip or release reservations |
| `GET /api/guest/offer` / `POST .../accept` / `POST .../decline` | Scoped enquiry session → active offer review and decision | Verify current offer/expiry; one enquiry-to-booking conversion; accepting creates `REQUESTED` and a booking-scoped session |
| `POST /api/guest/checkout` | Current authorized collection instruction + preference → existing/new hosted session URL | Positive authoritative balance, current obligation version, no hold/unresolved attempt; never changes journey state |
| `POST /api/guest/resend-access` | Reference + email → generic acknowledgement | Rate limited; never confirms that a booking/email pair exists |

Journey input includes `originId`, `destinationId`, `pickupLocalDate`, `pickupLocalTime`, `timeZone`, optional explicit offset for an overlap, `passengers`, `bags`. The server fixes the service zone to `Asia/Karachi` and verifies the offset. Quote results include `availableUntil`, `currency`, `priceMinor`, `capacity`, `eligible`, `ineligibilityReasons`, `inclusions` and `confirmationMode: "operator"`. No quote result may claim a reserved vehicle.

### Staff and integration endpoints

| Method / endpoint | Purpose | Role |
|---|---|---|
| `GET /api/staff/bookings` / `GET .../:id` | Filtered list/detail with paginated minimum needed data | Dispatcher/manager |
| `POST /api/staff/bookings` | Assisted request entry through the same services | Dispatcher/manager |
| `GET /api/staff/enquiries` / `GET .../:id` | Queue/detail within Requests workspace | Dispatcher/manager |
| `POST /api/staff/enquiries/:id/offers` | Immutable manual quote with reason, policy and expiry; invalidates prior offer | Manager |
| `POST .../:id/confirm` | Expected version, named resources, busy interval, reviewed checklist → atomic confirmation | Dispatcher/manager |
| `POST .../:id/decline` | Reason → decline | Dispatcher/manager |
| `POST .../:id/reassign` | Replace named assignment with conflict checks | Dispatcher/manager |
| `POST .../:id/release-driver-details` | Approved passenger fields → delivery task and release marker | Dispatcher/manager |
| `POST .../:id/apply-change` | Accepted proposed revision and agreement evidence → atomic amendment | Dispatcher/manager; manager for manual fare override |
| `POST .../:id/cancel` | Approved policy impact and reason → cancellation/reservation release | Dispatcher/manager; manager for refunds/fee override |
| `POST .../:id/complete` / `.../no-show` | Operational closure with reason where required | Dispatcher/manager |
| `POST .../:id/cash-payments` | Actual collected amount + evidence → cash ledger fact | Dispatcher/manager |
| `POST .../:id/authorize-collection` | Approved versioned charge/context → current collection instruction | Manager for cancellation/no-show fees and overrides; normal confirmation creates its own instruction |
| `POST /api/staff/refunds` | Original payment, paisa and reason → refund attempt | Manager |
| `POST /api/staff/tariffs/drafts` / `.../:id/publish` | Draft, validate, preview and atomically publish rates | Manager |
| `GET/POST /api/staff/resources` / `.../blackouts` | Manage true roster and unavailable intervals | Manager; dispatcher can record approved unavailability |
| `POST /api/webhooks/stripe` | Raw signed provider payload → durable event ingestion | Provider signature, not staff auth |
| `POST /api/internal/jobs` | Bounded claim/process batch | Worker authentication; not a public cron shortcut |

Contract examples are illustrative endpoint naming, not implemented routes. Codex may use server actions for staff forms if they invoke the same validated service and preserve equivalent auth/idempotency semantics.

## 5. Payment consistency

**Balance:** current charge is the base amount plus approved charge adjustments; net received is successful collections minus successful refunds. Outstanding is the positive difference, and an excess creates refund/reconciliation work. Display these amounts independently of the projected state. `NOT_DUE` represents zero charge/no money received; it must not masquerade as `PAID`. Due balances take precedence over an old paid/refunded label, and unresolved operations take precedence over a final projection.

**Create:** under a booking/obligation lock, verify a positive balance, current authorized collection instruction, current obligation version and no collection/reconciliation hold. The service state need not still be `CONFIRMED`: completed work and newly approved cancellation/no-show fees can remain payable. Requested/declined trips are not payable. Create or retrieve a local attempt, then commit before the provider call. Use a stable provider idempotency key tied to that attempt. Store returned provider IDs. If the call times out, mark it uncertain and reconcile using the same key/known provider identity; do not create a fresh attempt to hide uncertainty.

**Receive:** verify the signature on the raw body. Durably insert a unique provider event. Process it transactionally or in the monitored worker. Validate provider account, mode, linked attempt, amount and currency. When ordering is uncertain, fetch canonical provider state. A checkout-completed event does not alone prove funds are received if the payment is still processing.

**Settle:** append the unique financial transaction and calculate the obligation projection from ledger facts and charge adjustments. Late failure cannot overwrite success. A payment retains its booking state. A successful payment against an invalidated or old-version collection instruction creates an exception and is reconciled against the current balance; it never confirms or reallocates a car. A valid new cancellation-fee instruction can settle without restoring service. A second payment or cash-versus-online race creates an overpayment exception with refund review.

**Amend:** preserve the old confirmed trip while obtaining agreement to the proposed revision. Pause collection; expire/reconcile open sessions and resolve processing/unknown attempts before applying a financial change. Then atomically replace the booking revision, resource reservations and charge adjustment; increment the obligation version and invalidate old instructions. Issue any new collection instruction afterward. A late event from the old version is still a financial fact and requires reconciliation, not rejection or silent acceptance of an outdated fare.

**Cancel/refund:** cancel future service in a database transaction, adjust the charge to the approved fee (including zero), invalidate old instructions and release resources; then expire provider sessions and issue approved refunds through durable jobs. Cancellation must not wait for an uncertain provider to release operational resources. Fee collection requires a new manager-authorized instruction. Financial success/failure is asynchronous. Recheck canonical provider state around races. Refund retries use the same refund identity; uncertain results stay pending/exception rather than issuing another refund. An online-payment deadline, if displayed, is a collection reminder in this baseline and never automatically cancels the service.

**No-show:** recording `NO_SHOW` pauses collection, invalidates the original service instruction and schedules expiry/reconciliation of open attempts. Keep all money already received. A manager applies the approved no-show charge adjustment and authorizes a new instruction for any positive balance; a reduction may require a refund.

Do not use long-lived card authorization as an assumed future charge mechanism. Authorization windows are limited and depend on provider/network rules. Saved cards, deposits and automatic/off-session post-trip card charging are outside the initial baseline. Customer-initiated hosted checkout for an approved outstanding balance after completion remains supported.

## 6. Notification outbox and guest security

Business updates and notification intents commit together. Workers lease eligible rows with concurrency-safe locking, send outside a long database transaction, record results, and retry with bounded backoff. Reclaim expired leases. Use provider idempotency where available. The delivery guarantee is at-least-once with deduplication, not an unsupported promise of exactly-once email delivery. A reconciliation view exposes pending age, attempts and actionable failures.

A successful web request/enquiry submission establishes a revocable server-recorded `GuestSession` for the creating browser; this survives email delivery failure. Scope idempotency to a secure pre-submission browser session or authenticated actor so another caller cannot recover a booking from its idempotency key alone. A receipt also includes a scoped recovery link. Use a high-entropy one-time token (at least 128 random bits), hash at rest, short exchange expiry, and a secure HttpOnly SameSite cookie. The landing page has `Referrer-Policy: no-referrer`, no third-party scripts, and removes the token before normal navigation. Expired links offer a generic rate-limited resend. Staff can revoke grants/sessions; logout revokes the current session. Staff-entered bookings with no email use an approved verified assisted channel and have no invented self-service email recovery. Exact retention/session periods are configurable and approved before launch; indefinite bearer links are excluded.

Origin checks and guest ownership checks apply to each mutation. Staff require invite-only sign-in, verified email and enforced completed TOTP before privileged access in live mode. Validate authorization in services/endpoints, not merely through a redirect or visible menu. Reauthentication protects refunds, role changes and sensitive exports. No public self-assignment of roles. Enforce recovery through the auth library and a documented manager process.

## 7. Configuration, delivery and operations

Commit an `.env.example` with names and purpose only: application mode/base URL, database connection, auth secret/trusted origins, mail API/sender, payment secret/webhook secret, worker secret, public approved operator configuration. Never use real values in examples. Public client variables contain no secrets. Separate demo, sandbox and live keys/databases/webhook destinations. Validate startup configuration and reject inconsistent mode/provider combinations.

CI runs locked dependency installation, format/lint/type checks, focused domain/integration tests and critical E2E flows. Database migrations are reviewed, run once per environment with a rollback/forward-fix plan, and kept separate from ordinary request startup. Use compatibility-preserving schema changes during deployment. Staff auth routes, private pages and management tokens must not appear in caches or analytics payloads.

Instrument durable request creation, decision latency, reservation conflicts, job age/failure, webhook lag, outstanding amounts and reconciliation exceptions. Log correlation IDs and non-sensitive entity IDs; redact names, phone/email, addresses, tokens and payment payloads. Alert on operational failures to the real responsible person. Agree data region, retention, backups and restore recovery objectives with the operator; verify a restore into isolation before live launch.

This specification has not established actual transaction volume, provider fees, hosting plan capacity or a production budget. Obtain those inputs and check the selected providers' current plans before committing ongoing costs. The app can be planned and demoed locally without signing up for every proposed service.
