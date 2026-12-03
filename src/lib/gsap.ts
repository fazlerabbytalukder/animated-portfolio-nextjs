"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

/** Webflow IX3 eases used by the original site. */
export const EASE = {
  /** cubic-bezier(0.2, 0.8, 0.2, 1) — the site's signature "out" curve */
  out: CustomEase.create("tb-out", "M0,0 C0.2,0.8 0.2,1 1,1"),
  /** cubic-bezier(0.7, 0, 0.2, 1) — drawer slide */
  drawer: CustomEase.create("tb-drawer", "M0,0 C0.7,0 0.2,1 1,1"),
  none: "none",
  /** IX3 ease index 2 */
  p1out: "power1.out",
  /** IX3 ease index 30 */
  sineInOut: "sine.inOut",
} as const;

export const REDUCED = "(prefers-reduced-motion: reduce)";
export const MOTION = "(prefers-reduced-motion: no-preference)";

/** Signals that interactions are wired, which lifts the FOUC guard in webflow-overrides.css. */
export function markReady() {
  document.documentElement.classList.add("w-mod-ix3");
}

export { gsap, ScrollTrigger, SplitText, CustomEase, useGSAP };
