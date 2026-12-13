"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type SubmitEvent,
} from "react";
import {
  initialJourney,
  locations,
  routes,
} from "../../../data/demo-fares.json";
import { defaultPickupDate } from "./london-time";
import {
  validateJourney,
  type JourneyErrors,
  type JourneyInput,
  type ValidatedJourney,
} from "./validate-journey";

const endpoints = [
  ["originId", "Pickup"],
  ["destinationId", "Drop-off"],
] as const;

const details = [
  ["pickupLocalDate", "Pickup date", "date"],
  ["pickupLocalTime", "Pickup time", "time"],
  ["passengers", "Passengers", "number"],
  ["bags", "Bags", "number"],
] as const;

// Read the browser clock after hydration, never during static generation.
const subscribeOnce = () => () => {};
const clientDate = () => defaultPickupDate(Date.now());

function locationLabel(id: string) {
  return locations.find((location) => location.id === id)?.label;
}

export const JourneySubmission = createContext<
  (journey: ValidatedJourney | null) => void
>(() => {
  throw new Error("JourneyForm needs a submission handler");
});

export function JourneyForm() {
  const setSubmitted = useContext(JourneySubmission);
  const defaultDate = useSyncExternalStore(subscribeOnce, clientDate, () => "");
  const [fields, setFields] = useState({
    originId: initialJourney.originId,
    destinationId: initialJourney.destinationId,
    pickupLocalDate: null as string | null,
    pickupLocalTime: initialJourney.pickupLocalTime,
    passengers: String(initialJourney.passengers),
    bags: String(initialJourney.bags),
  });
  const input: JourneyInput = {
    ...fields,
    pickupLocalDate: fields.pickupLocalDate ?? defaultDate,
  };
  const [errors, setErrors] = useState<JourneyErrors>({});
  const [routeNotice, setRouteNotice] = useState("");

  function edit(changes: Partial<JourneyInput>) {
    const next = { ...input, ...changes };
    setFields(next);
    setSubmitted(null);
    setRouteNotice("");
    // Recheck existing errors only. Cross-field errors can be fixed from either field.
    if (Object.keys(errors).length) {
      const result = validateJourney(next);
      const remaining: JourneyErrors = {};
      if (!result.valid) {
        for (const field of Object.keys(errors) as (keyof JourneyInput)[]) {
          if (result.errors[field]) remaining[field] = result.errors[field];
        }
      }
      setErrors(remaining);
    }
  }

  function switchExample() {
    const [first, second] = routes;
    const { originId, destinationId } =
      input.originId === first.originId &&
      input.destinationId === first.destinationId
        ? second
        : first;
    edit({ originId, destinationId });
    setRouteNotice(
      `New example from ${locationLabel(originId)} to ${locationLabel(destinationId)}.`,
    );
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = validateJourney(input);
    setFields(input);
    setRouteNotice("");
    if (result.valid) {
      setErrors({});
      setSubmitted(result.journey);
      return;
    }

    setSubmitted(null);
    setErrors(result.errors);
    requestAnimationFrame(() => {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    });
  }

  function control(name: keyof JourneyInput) {
    return {
      id: name,
      name,
      required: true,
      value: input[name],
      onChange: (
        event: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>,
      ) => edit({ [name]: event.target.value }),
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
  }

  function error(name: keyof JourneyInput) {
    return (
      errors[name] && (
        <p className="field-error mt-2" id={`${name}-error`}>
          {errors[name]}
        </p>
      )
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form
      aria-labelledby="journey-title"
      noValidate
      onSubmit={submit}
      onInput={() => setSubmitted(null)}
    >
      <div className="flex items-baseline justify-between flex-wrap gap-x-3 gap-y-1 mb-3 @sm:mb-5">
        <h2 className="type-h4" id="journey-title">
          Sample journey
        </h2>
        <p className="type-body-small text-muted-foreground">
          One way · London time
        </p>
      </div>
      <noscript>Enable JavaScript to check this sample journey.</noscript>
      <fieldset
        className="grid min-w-0 gap-2 @sm:gap-field-gap"
        disabled={!defaultDate}
      >
        {endpoints.map(([name, label]) => (
          <div key={name} className="min-w-0">
            <label htmlFor={name} className="field-label mb-1">
              {label}
            </label>
            <div className="relative grid">
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 size-3 rounded-full border-2 border-foreground @max-[14rem]:hidden ${name === "originId" ? "bg-surface" : "bg-primary-action"}`}
              />
              <select
                {...control(name)}
                className="field col-start-1 row-start-1 appearance-none pl-10 pr-9 @max-[18rem]:text-transparent @max-[18rem]:forced-colors:[text-indent:-100vw] @max-[14rem]:pl-2"
              >
                <option value="" className="text-foreground">
                  Choose a location
                </option>
                {locations.map(({ id, label }) => (
                  <option key={id} value={id} className="text-foreground">
                    {label}
                  </option>
                ))}
              </select>
              {/* Native selects cannot wrap long names at large text sizes. */}
              <span
                aria-hidden="true"
                className="pointer-events-none relative col-start-1 row-start-1 self-center py-2 pl-10 pr-9 @min-[18rem]:hidden @max-[14rem]:pl-2 @max-[14rem]:pr-6"
              >
                {locationLabel(input[name]) ?? "Choose a location"}
              </span>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 @max-[14rem]:right-2"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="m4 7 5 5 5-5" />
              </svg>
            </div>
            {error(name)}
          </div>
        ))}
        <div className="grid grid-cols-1 gap-x-3 gap-y-2 @min-[18rem]:grid-cols-[1.12fr_1fr] @sm:grid-cols-2 @sm:gap-field-gap">
          {details.map(([name, label, type]) => (
            <div key={name} className="min-w-0">
              <label htmlFor={name} className="field-label mb-1">
                {label}
              </label>
              <input
                {...control(name)}
                type={type}
                className="field @max-[22rem]:px-2"
                min={
                  name === "passengers" ? 1 : name === "bags" ? 0 : undefined
                }
                inputMode={type === "number" ? "numeric" : undefined}
              />
              {error(name)}
            </div>
          ))}
        </div>
        <p role="alert" className="type-body-small text-error empty:hidden">
          {errorCount > 0 &&
            (errorCount === 1
              ? "Check the highlighted field."
              : `Check the ${errorCount} highlighted fields.`)}
        </p>
        <button
          type="submit"
          className="action action-primary justify-between w-full mt-1 @sm:min-h-14 @max-[16rem]:px-3"
        >
          Compare fares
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
        </button>
      </fieldset>
      <button
        type="button"
        className="action action-text type-label mx-auto flex"
        onClick={switchExample}
        disabled={!defaultDate}
      >
        Switch example route
      </button>
      <p role="status" className="sr-only">
        {routeNotice}
      </p>
    </form>
  );
}
