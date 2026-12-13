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
    originId: "heathrow_t5",
    destinationId: "paddington_station",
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
  ["heathrow_t5", "paddington_station", [7000, 9500, 9000]],
  ["gatwick_south", "victoria_station", [9000, 12000, 11000]],
] as const)(
  "prices %s to %s per vehicle in display order",
  (originId, destinationId, prices) => {
    const { options } = priced({ originId, destinationId });
    expect(options.map((option) => option.id)).toEqual([
      "saloon",
      "executive",
      "people_carrier",
    ]);
    expect(options.map((option) => option.pricePence)).toEqual(prices);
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
  for (const originId of ["Heathrow_t5", "heathrow_t5 ", "gatwick_south"]) {
    expect(compareFares({ ...journey, originId })).toEqual({
      kind: "unsupported",
    });
  }
});
test("formats GBP without losing pennies", () => {
  expect(formatFare(7000)).toBe("£70");
  expect(formatFare(125050)).toBe("£1,250.50");
  expect(formatFare(9501)).toBe("£95.01");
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
    expect(options.map((option) => option.pricePence)).toEqual([
      7000, 9500, 9000,
    ]);
  },
);

describe("fixture integrity", () => {
  const copy = () => structuredClone(fixture);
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
    Object.assign(data.routes[0].pricesPence, { saloon: price });
    expect(() => readDemoFares(data)).toThrow(InvalidFareFixture);
  });
  test("rejects missing fares and unrecognised vehicle IDs", () => {
    const data = copy();
    Reflect.deleteProperty(data.routes[0].pricesPence, "executive");
    expect(() => readDemoFares(data)).toThrow(/executive/);
    Object.assign(data.routes[0].pricesPence, { executive: 9500, other: 9500 });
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
