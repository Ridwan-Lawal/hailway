"use client";
import { demo } from "@/lib/demo";

import { PageMotion } from "@/components/motion/page-motion";
import Link from "next/link";
import { useRef, useLayoutEffect } from "react";
import { locations } from "../../../data/demo-fares.json";
import { compareFares, formatFare } from "../pricing/demo-fares";
import { VehicleImage } from "../pricing/vehicle-image";
import { Action } from "@/components/layout/action";
import { Progress } from "./progress";
import { useBooking } from "./session";

const date = new Intl.DateTimeFormat(demo.locale, {
  dateStyle: "long",
  timeZone: demo.timeZone,
});
const place = (id: string) => locations.find((item) => item.id === id)?.label;

export function Review() {
  const { comparison, finish, reset } = useBooking();
  const heading = useRef<HTMLHeadingElement>(null);
  const done = comparison.kind === "complete";
  const expired = comparison.kind === "expired";
  useLayoutEffect(() => {
    if (done || expired) {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [done, expired]);
  if (done)
    return (
      <PageMotion>
        <section className="frame py-section">
          <p className="section-index">Hailway demo</p>
          <h1
            data-entry
            tabIndex={-1}
            ref={heading}
            className="type-display max-w-[16ch]"
          >
            Your demo journey is complete
            <span className="text-primary-action">.</span>
          </h1>
          <p className="type-body-large my-8">
            No ride has been booked and no payment has been taken.
          </p>
          <div className="flex flex-wrap gap-5 items-center">
            <Link
              href="/book"
              prefetch={false}
              onNavigate={reset}
              className="action action-primary"
            >
              Start another journey
            </Link>
            <Link
              href="/"
              prefetch={false}
              onNavigate={reset}
              className="inline-action"
            >
              Return to the homepage
            </Link>
            <Link
              href="/fleet"
              prefetch={false}
              onNavigate={reset}
              className="inline-action"
            >
              Explore the fleet
            </Link>
          </div>
        </section>
      </PageMotion>
    );

  const journey = comparison.kind === "submitted" ? comparison.journey : null;
  const result = journey && compareFares(journey);
  const vehicle =
    result?.kind === "priced" &&
    comparison.kind === "submitted" &&
    result.options.find(
      (option) =>
        option.id === comparison.selectedId && !option.exceeded.length,
    );
  if (!journey || !vehicle)
    return (
      <PageMotion>
        <section className="frame py-section">
          <h1 className="type-h1" data-entry tabIndex={-1} ref={heading}>
            {expired ? "Choose a later pickup" : "Start with a journey"}
            <span className="text-primary-action">.</span>
          </h1>
          <p className="my-6 type-body-large max-w-[40ch]">
            {expired
              ? "Your pickup time has passed. Update the date or time and compare fares again. No ride has been booked."
              : "There’s no car to review yet. Choose a journey and a vehicle in this tab. Refreshing clears the demo."}
          </p>
          {expired ? (
            <Action href="/book#edit">Edit journey</Action>
          ) : (
            <Action>Plan a journey</Action>
          )}
        </section>
      </PageMotion>
    );
  return (
    <PageMotion step={3}>
      <Progress step={3} />
      <div className="frame py-10 pb-section grid @4xl:grid-cols-2 items-start gap-grid-gap @4xl:gap-[6%]">
        <div>
          <h1 className="type-h1" data-entry>
            Review your journey<span className="text-primary-action">.</span>
          </h1>
          <div className="max-w-[32rem] mx-auto @max-4xl:w-3/4" data-car>
            <VehicleImage id={vehicle.id} eager />
          </div>
          <div className="flex gap-3 flex-wrap justify-between items-center divider pb-3">
            <h2 className="type-h3">{vehicle.name}</h2>
            <Link
              prefetch={false}
              className="inline-action"
              href="/book#choose"
            >
              Change vehicle
            </Link>
          </div>
        </div>
        <div>
          <dl className="review-list">
            {[
              ["Pickup", place(journey.originId)],
              ["Drop-off", place(journey.destinationId)],
              ["Pickup date", date.format(new Date(journey.pickupInstant))],
              [demo.timeLabel, journey.pickupLocalTime],
              ["Passengers", journey.passengers],
              ["Standard bags", journey.bags],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex flex-wrap gap-x-6 justify-between py-3 divider"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/book#edit" prefetch={false} className="inline-action">
            Edit journey
          </Link>
          <div className="mt-6 flex justify-between flex-wrap gap-4 items-center">
            <h2 className="type-h4">Total sample fare</h2>
            <p className="type-price">{formatFare(vehicle.priceMinor)}</p>
          </div>
          <p className="type-body-small text-muted-foreground mt-2">
            One way, for the whole car. Completing this demo won’t book a ride
            or take payment.
          </p>
          <button
            className="action action-primary w-full mt-6"
            type="button"
            onClick={finish}
          >
            Complete demo
          </button>
        </div>
      </div>
    </PageMotion>
  );
}
