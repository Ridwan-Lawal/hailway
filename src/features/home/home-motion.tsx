"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { breakpoint, motion } from "../../../data/tokens.json";

const { durationMs, travelPx } = motion;
const entrance = durationMs.entrance / 1000;
const cinematic = durationMs.cinematic / 1000;
const stagger = durationMs.stagger / 1000;

function registerMotion() {
  gsap.registerPlugin(useGSAP, CustomEase);
  CustomEase.create(
    "hailwayEnter",
    motion.ease.entrance.slice("cubic-bezier(".length, -1),
  );
  CustomEase.create(
    "hailwayStandard",
    motion.ease.standard.slice("cubic-bezier(".length, -1),
  );
}

function sequence() {
  return gsap.timeline({
    defaults: { duration: entrance, ease: "hailwayEnter" },
  });
}

function opening(root: HTMLElement, small: boolean) {
  const find = gsap.utils.selector(root);
  const lines = find("#hero-title > span") as HTMLElement[];
  // The last two words can share a line. Read all positions before writing.
  const offsets = lines.map((line) => line.offsetTop);
  const rows = [...new Set(offsets)];
  const tl = sequence();
  tl.fromTo(
    find("header nav"),
    { opacity: 0.82 },
    { opacity: 1, duration: durationMs.standard / 1000, clearProps: "opacity" },
    0,
  );
  lines.forEach((line, i) => {
    tl.fromTo(
      line,
      {
        y: small ? travelPx.detail : travelPx.entrance,
        clipPath: "inset(-20% -10% 58% -10%)",
      },
      {
        y: 0,
        clipPath: "inset(-20% -10% -20% -10%)",
        clearProps: "transform,clipPath",
      },
      rows.indexOf(offsets[i]) * stagger,
    );
  });
  tl.fromTo(
    find("#hero-title + p"),
    { x: -travelPx.detail, opacity: 0.74 },
    { x: 0, opacity: 1, clearProps: "transform,opacity" },
    stagger * 2,
  );
  tl.fromTo(
    find("picture"),
    { clipPath: small ? "inset(0 22% 0 0)" : "inset(0 42% 0 0)" },
    { clipPath: "inset(0 0% 0 0)", clearProps: "clipPath" },
    0,
  );
  tl.fromTo(
    find("picture img"),
    { scale: small ? 1.02 : 1.05, xPercent: small ? -0.8 : -2 },
    {
      scale: 1,
      xPercent: 0,
      duration: cinematic,
      ease: "hailwayStandard",
      clearProps: "transform",
    },
    0,
  );
  return tl;
}

function fleet(section: Element, small: boolean) {
  const find = gsap.utils.selector(section);
  const travel = small ? travelPx.detail : travelPx.entrance;
  sequence()
    .fromTo(
      find(".comparison-row img"),
      { x: travel, clipPath: "inset(0 35% 0 0)" },
      {
        x: 0,
        clipPath: "inset(0 0% 0 0)",
        stagger,
        clearProps: "transform,clipPath",
      },
      0,
    )
    .fromTo(
      find(".comparison-row h3"),
      { x: travelPx.detail },
      { x: 0, stagger, clearProps: "transform" },
      stagger,
    );
}

function steps(section: Element) {
  const find = gsap.utils.selector(section);
  sequence()
    .fromTo(
      find("li > span"),
      { x: travelPx.entrance, opacity: 0.78 },
      { x: 0, opacity: 1, stagger, clearProps: "transform,opacity" },
      0,
    )
    .fromTo(
      find("li h3"),
      { x: -travelPx.detail },
      { x: 0, stagger, clearProps: "transform" },
      stagger,
    )
    .fromTo(
      find("li p"),
      { opacity: 0.8 },
      { opacity: 1, stagger, clearProps: "opacity" },
      stagger * 2,
    );
}

function arrivals(section: Element, small: boolean) {
  const find = gsap.utils.selector(section);
  const tl = sequence();
  tl.fromTo(
    find("img"),
    { clipPath: "inset(0 0 0 78%)", scale: small ? 1.015 : 1.045 },
    {
      clipPath: "inset(0 0 0 0%)",
      scale: 1,
      duration: cinematic,
      ease: "hailwayStandard",
      clearProps: "transform,clipPath",
    },
    0,
  );
  tl.fromTo(
    find("#service-title > span"),
    { x: small ? travelPx.detail : travelPx.entrance },
    { x: 0, stagger, clearProps: "transform" },
    0,
  );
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
      if (initial && !location.hash && !scrollY) {
        // Join an opening already in progress instead of masking painted text again.
        const paint = performance.getEntriesByName("first-contentful-paint")[0];
        const elapsed = paint
          ? Math.max(0, performance.now() - paint.startTime)
          : 0;
        if (elapsed < durationMs.entrance)
          opening(root, small).time(elapsed / 1000);
      }
      // Each section only needs its first intersection. The browser tracks
      // reflow from comparisons, validation and disclosures automatically.
      const reveals = new Map<Element, () => void>();
      function introduce(
        selector: string,
        target: string,
        play: (section: Element, small: boolean) => void,
      ) {
        const section = root.querySelector(selector)!;
        if (introduced.has(section)) return;
        reveals.set(section.querySelector(target)!, () => {
          introduced.add(section);
          if (
            section.contains(document.activeElement) ||
            section.getBoundingClientRect().top < 0
          )
            return;
          context.add(() => play(section, small));
        });
      }
      introduce('[aria-labelledby="vehicles"]', ".comparison-row", fleet);
      introduce('[aria-labelledby="how-it-works"]', "li", steps);
      introduce('[aria-labelledby="service-title"]', "img", arrivals);
      const observer = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            if (!isIntersecting) continue;
            observer.unobserve(target);
            reveals.get(target)?.();
            reveals.delete(target);
          }
        },
        { threshold: 0.1 },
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
  return <div ref={scope}>{children}</div>;
}
