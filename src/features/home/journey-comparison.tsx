"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import { JourneySubmission } from "@/features/journey/journey-form";
import type { ValidatedJourney } from "@/features/journey/validate-journey";
import { Fleet } from "@/features/pricing/fleet";

type State =
  | { kind: "initial" | "obsolete" }
  | { kind: "submitted"; journey: ValidatedJourney; selectedId: string | null };

export function JourneyComparison({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({ kind: "initial" });

  function submit(journey: ValidatedJourney | null) {
    if (!journey) {
      setState((current) =>
        current.kind === "submitted" ? { kind: "obsolete" } : current,
      );
      return;
    }
    setState({ kind: "submitted", journey, selectedId: null });
  }

  const journey = state.kind === "submitted" ? state.journey : null;
  // Focus committed results independently of decorative transitions.
  useLayoutEffect(() => {
    if (!journey) return;
    const target = document.getElementById("vehicles");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start" });
  }, [journey]);

  return (
    <>
      <JourneySubmission value={submit}>{children}</JourneySubmission>
      <Fleet
        journey={journey}
        obsolete={state.kind === "obsolete"}
        selectedId={state.kind === "submitted" ? state.selectedId : null}
        onSelect={(selectedId) => {
          if (state.kind === "submitted") setState({ ...state, selectedId });
        }}
      />
    </>
  );
}
