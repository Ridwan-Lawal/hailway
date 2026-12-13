import { demo } from "@/lib/demo";
import { BookingSteps } from "@/features/booking/booking-steps";
export const metadata = {
  title: "Book a transfer",
  description: `Plan a journey from ${demo.airport} in ${demo.timeLabel} and compare one-way sample fares in ${demo.currency}.`,
};
export default function Book() {
  return <BookingSteps />;
}
