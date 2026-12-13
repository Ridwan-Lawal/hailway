import { WhatsApp } from "@/components/layout/whatsapp";
import Image from "next/image";
import Link from "next/link";
import { demo, navigation, services } from "@/lib/demo";
import { PageLinks } from "./site-header";
import { Action } from "./action";

export function SiteFooter() {
  return (
    <footer className="inverse border-t border-inverse-muted/30">
      <PageLinks />
      <div className="frame">
        <div className="footer-columns py-12">
          <div className="flex flex-col gap-6 items-start">
            <Link href="/" prefetch={false}>
              <Image
                src="/brand/logo-inverse.svg"
                alt="Hailway"
                width={164}
                height={34}
              />
            </Link>
            <Action />
          </div>
          <nav aria-label="Footer">
            {[...navigation, ["/faq", "FAQs"]].map(([href, label]) => (
              <Link key={href} prefetch={false} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Services">
            {services.map(([id, label]) => (
              <Link prefetch={false} key={id} href={"/services#" + id}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="space-y-2 type-body-small">
            <p>
              {demo.name}
              <br />
              {demo.area}
            </p>
            <WhatsApp>Demo WhatsApp · {demo.whatsapp}</WhatsApp>
            <p className="text-inverse-muted">Developer contact</p>
            <p className="mt-3">
              Example email
              <br />
              {demo.email}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-5 py-4 items-center justify-between border-t border-inverse-muted/30">
          <p className="text-inverse-muted type-caption">
            AI-generated scenes and vehicles. Illustrative vehicles, capacities
            and fares. No real bookings or payments.
          </p>
          <a
            className="inline-flex min-h-control items-center gap-3 type-label hover:underline underline-offset-4"
            href="#top"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
