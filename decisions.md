# Hailway — decisions and open business questions

Status: revised planning draft, 11 December 2026. Hailway is a working name. This document distinguishes evidence from implementation choices so that Codex can proceed without turning earlier brainstorming into business promises.

## Current market — Prompt 015B

Islamabad, Pakistan supersedes all previous UK geography, contacts, time, currency and photography decisions in the historical entries below. Use Asia/Karachi, en-PK, PKR and two outgoing sample routes. Preserve class identifiers and capacity rules. Standard taxi is the public label for saloon. The user authorises a real link to the developer’s WhatsApp with a fixed greeting only. No operator telephone is supplied. Email stays illustrative. Generated scenes, prices, policies and vehicle identities still need operator review.

## 1. How to interpret a decision

| Category | Meaning | Implementation treatment |
|---|---|---|
| Confirmed by client | A requirement directly reported in the prospect’s replies | Preserve in intended scope; clarify ambiguous wording. |
| Requested by user | A preference or instruction from the developer commissioning this plan | Follow within the current planning and implementation workflow. |
| Recommended default | A concrete design decision chosen to make implementation coherent | Build against it, identify its business implications, and obtain owner agreement before live use. |
| Open business decision | Information or policy the record does not establish | Use safe demonstration data where possible; block the named activation milestone rather than all development. |
| Prior suggestion or research | An earlier assistant proposal or a competitor observation | Treat as input for judgment, not approval or proof of this operator’s practices. |

The principal evidence is the supplied conversation, `Pasted text.txt`. Client replies appear at lines 31–34 and 218–230. The user’s broader project direction appears at lines 254 and 274–279. Competitor claims in the transcript are secondary evidence until checked against their original sources.

## 2. What the record actually confirms

The client wants customers to book taxis through a website form, WhatsApp, telephone and email. Journey details should reveal fixed prices by vehicle type. Cash, credit/debit cards, PayPal, Google Pay and Apple Pay are requested payment methods. The client reports having no existing booking system and currently wants to judge the homepage’s design before discussing the commercial project further.

The phrase “dates are fixed” does not establish a seasonal tariff or guarantee that rates never change. The response about displaying prices also does not answer who accepts a ride. Exact coverage, fleet, company identity, staff, tariffs and operating policies remain unknown. London airport websites are research references; their presence does not prove that every London airport is served.

The user wants to plan the complete application here and use Codex for implementation. The user also requests 21st.dev MCP and design skills, including frontend-design-skills, taste-skills, emli-design-eng, apple-design-hig and no-ai-slop, with substantial GSAP motion and the supplied Pinterest reference. These are desired tools and references. Their exact names, installation status, capabilities and licensing must be verified; the plan does not claim they are already available.

The earlier dashboard, driver tracking, automated dispatch, live flight monitoring and return-trip ideas are not client approvals. A staff workspace is recommended because the website needs a reliable place to review and operate bookings. Hailway, any example fares and any demonstration fleet remain labelled placeholders until replaced.

## Approved creative direction — 12 December 2026

The developer approved [Direction B](references/design-exploration/direction-b.html) as the homepage architecture and composition baseline. Keep the editorial hierarchy and early journey entry. Draw on [Direction A](references/design-exploration/direction-a.html) for cinematic automotive photography, vehicle presentation and selected interface details. These studies are illustrative and establish no claims about the operator's fleet.

The developer approved the Prompt 004 visual foundation. Use locally served Space Grotesk for display and Geist for interface text and numerical information. Pair warm white with carbon and reserve vermilion for the main action and selected accents. Outlined controls and stable comparison rows keep the journey readable. Use explicit dark sections without automatic theme switching.

[data/tokens.json](data/tokens.json) drives the generated Tailwind theme, typography utilities and motion values. [Design guidance](design.md) records the supported colour combinations and font provenance. The [specimen](references/design-system/) uses illustrative imagery and data. Booking behaviour and accessibility requirements remain unchanged.

Prompt 005 specifies the silver approach panorama, the headline “London airport transfers.” with a vermilion stop and no aeroplane, and neutral selection rows with an outline, check and label. Use British date and time formatting in summaries and keep native input localisation. Apply these refinements in Prompts 006–008. The [asset review](references/asset-review/index.html) is for internal review. Hailway remains a working name and [usage clearance](references/asset-review/manifest.md) remains open.

## M1 performance review — 13 December 2026

Use native Temporal where present and keep the locked fallback for other browsers. Preserve the same London validation in both paths. Keep GSAP and token-based CustomEase for the creative direction. Native IntersectionObserver replaces ScrollTrigger and resize refreshes for the three single entrances. The [local results](references/homepage-review/011/README.md) document the transfer savings and remaining mobile cost. A hosted preview requires separate approval and access protection.

## 3. Defaults chosen for implementation

### Product and fares

Build for one operator with guest booking. Use PKR and directional route/vehicle fare records. A reverse journey can have its own rate. Begin with one-way journeys; do not silently apply a doubled outbound price to returns. Unsupported journeys receive a manual-quote path. No distance formula, demand pricing or date surcharge is inferred from the conversation.

Show fares before requesting full passenger contact information. Evaluate both passenger and luggage capacity. Preserve the accepted fare and policy snapshots; later administrative edits must not rewrite an existing agreement. Changing relevant journey details requires renewed pricing and eligibility checks. Keep payment status separate from booking status.

### Acceptance and scheduling

The working operational model is manual acceptance. A new request is `REQUESTED`. A dispatcher reviews fulfilment and a busy interval covering the journey plus appropriate operational buffers, then selects a named vehicle and driver. The system reserves both resources and changes the request to `CONFIRMED` atomically. It must reject conflicting reservations.

**`CONFIRMED` means that the operator has committed to provide the ride.** It is not a synonym for “request received,” “payment link sent,” or “driver may be available.” The proposed default requires real resource records and reliable staff scheduling. A fleet size, driver roster, journey duration or buffer value has not been established by the source material.

### Payments and the owner’s commercial risk

On confirmation, the payment obligation can remain `CASH_DUE` or `ONLINE_DUE`. Online payment is collected separately, and verified payment events update payment state. The confirmed service commitment remains in force even if online payment has not arrived or a payment attempt fails. Staff receive reminders and can make an explicit, logged cancellation under the agreed policy. There is no automatic unpaid-booking expiry or automatic resource release in this default.

**Confirming before collecting payment exposes the owner to unpaid confirmed journeys and requires explicit owner agreement before launch.** Customer messages must make any approved payment deadline and consequences clear without contradicting the service commitment. The payment obligation is versioned; cancellation/waiver changes the amount owed without rewriting the record of money actually paid or refunded. New cancellation/no-show fee collection requires a manager-approved instruction.

If the owner requires payment before confirmation, treat that as a designed workflow change. It needs provisional resource holds, expiry, late-payment handling and reconciliation. It is not a small status-label or copy change.

Retain every requested payment method in intended scope. Stripe for a GB merchant may potentially provide PayPal alongside cards and eligible wallets, but the actual business account, region, eligibility and activation are unconfirmed. Do not promise one provider will cover everything. Use the operator’s merchant accounts and test mode during development; expose only verified, enabled methods to customers.

### Delivery approach

Complete a UI demonstration first while continuing the full production specification. Use a coherent modular application rather than introduce a separate backend, Redis, vector database or AI system without a demonstrated need. GSAP can make the public experience distinctive; the booking form, validation, fares and staff actions remain immediately usable, with reduced-motion behavior and keyboard access.

## 4. Prioritized business decision register

Milestones below are functional gates: **UI demo**, **operational pilot**, **online payments**, and **public launch**. “Blocks public launch” does not prevent building with clearly marked fixtures.

| Priority / ID | Open decision | Impact and working treatment | Milestone blocked |
|---|---|---|---|
| P0 / D01 | Does the owner accept binding confirmation before online payment? | Agree the risk of accepting before payment; otherwise design payment holds and expiry before implementation. | Operational pilot |
| P0 / D02 | What vehicles and drivers fulfil bookings, and who controls their schedules? | Supply named resources and responsible staff; do not invent fleet availability. | Operational pilot |
| P0 / D03 | Which routes, airports, terminals and areas are served? | Establish directional coverage and a manual-quote boundary. | Operational pilot |
| P0 / D04 | What are the actual vehicle tariffs, and what does “dates are fixed” mean? | Supply approved rates and date applicability; no assumed surge or holiday pricing. | Operational pilot |
| P0 / D05 | How long must each resource be reserved? | Agree duration estimation, travel/repositioning allowance and buffers; dispatcher reviews each interval. | Operational pilot |
| P0 / D06 | Which business owns the merchant accounts, and which requested methods are eligible? | Verify account region, activation, settlement and refund access before displaying live payment options. | Online payments |
| P0 / D07 | What are payment deadlines, cancellation, refunds and no-show rules? | Define consistent terms and staff actions; unpaid confirmed bookings do not expire automatically. | Online payments; public launch |
| P1 / D08 | What does each fare include? | Specify parking, waiting, meet-and-greet, tolls, tax treatment and chargeable extras. | Public launch |
| P1 / D09 | What do airport time fields mean? | Distinguish landing, requested pickup and waiting allowance; display the service timezone explicitly. | Operational pilot |
| P1 / D10 | What are minimum notice, operating hours and response expectations? | Define urgent-booking/contact fallback and achievable acknowledgement/acceptance promises. | Public launch |
| P1 / D11 | How are luggage, child seats, accessibility needs and special requests handled? | Supply real capacities; route unsupported requirements to staff rather than imply guaranteed accommodation. | Public launch |
| P1 / D12 | Are one-way journeys sufficient for the first release? | Confirm phased scope; returns and extra stops require separate pricing and scheduling design. | Public launch |
| P1 / D13 | What are the final identity, contact details, policies and verified marketing claims? | Replace placeholders; confirm licensed imagery and claims before publishing. | Public launch |
| P1 / D14 | Who will operate and support the system, and what has been commercially agreed? | Agree dashboard scope, training, account ownership, maintenance, deliverables and price. | Client production handover |

## 5. Questions to send after homepage feedback

Keep the first follow-up practical and centred on one real journey:

1. For an Islamabad airport pickup tomorrow, who checks that you can fulfil it, and when should the passenger receive a confirmed booking?
2. May the ride be confirmed before online payment arrives, or must payment happen first? What should happen if the passenger does not pay?
3. Could you send a sample fare sheet, vehicle capacities and the areas you cover, including what you meant by fixed dates?
4. Who manages the vehicles/drivers and bookings received by phone, WhatsApp and email?
5. Which business payment accounts do you already have, and what are your waiting, cancellation and refund rules?

The full client contract is not agreed in the transcript. Keep the prospect-facing design demonstration bounded, while treating the larger plan as the user’s deliberate product investment. Record answers in this register and update the affected specification, screens, tests and customer wording together.

## Prompt 015 — Customer preview

Extend the demonstration through local vehicle review and completion. Retain the two routes, three classes and London time rules. Reuse one in-memory booking session across pages. A browser refresh deliberately forgets it. A completed demonstration creates no booking, payment, account or correspondence.

Use the supplied fictional channels from [demo.ts](src/lib/demo.ts) throughout. Keep them separate from the fare fixture. The supplied references are [Ofcom drama numbers](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama) and [IANA example domain](https://www.iana.org/domains/root/db/example.html). Preview locally without dialling, mailing or opening a chat. Confirm ownership, service scope and contact handling before connecting any channel.

Retain the approach and arrivals images. Use the new [illustrative fleet and pickup scene](references/asset-review/manifest.md) pending operator and usage approval. Services and payment methods remain proposals. Private presentation and deployment require separate approval.

## Prompt 016 — Integrated preview acceptance

- Completion enforces the original strict future rule again at activation. A journey can outlive its pickup while review is open. Compare the already resolved UTC instant against the current clock. If expired, preserve the inputs, remove the comparison and selection, focus the recovery heading and require fresh validation.
- Keep the original artwork for the large presentation. Use responsive Next.js sizes for comparison rows. The [controlled phone test](references/homepage-review/016/README.md) showed lower transfer and earlier input readiness. No motion timing or branding changes were necessary.
- Keep the original annotated M1 checkpoint intact. A separate local commit, a protected upload and sharing with reviewers each need explicit authorisation. No public release is approved.
