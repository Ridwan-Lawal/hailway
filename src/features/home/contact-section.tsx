import { Disclosure } from "@/components/layout/disclosure";
import { WhatsApp } from "@/components/layout/whatsapp";
import { demo } from "@/lib/demo";

export function ContactOptions() {
  return (
    <div className="contact-options">
      <WhatsApp className="flex items-center justify-between gap-3 py-5">
        <span data-row className="block">
          <span className="block type-h4">Demo WhatsApp</span>
          <span className="block mt-1 type-body-small tabular-nums">
            {demo.whatsapp}
          </span>
        </span>
      </WhatsApp>
      <p className="type-body-small pb-5 max-w-[48ch]">
        This opens a chat with the developer, not a taxi operator. You decide
        whether to send the suggested message. Please leave out personal
        details.
      </p>
      <Disclosure title="Example email" detail={demo.email}>
        This address is illustrative. A journey enquiry would normally include
        the pickup point, destination, travel date and group size.
      </Disclosure>
    </div>
  );
}
export function ContactSection() {
  return (
    <section className="inverse" aria-labelledby="contact">
      <div className="frame grid gap-8 py-section @3xl:grid-cols-[1.25fr_1fr] @3xl:gap-grid-gap">
        <div>
          <h2
            id="contact"
            tabIndex={-1}
            className="type-h1 scroll-mt-8 text-balance"
          >
            Going somewhere else?
          </h2>
          <p className="mt-5 text-inverse-muted max-w-[38ch]">
            The demo covers two trips from {demo.airport}. Ask about the service
            concept on WhatsApp.
          </p>
        </div>
        <ContactOptions />
      </div>
    </section>
  );
}
