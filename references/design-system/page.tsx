import { formatFare } from "@/features/pricing/demo-fares";
import Image from "next/image";
import tokens from "../../data/tokens.json";
import demo from "../../data/demo-fares.json";
import canopy from "../../references/design-exploration/arrivals.webp";
import cars from "../../references/design-exploration/cars.webp";

const core = [
  "warm-white",
  "carbon",
  "graphite",
  "steel",
  "vermilion",
  "soft-orange",
] as const;
const headings = [
  ["H1", "type-h1", "Arrivals"],
  ["H2", "type-h2", "Your journey"],
  ["H3", "type-h3", "Executive"],
  ["H4", "type-h4", "Pickup details"],
];
const roles = Object.entries(tokens.colour);
const saloon = demo.vehicleClasses[0];
const fare = formatFare(demo.routes[0].pricesMinor.saloon);

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}

export default function Foundation() {
  return (
    <main id="top" className="wrap-anywhere @container">
      <div className="frame">
        <header className="divider flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="type-h4 flex items-center gap-2">
            <svg
              aria-hidden="true"
              className="h-6"
              viewBox="0 0 45 32"
              fill="currentColor"
            >
              <path d="M10 2h9L9 30H0zm16 0h9l-4 11h-9zm-8 14h12L25 30h-9l2.7-7.5h-7.5l2.3-6.5zM38 2h6L34 30h-6z" />
            </svg>
            Hailway
          </div>
          <p className="type-label">Visual foundation</p>
        </header>

        <div className="flex flex-wrap items-end justify-between gap-5 py-10 tablet:py-14">
          <h1 className="type-display-xl max-w-full">
            <span className="flex items-center gap-4">
              Islamabad
              <svg
                aria-hidden="true"
                className="hidden @min-[16rem]:block h-[0.68em] text-primary-action"
                viewBox="0 0 164 100"
                fill="currentColor"
              >
                <path d="M0 94h54l-4 6H0zm8-12h36l-4 6H8zm8-12h18l-4 6H16zM46 59l17 2 28-20-53-19 14-8 68 7L143 5c15-10 27-2 16 10l-40 31-6 45-14 9-9-38-25 15-6 13-9 5z" />
              </svg>
            </span>
            airport transfers.
          </h1>
          <p className="type-caption text-muted-foreground">
            Display XL
            <br />
            Space Grotesk 500
          </p>
        </div>
        <Image
          src={canopy}
          alt="Illustrative black saloon under an illuminated airport canopy"
          preload
          unoptimized
          className="w-full aspect-[2/1] tablet:aspect-[4/1] object-cover object-[90%_58%] rounded-image"
        />

        <section className="py-section divider">
          <h2 className="type-display mb-8">Typography</h2>
          <div className="grid grid-cols-1 gap-grid-gap tablet:grid-cols-2">
            <div>
              <p className="divider type-label pb-3">
                Space Grotesk · Display &amp; headings
              </p>
              {headings.map(([label, style, copy]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline gap-6 mt-5"
                >
                  <span className="type-caption text-muted-foreground">
                    {label}
                  </span>
                  <span className={style}>{copy}</span>
                </div>
              ))}
            </div>
            <div className="space-y-5">
              <p className="divider type-label pb-3">
                Geist · Interface &amp; numbers
              </p>
              <p className="type-body-large">
                Compare fares for the whole car.
              </p>
              <p className="type-body">
                Choose a car with enough seats and space for your bags.
              </p>
              <p className="type-body-small text-muted-foreground">
                In this example, one bag means a standard suitcase.
              </p>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="type-label">Pickup time</p>
                  <time className="type-body-large">10:30</time>
                  <p className="type-caption text-muted-foreground">
                    Pakistan time
                  </p>
                </div>
                <div className="text-right">
                  <p className="type-price">{fare}</p>
                  <p className="type-caption">Sample fare · One way</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-section divider">
          <h2 className="type-h2 mb-8">Colour roles</h2>
          <div className="grid grid-cols-2 @min-[16rem]:grid-cols-3 gap-y-4 @min-[45rem]:grid-cols-6">
            {core.map((name) => (
              <div key={name}>
                <div
                  className="h-20 tablet:h-32"
                  style={{
                    background: tokens.palette[name],
                    border:
                      name === "warm-white"
                        ? "1px solid var(--color-divider)"
                        : undefined,
                  }}
                />
                <p className="type-label mt-3 capitalize">
                  {name.replace("-", " ")}
                </p>
                <p className="type-caption text-muted-foreground">
                  {tokens.palette[name]}
                </p>
              </div>
            ))}
          </div>
          <ul className="mt-8 grid gap-x-grid-gap gap-y-3 mobile:grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4">
            {roles.map(([role]) => (
              <li
                key={role}
                className="type-body-small flex items-center gap-2"
              >
                <span
                  className="size-5 shrink-0 border border-divider"
                  style={{ background: `var(--color-${role})` }}
                />
                <span className="first-letter:uppercase">
                  {role.replaceAll("-", " ")}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="py-section divider">
          <h2 className="type-h2 mb-8">Controls</h2>
          <div className="grid grid-cols-1 gap-grid-gap desktop:grid-cols-2">
            <div className="space-y-6">
              <div className="flex flex-wrap gap-4">
                <button className="action action-primary">
                  Compare fares <Arrow />
                </button>
                <button className="action">Edit journey</button>
                <button
                  className="action action-icon"
                  aria-label="Next vehicle"
                >
                  <Arrow />
                </button>
                <button className="action action-text">Contact</button>
              </div>
              <div className="flex flex-wrap gap-4">
                <span className="action action-primary bg-primary-action-hover pointer-events-none">
                  Hover <Arrow />
                </span>
                <span
                  className="action outline-solid outline-focus pointer-events-none"
                  style={{
                    outlineWidth: "var(--stroke-focus)",
                    outlineOffset: "var(--stroke-focus-offset)",
                  }}
                >
                  Focus
                </span>
                <button className="action" disabled>
                  Disabled
                </button>
              </div>
              <p className="type-body-small text-muted-foreground">
                Button studies only. No bookings can be made here.
              </p>
              <p className="type-body-small text-success">
                ✓ This car fits your group.
              </p>
              <p className="type-body-small text-warning">
                Limited space for bags. Check the luggage limit.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-field-gap tablet:grid-cols-2">
              <label>
                <span className="field-label">Pickup</span>
                <input
                  className="field"
                  defaultValue={demo.locations[0].label}
                />
              </label>
              <label>
                <span className="field-label">Vehicle class</span>
                <select className="field">
                  {demo.vehicleClasses.map((v) => (
                    <option key={v.id}>{v.name}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="field-label">Date</span>
                <input
                  type="date"
                  className="field"
                  defaultValue="2026-12-19"
                />
              </label>
              <label>
                <span className="field-label">Time</span>
                <input
                  type="time"
                  className="field"
                  defaultValue={demo.initialJourney.pickupLocalTime}
                />
              </label>
              <div>
                <label htmlFor="party" className="field-label">
                  Passengers
                </label>
                <input
                  className="field"
                  id="party"
                  type="number"
                  min="1"
                  aria-invalid="true"
                  aria-describedby="party-error"
                  defaultValue="0"
                />
                <p className="field-error" id="party-error">
                  Enter at least one passenger.
                </p>
              </div>
              <label>
                <span className="field-label">Bags</span>
                <input
                  className="field"
                  type="number"
                  disabled
                  defaultValue={demo.initialJourney.bags}
                />
              </label>
            </div>
          </div>
        </section>

        <section className="py-section">
          <h2 className="type-h2 mb-4">Vehicle comparison</h2>
          <p className="type-body-small text-muted-foreground mb-6">
            Heathrow T5 to Paddington Station. Sample vehicle, capacity and
            one-way fare.
          </p>
          <div className="comparison-row">
            <div className="overflow-hidden aspect-[2/1] mix-blend-multiply">
              <Image
                loading="eager"
                src={cars}
                unoptimized
                alt=""
                className="w-full h-auto"
              />
            </div>
            <div>
              <h3 className="type-h3">{saloon.name}</h3>
              <p className="type-body mt-2">
                {saloon.passengerLimit} people · {saloon.bagLimit} bags
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 tablet:flex-col tablet:items-end">
              <p className="type-price">{fare}</p>
              <label className="type-label min-h-control cursor-pointer flex gap-2 items-center">
                <input
                  type="checkbox"
                  aria-label="Select saloon"
                  defaultChecked
                  className="peer size-5 accent-foreground"
                />
                <span className="peer-checked:hidden">Select</span>
                <span className="hidden peer-checked:inline">Selected</span>
              </label>
            </div>
          </div>
          <details className="disclosure mt-4">
            <summary>What does the fare cover?</summary>
            <p className="type-body mb-4">
              This sample fare covers one vehicle for a one-way journey.
            </p>
          </details>
        </section>
      </div>

      <section className="inverse py-section">
        <div className="frame">
          <h2 className="type-h2">Space &amp; structure</h2>
          <p className="type-body-small text-inverse-muted mt-4">
            Spacing in pixels at the default text size
          </p>
          <div className="flex flex-wrap gap-4 my-8 items-end">
            {[1, 2, 3, 4, 6, 8, 12, 16, 20, 24, 28].map((n) => (
              <div className="type-caption" key={n}>
                <div
                  className="bg-primary-action mb-2 h-6"
                  style={{ width: `calc(${n} * var(--spacing))` }}
                />
                {n * 4}
              </div>
            ))}
          </div>
          {Object.entries(tokens.container).map(([name, width]) => (
            <div
              key={name}
              className="flex flex-wrap pt-2 mt-5 justify-between border-t border-inverse-muted type-label capitalize"
              style={{ maxWidth: `var(--container-${name})` }}
            >
              <span>{name}</span>
              <span className="normal-case">{width} max</span>
            </div>
          ))}
          <a className="action action-text mt-8" href="#top">
            Back to top
          </a>
        </div>
      </section>
    </main>
  );
}
