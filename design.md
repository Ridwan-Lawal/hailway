# Hailway — design specification

**Revision 5 · 13 December 2026 · Customer demonstration**

Hailway is a working name. The public site combines Direction B’s editorial layout with Direction A’s cinematic photography and clear controls. Keep the journey entry prominent. Transactional screens prioritise accurate information and predictable actions. See the [rendered specimen](references/design-system/) for type, contrast and control examples.

[spec.md](spec.md) controls behaviour; [decisions.md](decisions.md) identifies business choices awaiting operator agreement. Screen copy below uses the proposed manual-acceptance workflow. It must change if the operator chooses another model. Visual references described in the supplied discussion are inspiration; their assets are not included or licensed by this document.

## 1. Experience and hierarchy

The passenger should answer three questions quickly: “Does this service cover my journey?”, “Which vehicle fits everyone and their luggage?”, and “What happens after I submit?”. The operator should see which requests need a decision, which trips require attention and whether a proposed assignment conflicts with existing work.

Use one prominent action at each stage:

| Stage | Primary action | Supporting action |
|---|---|---|
| Homepage | Compare fares | Contact the operator |
| Fare comparison | Choose this vehicle | Edit journey |
| Journey review | Request ride | Edit details |
| Requested journey | View request | Contact the operator |
| Confirmed online-payment journey | Pay securely | View pickup details |
| Operator request detail | Confirm ride | Decline request |

A fare is labelled “Per vehicle, one way”. The interface must never turn a displayed quote, payment result or contact-button click into a booking-confirmation message.

## 2. Screens and navigation

| ID | Screen | Essential content |
|---|---|---|
| S01 | Homepage | Service, journey form, vehicle capacity, contact |
| S02 | Fare results | Journey summary, priced vehicles, inclusions, next step |
| S03 | Passenger details and review | Contact, exact addresses, relevant flight information, total |
| S04 | Request received | Reference, request status, next action |
| S05 | Guest journey management | Booking, payment and pickup information; change requests |
| S06 | Payment return | Verified payment state and a link to the journey |
| S07 | Staff requests | Pending decisions, search and exceptions |
| S08 | Staff day schedule | Committed work, resources and time |
| S09 | Staff journey detail | Review, assignment, decision, payment and history |
| S10 | Assisted entry | Shared journey form with channel and staff context |
| S11 | Fare administration | Draft rates, validation, preview and publication |

The public header contains the brand, Journey, Vehicles and Contact. Production adds “Manage booking”; it starts an authenticated guest-access flow rather than exposing bookings by reference alone. Staff navigation contains Requests, Schedule and Bookings; authorised managers also see Fares and Settings. Avoid public account registration in the first release.

## 3. Visual system

Edit [data/tokens.json](data/tokens.json), run `pnpm tokens` and check in the resulting [theme](src/styles/tokens.css) alongside it. Run `pnpm tokens:check` to detect drift. The generator emits Tailwind v4 theme variables, type utilities and reduced-motion overrides. Use semantic roles in CSS and markup, for example `bg-primary-action text-primary-action-foreground`. Use the shared styles in [globals.css](src/app/globals.css) for control states.

### Colour and contrast

| Use | Treatment | Measured contrast |
|---|---|---|
| Public page | Carbon on warm white, graphite for supporting copy | 17.02 and 6.94 to 1 |
| Input | White surface, steel boundary | 4.03 to 1 inside, 3.79 against warm white |
| Primary action | Carbon type and edge on vermilion, soft orange on hover | 5.83 and 6.70 to 1 |
| Secondary action | Warm white on carbon, graphite on hover | 17.02 and 6.94 to 1 |
| Status on warm white | Error, warning and success text, each with an explicit message | 6.91, 6.93 and 6.73 to 1 |
| Selected vehicle and disabled state | Carbon on warm white, graphite on ash respectively | 17.02 and 5.84 to 1 |
| Inverse section | Warm white or silver on carbon, soft orange focus | 17.02, 11.90 and 6.70 to 1 |

Use mist for quiet secondary surfaces. Silver dividers are decorative on warm white (1.43 to 1). Vermilion against warm white measures 2.92 to 1, so reserve it for decorative marks and actions with a distinct carbon edge. Steel defines control edges and is unsuitable for small labels. Keep error text on light ground. Use explicit `.inverse` sections and preserve the light page under system dark mode.

### Typography and provenance

Use `next/font/local` with swap and Arial fallback. The local fonts in [src/app/fonts](src/app/fonts/) share the [SIL Open Font License 1.1](src/app/fonts/OFL.txt).

- [Space Grotesk](https://github.com/floriankarsten/space-grotesk) v2.000 came from the locally installed SpaceGrotesk.ttf. Use weight 500 for public display, major headings and selected vehicle names. The homepage loads the [Latin subset](src/app/fonts/space-grotesk-latin-500.ttf) pinned to this weight with HarfBuzz Subset. The original variable file stays in the repository. The subset retains Latin-1, Œ/œ, Š/š, Ÿ, Ž/ž, combining marks, punctuation, currency, letterlike symbols, arrows, minus and replacement characters where present in the source.
- [Geist](https://github.com/vercel/geist-font) v1.800 Latin WOFF2 came from the starter’s previously cached Next Google Fonts output. Use the 400–600 range for navigation, text, prices, labels, controls, validation and staff surfaces. Review glyph coverage before adding languages.

Use `type-*` utilities independently of heading level. Sizes below assume a 16 px root. The token file sets fluid interpolation, tracking and line heights per role.

| Role | Size in px | Use |
|---|---|---|
| display-xl, display | 40–152, 36–96 | Short public statements and editorial titles |
| h1, h2 | 32–72, 28–56 | Screen and section titles |
| h3, h4 | 24–40, 20–28 | Vehicle and group names |
| body-large, body, body-small | 18–22, 16, 14 | Introduction, reading and help |
| label, caption | 14, 13 | Persistent labels and supplementary notes |
| price | 28–52 | Whole-car total with tabular figures |

Use English (Pakistan) and sentence case. Keep input values at least 16 px. Use tabular figures for prices, dates, counts and times. Avoid clipped headings, fixed line counts and forced line breaks at enlarged text sizes.

### Layout and controls

Use 4 px steps, 16 px insets and field gaps, 16–40 px grid gaps, 16–80 px gutters and 48–112 px section spacing. The `frame` utility centres an editorial width of up to 92 rem. Constrain normal content to 80 rem and compact transactions to 40 rem. Give the headline more width than its supporting text. Keep field and price alignment predictable.

| Starting width | Convention |
|---|---|
| 320 px | Single column. Each field may take a full row. |
| 360 px / mobile | Pair short controls only where content fits. Keep pickup and destination separate. |
| 720 px / tablet | Paired fields and horizontal comparison rows where practical. |
| 1200 px / desktop | Asymmetric editorial columns and aligned transaction grids. |
| 1536 px / wide | Cap content width and let outer space grow. |

- Use a pill for the main action, a 12 px radius for secondary and icon buttons, and underlines for text actions. Name icon-only controls. Keep hover enhancements for precise pointers.
- Give inputs, selects, date, time and number controls a full 1 px border, 8 px radius, visible label and native affordances. Use an offset 3 px focus outline. Pair invalid borders with linked help. A disabled control retains legible text and an explanation where needed.
- Separate groups with space and fine rules. Use native disclosures for optional detail. Reserve bordered 16 px panels for distinct tasks. Keep images borderless with a 20 px radius when framed.
- Present vehicles as generous rows with consistent image scale, class, capacity, fare and action. Stack the contents on narrow screens. Use a neutral white or warm-white surface with a 2 px carbon outline, check and explicit selection text. Retire the large peach fill from the original specimen when implementing the comparison in Prompt 008. Keep the vehicle and price positions stable.

### Photography

Lead with the moving silver saloon in daylight. Preserve both bumpers and the control tower with the dedicated narrow crop. Reserve the dark arrivals photograph for an optional later section. Follow the [asset manifest](references/asset-review/manifest.md) for crops, attribution and loading. Align the three transparent class images by wheel baseline and relative size. Keep typography and controls in live HTML on solid surfaces. Reserve image dimensions and use a carbon fallback.

Use original or cleared standalone images with recorded provenance. Study imagery is illustrative. Do not invent vehicle ownership, airport partnerships, ratings, passenger counts or service guarantees.

## 4. Homepage preview

Use the compact slanted H and outlined Hailway wordmark. Set “Islamabad airport transfers.” in Space Grotesk with a vermilion full stop. Omit the decorative aeroplane from the studies. Keep expressive type and asymmetry in the editorial areas. Give journey controls persistent labels, aligned fields and a predictable reading order.

The demo pairs a compact header with a short editorial headline, cinematic photography and early journey entry. Keep “Compare fares” prominent. Allow a shorter crop or place the first input before the image on phones. Avoid fixed hero heights, forced overlap or scroll locking. Follow with the vehicle comparison, a short service explanation, contact alternatives and footer.

Use “Plan your journey” with “Demo · Pakistan time” at home and “Trip details” with “One way · Pakistan time” in the dedicated flow. Use the controlled fixtures in `data/demo-fares.json`. Start with the documented example route, an editable future date, two passengers and two bags. A shortcut switches to the second example route without changing unrelated fields.

Use visible labels: Pickup, Drop-off, Pickup date, Pickup time, Passengers and Bags. Submitting reveals prices in the existing vehicle section. Retain vehicle order and image position, then add the journey summary, whole-car totals and eligibility explanations. Choosing an eligible class shows a selection summary ending:

> Sample selection only. No ride has been booked.

Changing any journey field immediately clears previous prices and selection. Missing routes, excessive party size and malformed fixture data have distinct recovery messages. Label the developer link Demo WhatsApp and the illustrative address Example email. Keep floating shortcuts off the journey, comparison and review screens. The preview collects no passenger details and makes no payment or reservation.

## 5. Production passenger experience

### S02 — Fare comparison

Format journey summaries explicitly for Pakistan, for example “19 Dec 2026, 10:30 Pakistan time”. Use `en-PK`, a 24-hour clock and Asia/Karachi for instants. Preserve the browser’s native date and time input locale, keyboard and assistive technology behaviour. Apply these rules in the journey and comparison tasks.

Keep the trip summary above the options, with Edit journey beside it. Include date, explicit Pakistan pickup time, direction, passengers and bags. On mobile, display the summary in a short block; avoid a fixed panel that consumes the viewport.

Each option contains class, vehicle image, passenger limit, luggage limit, total, approved inclusions and a unique “Choose [class]” action. If a class cannot fit the party, retain a readable explanation such as “Fits up to 2 standard suitcases”. Do not imply that capacity fit establishes schedule availability.

Show quote validity as a calm absolute time, with an accessible explanation of what expiry means. An expired quote receives “Check latest fare”; preserve entered details. Do not animate totals or use a flashing countdown. Unpriced routes offer an enquiry path with the entered journey retained. A valid enquiry must not be presented as an error in the traveller’s behaviour.

### S03 — Details and review

Use two columns on desktop: details at roughly two-thirds width and a summary at one-third. On phones, place a compact summary above the form and the final review immediately before submission.

Group details by purpose:

- **Person booking:** name, email and telephone.
- **Traveller:** “I’m travelling” or separate passenger name and contact.
- **Journey:** exact pickup and drop-off details, terminal where relevant, requested meeting time, and flight number for an applicable airport pickup.
- **Special requirements:** concise optional notes with examples and an assisted route for needs that require confirmation.
- **Payment preference:** cash or online methods that the operator can actually support.

Keep “Pickup time” explicitly separate from flight landing time. Do not promise flight monitoring or automatically add a landing-time offset without an approved rule. Explain luggage sizes using the operator’s definitions.

The final review shows route, time, party, vehicle class, total, inclusions, applicable conditions and payment timing. Proposed submission copy:

> Request ride\
> We’ll check your journey and confirm whether we can provide the transfer. No payment is taken at this step.

Show this qualification beside the action. Disable repeated submission only while the request is running. A network failure preserves the form and provides safe retry; a successful retry returns the same request.

### S04–S06 — Request, booking and payment

Three separate panels communicate journey status, payment and pickup details. The top panel carries the journey’s current state.

| Internal journey state | Passenger label and meaning |
|---|---|
| REQUESTED | Request received — awaiting the operator’s decision |
| CONFIRMED | Ride confirmed — the operator has accepted the transfer |
| DECLINED | Unable to confirm this ride — show reason and contact |
| CANCELLED | Ride cancelled — show time, applicable charges and refund position |
| COMPLETED | Journey completed — retain receipt and contact |
| NO_SHOW | Journey recorded as a no-show — show explanation and a way to query it |

A request acknowledgement includes reference, trip summary and the approved response expectation. Avoid invented “within five minutes” promises. In REQUESTED, show payment preference and “No payment requested yet”; no payment obligation is presented until acceptance.

For CONFIRMED, show exact pickup arrangements and whether driver details have been released. The proposed workflow reserves a named vehicle and driver internally at acceptance, while passenger-facing release is a distinct action.

| Payment state | Display |
|---|---|
| CASH_DUE | Amount due to the driver; show the agreed method |
| ONLINE_DUE | Amount due online and Pay securely |
| PROCESSING | Payment being checked; explain that the page can be revisited |
| PAID | Payment received, amount and receipt |
| REFUND_PENDING | Refund requested; status still pending |
| PARTIALLY_REFUNDED | Refunded amount and remaining charge |
| REFUNDED | Refunded amount and recorded completion |
| NOT_DUE | No payment due; show the approved waiver or zero charge without claiming payment |
| EXCEPTION | Payment needs review; show contact and safe next action |

A failed payment attempt can leave ONLINE_DUE with a retry message. Payment return pages obtain the verified server state; they must not announce success solely because the browser returned from checkout. Unpaid status does not silently cancel a confirmed journey under the proposed default. The operator decides any resulting cancellation.

Always show current charge, amount received, amount refunded and outstanding balance where relevant. A cancellation fee is explicitly labelled and uses a newly approved collection instruction. Paying it never changes the cancelled journey back to confirmed. An amended fare replaces outdated payment instructions; show a temporary collection-review state while an earlier payment is unresolved.

### S05 — Guest management

After authorised access, show current facts first: journey state, pickup, time, vehicle class, payment and contact. Follow with approved meeting instructions, released driver details and an event timeline.

“Request a change” opens a focused form with the existing values. Make clear that the current confirmed trip remains in place until the operator agrees to a replacement. Present revised fare, time and conditions together when agreement is required.

“Request cancellation” explains the operator’s approved policy and records a request; it must not falsely display CANCELLED before the server records cancellation. Show an acknowledgement and current journey state together. Expired access offers a new secure access link without revealing passenger data. The browser title, URL and share preview should not expose private journey details.

The browser that successfully submits a request receives a scoped session immediately, so the acknowledgement and management view remain available if email fails. Email is a recovery route, not the only route into the new request. For staff-entered phone bookings without email, show staff-assisted access guidance rather than inventing an email address.

### Manual-quote variant within S02–S05

An unsupported route offers a short enquiry with the journey retained. Its acknowledgement says a quote is being prepared and does not display a price or booking state. A secure offer view later shows the manager's fixed total, vehicle, inclusions, terms and expiry. The primary action is “Accept quote and request ride”; explain that the operator still needs to confirm service. Expired/replaced offers show the latest available offer or a contact/reissue action. Duplicate acceptance opens the same resulting request.

## 6. Operator experience

### S07 and S08 — Decisions and committed work

Requests opens on items awaiting a decision. Each row shows requested pickup, route, party, vehicle class, submission age, source and an attention label. Use small operational counts only when they lead to real work: awaiting decision, unassigned exception, delivery failed and payment review.

Add an Enquiries filter/tab in the same workspace. An enquiry detail reuses the journey layout, with a manager-only “Send fixed quote” form for vehicle, total, inclusions, policy and expiry. Show draft, offered, accepted, declined and expired enquiry/offer states separately from booking states. An accepted offer links to the resulting `REQUESTED` booking.

The day schedule shows confirmed work in Pakistan time, with vehicle and driver reservations, service duration and buffers. A list is the primary view; a timeline is optional later. Separate request volume from committed work. Empty-state copy explains whether filters hide results or no work exists.

On phones, each row becomes a labelled card with time, direction and status first. Filters collapse behind a clearly labelled control. Search accepts references and approved operational fields. Preserve filter and scroll position after returning from detail.

### S09 — Review and decision

Arrange trip and contact information on the left and a decision panel on the right. On mobile, put the decision panel after the essential trip facts. The operator sees requested class, party, exact addresses, tariff snapshot, relevant notes, payment preference and event history.

Acceptance requires selecting a named vehicle and driver, reviewing the reserved interval and clearing capacity or overlap conflicts. Conflicts identify the resource and affected time; never rely on a generic red border. The action reads “Confirm ride” and its confirmation summary states that the operator is committing to the trip.

Decline uses a separate, lower-emphasis destructive action with a required reason. Driver-detail release, payment collection and confirmation delivery remain separately visible operations. Reassignment previews conflicts before replacing the existing reservation. Failed notification delivery displays a retryable task; it does not erase a successful booking decision.

Show who performed each decision and when. Financial actions show amount, current state and outcome. Avoid a generic editable status dropdown that can bypass valid transitions.

### S10 and S11 — Assisted entry and tariffs

Assisted entry reuses passenger journey components. Add source (phone, WhatsApp or email), staff notes and the supplied agreement. A contact conversation becomes scheduled work only when staff records and accepts it through the same rules.

Fare administration separates draft and published rates. Each row includes origin, destination, direction, class, total and applicable dates. Preview representative journeys before publishing. Overlaps and missing mandatory values appear beside affected rows. The publication summary explains which future quotes change; existing accepted prices keep their snapshots. Keep a readable audit history.

## 7. Interaction and accessibility contract

All inputs have persistent labels, associated help and precise errors. Validate on submit, focus the first invalid field and preserve other values. Use semantic buttons, headings and forms. Comparisons announce the number of eligible classes once through a polite status message.

Target WCAG 2.2 AA across public and staff interfaces. Measure at least 4.5:1 contrast for normal text, 3:1 for qualifying large text, and 3:1 for essential control boundaries/focus indicators as applicable. Reduced-motion behavior is also an explicit project requirement; do not describe every motion preference as an AA criterion. Review at 200% zoom and at narrow reflow widths.

Controls are at least 48 px high. Focus uses a visible offset ring. Selected vehicles include a check and text; disabled options retain legible reasons. Support keyboard input, touch, text enlargement, long addresses and slow connections. Contrast must be measured on the rendered components and image crops; token choice alone is not a pass.

Keep focus on the current input during edits. On successful submission, move focus to the new result heading when navigation or a substantial view change requires it. Restore focus after dialogs close. Loading indicators describe the action; reserve their space to avoid moving controls.

## Public pages and booking

Use the compact wordmark, active destination, a single Book a transfer action and a carbon footer across the site. Below 60rem use a native modal menu with large staggered links, a close control and a labelled developer contact. Only an open modal locks background scrolling.

Give the fleet room for alternating studio views of the yellow roof-sign taxi, dark executive sedan and larger white passenger van. Keep the terminal photographs for the homepage and use the passenger pickup scene for About. Services pairs photography with indexed sections. Contact and FAQ favour readable disclosure rows. Show the developer’s number with clear demo labelling. The airport approach follows a yellow taxi moving right. The dusk executive scene, luggage assistance and family boarding photographs are illustrative.

The booking flow trades the large marketing compositions for three steps, paired controls, aligned totals and an editable review. Keep focus on the current step. Animate the current step marker and vehicle imagery independently of input and price changes. Internal pages lead with directional type, a settling photograph where present, then one-shot vehicle or row movement on entry. Keep each subject visible at rest and when motion is reduced.

## 8. Homepage motion

See the [real-time review](references/homepage-review/014/README.md). Keep scrolling native. Focus rings, the form, validation and fares remain independent of playback.

- **Opening.** Move the logo and bring the navigation to full contrast without moving its hit targets. Let each line lean into the direction of travel and return to rest. Pan with the car and ease the crop back to full width. Keep the photograph visible throughout, including on cached reloads. Use 96 ms between visual lines, with words sharing a line moving together. The photo settles over 1,240 ms. Reduce travel and scale on phones.
- **Fleet.** Bring each car in from the right over 856 ms as its roof enters the viewport. Carry its name with it over a shorter distance. Keep capacities, fares and choices stationary. Compare and select immediately.
- **Steps.** Lift each number through its own mask. Its heading and explanation follow from the side, 96 ms apart. Keep the section heading still.
- **Arrivals.** Open the photograph from the opposite edge against carbon over 1,240 ms. Let the crop settle over 1,520 ms. Start the two title lines when they enter view, independently of the photo on narrow screens. Leave the footer still.
- **Controls.** Arrows, underlines and the pressed primary action respond over 140 ms. The native disclosure opens immediately as its indicator rotates. The check mark and supporting comparison details settle over 220 ms. Selection outlines, amounts and status messages update on the same render. Editing removes old results and their motion.
- **Reduced motion.** CSS zeros durations, stagger and travel. Switching preferences reverts active GSAP work to the visible layout. Enabling motion again leaves previously introduced subjects in place.

## 9. Design tooling and review

Verify installed tools before use. Apply design guidance selectively and review the actual Next.js rendering. The specimen records the visual foundation only.

Review S01–S05 at 390 and 1440 px before polishing secondary screens; also inspect 320 px and enlarged text. Review keyboard flow, sample-to-results transitions, unsuitable vehicles, expired fares, pending payment, declined requests and a conflicting staff assignment. Approval requires working interactions and readable states, not screenshots alone.
