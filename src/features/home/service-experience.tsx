import Link from "next/link";
import Image from "next/image";

export function ServiceExperience() {
  return (
    <section
      aria-labelledby="service-title"
      className="inverse overflow-clip grid items-center wrap-anywhere"
    >
      <div className="frame relative z-1 py-section @max-5xl:pb-4 @5xl:py-10 @5xl:col-start-1 @5xl:row-start-1">
        <div className="@5xl:w-2/5">
          <h2 id="service-title" className="type-h2 @max-[12rem]:type-h3">
            <span className="block">From the terminal</span>{" "}
            <span className="block">
              to your destination<span className="text-primary-action">.</span>
            </span>
          </h2>
          <p className="text-inverse-muted mt-5 text-pretty max-w-[32ch]">
            Travelling light or bringing a suitcase each? Compare seats and
            luggage space side by side.
          </p>
          <a
            href="#vehicles"
            className="inline-flex min-h-control items-center gap-3 mt-4 type-label underline underline-offset-4 hover:text-inverse-focus"
          >
            Compare cars
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
            >
              <path d="M3 17 17 3M3 3h14v14" />
            </svg>
          </a>
          <Link
            prefetch={false}
            href="/services"
            className="inline-action ml-5 hover:text-inverse-focus"
          >
            Our services
          </Link>
        </div>
      </div>
      {/* A single alpha ramp avoids compositing multiple masks during the reveal. */}
      <Image
        src="/images/hero/arrivals.webp"
        width={1923}
        height={818}
        unoptimized
        loading="lazy"
        alt="Executive sedan outside a terminal at dusk"
        className="w-full h-auto object-cover object-right aspect-[1.55] tablet:aspect-[2.35] @max-5xl:[mask-image:linear-gradient(to_top,black_80%,transparent)] @5xl:aspect-[1923/818] @5xl:col-start-1 @5xl:row-start-1 @5xl:w-[88%] @5xl:justify-self-end @5xl:[mask-image:linear-gradient(to_left,black_57%,transparent_74%)]"
      />
    </section>
  );
}
