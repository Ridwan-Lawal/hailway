import { locations } from "../../../data/demo-fares.json";
import { parsePickupDate, resolvePickup } from "./service-time";

export type JourneyInput = {
  originId: string;
  destinationId: string;
  pickupLocalDate: string;
  pickupLocalTime: string;
  passengers: string;
  bags: string;
};

export type JourneyErrors = Partial<Record<keyof JourneyInput, string>>;

export type ValidatedJourney = Readonly<
  Omit<JourneyInput, "passengers" | "bags"> & {
    passengers: number;
    bags: number;
    timeZone: string;
    pickupOffset: string;
    pickupInstant: string;
  }
>;

type JourneyResult =
  | { valid: false; errors: JourneyErrors }
  | { valid: true; journey: ValidatedJourney };

function count(value: string, minimum: number) {
  // Validate the text before conversion so rounding cannot hide a fraction.
  if (!/^\d+$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) && number >= minimum ? number : null;
}

export function validateJourney(
  input: JourneyInput,
  now = Date.now(),
): JourneyResult {
  const errors: JourneyErrors = {};
  const originId = input.originId.trim();
  const destinationId = input.destinationId.trim();
  if (!locations.some(({ id }) => id === originId)) {
    errors.originId = "Choose a pickup location from the list.";
  }
  if (!locations.some(({ id }) => id === destinationId)) {
    errors.destinationId = "Choose a drop-off location from the list.";
  } else if (originId === destinationId) {
    errors.destinationId = "Choose a different drop-off location.";
  }

  const { pickupLocalDate, pickupLocalTime } = input;
  const date = parsePickupDate(pickupLocalDate);
  if (!date) errors.pickupLocalDate = "Enter a valid pickup date.";
  const validTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(pickupLocalTime);
  if (!validTime) errors.pickupLocalTime = "Enter a valid pickup time.";

  const pickup =
    date && validTime ? resolvePickup(date, pickupLocalTime, now) : null;
  if (pickup?.dateError) errors.pickupLocalDate = pickup.dateError;
  if (pickup?.error) errors.pickupLocalTime = pickup.error;

  const passengers = count(input.passengers, 1);
  const bags = count(input.bags, 0);
  if (passengers === null) {
    errors.passengers = input.passengers.trim()
      ? "Enter a whole number of 1 or more."
      : "Enter the number of passengers.";
  }
  if (bags === null) {
    errors.bags = input.bags.trim()
      ? "Enter a whole number of 0 or more."
      : "Enter the number of bags, or 0 for none.";
  }

  if (
    !pickup?.pickupInstant ||
    passengers === null ||
    bags === null ||
    Object.keys(errors).length
  ) {
    return { valid: false, errors };
  }
  return {
    valid: true,
    journey: {
      originId,
      destinationId,
      pickupLocalDate,
      pickupLocalTime,
      ...pickup,
      passengers,
      bags,
    },
  };
}
