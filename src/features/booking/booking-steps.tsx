"use client";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { PageMotion } from "@/components/motion/page-motion";
import Image from "next/image";
import { useBooking } from "./session";
import { JourneyForm } from "../journey/journey-form";
import { Fleet } from "../pricing/fleet";
import { Progress } from "./progress";

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
  };
}
const readStep = () => location.hash;

export function BookingSteps() {
  const { comparison } = useBooking();
  const hash = useSyncExternalStore(subscribe, readStep, () => "");
  const choosing = hash === "#choose" && comparison.kind === "submitted";
  useLayoutEffect(() => {
    if (!hash) return;
    const target = document.getElementById(
      choosing ? "book-vehicles" : "book-title",
    );
    target?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [hash, choosing]);

  return (
    <PageMotion step={choosing ? 2 : 1}>
      <Progress step={choosing ? 2 : 1} />
      {choosing ? (
        <div className="frame" key="choice">
          <h1 className="sr-only">Choose a vehicle</h1>
          <Fleet dedicated />
        </div>
      ) : (
        <div className="frame grid gap-grid-gap @4xl:grid-cols-[1fr_0.94fr] @4xl:gap-[7%] items-start pt-8 pb-section @4xl:pt-14">
          <div>
            <h1
              className="type-display"
              id="book-title"
              tabIndex={-1}
              data-entry
            >
              Your journey<span className="text-primary-action">.</span>
            </h1>
            <p
              className="type-body text-muted-foreground mt-4 max-w-[38ch]"
              data-lead
            >
              Compare one-way sample fares for the whole car. No booking or
              payment is made.
            </p>
            <div className="route-photo aspect-[2.25] mt-8 hidden @4xl:block">
              <Image
                data-pan
                src="/images/hero/approach-mobile.webp"
                width={1168}
                height={500}
                unoptimized
                alt="Yellow taxi on the airport approach"
              />
            </div>
          </div>
          <section aria-label="Journey details" className="@container min-w-0">
            <JourneyForm dedicated />
          </section>
        </div>
      )}
    </PageMotion>
  );
}
