"use client";

import { EASE, MOTION, REDUCED, gsap, markReady, useGSAP } from "@/lib/gsap";

type Props = {
  /** Inner pages fade the nav glass in once the page scrolls 40px (interaction i-3c00f589). */
  navFade?: boolean;
};

/**
 * Site-wide interactions ported 1:1 from the Webflow IX3 config:
 * card hovers, project reveal on scroll, burger drawer, nav glass.
 */
export default function SiteInteractions({ navFade = false }: Props) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    const cleanups: (() => void)[] = [];
    const on = (el: Element, type: string, fn: EventListener) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    // --- Burger drawer (t-eb40c0a0) — runs regardless of reduced motion ---
    const drawer = document.querySelector<HTMLElement>(".tb_drawer");
    const burger = document.querySelector<HTMLElement>(".tb_burger");
    if (drawer && burger) {
      const tl = gsap.timeline({ paused: true });
      tl.set(drawer, { display: "flex" }, 0)
        .fromTo(drawer, { yPercent: -100 }, { yPercent: 0, duration: 0.5, ease: EASE.drawer }, 0)
        .to(".tb_burger-line:first-child", { y: 4, rotation: 45, duration: 0.25, ease: EASE.p1out }, 0)
        .to(".tb_burger-line:last-child", { y: -4, rotation: -45, duration: 0.25, ease: EASE.p1out }, 0);
      let open = false;
      on(burger, "click", () => {
        open = !open;
        burger.setAttribute("aria-expanded", String(open));
        if (open) tl.play();
        else tl.reverse();
      });
      document.querySelectorAll(".tb_drawer-link").forEach((link) =>
        on(link, "click", () => {
          open = false;
          burger.setAttribute("aria-expanded", "false");
          tl.reverse();
        }),
      );
    }

    // --- Nav glass on inner pages (t-49c4f6fb) ---
    if (navFade) {
      const page = document.querySelector(".tb_page");
      const bg = document.querySelector(".tb_nav-bg");
      if (page && bg) {
        mm.add(MOTION, () => {
          gsap.fromTo(
            bg,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.3,
              ease: EASE.none,
              scrollTrigger: { trigger: page, start: "top -40px", end: "bottom top", toggleActions: "play none none reverse" },
            },
          );
        });
        // skip-to-end under reduced motion
        mm.add(REDUCED, () => {
          gsap.set(bg, { opacity: 1 });
        });
      }
    }

    // --- Hover + reveal (dont-animate under reduced motion) ---
    mm.add(MOTION, () => {
      const local: (() => void)[] = [];
      const hover = (selector: string, enter: (el: Element) => void, leave: (el: Element) => void) => {
        document.querySelectorAll(selector).forEach((el) => {
          const a = () => enter(el);
          const b = () => leave(el);
          el.addEventListener("mouseenter", a);
          el.addEventListener("mouseleave", b);
          local.push(() => {
            el.removeEventListener("mouseenter", a);
            el.removeEventListener("mouseleave", b);
          });
        });
      };

      // Venture / note cards: zoom screenshot (t-61b31f4d / t-c437a657)
      hover(
        ".tb_vcard",
        (el) => gsap.to(el.querySelectorAll(".tb_shot-img"), { scale: 1.06, duration: 0.6, ease: EASE.out, overwrite: "auto" }),
        (el) => gsap.to(el.querySelectorAll(".tb_shot-img"), { scale: 1, duration: 0.6, ease: EASE.out, overwrite: "auto" }),
      );

      // Project cards: zoom cover + show badge (t-0c011198 / t-e7938b35)
      hover(
        ".tb_proj",
        (el) => {
          gsap.to(el.querySelectorAll(".tb_proj-img"), { scale: 1.05, duration: 0.6, ease: EASE.out, overwrite: "auto" });
          gsap.to(el.querySelectorAll(".tb_proj-badge"), { opacity: 1, duration: 0.25, ease: EASE.p1out, overwrite: "auto" });
        },
        (el) => {
          gsap.to(el.querySelectorAll(".tb_proj-img"), { scale: 1, duration: 0.6, ease: EASE.out, overwrite: "auto" });
          gsap.to(el.querySelectorAll(".tb_proj-badge"), { opacity: 0, duration: 0.25, ease: EASE.p1out, overwrite: "auto" });
        },
      );

      // Project cards rise in (t-9536a40d), each card is its own trigger
      gsap.utils.toArray<HTMLElement>(".tb_proj").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36 },
          {
            y: 0,
            duration: 0.9,
            ease: EASE.out,
            scrollTrigger: { trigger: el, start: "top 85%", end: "bottom top", toggleActions: "play none none none" },
          },
        );
      });

      return () => local.forEach((fn) => fn());
    });

    markReady();

    return () => {
      cleanups.forEach((fn) => fn());
      mm.revert();
    };
  }, [navFade]);

  return null;
}
