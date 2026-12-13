import Image from "next/image";

export function SiteHeader() {
  return (
    <header id="top" tabIndex={-1} className="frame pt-2 tablet:py-5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10 focus:bg-foreground focus:text-background focus:px-5 focus:py-3"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center justify-between gap-x-3 tablet:gap-x-8 type-label"
      >
        <a
          href="#top"
          className="flex min-h-control items-center tablet:mr-auto"
        >
          <Image
            src="/brand/logo.svg"
            alt="Hailway home"
            width={196}
            height={40}
            loading="eager"
            className="h-auto w-30 tablet:w-38 desktop:w-44"
          />
        </a>
        <a
          className="inline-flex items-center min-h-control gap-2 underline-offset-4 hover:underline max-tablet:bg-foreground max-tablet:text-background max-tablet:px-4 max-tablet:rounded-primary"
          href="#journey"
        >
          Journey
          <svg
            className="tablet:hidden"
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M3 3l13 13M4 16h12V4" />
          </svg>
        </a>
        <div className="flex flex-wrap items-center justify-between max-tablet:w-full gap-x-4 tablet:gap-x-8">
          <a
            className="inline-flex min-h-control items-center hover:underline underline-offset-4"
            href="#vehicles"
          >
            Vehicles
          </a>
          <a
            className="inline-flex min-h-control items-center hover:underline underline-offset-4"
            href="#how-it-works"
          >
            How it works
          </a>
          <a
            className="inline-flex min-h-control items-center gap-3 hover:underline underline-offset-4 tablet:bg-foreground tablet:text-background tablet:rounded-primary tablet:px-5"
            href="#contact"
          >
            Contact
            <svg
              className="max-tablet:hidden"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M3 3l13 13M4 16h12V4" />
            </svg>
          </a>
        </div>
      </nav>
    </header>
  );
}
