import { FloatingContact } from "@/components/layout/whatsapp";
import { PageMotion } from "@/components/motion/page-motion";
import Image from "next/image";
import Link from "next/link";
import { demo, services } from "@/lib/demo";
import { Action, Arrow } from "@/components/layout/action";

export const metadata = {
  title: "Services",
  description:
    "Explore proposed transfers for airport journeys, business travel and groups.",
};
export default function Services() {
  return (
    <PageMotion>
      <div className="frame pb-section">
        <div className="grid @3xl:grid-cols-[1.7fr_1fr] gap-grid-gap items-end pt-8 pb-10">
          <div>
            <p className="section-index">Services</p>
            <h1 data-entry className="type-display">
              From the airport
              <br />
              to the city<span className="text-primary-action">.</span>
            </h1>
          </div>
          <p
            data-lead
            className="type-body-large max-w-[32ch] text-muted-foreground"
          >
            Explore four ways to travel in {demo.city}. These proposed services
            are subject to operator confirmation.
          </p>
        </div>
        <div className="route-photo aspect-[1.55] @3xl:aspect-[3.1]">
          <Image
            data-pan
            className="object-right"
            src="/images/hero/arrivals.webp"
            width={1923}
            height={818}
            loading="eager"
            unoptimized
            alt="A dark executive sedan at the terminal at dusk"
          />
        </div>
        <div className="py-10">
          {services.map(([id, label, body], i) => (
            <section
              key={id}
              tabIndex={-1}
              id={id}
              data-row
              className="scroll-mt-5 border-b border-divider grid gap-4 items-baseline @3xl:grid-cols-[1fr_0.82fr] py-7"
            >
              <div className="flex items-baseline gap-4">
                <span className="type-label shrink-0 text-muted-foreground tabular-nums">
                  0{i + 1}
                </span>
                <h2 className="type-h2">{label}</h2>
              </div>
              <p className="type-body text-muted-foreground max-w-[45ch]">
                {body}
              </p>
              {id === "groups" && (
                <div className="route-photo col-span-full aspect-[2] mt-4">
                  <Image
                    src="/images/hero/group.webp"
                    width={1774}
                    height={887}
                    loading="lazy"
                    unoptimized
                    alt="A family with suitcases boarding a white airport passenger van"
                  />
                </div>
              )}
            </section>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Action />
          <Link prefetch={false} href="/fleet" className="inline-action">
            Explore the fleet <Arrow />
          </Link>
        </div>
      </div>
      <FloatingContact />
    </PageMotion>
  );
}
