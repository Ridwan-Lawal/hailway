"use client";
import { useRef, type ReactNode } from "react";
import {
  gsap,
  useGSAP,
  sequence,
  registerMotion,
  cinematic,
  entrance,
  stagger,
  travelPx,
  breakpoint,
  settle,
} from "./gsap";

export function PageMotion({
  children,
  step,
}: {
  children: ReactNode;
  step?: number;
}) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const root = scope.current!;
      registerMotion();
      const media = gsap.matchMedia(root);
      const seen = new Set<Element>();
      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          small: `(width < ${breakpoint.tablet})`,
          all: "all",
        },
        (context) => {
          if (!context.conditions?.motion) return;
          const small = context.conditions.small;
          const distance = travelPx.entrance * (small ? 1 : 3);
          const lead = root.querySelector("[data-lead]");
          const title = root.querySelector("[data-entry]");
          const photo = root.querySelector("[data-pan]");
          const progress = root.querySelector(".progress [aria-current] span");
          const tl = sequence();
          // Start and end on readable typography. Never shift a focused heading.
          if (title && !title.matches(":focus") && !step) {
            tl.to(
              title,
              {
                x: distance,
                skewX: -3,
                duration: entrance,
                ease: "sine.inOut",
              },
              0,
            ).to(
              title,
              {
                x: 0,
                skewX: 0,
                duration: cinematic,
                ease: "hailwayStandard",
                clearProps: "transform",
              },
              entrance,
            );
          }
          if (progress)
            tl.from(
              progress,
              { x: -travelPx.entrance, clearProps: "transform" },
              0,
            );
          if (lead)
            tl.from(
              lead,
              {
                x: -distance,
                duration: cinematic,
                ease: "hailwayStandard",
                clearProps: "transform",
              },
              stagger,
            );
          if (photo)
            tl.from(
              photo,
              {
                scale: small ? 1.08 : 1.14,
                xPercent: small ? -3 : -5,
                duration: settle,
                ease: "hailwayStandard",
                clearProps: "transform",
              },
              0,
            );

          const observer = new IntersectionObserver((entries) => {
            let delay = 0;
            for (const { target, isIntersecting } of entries) {
              if (!isIntersecting || seen.has(target)) continue;
              seen.add(target);
              observer.unobserve(target);
              context.add(() => {
                const image = target.querySelector("img");
                if (image) {
                  sequence().from(
                    image,
                    {
                      xPercent: step ? 9 : 21,
                      duration: step ? entrance : cinematic,
                      ease: "hailwayStandard",
                      clearProps: "transform",
                    },
                    delay,
                  );
                } else {
                  const subject =
                    target.querySelector("h2,summary span") ?? target;
                  sequence().from(
                    subject,
                    {
                      x: distance,
                      duration: cinematic,
                      ease: "hailwayStandard",
                      clearProps: "transform",
                    },
                    delay,
                  );
                }
              });
              delay += stagger;
            }
          });
          root
            .querySelectorAll(
              "[data-car], [data-row], .contact-options details, .comparison-row",
            )
            .forEach((el) => {
              if (!seen.has(el)) observer.observe(el);
            });
          return () => observer.disconnect();
        },
      );
      return () => media.revert();
    },
    { scope, dependencies: [step], revertOnUpdate: true },
  );
  return (
    <div ref={scope} className="overflow-x-clip">
      {children}
    </div>
  );
}
