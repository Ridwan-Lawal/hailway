import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { breakpoint, motion } from "../../../data/tokens.json";

const { durationMs, travelPx } = motion;
const entrance = durationMs.entrance / 1000;
const cinematic = durationMs.cinematic / 1000;
const stagger = durationMs.stagger / 1000;
const beat = stagger * 2;
const settle = cinematic + entrance;

let registered = false;
export function registerMotion() {
  if (registered) return;
  registered = true;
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

export function sequence() {
  return gsap.timeline({
    defaults: { duration: entrance, ease: "hailwayEnter" },
  });
}

export {
  gsap,
  useGSAP,
  cinematic,
  entrance,
  settle,
  stagger,
  beat,
  travelPx,
  breakpoint,
};
