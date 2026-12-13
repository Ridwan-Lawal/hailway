# Hailway — product specification

Version 2 · 11 December 2026 · Proposed implementation baseline

Hailway is a working name for a single operator's Islamabad airport-transfer website and booking workspace. This document plans the whole product. M1 is a customer demonstration with local journey planning, comparison and review. Actual brand, exact coverage, fleet, tariffs, operating policies and production engagement remain to be agreed.

## 1. Evidence and product outcome

The supplied conversation confirms that the client wants a booking form, WhatsApp, phone and email; fixed fares determined by journey and vehicle; prices displayed after journey entry; cash, cards, PayPal, Apple Pay and Google Pay; and a creative homepage sample. The client reports no existing booking system. Their answer about displaying fares does not specify automatic acceptance or manual acceptance. Their phrase about fixed dates remains ambiguous.

The developer wants the full project planned here for Codex implementation, with expressive design and GSAP. Staff operations, a shared schedule, guest management and the operating workflow below are our recommendations. See [decisions.md](decisions.md) for provenance, unresolved business choices and launch gates. Research and its limits are in [sources.md](sources.md).

**Passenger outcome:** identify the service, enter a journey, compare whole-car fares and capacity, request a suitable vehicle, understand whether the operator has committed, and find pickup/payment/change information.

**Operator outcome:** see every recorded request and confirmed ride, establish fulfilment before acceptance, avoid conflicting recorded assignments, maintain agreed prices, record payments and resolve exceptions.

**Success measures:** in a usability review, a new visitor can complete the sample comparison without coaching and explain the difference between request received and ride confirmed. In production, record the funnel from valid quote to request to confirmation; review abandonment, request response time, failed notifications, payment exceptions and recorded assignment conflicts. Establish a baseline before setting conversion targets. A WhatsApp click is a contact action, never a confirmed booking metric.

## 2. Scope and modes

| Stage | Included | Completion boundary |
|---|---|---|
| M1 design preview | Responsive marketing pages, six journey inputs, illustrative directional fares, capacity comparison, local review, completion and GSAP | Prospect can judge the design on a phone; no real booking or charge |
| M2 booking foundation | Persistent server quotes, guest requests, acknowledgement, staff sign-in and request detail, secure guest access | One submitted request is visible to passenger and staff even if email fails |
| M3 operations | Confirmation/decline, named resource reservations, assisted bookings, schedule, fare publishing, changes/cancellation | Staff can run one-way journeys end to end in a sandbox |
| M4 payments | Cash recording, hosted online checkout, requested eligible wallets, signed provider events, refunds/reconciliation | Tested cash and online money lifecycles independent of booking lifecycle |
| M5 launch | Approved operating rules and content, production configuration, accessibility/performance review, restore/recovery rehearsal, staff handover | Operator explicitly approves the real service and owns operational accounts |

All five requested payment methods remain intended production scope. An unavailable merchant capability must be resolved or explicitly changed with the client; a development phase is not permission to advertise a method that does not work.

Modes are `demo`, `sandbox` and `live`, controlled on the server. Demo uses the supplied fixtures and collects no customer details. Sandbox uses synthetic bookings and test integrations. Live cannot load demo tariffs, sample contact destinations or test payment keys. No code-only switch makes unresolved business policies approved.

**Initial release:** one operator, one currency (PKR), English (Pakistan), one-way trips, guest passengers, manually confirmed bookings, manual resource allocation, staff-recorded assisted channels. The operator workspace is part of this proposed full scope, not a client-approved feature yet.

**Deferred:** return itineraries, extra stops, customer accounts, corporate billing, driver app, live tracking, flight feeds, automatic dispatch, inbound WhatsApp ingestion, surge pricing, loyalty schemes, multi-operator marketplace and AI features. Special luggage or assistance requests use an assisted process until real capability is known.

## 3. Passenger requirements

| ID | Requirement | Observable acceptance |
|---|---|---|
| P01 | Understand the service | Homepage identifies airport transfers, exposes the form early and provides visible contact alternatives |
| P02 | Enter a journey | Labelled pickup, drop-off, pickup date, pickup time, passengers and standard bags; preserve entries on errors |
| P03 | Compare fares | Show total PKR per vehicle, class, both capacities, inclusions and whether the class fits; no contact details required to see priced options |
| P04 | Correct the trip | Changing any journey field invalidates the displayed quote and choice; a stale async response cannot restore old results |
| P05 | Choose a suitable class | Only classes passing passenger and bag limits can continue; give a readable reason for ineligible options |
| P06 | Request a ride | Server validates an unexpired quote, contact details, policy acknowledgement and trip data; repeated submission returns the same booking |
| P07 | Understand status | Receipt says request received and awaiting operator decision; confirmed means the operator has committed under the chosen workflow |
| P08 | Manage privately | Booker opens a scoped secure session for one booking, sees timing/status/payment and can request changes or cancellation |
| P09 | Pay | After confirmation choose an enabled online method or the agreed cash option; provider success is verified server-side |
| P10 | Get airport instructions | Show terminal, requested meeting time, approved meeting instructions and released driver/vehicle details |
| P11 | Recover | Unknown route, insufficient capacity, expired quote, payment failure and notification failure each have distinct useful next actions |

### Form and contact contract

Pickup time means the time the passenger requests to meet the driver. Display `Pakistan time` and the UTC+05:00 offset where helpful. A flight's scheduled landing time is separate optional information. No automatic flight adjustment is promised in the initial release. Require a flight number for airport pickup only if the approved policy requires it; provide a deliberate unknown/not-applicable route to staff review.

Passenger counts are positive safe integers; bags are nonnegative safe integers. Do not silently clamp a group to a vehicle's limit. The demo's bag size is explicitly illustrative. Production bag definitions and accessibility/child-seat capability require operator input.

For online requests collect booker name, email and international-format phone. `Booking for someone else` reveals traveller name and contact. Do not require the traveller to create an account. The booker manages and pays; the traveller receives only the information/permissions agreed for their role. Staff can record phone bookings without inventing an email; missing email requires a recorded alternate confirmation channel.

Use `Asia/Karachi` independently of the visitor's or developer's device timezone. Store intended local date/time, zone, chosen offset and resulting UTC instant. Reject nonexistent local times. For repeated times, production asks which occurrence, labelled with both offsets; M1 can instead request a different time and offer assistance. Do not silently choose an occurrence.

The operator supplies a minimum notice window and service hours before live use. When a journey is too soon, retain inputs and offer contact; do not promise immediate dispatch. Demo requires a future pickup and uses today plus seven Islamabad calendar days at 10:30 as its initial date.

## 4. Fare contract

Fares are deterministic operator-owned records. Use integer paisa and `PKR`; a quoted total is for one vehicle and one leg. A directional route and vehicle class resolve to one applicable published rate version. No reverse-route assumption, distance fallback, per-person multiplication or inferred surcharge.

1. Resolve endpoints into approved canonical locations or fare zones. Demo contains exact locations. Production can start with approved airport/terminal-to-postcode-zone pairs, with the full street address collected before submission. Validate the address/zone relationship through the chosen address service or explicitly flag it for staff verification before acceptance.
2. Reject invalid time or party data. An unsupported route is a valid enquiry, not a zero-price result.
3. Select one effective published rate per direction and class for the pickup instant. Initially there are no time-of-day surcharges. If overlapping rules match, return a configuration error and alert staff; do not choose one arbitrarily.
4. Check both vehicle capacities. Fare availability does not establish operational capacity. Before confirmation, use the wording `Fare available — subject to operator confirmation`.
5. Issue a server quote with ID, immutable line items, tariff version, policy version, canonical journey, PKR total, creation time and expiry. Proposed quote validity: 15 minutes, configurable and displayed. Expiry limits submission, not the lifespan of a subsequently accepted agreement.
6. On request submission, validate the quote against the exact journey and choice. Keep the submitted quote snapshot. A later tariff edit cannot silently change its price.

Required charges, tax treatment, parking, waiting, tolls and extras must be represented consistently in the total and the approved policy. A fixed fare with an unspecified compulsory fee is not ready for live sale. Marketing examples must be generated from published rates or clearly labelled as illustrative; never maintain competing manually typed totals.

Unknown routes lead to `Ask for a quote`: collect the journey and contact as a quote enquiry with no invented price. Show it in the staff Requests workspace under Enquiries. A manager reviews it and issues a versioned manual offer with total, inclusions, policy and expiry through secure guest access. The customer can accept, decline or ask a question; an expired offer needs reissue. Acceptance creates an ordinary `REQUESTED` booking, not a confirmed ride, exactly once per enquiry. Replacing an offer invalidates the older offer. Record its reason and customer agreement. In M1, the fallback simply demonstrates the contact options.

### Preview fixtures

Use [data/demo-fares.json](data/demo-fares.json) as the only source of sample rates and capacities. Start at Islamabad International Airport with Blue Area, Islamabad selected. The second destination is F-7 Markaz, Islamabad. Start with two passengers and two bags. Standard taxi, Executive and People carrier retain their class IDs and capacities. Each one-way price is stored in paisa (100 per rupee). All figures are illustrative, not competitor or client rates. Show a persistent preview label near prices. Endpoint editing, unsupported directions, over-capacity parties and the ability to choose a class are real demo interactions. Label a selection with `Sample selection only. No ride has been booked.`

The homepage and dedicated booking flow share one draft and selection. Customers can review the trip, change class or edit the journey. Any edit clears results and selection immediately. At completion the pickup must still be strictly in the future. Otherwise retain the draft and require a new comparison. “Complete demo” clears the trip and shows “No ride has been booked and no payment has been taken.” Direct visits without a selection lead back to journey entry. Never request personal information, create a reference or send a message in this demonstration.

Services are examples pending confirmation. Unsupported and oversized journeys offer editing and contact guidance. The developer authorises Demo WhatsApp on +234 905 897 2790. Only a deliberate click opens wa.me with a static service enquiry. Never include trip information or send automatically. bookings@hailway.example remains illustrative. There is no operator phone number in this demo. The fleet page explains the three classes without promising an exact model. About and FAQ explain the concept and distinguish planned payments from current behaviour.

## 5. The proposed commitment model

**Default for implementation:** staff manually confirm a request after checking it and reserving real fulfilment resources. Confirmation commits the operator to provide the ride. Payment is a separate obligation; cash is due on the journey or online payment is requested after confirmation. Unpaid online bookings remain confirmed until staff act under the approved policy. This accepts a nonpayment risk for operational simplicity and must be agreed by the owner before live use.

If the owner requires payment before confirmation, design an `accepted-awaiting-payment` hold with expiry and race handling as a separate change. Do not implement that model by changing a success message or releasing resources on an arbitrary timer.

| Booking state | Meaning | Allowed next states |
|---|---|---|
| `REQUESTED` | Valid request stored; no service commitment or capacity reservation | `CONFIRMED`, `DECLINED`, `CANCELLED` |
| `CONFIRMED` | Operator commits; named resources reserved | `CANCELLED`, `COMPLETED`, `NO_SHOW` |
| `DECLINED` | Operator cannot accept | Terminal; a renewed request creates a new booking linked to this one |
| `CANCELLED` | Journey will not proceed; resources released | Terminal; payment/refund resolution can continue |
| `COMPLETED` | Staff record service delivered | Terminal; money issues can still be resolved |
| `NO_SHOW` | Staff record nonattendance and evidence | Terminal; charges follow approved policy, not an automatic assumption |

Driver allocation is separate data: an internal assignment is required at confirmation in this baseline, and passenger disclosure is a distinct action. Reassignment preserves the service commitment and passes the same checks. No-show/completion do not by themselves mark a cash fare paid.

Recording `NO_SHOW` pauses collection and invalidates the original service payment instruction. Expire/reconcile open attempts; retain any money already collected. A manager applies the approved no-show charge and authorizes a new instruction for any amount still due. Recording nonattendance does not automatically assert that the full original fare remains payable.

Payment obligation state is absent before acceptance; show `Payment not requested`. After confirmation use `CASH_DUE`, `ONLINE_DUE`, `PROCESSING`, `PAID`, `REFUND_PENDING`, `PARTIALLY_REFUNDED`, `REFUNDED`, `NOT_DUE` or `EXCEPTION`. `NOT_DUE` means an obligation was reduced to zero without payment, for example an unpaid cancellation with its fare fully waived; it does not claim money was received or refunded. Payment attempts have their own success/failure/expiry records. A failed attempt can return an unpaid obligation to `ONLINE_DUE`, but cannot erase an already successful payment.

Display the current contractual charge, collected amount, refunded amount and outstanding balance independently of the summary state. Append-only charge adjustments record fare changes, cancellation fees and waivers with policy, actor, reason and agreement evidence. Each collection instruction and attempt is bound to the booking revision and obligation version. Later increases can create a new balance despite earlier payment; later reductions can require a refund. Paid/refunded/cash-collected amounts remain ledger facts.

## 6. Staff operations

| ID | Capability | Required behaviour |
|---|---|---|
| O01 | Secure access | Invite-only staff; manager and dispatcher permissions; server verification on every protected operation |
| O02 | Request queue | Filter/search by pickup date, reference, state, source, payment issue and assignment; show request age and action priority |
| O03 | Acceptance | Review full address, price, capacities, lead time, driver and vehicle; save acceptance, two resource reservations, audit event and notification outbox atomically |
| O04 | Schedule | Show Islamabad-local journeys, actual occupied intervals and blackout periods; a list view works on phones |
| O05 | Assisted booking | Record `phone`, `whatsapp`, `email` or `web` source with the same pricing, validation, reservation and audit rules |
| O06 | Fare maintenance | Managers draft, validate, preview and publish route/class rates; publishing is atomic and existing agreement snapshots remain unchanged |
| O07 | Exceptions | Visible queue for failed notifications, uncertain payments, refunds, conflicting amendments and overdue operational actions |
| O08 | Closure | Record completion/no-show and cash collection separately, with actor/time and correction history |

### What is reserved

This baseline assumes the operator can supply a real roster of drivers and physical vehicles. Staff choose one active vehicle and one active driver at acceptance. The actual vehicle must meet the class's advertised capacities and the submitted party's needs. Each resource is reserved over a half-open UTC interval covering preparation, pickup waiting allowance, estimated journey and repositioning/turnaround. Require real non-null instants, start before end, pickup contained in the interval, nonnegative buffer/wait components and positive journey duration. Reject intervals that omit required components. Staff review the estimate and record the basis for any permitted override; a route estimate is advisory. An overlapping booking or blackout on either resource blocks acceptance. Concurrent acceptance must be enforced by database constraints or an equivalent serializable reservation transaction, never only by a calendar check.

The schedule is trustworthy only for work actually recorded. Staff must record offline rides and external unavailability before confirming further trips. If the operator outsources rides or cannot provide named resources before acceptance, decide and model that fulfilment process before enabling confirmation; do not fill the database with fictitious drivers.

### Amendments and cancellations

A passenger change request is a separate pending object. The existing confirmed journey remains authoritative. Staff create a revised trip, quote and policy impact and obtain the passenger's agreement. For a financial change, pause collection and expire open checkout sessions; resolve processing/uncertain attempts before applying it. Then check resource conflicts and atomically apply the revision, charge adjustment and replacement reservations. If any step fails, retain the original. New collection instructions use the new obligation version. A late old-version payment is retained and reconciled, not discarded or treated as agreement to the new fare. A lower/higher fare creates a refund/additional-payment task according to the approved policy; never silently charge a stored card.

A cancellation request has an immediate acknowledgement, but staff acceptance determines cancellation under the initial assisted workflow. Clearly state that the ride remains active until confirmed cancelled. Staff cancellation records policy version, fee/refund decision and reason; adjusts the contractual charge to the approved fee (including zero); releases reservations transactionally; and disables old collection instructions. Expire uncompleted payment sessions through durable work. A payment arriving against an invalidated instruction goes to exception/reconciliation and never restores the ride. If a cancellation or no-show fee remains due, a manager must approve a new versioned collection instruction clearly labelled as that fee. It does not represent a new service booking.

## 7. Payments and notifications

Prefer one operator-owned hosted checkout integration. Stripe is the proposed provider; its current documentation includes PayPal for eligible GB accounts. Verify the actual account and all requested methods before implementation acceptance. Wallet visibility also depends on customer device/browser/setup and provider rules. A direct PayPal integration is conditional, not assumed. Sources: [sources.md](sources.md).

The server creates checkout only for a positive outstanding obligation with a current authorized collection instruction, no unresolved competing attempt and no reconciliation hold. That predicate is separate from journey state: approved balances can be collected after completion, and manager-approved cancellation/no-show fees use new instructions. `REQUESTED` and `DECLINED` bookings have no payable obligation. Permit only one unresolved payment attempt at a time. Retries reuse/reconcile it rather than creating a second charge. Browser return URLs display progress; only verified server evidence updates paid amounts. Provider event IDs are deduplicated, out-of-order events reconciled, and refunds tracked to a final result.

Keep confirmation and payment receipts separate. Acknowledgement, confirmation, decline, change/cancellation result, payment receipt and released pickup instructions each have one clear purpose. Write notification jobs in the same transaction as the business action, send afterward, retry safely, and show durable failures to staff. A failed email never loses the booking or rolls back an accepted ride. WhatsApp contact is initially a link plus staff entry, not automatic message ingestion or delivery proof.

## 8. Content, privacy and release

Hailway, demo prices and capacities are placeholders. Do not invent testimonials, ratings, licence details, fleet sizes, cancellation promises, staffing hours or flight tracking. Use approved company/contact details and owned/licensed imagery. Driver data needed for the applicable operator regime must be collected and delivered through an approved workflow. Confirm local requirements with the operator before live use.

Booker and traveller data must be private; a human-friendly reference is not authentication. A successful web submission creates a revocable guest session for the submitting browser, so a mail outage does not prevent viewing that request. Email supplies a separate recovery link. Staff-entered trips without an email use staff-assisted recovery through an approved verified channel. Use scoped guest sessions, redact logs, avoid third-party scripts on private pages, and establish retention/access responsibilities before live use. Preview deployments are labelled and not indexed. Delivery checks, release gates and operational recovery are in [validation.md](validation.md); implementation order is in [tasks.md](tasks.md).
