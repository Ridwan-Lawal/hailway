# Islamabad demonstration · 015B

[Desktop recording](desktop.mp4) · [Mobile recording](mobile.mp4) · [Studio comparison](vehicles.webp) · [Image sources](../../asset-review/manifest.md)

Both recordings show real-time production playback in local Chrome at 25 fps. Start on the homepage, explore the fleet, switch to F-7 Markaz in the booking flow, select Executive, review PKR 5,000, complete the demo and inspect the contact page. The email disclosure stays local. The separate WhatsApp probe intercepts navigation before network access.

| View | Desktop 1440 × 900 | Mobile 390 × 844 |
|---|---|---|
| Homepage | [Desktop](home-1440.jpg) | [Mobile](home-390.jpg) · [Menu](menu-390.jpg) |
| Vehicles | [Desktop](fleet-1440.jpg) | [Mobile](fleet-390.jpg) |
| Proposed services | [Desktop](services-1440.jpg) | [Mobile](services-390.jpg) |
| About | [Desktop](about-1440.jpg) | [Mobile](about-390.jpg) |
| Contact | [Desktop](contact-1440.jpg) | [Mobile](contact-390.jpg) |
| Questions | [Desktop](faq-1440.jpg) | [Mobile](faq-390.jpg) |
| Journey | [Desktop](book-1440.jpg) | [Mobile](book-390.jpg) |
| Blue Area fares | [Desktop](vehicle-1440.jpg) | [Mobile](vehicle-390.jpg) |
| F-7 Markaz fares | [Desktop](f7-markaz-1440.jpg) | [Mobile](f7-markaz-390.jpg) |
| Selection | [Desktop](selected-1440.jpg) | [Mobile](selected-390.jpg) |
| Review | [Desktop](review-1440.jpg) | [Mobile](review-390.jpg) |
| Completion | [Desktop](complete-1440.jpg) | [Mobile](complete-390.jpg) |
| Unsupported direction | [Desktop](unsupported-1440.jpg) | [Mobile](unsupported-390.jpg) |
| Over capacity | [Desktop](no-fit-1440.jpg) | [Mobile](no-fit-390.jpg) |
| Direct review recovery | [Desktop](review-recovery-1440.jpg) | [Mobile](review-recovery-390.jpg) |
| Expired pickup | [Desktop](expired-1440.jpg) | [Mobile](expired-390.jpg) |

## Checks

- [Measurements](measurements.json) cover 115 reduced-motion layout checks at 320, 360, 390, 768, 1024, 1280, 1440 and 1920 CSS pixels, plus 29 checks at 320 and 768 with forced colours and doubled root text size. No horizontal overflow or page errors observed. Full-page stills use reduced motion and load off-screen images for review. See the [enlarged selection](enlarged-selected-320.jpg) and [menu](enlarged-menu-320.jpg).
- Separate Chrome probes observed computed transforms on animation frames during fresh development and production visits, scrolling and internal navigation. Production also covered cached reloads, hard reloads and 4× CPU slowdown with 150 ms latency and 200,000 bytes/s downstream. No seeking or playback controls. Peak headline travel was about 72 px desktop and 36 px mobile. The taxi moved 66 and 11 px respectively while scaling to 1.14 and 1.10. Peak fleet image translation on /fleet was 159 and 75 px. These are local observations, not field performance data.
- [Keyboard focus](whatsapp-1280.jpg) and [WhatsApp interception](whatsapp.json) show the developer destination, external request count and exact greeting. Automatic visits to the eight routes generated no external HTTP requests. Keyboard activation produced a single intercepted GET without a referrer or body. No message was sent. The recipient account and delivery were not tested.
- Chrome ran 36 browser tests. Headless Firefox 157 at 1366 px and WebKitGTK at 390 px each showed PKR 3,000, moved focus to vehicle choice, reviewed Executive at PKR 4,500, completed locally and opened the FAQ. Firefox used native Temporal and WebKitGTK used the fallback.

## Remaining checks before sharing

Use a separately approved protected preview. Confirm signed-out denial of pages and assets, then check the eight routes with an authorised reviewer. Verify noindex and nofollow, the active taxi crop, both airport routes, expired pickup recovery, clearing results on edit and the developer label. Keep WhatsApp intercepted in tests. No customer data or live ride requests.

On Android Chrome and iPhone Safari check native date/time pickers, Pakistan midnight with a different device timezone, keyboard overlap, menu return focus, touch scrolling, reduced motion, enlarged text and screen-reader announcements through review. Verify any external handoff only with approval. Confirm the operator’s identity, coverage, photos, tariffs, luggage policy and contact channels before live use.
