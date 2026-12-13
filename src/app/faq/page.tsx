import { demo } from "@/lib/demo";
import { PageMotion } from "@/components/motion/page-motion";
import Link from "next/link";
import { Disclosure } from "@/components/layout/disclosure";
import { Arrow } from "@/components/layout/action";
import { fleet } from "@/features/pricing/demo-fares";
export const metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about journey planning, sample fares, luggage, payment and booking status.",
};
const topics = [
  [
    "Planning your journey",
    [
      [
        "How do fixed fares work?",
        `Sample fares in ${demo.currency} depend on the route and vehicle class. We only show prices from the airport to Blue Area and F-7 Markaz, not the reverse journeys.`,
      ],
      [
        "Is the fare per person?",
        "No. Each sample fare covers the whole car for one journey in the direction shown.",
      ],
      [
        "Where would I meet the driver?",
        `The sample trips start at ${demo.airport}. The operator still needs to confirm meeting points, timing and waiting arrangements.`,
      ],
      [
        "What if my route has no fare?",
        "Try a different example route or use the demo WhatsApp link to ask the developer about the service concept. The chat cannot provide a live quote.",
      ],
    ],
  ],
  [
    "Seats and bags",
    [
      [
        "Which vehicle should I choose?",
        "Start with the seats and luggage space you need. The comparison explains which limit a car exceeds. A car that fits is not a promise of availability.",
      ],
      [
        "How much will each car hold?",
        fleet
          .map(
            (car) =>
              car.name +
              " · " +
              car.passengerLimit +
              " passengers and " +
              car.bagLimit +
              " bags.",
          )
          .join(" ") +
          " Each bag represents a standard suitcase. These capacities are illustrative.",
      ],
    ],
  ],
  [
    "Review and payment",
    [
      [
        "Can I change my journey?",
        "Choose Edit journey and update the details. Compare again to see fresh prices. A change clears your previous choice.",
      ],
      [
        "Does completing the demo confirm a booking?",
        "No. Completing the demo ends the preview. It doesn’t reserve a car, assign a driver or send a confirmation.",
      ],
      [
        "How would I pay?",
        "Proposed options include cash, cards, PayPal, Google Pay and Apple Pay. The operator must confirm the payment methods. The demo takes no payments.",
      ],
    ],
  ],
] as const;
export default function Faq() {
  return (
    <PageMotion>
      <div className="frame grid gap-grid-gap @4xl:grid-cols-[1fr_1.35fr] py-section items-start">
        <div>
          <p className="section-index">Frequently asked questions</p>
          <h1 data-entry className="type-display">
            Trip FAQs<span className="text-primary-action">.</span>
          </h1>
          <p className="mt-5 text-muted-foreground max-w-[28ch]" data-lead>
            Still have a question about your trip?
          </p>
          <Link href="/contact" prefetch={false} className="inline-action">
            Contact options <Arrow />
          </Link>
        </div>
        <div className="grid gap-12">
          {topics.map(([heading, questions]) => (
            <section key={heading}>
              <h2 className="type-h3 border-b pb-5" data-row>
                {heading}
              </h2>
              {questions.map(([question, answer]) => (
                <Disclosure key={question} title={question}>
                  {answer}
                </Disclosure>
              ))}
            </section>
          ))}
        </div>
      </div>
    </PageMotion>
  );
}
