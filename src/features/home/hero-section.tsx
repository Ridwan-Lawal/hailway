import { demo } from "@/lib/demo";
import { breakpoint } from "../../../data/tokens.json";
import { JourneyForm } from "@/features/journey/journey-form";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid grid-cols-1 items-center gap-y-3 pt-1 pb-10 wrap-anywhere @compact:grid-cols-[1.25fr_1fr] @compact:gap-x-[5%] @compact:gap-y-8 @compact:pt-5 @5xl:grid-cols-[1.5fr_1fr]"
    >
      <div>
        <h1
          id="hero-title"
          className="type-display-xl -ml-[0.055em] @max-[10rem]:type-h2"
        >
          <span className="block">{demo.city}</span>{" "}
          <span className="inline-block max-w-full align-top @compact:block">
            airport
          </span>{" "}
          <span className="inline-block max-w-full align-top @compact:block">
            transfers<span className="text-primary-action">.</span>
          </span>
        </h1>
        <p className="type-body mt-3 @compact:mt-4 max-w-[36ch] text-balance text-muted-foreground @compact:type-body-large">
          Compare sample fares from the airport to Blue Area or F-7 Markaz.
          Choose a car that fits your group.
        </p>
      </div>
      <HeroPhotography />
      <section
        id="journey"
        aria-labelledby="journey-title"
        tabIndex={-1}
        className="@container min-w-0 scroll-mt-6"
      >
        <JourneyForm />
      </section>
    </section>
  );
}

function HeroPhotography() {
  const mobile = "/images/hero/approach-mobile.webp";
  const desktop = "/images/hero/approach-desktop.webp";
  const smallScreen = `(width < ${breakpoint.tablet})`;
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={mobile}
        media={smallScreen}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={desktop}
        media={`(width >= ${breakpoint.tablet})`}
        fetchPriority="high"
      />
      <picture className="block overflow-hidden rounded-image bg-inverse-background text-inverse-foreground @compact:order-last @compact:col-span-full">
        <source media={smallScreen} srcSet={mobile} width={1168} height={500} />
        {/* The browser selects one pre-optimised crop. The pseudo-element
          displays the alternative text on carbon if the image fails. */}
        <img
          src={desktop}
          width={2098}
          height={749}
          loading="eager"
          fetchPriority="high"
          alt="Yellow taxi on the airport approach"
          className="relative block h-auto w-full object-cover object-[55%_56%] before:absolute before:inset-0 before:grid before:place-items-center before:bg-inverse-background before:p-3 before:text-center before:content-[attr(alt)]"
        />
      </picture>
    </>
  );
}
