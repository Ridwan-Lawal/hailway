import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="inverse wrap-anywhere">
      <div className="frame border-t border-inverse-muted/35 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 tablet:py-8">
        <Image
          src="/brand/logo-inverse.svg"
          width={196}
          height={40}
          loading="lazy"
          alt="Hailway"
          className="h-auto w-32 tablet:w-40 max-tablet:order-first"
        />
        <nav
          aria-label="Footer"
          className="type-label flex flex-wrap justify-between gap-x-4 max-tablet:w-full max-tablet:order-1 tablet:gap-x-8"
        >
          <a
            href="#journey"
            className="inline-flex items-center min-h-control hover:underline underline-offset-4"
          >
            Journey
          </a>
          <a
            href="#vehicles"
            className="inline-flex items-center min-h-control hover:underline underline-offset-4"
          >
            Fleet
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center min-h-control hover:underline underline-offset-4"
          >
            How it works
          </a>
          <a
            href="#contact"
            className="inline-flex items-center min-h-control hover:underline underline-offset-4"
          >
            Contact
          </a>
        </nav>
        <a
          href="#top"
          className="inline-flex gap-2 items-center type-label min-h-control hover:underline underline-offset-4 "
        >
          Back to top
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M10 18V2m-7 7 7-7 7 7" />
          </svg>
        </a>
        <p className="w-full max-tablet:order-2 text-inverse-muted type-body-small">
          AI-generated images illustrate the vehicle classes. Capacities and
          fares are examples. No real bookings.
        </p>
      </div>
    </footer>
  );
}
