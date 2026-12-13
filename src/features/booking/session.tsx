"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type {
  JourneyInput,
  ValidatedJourney,
} from "../journey/validate-journey";

type Comparison =
  | { kind: "initial" | "obsolete" | "expired" | "complete" }
  | { kind: "submitted"; journey: ValidatedJourney; selectedId: string | null };

type Session = {
  draft: JourneyInput | null;
  comparison: Comparison;
};

const empty: Session = { draft: null, comparison: { kind: "initial" } };
const Booking = createContext<{
  session: Session;
  update: React.Dispatch<React.SetStateAction<Session>>;
} | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [session, update] = useState(empty);
  return <Booking value={{ session, update }}>{children}</Booking>;
}

export function useBooking() {
  const booking = useContext(Booking);
  if (!booking) throw new Error("Missing booking provider");
  const { session, update } = booking;
  return {
    ...session,
    change(draft: JourneyInput, journey: ValidatedJourney | null) {
      update((current) => ({
        draft,
        comparison: journey
          ? { kind: "submitted", journey, selectedId: null }
          : {
              kind:
                current.comparison.kind === "initial" ? "initial" : "obsolete",
            },
      }));
    },
    select(selectedId: string) {
      update((current) =>
        current.comparison.kind === "submitted"
          ? { ...current, comparison: { ...current.comparison, selectedId } }
          : current,
      );
    },
    finish() {
      // A review can stay open past pickup. Compare the resolved instant,
      // including its service timezone offset, at the moment of activation.
      const now = Date.now();
      update((current) => {
        const { comparison } = current;
        if (comparison.kind !== "submitted" || !comparison.selectedId)
          return current;
        return Date.parse(comparison.journey.pickupInstant) > now
          ? { draft: null, comparison: { kind: "complete" } }
          : { draft: current.draft, comparison: { kind: "expired" } };
      });
    },
    reset() {
      update(empty);
    },
  };
}
