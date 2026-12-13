import { demo } from "@/lib/demo";
import type { Temporal as TemporalAPI } from "@js-temporal/polyfill";
import { initialJourney } from "../../../data/demo-fares.json";

// Keep the same service zone rules on native Temporal and older browsers.
const { timeZone, timeLabel } = demo;
const Temporal =
  (globalThis as { Temporal?: typeof TemporalAPI }).Temporal ??
  (await import("@js-temporal/polyfill")).Temporal;

export function defaultPickupDate(now: number) {
  return Temporal.Instant.fromEpochMilliseconds(now)
    .toZonedDateTimeISO(timeZone)
    .toPlainDate()
    .add({ days: initialJourney.pickupDateOffsetCalendarDays })
    .toString();
}

export function parsePickupDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) {
    return null;
  }
  try {
    return Temporal.PlainDate.from(value);
  } catch (error) {
    if (error instanceof RangeError) return null;
    throw error;
  }
}

export function resolvePickup(
  date: TemporalAPI.PlainDate,
  time: string,
  now: number,
) {
  const local = date.toPlainDateTime(time);
  // A skipped time cannot round-trip. A repeated time maps to two instants.
  const earlier = local.toZonedDateTime(timeZone, {
    disambiguation: "earlier",
  });
  const later = local.toZonedDateTime(timeZone, { disambiguation: "later" });

  if (!earlier.toPlainDateTime().equals(local)) {
    return {
      error: "The clocks move forward and skip this time. Choose another time.",
    } as const;
  }
  if (!earlier.equals(later)) {
    return {
      error:
        "This time occurs twice when the clocks go back. Choose another time.",
    } as const;
  }
  if (earlier.epochMilliseconds <= now) {
    const today = Temporal.Instant.fromEpochMilliseconds(now)
      .toZonedDateTimeISO(timeZone)
      .toPlainDate();
    return date.equals(today)
      ? ({ error: `Choose a later pickup time (${timeLabel}).` } as const)
      : ({
          dateError: `Choose today or a later date (${timeLabel}).`,
        } as const);
  }

  return {
    timeZone,
    pickupOffset: earlier.offset,
    pickupInstant: earlier.toInstant().toString(),
  };
}
