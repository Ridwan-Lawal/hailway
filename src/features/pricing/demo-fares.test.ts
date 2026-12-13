import { describe, expect, test } from "vitest";
import fixture from "../../../data/demo-fares.json";
import {
  validateJourney,
  type ValidatedJourney,
} from "../journey/validate-journey";
import {
  compareFares,
  formatFare,
  InvalidFareFixture,
  readDemoFares,
} from "./demo-fares";

const sample = validateJourney(
  {
    originId: "islamabad_airport",
    destinationId: "blue_area",
    pickupLocalDate: "2027-01-15",
    pickupLocalTime: "10:30",
    passengers: "2",
    bags: "2",
  },
  Date.parse("2027-01-01T00:00Z"),
);
if (!sample.valid) throw new Error("Invalid test journey");
const journey = sample.journey;

function priced(changes: Partial<ValidatedJourney> = {}) {
  const result = compareFares({ ...journey, ...changes });
  if (result.kind === "unsupported")
    throw new Error("Expected a configured route");
  return result;
}

test.each([
  ["islamabad_airport", "blue_area", [300000, 450000, 550000]],
  ["islamabad_airport", "f7_markaz", [350000, 500000, 650000]],
] as const)(
  "prices %s to %s per vehicle in display order",
  (originId, destinationId, prices) => {
    const { options } = priced({ originId, destinationId });
    expect(options.map((option) => option.id)).toEqual([
      "saloon",
      "executive",
      "people_carrier",
    ]);
    expect(options.map((option) => option.priceMinor)).toEqual(prices);
    expect(
      compareFares({
        ...journey,
        originId: destinationId,
        destinationId: originId,
      }),
    ).toEqual({ kind: "unsupported" });
  },
);

test("requires an exact pair", () => {
  for (const originId of [
    "Islamabad_airport",
    "islamabad_airport ",
    "f7_markaz",
  ]) {
    expect(compareFares({ ...journey, originId })).toEqual({
      kind: "unsupported",
    });
  }
});
test("formats PKR and preserves fractional rupees", () => {
  expect(formatFare(300000)).toBe("PKR 3,000");
  expect(formatFare(125050)).toBe("PKR 1,250.50");
  expect(formatFare(9501)).toBe("PKR 95.01");
});

test.each([
  [1, 0, [], []],
  [3, 2, [], []],
  [4, 2, ["passengers"], []],
  [3, 3, ["bags"], []],
  [4, 3, ["passengers", "bags"], []],
  [6, 5, ["passengers", "bags"], []],
  [7, 0, ["passengers"], ["passengers"]],
  [1, 6, ["bags"], ["bags"]],
  [7, 6, ["passengers", "bags"], ["passengers", "bags"]],
] as const)(
  "checks both inclusive limits for %i passengers and %i bags",
  (passengers, bags, car, carrier) => {
    const { kind, options } = priced({ passengers, bags });
    expect(options.map((option) => option.exceeded)).toEqual([
      car,
      car,
      carrier,
    ]);
    expect(kind).toBe(carrier.length ? "no-fit" : "priced");
    expect(options.map((option) => option.priceMinor)).toEqual([
      300000, 450000, 550000,
    ]);
  },
);

describe("fixture integrity", () => {
  const copy = () => structuredClone(fixture);
  test.each(["currency", "timeZone", "minorUnit"] as const)(
    "rejects mismatched regional %s",
    (field) => {
      const data = copy();
      data[field] = "invalid";
      expect(() => readDemoFares(data)).toThrow(InvalidFareFixture);
    },
  );
  test("uses display order even if the JSON list is rearranged", () => {
    const data = copy();
    data.vehicleClasses.reverse();
    expect(readDemoFares(data).fleet).toEqual(fixture.vehicleClasses);
    expect(data.vehicleClasses[0].id).toBe("people_carrier");
  });
  test.each(["locations", "vehicleClasses", "routes"] as const)(
    "rejects duplicate %s IDs",
    (key) => {
      const data = copy();
      data[key][1].id = data[key][0].id;
      expect(() => readDemoFares(data)).toThrow(InvalidFareFixture);
    },
  );
  test("rejects duplicate directions with different IDs", () => {
    const data = copy();
    data.routes.push({ ...data.routes[0], id: "extra" });
    expect(() => readDemoFares(data)).toThrow(/Duplicate direction/);
  });
  test.each(["originId", "destinationId"] as const)(
    "rejects an unknown %s",
    (key) => {
      const data = copy();
      data.routes[0][key] = "missing";
      expect(() => readDemoFares(data)).toThrow(InvalidFareFixture);
    },
  );
  test.each([
    -1,
    0.5,
    Infinity,
    NaN,
    Number.MAX_SAFE_INTEGER + 1,
    "7000",
    null,
  ])("rejects malformed price %j", (price) => {
    const data = copy();
    Object.assign(data.routes[0].pricesMinor, { saloon: price });
    expect(() => readDemoFares(data)).toThrow(InvalidFareFixture);
  });
  test("rejects missing fares and unrecognised vehicle IDs", () => {
    const data = copy();
    Reflect.deleteProperty(data.routes[0].pricesMinor, "executive");
    expect(() => readDemoFares(data)).toThrow(/executive/);
    Object.assign(data.routes[0].pricesMinor, { executive: 9500, other: 9500 });
    expect(() => readDemoFares(data)).toThrow(/vehicle prices/);
  });
  test.each([
    { bagLimit: -1 },
    { passengerLimit: 0 },
    { bagLimit: 0.5 },
    { passengerLimit: Number.MAX_SAFE_INTEGER + 1 },
    { displayOrder: 2 },
  ])("rejects invalid vehicle settings %j", (changes) => {
    const data = copy();
    Object.assign(data.vehicleClasses[0], changes);
    expect(() => readDemoFares(data)).toThrow(InvalidFareFixture);
  });
});
