import { describe, expect, test } from "vitest";
import {
  initialJourney,
  locations,
  vehicleClasses,
} from "../../../data/demo-fares.json";
import { defaultPickupDate } from "./service-time";
import { validateJourney, type JourneyInput } from "./validate-journey";

const now = Date.parse("2026-01-01T05:30:00Z");
const journey: JourneyInput = {
  originId: initialJourney.originId,
  destinationId: initialJourney.destinationId,
  pickupLocalDate: defaultPickupDate(now),
  pickupLocalTime: initialJourney.pickupLocalTime,
  passengers: String(initialJourney.passengers),
  bags: String(initialJourney.bags),
};

function check(changes: Partial<JourneyInput>, at = now) {
  return validateJourney({ ...journey, ...changes }, at);
}

test("the demo default produces a normalised, serialisable winter pickup", () => {
  expect(check({})).toEqual({
    valid: true,
    journey: {
      originId: "islamabad_airport",
      destinationId: "blue_area",
      pickupLocalDate: "2026-01-08",
      pickupLocalTime: "10:30",
      timeZone: "Asia/Karachi",
      pickupOffset: "+05:00",
      pickupInstant: "2026-01-08T05:30:00Z",
      passengers: 2,
      bags: 2,
    },
  });
});

test.each(["", "unknown"])("reports both invalid location IDs (%j)", (id) => {
  expect(check({ originId: id, destinationId: id })).toMatchObject({
    valid: false,
    errors: { originId: expect.any(String), destinationId: expect.any(String) },
  });
});

test("rejects the same stop even when the IDs have surrounding spaces", () => {
  expect(check({ destinationId: " " + journey.originId })).toMatchObject({
    valid: false,
    errors: { destinationId: expect.any(String) },
  });
});

test("allows every distinct fixture pair, including unpriced reverse routes", () => {
  for (const origin of locations) {
    for (const destination of locations) {
      if (origin.id === destination.id) continue;
      expect(
        check({ originId: origin.id, destinationId: destination.id }).valid,
      ).toBe(true);
    }
  }
});

describe("Pakistan time", () => {
  test.each([
    ["2026-01-24T18:59:59.999Z", "2026-01-31"],
    ["2026-01-24T19:00:00Z", "2026-02-01"],
    ["2026-12-31T18:59Z", "2027-01-07"],
    ["2026-12-31T19:00Z", "2027-01-08"],
    ["2028-02-21T19:00Z", "2028-02-29"],
    ["2026-07-04T23:30Z", "2026-07-12"],
  ])("adds seven Islamabad calendar days at %s", (instant, expected) => {
    expect(defaultPickupDate(Date.parse(instant))).toBe(expected);
  });

  test.each([
    "",
    "2026-02-29",
    "2026-04-31",
    "2026-13-01",
    "2026-00-15",
    "2026-01-00",
    "2026-1-12",
    "20260112",
    "0000-01-01",
  ])("rejects calendar date %j", (pickupLocalDate) => {
    expect(check({ pickupLocalDate })).toMatchObject({
      valid: false,
      errors: { pickupLocalDate: expect.any(String) },
    });
  });
  test("accepts a real leap day", () => {
    expect(check({ pickupLocalDate: "2028-02-29" }).valid).toBe(true);
  });
  test.each(["", "24:00", "10:60", "09:05:00", "9:30", "-1:30", "not a time"])(
    "rejects time %j",
    (pickupLocalTime) => {
      expect(check({ pickupLocalTime })).toMatchObject({
        valid: false,
        errors: { pickupLocalTime: expect.any(String) },
      });
    },
  );
  test("compares the pickup against the submission instant, including equality", () => {
    const today = { pickupLocalDate: "2026-01-01" };
    expect(check({ pickupLocalDate: "2025-12-31" })).toMatchObject({
      valid: false,
      errors: { pickupLocalDate: expect.any(String) },
    });
    expect(check(today, now + 1).valid).toBe(false);
    expect(check(today, now)).toMatchObject({
      valid: false,
      errors: { pickupLocalTime: expect.any(String) },
    });
    expect(check(today, now - 1).valid).toBe(true);
  });

  test.each([
    ["2026-03-29", "01:00", "2026-03-28T20:00:00Z"],
    ["2026-03-29", "01:59", "2026-03-28T20:59:00Z"],
    ["2026-10-25", "01:00", "2026-10-24T20:00:00Z"],
    ["2026-10-25", "01:59", "2026-10-24T20:59:00Z"],
    ["2026-07-20", "00:00", "2026-07-19T19:00:00Z"],
    ["2026-07-20", "10:30", "2026-07-20T05:30:00Z"],
    ["2026-12-31", "23:59", "2026-12-31T18:59:00Z"],
    ["2027-01-01", "00:00", "2026-12-31T19:00:00Z"],
    ["2028-03-01", "00:01", "2028-02-29T19:01:00Z"],
  ])(
    "resolves %s %s at UTC+5 without a seasonal shift",
    (pickupLocalDate, pickupLocalTime, pickupInstant) => {
      expect(check({ pickupLocalDate, pickupLocalTime })).toMatchObject({
        valid: true,
        journey: {
          pickupInstant,
          pickupOffset: "+05:00",
          timeZone: "Asia/Karachi",
        },
      });
    },
  );
  test("the pickup day becomes yesterday exactly at local midnight", () => {
    const trip = { pickupLocalDate: "2027-01-01", pickupLocalTime: "23:59" };
    expect(check(trip, Date.parse("2027-01-01T18:59:59Z"))).toMatchObject({
      valid: false,
      errors: { pickupLocalTime: expect.any(String) },
    });
    expect(check(trip, Date.parse("2027-01-01T19:00:00Z"))).toMatchObject({
      valid: false,
      errors: { pickupLocalDate: expect.any(String) },
    });
  });
});

describe("party size", () => {
  test("accepts zero bags and groups larger than every vehicle", () => {
    const passengers =
      Math.max(...vehicleClasses.map((v) => v.passengerLimit)) + 1;
    expect(check({ passengers: String(passengers), bags: "0" })).toMatchObject({
      valid: true,
      journey: { passengers, bags: 0 },
    });
    expect(check({ bags: String(Number.MAX_SAFE_INTEGER) }).valid).toBe(true);
  });
  test("rejects zero passengers", () => {
    expect(check({ passengers: "0" })).toMatchObject({
      valid: false,
      errors: { passengers: expect.any(String) },
    });
  });
  test.each([
    "",
    " ",
    "-1",
    "1.5",
    "NaN",
    "Infinity",
    "1e999",
    "9007199254740992",
    "9007199254740991.1",
  ])("rejects %j for either count", (value) => {
    expect(check({ passengers: value, bags: value })).toMatchObject({
      valid: false,
      errors: { passengers: expect.any(String), bags: expect.any(String) },
    });
  });
});
