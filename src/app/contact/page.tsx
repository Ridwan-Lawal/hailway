import { PageMotion } from "@/components/motion/page-motion";
import Link from "next/link";
import { Action, Arrow } from "@/components/layout/action";
import { demo } from "@/lib/demo";
import { ContactOptions } from "@/features/home/contact-section";

export const metadata = {
  title: "Contact us",
  description: `Explore ${demo.name} in ${demo.city}. Contact the developer on WhatsApp or see an example email address.`,
};
export default function Contact() {
  return (
    <PageMotion>
      <>
        <div className="frame grid gap-grid-gap @3xl:grid-cols-2 items-start py-section">
          <div>
            <p className="section-index">Contact us</p>
            <h1 className="type-display" data-entry>
              Talk through
              <br />
              your trip<span className="text-primary-action">.</span>
            </h1>
            <p
              className="type-body-large mt-6 max-w-[32ch] text-muted-foreground"
              data-lead
            >
              Ask about the {demo.city} airport transfer demo. The chat starts
              with a general enquiry and leaves out your journey details.
            </p>
          </div>
          <section aria-label="Demo contacts" className="grid gap-6">
            <p className="type-label">Demo contacts · No ride requests</p>
            <ContactOptions />
            <div>
              <p className="font-medium">{demo.name}</p>
              <p className="text-muted-foreground">
                Service area · {demo.area}
              </p>
            </div>
          </section>
        </div>
        <div className="bg-secondary-surface">
          <div className="frame py-10 flex items-center flex-wrap justify-between gap-5">
            <h2 className="type-h2">Know your route?</h2>
            <div className="flex flex-wrap gap-6">
              <Link prefetch={false} className="inline-action" href="/faq">
                Read the FAQs <Arrow />
              </Link>
              <Action />
            </div>
          </div>
        </div>
      </>
    </PageMotion>
  );
}
