import { FloatingContact } from "@/components/layout/whatsapp";
import { demo } from "@/lib/demo";
import { PageMotion } from "@/components/motion/page-motion";
import Image from "next/image";
import Link from "next/link";
import { Action, Arrow } from "@/components/layout/action";

export const metadata = {
  title: "About us",
  description:
    "How Hailway helps passengers plan an airport transfer for their whole party.",
};
export default function About() {
  return (
    <PageMotion>
      <>
        <div className="frame grid items-center gap-grid-gap @3xl:grid-cols-[0.92fr_1.08fr] pt-8 pb-section">
          <div className="py-3">
            <p className="section-index">About Hailway</p>
            <h1 data-entry className="type-display text-balance">
              After the flight<span className="text-primary-action">.</span>
            </h1>
            <p
              data-lead
              className="mt-6 type-body-large text-muted-foreground max-w-[33ch]"
            >
              From {demo.airport} to a meeting in Blue Area or a family visit in
              F-7, plan the drive before you land.
            </p>
          </div>
          <div className="route-photo aspect-[1.5] @3xl:aspect-[1.1]">
            <Image
              data-pan
              className="object-[30%_center]"
              src="/images/hero/pickup.webp"
              width={1536}
              height={1024}
              loading="eager"
              unoptimized
              alt="A driver helping a traveller load a suitcase into a yellow taxi"
            />
          </div>
        </div>
        <section className="bg-secondary-surface py-section">
          <div className="frame grid @3xl:grid-cols-2 gap-grid-gap">
            <h2 className="type-h1 max-w-[13ch]" data-row>
              Will it all fit?
            </h2>
            <div className="space-y-5 max-w-[42ch]">
              <p className="type-body-large">
                Two passengers might fit in every car. Three suitcases can
                change the choice.
              </p>
              <p>
                That’s why we show the seats, luggage space and whole-car fare
                together. Change your plans and you can check the options again
                before you decide.
              </p>
              <p className="text-muted-foreground">
                Try the sample routes in this demonstration. You can review a
                journey without entering personal details or making a
                reservation.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-3">
                <Action>Plan a journey</Action>
                <Link
                  prefetch={false}
                  className="inline-action"
                  href="/services"
                >
                  Our services <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
      <FloatingContact />
    </PageMotion>
  );
}
