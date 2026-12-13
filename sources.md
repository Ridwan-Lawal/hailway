# Hailway — evidence and research notes

Reviewed 11 December 2026. The package separates observed source facts from recommended product decisions. A competitor's published practice does not set this operator's policy. Source pages and provider capabilities can change; verify the chosen integration and rules again at implementation/launch.

## 1. Project evidence

| Source | Used for | Limits |
|---|---|---|
| [Supplied conversation](https://chatgpt.com/library?file_id=libfile_c012be6cb0d081919126e627ea6a33f1&account_id=a59fe95c-fc1f-479f-9c77-a1f6a10f29eb) | Direct client replies, developer's full-project direction, named design tools and planning-before-Codex workflow | It mixes client replies, user directions, old assistant advice and historical research. These have different evidentiary status. |
| [Earlier product specification](https://chatgpt.com/library?file_id=libfile_ca849e24841c819197f1f0022346281e&account_id=a59fe95c-fc1f-479f-9c77-a1f6a10f29eb) | Retained M1 behavior, directional demo routes, sample fleet/prices and state handling | Its production section was a proposal, not proof of client approval. |
| [Earlier design specification](https://chatgpt.com/library?file_id=libfile_d3c97f1fbcfc8191b3278321c80d4f03&account_id=a59fe95c-fc1f-479f-9c77-a1f6a10f29eb) | Retained palette, type, airport art direction and comparison continuity | Referenced image files were not freshly inspected or delivered in this revision. Their rights are not established. |
| [Airport-transfer competitor study](https://chatgpt.com/library?file_id=libfile_1498138d4e388191a516160c9a46146f&account_id=a59fe95c-fc1f-479f-9c77-a1f6a10f29eb) | Historical nine-site research and visual-reference synthesis | Dated 10 December 2026. Its live quote amounts are prior observations, not current quotes, client rates or new tests. |
| [Executive Summary development guide](https://chatgpt.com/library?file_id=libfile_da41407b9e6481919dd3556d5356ebd5&account_id=a59fe95c-fc1f-479f-9c77-a1f6a10f29eb) | Product-first process, a few key screens, design tokens, incremental implementation and verification | Generic development guidance. It does not require an AI feature, a particular product or a large infrastructure stack. |

The full pasted conversation was read from its supplied workspace copy. Relevant original lines: 31–34 for channels; 218–230 for client fare/payment/system/design answers; 274–279 for the developer's end-to-end, tooling and research preferences. The shared-chat link itself was inaccessible earlier; this package uses the supplied transcript rather than claiming to have read the share page.

## 2. Selected competitor checks

| Primary source | What was freshly verified | Design inference for Hailway |
|---|---|---|
| [London Airport Transport UK terms](https://www.londonairporttransport.co.uk/terms_n_conditions.aspx) | Describes one acknowledgement email and a separate taxi-confirmation email; booking subject to availability. It distinguishes landing and requested pickup times. | Define commitment and airport time fields explicitly. Its time limits and prices are not adopted. |
| [Airport Pickups London FAQ](https://www.airport-pickups-london.com/faq) | Describes immediate confirmation with a reference and management link; published payment list includes cash, cards, PayPal and both requested wallets. | A clear post-booking view and contact/management access matter. This does not establish that our operator can confirm instantly. |
| [Go Airports](https://goairports.co.uk/) | Fresh page access returned a verification page, so the current form/quote flow was not re-tested. | Retain the earlier study as dated background. Do not report its fares as a new observation or seed them as client rates. |

The research supports comparing whole-car prices alongside passenger and luggage capacity, and distinguishes price discovery from fulfilment. The proposed manual confirmation and named-resource schedule are design decisions for this project. Public competitor pages do not reveal private dispatch configuration, prove conversion rates or establish operational reliability.

The supplied [Pinterest reference](https://pin.it/4ZqGOUkhF) remains an inspiration link. Its earlier identification and visual commentary are preserved only as historical research, not claimed as a new viewing in this revision. The design specification provides an independent implementable storyboard.

## 3. Technical primary sources

| Source | Verified fact and resulting recommendation |
|---|---|
| [Next.js backend-for-frontend guide](https://nextjs.org/docs/app/guides/backend-for-frontend) | Route Handlers provide public HTTP endpoints. A single application is a reasonable starting architecture, with explicit server authorization and an actual background worker. |
| [Better Auth Next.js integration](https://better-auth.com/docs/integrations/next) and [2FA](https://better-auth.com/docs/plugins/2fa) | The library integrates with Next.js and supports second-factor flows. Select invite-only staff authentication and enforce completed MFA at protected operations. Do not assume a redirect or cookie presence is authorization. |
| [PostgreSQL range constraints](https://www.postgresql.org/docs/current/rangetypes.html#RANGETYPES-CONSTRAINT) | Range exclusion constraints can prohibit overlapping reservations for the same resource. The project still must define real resources and valid occupied intervals. |
| [Stripe hosted Checkout](https://docs.stripe.com/payments/checkout) | Hosted payment UI is available. Use it to keep card entry within the provider while the application owns booking and obligation state. |
| [Stripe PayPal support](https://docs.stripe.com/payments/paypal) | GB appears among supported business locations and GBP among supported currencies; activation is subject to eligibility/review. One provider may cover the requested online mix. Actual operator activation is unverified. |
| [Stripe webhooks](https://docs.stripe.com/webhooks) | Verify signatures with the raw request body; duplicate and unordered deliveries must be handled. Store durable provider events and reconcile authoritative state. |
| [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests) | Stable keys support safe retries, with API-specific retention behavior. Keep permanent local attempts/transaction identities as well. |
| [Stripe authorization holds](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method) | Authorization validity is finite. Do not assume a card can be authorized now and captured after a journey weeks later. |
| [Resend Next.js integration](https://resend.com/docs/send-with-nextjs) | A server-side integration is documented and requires appropriate API/domain configuration. An outbox remains an application responsibility. |
| [GSAP React integration](https://gsap.com/resources/React/) and [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) | Scoped React cleanup and media-query-based motion behavior are supported. Keep UI state independent of animations and honor reduced motion. |
| [WCAG interaction animation explanation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | SC 2.3.3 is Level AAA. Reduced-motion support is an explicit project requirement; do not mislabel this individual criterion as AA. |
| [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | These define applicable text and interface contrast thresholds. Measure rendered components and backgrounds; passing selected token pairs is not a complete accessibility audit. |
| [IANA time zones](https://www.iana.org/time-zones) and [Temporal ambiguity](https://tc39.es/proposal-temporal/docs/timezone.html) | Time-zone rules change and local time can have zero or two corresponding instants around offset transitions. Store the service zone and resolve ambiguity explicitly. |

Recommendations about module boundaries, states, versioned obligations, manual confirmation, exact tables and APIs are our engineering synthesis. Provider documentation does not prescribe this application's business model. No production account eligibility, transaction volume, hosting budget or operating SLA has been verified.

## 4. Applicable operator requirements

[TfL's passenger guide](https://tfl.gov.uk/help-with-travel/ways-to-travel/guide-to-taxis-and-private-hire?intcmp=35121) describes prebooking through a licensed operator and pre-journey information including vehicle registration, driver first name, licence number and a photo where the passenger can receive it. This is relevant if the client's operation falls within that regime. The client's licensing authority and service model are not established in the transcript. Confirm them with the operator before treating a generic confirmation email as sufficient. Build the data/delivery capability without inventing credentials or claiming licensing approval.

## 5. What this revision did not do

It did not place bookings, charge money, verify a real fleet, evaluate a live production merchant account, measure conversion, test a deployed application, install the requested design tools or obtain rights to reference imagery. It produced and reviewed planning artifacts. The implementation verification and operator decisions remain explicit work in the task plan.
