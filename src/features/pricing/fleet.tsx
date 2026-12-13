import Image from "next/image";
import {
  locations,
  selectionMessage,
  timeZone,
} from "../../../data/demo-fares.json";
import type { ValidatedJourney } from "../journey/validate-journey";
import {
  compareFares,
  fleet,
  formatFare,
  type FareOption,
  type Comparison,
} from "./demo-fares";

const pickupDate = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  day: "numeric",
  month: "short",
  year: "numeric",
});

function JourneyDetails({ journey }: { journey: ValidatedJourney }) {
  const {
    originId,
    destinationId,
    passengers,
    bags,
    pickupInstant,
    pickupLocalTime,
  } = journey;
  const place = (id: string) =>
    locations.find((location) => location.id === id)?.label;
  return (
    <div className="journey-details space-y-1">
      <p className="font-medium">
        {place(originId)} to {place(destinationId)}
      </p>
      <p className="text-muted-foreground type-body-small">
        <time dateTime={pickupInstant}>
          {pickupDate.format(new Date(pickupInstant))}, {pickupLocalTime} London
          time
        </time>
        <span className="block">
          {passengers} {passengers === 1 ? "passenger" : "passengers"} · {bags}{" "}
          {bags === 1 ? "bag" : "bags"}
        </span>
      </p>
    </div>
  );
}

function capacityReason({ exceeded }: FareOption) {
  if (exceeded.length === 2)
    return "Too few seats and too little luggage space.";
  return exceeded.includes("passengers")
    ? "Too few seats."
    : "Too little luggage space.";
}

function comparisonMessage(
  result: Comparison | null,
  count: number,
  obsolete: boolean,
) {
  switch (result?.kind) {
    case "unsupported":
      return "There’s no sample fare for this direction. Try another route.";
    case "no-fit":
      return "None of the sample vehicles can carry your group and luggage.";
    case "priced":
      return count === 1
        ? "1 vehicle fits your journey."
        : count + " vehicles fit your journey.";
    default:
      return obsolete
        ? "Your journey has changed. Compare fares again to choose a car."
        : "Compare fares for your journey to choose a car.";
  }
}

type Props = {
  journey: ValidatedJourney | null;
  obsolete: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function Fleet({ journey, obsolete, selectedId, onSelect }: Props) {
  const comparison = journey && compareFares(journey);
  const options =
    comparison && comparison.kind !== "unsupported" ? comparison.options : [];
  const suitable = options.filter((option) => !option.exceeded.length);
  const selected = suitable.find((option) => option.id === selectedId);
  const message = comparisonMessage(comparison, suitable.length, obsolete);

  return (
    <section
      aria-labelledby="vehicles"
      className="pt-4 @compact:pt-10 pb-section wrap-anywhere"
    >
      <div className="grid gap-4 @3xl:grid-cols-[1.25fr_1fr] @3xl:items-center @3xl:gap-grid-gap mb-6 @compact:mb-10">
        <h2
          tabIndex={-1}
          id="vehicles"
          className="type-h1 scroll-mt-8 @3xl:scroll-mt-20"
        >
          Choose your car<span className="text-primary-action">.</span>
        </h2>
        <div>
          {journey && <JourneyDetails journey={journey} />}
          <div className="flex flex-wrap gap-x-4 items-center">
            <p role="status" className={journey ? "type-label" : "type-body"}>
              {message}
            </p>
            <a
              href="#journey"
              className="type-label underline underline-offset-4 inline-flex items-center min-h-control"
            >
              {journey ? "Edit journey" : "Go to journey"}
            </a>
            {(comparison?.kind === "unsupported" ||
              comparison?.kind === "no-fit") && (
              <a
                href="#contact"
                className="type-label underline underline-offset-4 inline-flex items-center min-h-control"
              >
                Contact options
              </a>
            )}
          </div>
        </div>
      </div>

      <fieldset className="min-w-0">
        <legend className="sr-only">
          Choose a vehicle for your sample journey
        </legend>
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 pb-3 type-body-small text-muted-foreground">
          <p>Illustrative vehicles · One bag is a standard suitcase</p>
          {options.length > 0 && <p>Sample fares · Per vehicle, one way</p>}
        </div>
        {fleet.map((vehicle) => {
          const { id, name, passengerLimit, bagLimit } = vehicle;
          const fare = options.find((option) => option.id === id);
          const checked = selected?.id === id;
          return (
            <div
              key={id}
              className="comparison-row grid-cols-[0.9fr_1.1fr] gap-3 py-5 px-2 -mt-px @max-[17rem]:grid-cols-1 @compact:grid-cols-[27%_1fr_30%] @compact:gap-grid-gap @compact:px-5 @5xl:grid-cols-[27%_1fr_14%_26%] @5xl:px-8"
            >
              <Image
                src={`/images/vehicles/${id.replaceAll("_", "-")}.webp`}
                alt=""
                width={960}
                height={540}
                loading="lazy"
                unoptimized
                className="w-full h-auto object-contain"
              />
              <div
                className={`grid gap-2 ${fare ? "@5xl:contents" : "@compact:contents"}`}
              >
                <h3 className="type-h3">{name}</h3>
                <div
                  id={`capacity-${id}`}
                  className={`type-body-small text-muted-foreground grid gap-1 @5xl:type-body ${fare ? "" : "@compact:justify-self-end @5xl:col-span-2 @5xl:grid-cols-2 @5xl:gap-12"}`}
                >
                  <span className="flex items-center gap-2">
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <circle cx="10" cy="6" r="3.5" />
                      <path d="M3 18v-1a7 5 0 0 1 14 0v1" />
                    </svg>
                    {passengerLimit} passengers
                  </span>
                  <span className="flex items-center gap-2">
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="3.5" y="5" width="13" height="12" rx="2" />
                      <path d="M7 5V2h6v3m-7 12v2m8-2v2M8 8v6m4-6v6" />
                    </svg>
                    {bagLimit} bags
                  </span>
                </div>
              </div>
              {fare && (
                <div className="flex flex-wrap items-start justify-between gap-2 col-span-full @compact:col-span-1 @compact:flex-col @compact:items-end @5xl:flex-row @5xl:items-center">
                  <div
                    id={`fare-${id}`}
                    className="flex flex-col @compact:items-end"
                  >
                    <span className="type-price">
                      {formatFare(fare.pricePence)}
                    </span>
                    <span className="type-caption text-muted-foreground">
                      Sample fare
                    </span>
                  </div>
                  {fare.exceeded.length ? (
                    <p className="type-label max-w-[15ch] text-right">
                      {capacityReason(fare)}
                    </p>
                  ) : (
                    <VehicleChoice
                      fare={fare}
                      checked={checked}
                      onSelect={onSelect}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </fieldset>
      <p role="status" className="sr-only">
        {selected &&
          `${selected.name} selected. Sample fare ${formatFare(selected.pricePence)}. ${selectionMessage}`}
      </p>
      {selected && journey && (
        <section
          id="selection"
          tabIndex={-1}
          aria-labelledby="summary-title"
          className="grid gap-5 mt-8 bg-secondary-surface p-5 @max-[17rem]:px-2 @compact:p-8 @compact:grid-cols-[1fr_auto]"
        >
          <div className="space-y-3">
            <h3 id="summary-title" className="type-h3">
              Your selection
            </h3>
            <JourneyDetails journey={journey} />
          </div>
          <div className="@compact:text-right">
            <p className="type-h4">{selected.name}</p>
            <p className="type-price">{formatFare(selected.pricePence)}</p>
            <p className="type-body-small">
              Sample fare · Per vehicle, one way
            </p>
          </div>
          <div className="col-span-full flex flex-wrap items-center justify-between gap-x-6 border-t border-divider pt-3">
            <strong className="font-medium">{selectionMessage}</strong>
            <div className="flex flex-wrap gap-x-5 type-label">
              <a
                className="inline-flex items-center min-h-control underline underline-offset-4"
                href="#vehicles"
              >
                Change vehicle
              </a>
              <a
                className="inline-flex items-center min-h-control underline underline-offset-4"
                href="#journey"
              >
                Edit journey
              </a>
            </div>
          </div>
        </section>
      )}
    </section>
  );
}

function VehicleChoice({
  fare,
  checked,
  onSelect,
}: {
  fare: FareOption;
  checked: boolean;
  onSelect: Props["onSelect"];
}) {
  return (
    <div className="relative grid grid-cols-1 min-w-0 max-w-full justify-items-center">
      <label className="relative flex justify-center items-center gap-2 min-h-control w-32 max-w-full rounded-button border border-control-border cursor-pointer hover:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-focus">
        <input
          type="radio"
          className="absolute inset-0 size-full cursor-pointer opacity-0"
          name="vehicle"
          value={fare.id}
          checked={checked}
          aria-label={`Choose ${fare.name}`}
          aria-describedby={`capacity-${fare.id} fare-${fare.id}`}
          onChange={() => onSelect(fare.id)}
        />
        <span className="grid place-items-center rounded-full size-4 border border-current">
          {checked && (
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              aria-hidden="true"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            >
              <path d="m2 6 3 3 5-6" />
            </svg>
          )}
        </span>
        <span className="type-label">{checked ? "Selected" : "Choose"}</span>
      </label>
      {checked && (
        <a
          href="#selection"
          className="type-label underline underline-offset-4 min-h-control flex items-center @5xl:absolute @5xl:top-full"
        >
          View summary
        </a>
      )}
    </div>
  );
}
