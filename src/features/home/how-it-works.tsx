const steps = [
  [
    "Tell us where.",
    "Set your pickup, destination, date and time. Add the number of passengers and bags.",
  ],
  [
    "Compare your options.",
    "Compare fixed sample fares for the whole car. Check there’s room for everyone and their luggage.",
  ],
  [
    "Choose your car.",
    "Select a car that fits and review your journey details. This demo won’t book a ride.",
  ],
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works"
      className="grid gap-8 @3xl:gap-grid-gap @3xl:grid-cols-[1fr_1.25fr] pb-section wrap-anywhere"
    >
      <h2
        id="how-it-works"
        tabIndex={-1}
        className="type-h1 @max-[10rem]:type-h3 scroll-mt-8 self-start"
      >
        <span className="block">Your journey,</span> simplified
        <span className="text-primary-action">.</span>
      </h2>
      <ol role="list" className="border-t border-foreground">
        {steps.map(([heading, copy], index) => (
          <li
            key={heading}
            className="divider flex flex-wrap items-start gap-x-grid-gap gap-y-2 py-5 @compact:py-7"
          >
            <span
              className="type-h2 tabular-nums text-muted-foreground w-[1.3em]"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 min-w-[min(100%,12rem)]">
              <h3 className="type-h4">{heading}</h3>
              <p className="text-muted-foreground mt-2 max-w-[50ch] text-pretty">
                {copy}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
