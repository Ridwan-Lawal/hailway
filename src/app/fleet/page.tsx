import { FloatingContact } from "@/components/layout/whatsapp";
import { PageMotion } from "@/components/motion/page-motion";
import { fleet } from "@/features/pricing/demo-fares";
import { VehicleImage } from "@/features/pricing/vehicle-image";
import { Action } from "@/components/layout/action";
import { PageIntro } from "@/components/layout/page-intro";
export const metadata = {
  title: "Our fleet",
  description:
    "Compare seating and standard luggage space across three illustrative vehicle classes.",
};

const descriptions: Record<string, string> = {
  saloon:
    "A familiar yellow taxi for a solo arrival or a couple with suitcases.",
  executive:
    "A dark sedan for a business trip or a special occasion. It takes the same number of bags as a standard taxi.",
  people_carrier:
    "A taller passenger van for a family or a group of colleagues. A useful choice when luggage rules out a sedan.",
};
export default function FleetPage() {
  return (
    <PageMotion>
      <>
        <PageIntro label="Our fleet" title="Space to travel">
          Choose by seats and suitcases. These vehicles illustrate each class.
          The exact make and model may differ.
        </PageIntro>
        <div className="frame pb-section">
          {fleet.map(({ id, name, passengerLimit, bagLimit }, i) => (
            <section
              key={id}
              className="border-t border-control-border grid items-center py-8 gap-grid-gap @3xl:grid-cols-12 @3xl:py-10"
            >
              <div
                className={
                  "@3xl:col-span-7 " + (i === 1 ? "@3xl:order-last" : "")
                }
                data-car
              >
                <VehicleImage id={id} eager={i === 0} />
              </div>
              <div className="grid gap-5 @3xl:col-span-5">
                <p className="type-label tabular-nums text-muted-foreground">
                  0{i + 1} / 03
                </p>
                <h2 className="type-h1">{name}</h2>
                <p className="type-body text-muted-foreground max-w-[38ch]">
                  {descriptions[id]}
                </p>
                <dl className="flex flex-wrap gap-x-8 gap-y-4 py-4 border-y border-divider">
                  {[
                    [passengerLimit, "Passengers"],
                    [bagLimit, "Standard bags"],
                  ].map(([limit, label]) => (
                    <div key={label} className="flex items-center gap-2">
                      <dt className="type-label">{label}</dt>
                      <dd className="order-first type-price">{limit}</dd>
                    </div>
                  ))}
                </dl>
                <div>
                  <Action>Compare fares</Action>
                </div>
              </div>
            </section>
          ))}
        </div>
      </>
      <FloatingContact />
    </PageMotion>
  );
}
