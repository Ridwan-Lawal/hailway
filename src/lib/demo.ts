import { locations } from "../../data/demo-fares.json";

const city = "Islamabad";
const country = "Pakistan";
const whatsapp = "+234 905 897 2790";
const digits = whatsapp.replace(/\D/g, "");
const message = `Hi, I'd like to enquire about your airport transfer service in ${city}.`;
const airport = locations.find((place) => place.kind === "airport");
if (!airport) throw new Error("Missing demonstration airport");

export const demo = {
  name: "Hailway Airport Transfers",
  city,
  country,
  area: `${city}, ${country}`,
  airport: airport.label,
  timeZone: "Asia/Karachi",
  timeLabel: `${country} time`,
  locale: "en-PK",
  currency: "PKR",
  minorUnit: "paisa",
  unitsPerRupee: 100,
  whatsapp,
  whatsappDigits: digits,
  whatsappUrl: `https://wa.me/${digits}?text=${encodeURIComponent(message)}`,
  email: "bookings@hailway.example",
} as const;

export const navigation = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/fleet", "Our fleet"],
  ["/about", "About us"],
  ["/contact", "Contact"],
] as const;

export const services = [
  [
    "airport",
    `${city} airport transfers`,
    `Arriving at ${demo.airport}? Try a one-way trip to Blue Area or F-7 Markaz. Set your pickup in ${demo.timeLabel}.`,
  ],
  [
    "business",
    "Business travel",
    "Heading to a meeting in Blue Area? Compare a standard taxi and an executive car for the same pickup time.",
  ],
  [
    "private",
    "Private hire",
    "Choose a car for your own party. The sample fare covers the whole vehicle for the journey shown.",
  ],
  [
    "groups",
    "Family and group transfers",
    "Travelling together to F-7 Markaz? Count everyone in your party, including children, and check how many suitcases fit in the van.",
  ],
] as const;
