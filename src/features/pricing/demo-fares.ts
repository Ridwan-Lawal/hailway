import { demo } from "@/lib/demo";
import data from "../../../data/demo-fares.json";
import type { ValidatedJourney } from "../journey/validate-journey";

type Vehicle = (typeof data.vehicleClasses)[number];
type Route = Omit<(typeof data.routes)[number], "pricesMinor"> & {
  pricesMinor: Record<string, number>;
};
type Fixture = Omit<typeof data, "routes"> & { routes: Route[] };

export class InvalidFareFixture extends Error {}

function requireFixture(condition: boolean, message: string) {
  if (!condition) throw new InvalidFareFixture(message);
}

function identifiers(records: { id: string }[], kind: string) {
  requireFixture(
    Array.isArray(records) && records.length > 0,
    `Missing ${kind} records`,
  );
  const ids = new Set<string>();
  for (const record of records) {
    const id = record?.id;
    requireFixture(
      typeof id === "string" && !!id && id === id.trim() && !ids.has(id),
      `Invalid or duplicate ${kind} ID: ${id}`,
    );
    ids.add(id);
  }
  return ids;
}

// Check the local JSON once, before any customer journey can be compared.
export function readDemoFares(fixture: Fixture) {
  requireFixture(
    fixture.demoOnly &&
      fixture.schemaVersion === data.schemaVersion &&
      fixture.currency === demo.currency &&
      fixture.timeZone === demo.timeZone &&
      fixture.minorUnit === demo.minorUnit &&
      fixture.oneWayOnly &&
      !fixture.inferReverseFares &&
      fixture.priceUnit === "vehicle_per_one_way_journey",
    "Invalid sample fare settings",
  );
  const locations = identifiers(fixture.locations, "location");
  const vehicles = identifiers(fixture.vehicleClasses, "vehicle");
  identifiers(fixture.routes, "route");
  const order = new Set<number>();
  for (const {
    id,
    passengerLimit,
    bagLimit,
    displayOrder,
  } of fixture.vehicleClasses) {
    requireFixture(
      Number.isSafeInteger(passengerLimit) &&
        passengerLimit >= 1 &&
        Number.isSafeInteger(bagLimit) &&
        bagLimit >= 0,
      `Invalid capacity: ${id}`,
    );
    requireFixture(
      Number.isSafeInteger(displayOrder) && !order.has(displayOrder),
      `Invalid display order: ${id}`,
    );
    order.add(displayOrder);
  }
  const directions = new Set<string>();
  for (const { id, originId, destinationId, pricesMinor } of fixture.routes) {
    requireFixture(
      locations.has(originId) &&
        locations.has(destinationId) &&
        originId !== destinationId,
      `Invalid endpoints: ${id}`,
    );
    const key = JSON.stringify([originId, destinationId]);
    requireFixture(!directions.has(key), `Duplicate direction: ${id}`);
    directions.add(key);
    requireFixture(
      !!pricesMinor &&
        typeof pricesMinor === "object" &&
        !Array.isArray(pricesMinor) &&
        Object.keys(pricesMinor).every((key) => vehicles.has(key)),
      `Invalid vehicle prices: ${id}`,
    );
    for (const vehicle of vehicles) {
      const price = pricesMinor[vehicle];
      requireFixture(
        Object.hasOwn(pricesMinor, vehicle) &&
          Number.isSafeInteger(price) &&
          price >= 0,
        `Missing or invalid fare: ${id} / ${vehicle}`,
      );
    }
  }
  return {
    fleet: [...fixture.vehicleClasses].sort(
      (a, b) => a.displayOrder - b.displayOrder,
    ),
    routes: fixture.routes,
  };
}

const { fleet, routes } = readDemoFares(data);
export { fleet };

type Limit = "passengers" | "bags";
export type FareOption = Vehicle & {
  priceMinor: number;
  exceeded: Limit[];
};
export type Comparison =
  | { kind: "unsupported" }
  | { kind: "priced" | "no-fit"; options: FareOption[] };

export function compareFares(journey: ValidatedJourney): Comparison {
  const route = routes.find(
    ({ originId, destinationId }) =>
      originId === journey.originId && destinationId === journey.destinationId,
  );
  if (!route) return { kind: "unsupported" };

  const options = fleet.map((vehicle) => {
    const exceeded: Limit[] = [];
    if (journey.passengers > vehicle.passengerLimit)
      exceeded.push("passengers");
    if (journey.bags > vehicle.bagLimit) exceeded.push("bags");
    return { ...vehicle, priceMinor: route.pricesMinor[vehicle.id], exceeded };
  });
  return {
    kind: options.some((option) => !option.exceeded.length)
      ? "priced"
      : "no-fit",
    options,
  };
}

// Specify both fraction limits. Some ICU versions default PKR to zero digits.
const money = new Intl.NumberFormat(demo.locale, {
  style: "currency",
  currency: demo.currency,
  currencyDisplay: "code",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  trailingZeroDisplay: "stripIfInteger",
});
export function formatFare(minor: number) {
  return money.format(minor / demo.unitsPerRupee).replace(/\s+/g, " ");
}
