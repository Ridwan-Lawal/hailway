const channels = [
  [
    "WhatsApp",
    "In a message, include your pickup point, destination, date and London pickup time. Add the number of passengers and bags.",
  ],
  [
    "Telephone",
    "Have your route and travel time to hand. Mention how many people are travelling and any bulky items, such as a pushchair.",
  ],
  [
    "Email",
    "Put your travel date and route in the subject line. Include your pickup time, passenger count and luggage details in the email.",
  ],
];

export function ContactSection() {
  return (
    <section className="inverse" aria-labelledby="contact">
      <div className="frame grid gap-8 py-section @3xl:grid-cols-[1.25fr_1fr] @3xl:gap-grid-gap wrap-anywhere">
        <div>
          <h2
            id="contact"
            tabIndex={-1}
            className="type-h1 @max-[12rem]:type-h3 scroll-mt-8 text-balance"
          >
            Going somewhere else?
          </h2>
          <p className="mt-5 text-inverse-muted max-w-[40ch] text-pretty">
            These contact options are for the demo. Open one to see which
            details to have ready. Nothing is sent.
          </p>
        </div>
        <div className="border-t border-inverse-muted/35">
          {channels.map(([name, info]) => (
            <details key={name} className="disclosure border-inverse-muted/35">
              <summary className="flex items-center gap-4 justify-between list-none py-5 hover:text-inverse-focus [&::-webkit-details-marker]:hidden">
                <span className="type-h4">{name}</span>
                <svg
                  aria-hidden="true"
                  className="shrink-0"
                  width="24"
                  height="24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.6"
                >
                  <path d="M3 12h18" />
                  <path d="M12 3v18" />
                </svg>
              </summary>
              <p className="pt-3 pb-6 text-inverse-muted max-w-[48ch] text-pretty">
                {info}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
