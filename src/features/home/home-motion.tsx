"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  useGSAP,
  cinematic,
  entrance,
  settle,
  beat,
  travelPx,
  breakpoint,
  sequence,
  registerMotion,
} from "@/components/motion/gsap";
function opening(root: HTMLElement, small: boolean) {
  const find = gsap.utils.selector(root);
  const lines = find("#hero-title > span") as HTMLElement[];
  // Words sharing a visual line must travel together.
  const offsets = lines.map((line) => line.offsetTop);
  const rows = [...new Set(offsets)];
  // Paint timing can arrive after the visitor has seen the server HTML.
  // Always start from the readable layout, with a fresh timeline.
  const tl = sequence();
  const photo = find("picture img");
  const crop = { scale: small ? 1.1 : 1.14, xPercent: small ? 3 : 5 };
  const travel = small ? travelPx.entrance : travelPx.entrance * 2;
  // Leave room for punctuation and enlarged type. Limit travel to the
  // space remaining to the right of the last word on each visual line.
  const room = new Map<number, number>();
  const edge = root.querySelector("#hero-title")!.getBoundingClientRect().right;
  const range = document.createRange();
  lines.forEach((line, i) => {
    range.selectNodeContents(line);
    const gap = edge - range.getBoundingClientRect().right;
    room.set(
      offsets[i],
      Math.min(room.get(offsets[i]) ?? travel * 3, Math.max(0, gap * 0.65)),
    );
  });

  lines.forEach((line, i) => {
    const start = rows.indexOf(offsets[i]) * beat;
    tl.to(
      line,
      {
        x: room.get(offsets[i]),
        skewX: -5,
        duration: entrance,
        ease: "sine.inOut",
      },
      start,
    ).to(
      line,
      {
        x: 0,
        skewX: 0,
        duration: cinematic,
        ease: "hailwayStandard",
        clearProps: "transform",
      },
      start + entrance,
    );
  });
  tl.from(
    find("#hero-title + p"),
    {
      x: -travel,
      opacity: 0.9,
      duration: cinematic,
      ease: "hailwayStandard",
      clearProps: "transform,opacity",
    },
    beat * 2,
  );

  tl.to(
    photo,
    {
      ...crop,
      duration: entrance,
      ease: "sine.inOut",
    },
    0,
  ).to(
    photo,
    {
      xPercent: 0,
      scale: 1,
      duration: cinematic,
      ease: "hailwayStandard",
      clearProps: "transform",
    },
    entrance,
  );
}

function vehicle(image: Element) {
  return sequence()
    .fromTo(
      image,
      { xPercent: 32, clipPath: "inset(0 36% 0 0)" },
      {
        xPercent: 0,
        clipPath: "inset(0 0% 0 0)",
        duration: cinematic + beat,
        ease: "hailwayStandard",
        clearProps: "transform,clipPath",
      },
      0,
    )
    .from(
      image.parentElement!.querySelector("h3"),
      {
        x: travelPx.entrance,
        duration: cinematic,
        clearProps: "transform",
      },
      beat,
    );
}

function step(item: Element, small: boolean) {
  const find = gsap.utils.selector(item);
  return sequence()
    .fromTo(
      find("span"),
      { yPercent: 65, clipPath: "inset(0 0 66% 0)" },
      {
        yPercent: 0,
        clipPath: "inset(0 0 0% 0)",
        duration: cinematic,
        ease: "hailwayStandard",
        clearProps: "transform,clipPath",
      },
      0,
    )
    .from(
      find("h3, p"),
      {
        x: small ? travelPx.entrance : travelPx.entrance * 2,
        stagger: beat,
        duration: cinematic,
        ease: "hailwayStandard",
        clearProps: "transform",
      },
      beat,
    );
}

function arrivals(image: Element, small: boolean) {
  return sequence()
    .fromTo(
      image,
      { clipPath: "inset(0 0 0 90%)" },
      {
        clipPath: "inset(0 0 0 0%)",
        duration: settle,
        ease: "sine.inOut",
        clearProps: "clipPath",
      },
      0,
    )
    .from(
      image,
      {
        scale: small ? 1.1 : 1.16,
        duration: cinematic * 2,
        ease: "hailwayStandard",
        clearProps: "transform",
      },
      0,
    );
}

function serviceTitle(title: Element, small: boolean) {
  return sequence().from(title.children, {
    x: -travelPx.entrance * (small ? 1 : 3),
    duration: cinematic,
    stagger: beat,
    ease: "hailwayStandard",
    clearProps: "transform",
  });
}

function observeSections(root: HTMLElement, media: gsap.MatchMedia) {
  const introduced = new Set<Element>();
  let first = true;
  media.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      small: `(width < ${breakpoint.tablet})`,
      all: "all",
    },
    (context) => {
      const initial = first;
      first = false;
      if (!context.conditions?.motion) return;
      const small = !!context.conditions.small;
      if (initial && (!location.hash || location.hash === "#top") && !scrollY) {
        opening(root, small);
      }
      // Trigger each subject as it enters. Only stagger siblings that arrive
      // together (e.g. a jump to the comparison), never an entire offscreen list.
      type Reveal = (target: Element, small: boolean) => gsap.core.Timeline;
      const reveals = new Map<Element, Reveal>();
      function watch(selector: string, play: Reveal) {
        root.querySelectorAll(selector).forEach((target) => {
          if (!introduced.has(target)) reveals.set(target, play);
        });
      }
      watch(".comparison-row img", vehicle);
      watch('[aria-labelledby="how-it-works"] li', step);
      watch("#service-title", serviceTitle);
      watch('[aria-labelledby="service-title"] img', arrivals);
      // The full-bleed arrivals image starts at its very edge. The fleet
      // assets have padding above the car, so wait for the roof to enter.
      const threshold = 0.15;
      const observer = new IntersectionObserver(
        (entries) => {
          const delays = new Map<Reveal, number>();
          for (const { target, isIntersecting, intersectionRatio } of entries) {
            const play = reveals.get(target);
            if (
              !play ||
              !isIntersecting ||
              (play !== arrivals && intersectionRatio < threshold)
            )
              continue;
            observer.unobserve(target);
            reveals.delete(target);
            introduced.add(target);
            const delay = delays.get(play) ?? 0;
            delays.set(play, delay + beat);
            context.add(() => {
              play(target, small).delay(delay);
            });
          }
        },
        { threshold: [0, threshold] },
      );
      reveals.forEach((_, target) => observer.observe(target));
      return () => {
        observer.disconnect();
        reveals.clear();
      };
    },
  );
}

export function HomeMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const root = scope.current!;
      const media = gsap.matchMedia(root);
      try {
        registerMotion();
        observeSections(root, media);
      } catch (error) {
        media.revert();
        console.error("Homepage motion could not start", error);
        return;
      }
      return () => media.revert();
    },
    { scope },
  );
  return (
    <div ref={scope} className="overflow-x-clip">
      {children}
    </div>
  );
}
