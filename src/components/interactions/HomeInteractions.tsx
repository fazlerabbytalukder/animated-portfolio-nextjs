"use client";

import { EASE, MOTION, REDUCED, ScrollTrigger, SplitText, gsap, markReady, useGSAP } from "@/lib/gsap";

type Reduced = "skip-to-end" | "dont-animate";

/**
 * Home page scroll story — a direct port of the Webflow IX3 timelines
 * (durations, positions and eases copied from the published site config).
 * Scrubbed timelines are normalised to a 1s canvas, like IX3's `canvasDuration: 1`.
 */
export default function HomeInteractions() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    const q = (s: string) => document.querySelector(s);

    /** A scroll-scrubbed timeline (IX3 `scrub: 0.1`). Under reduced motion it either jumps to its end or is skipped. */
    const scrub = (
      trigger: string,
      [start, end]: [string, string],
      reduced: Reduced,
      build: (tl: gsap.core.Timeline) => void,
      opts: { clamp?: boolean; media?: string } = {},
    ) => {
      if (!q(trigger)) return;
      const clamp = (v: string) => (opts.clamp === false ? v : `clamp(${v})`);
      const media = opts.media ? ` and ${opts.media}` : "";
      mm.add(MOTION + media, () => {
        const tl = gsap.timeline({
          defaults: { ease: EASE.none },
          scrollTrigger: { trigger, start: clamp(start), end: clamp(end), scrub: 0.1 },
        });
        build(tl);
        if (tl.duration() < 1) tl.set({}, {}, 1);
      });
      if (reduced === "skip-to-end") {
        mm.add(REDUCED, () => {
          const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.none } });
          build(tl);
          tl.progress(1);
        });
      }
    };

    // ---------- Backdrop scene colours: each layer fades in as its section arrives ----------
    const layers: [string, string][] = [
      ["#hello", ".tb_layer-hello"],
      ["#products", ".tb_layer-products"],
      ["#years", ".tb_layer-years"],
      ["#beliefs", ".tb_layer-beliefs"],
      ["#lisbon", ".tb_layer-city"],
      ["#ventures", ".tb_layer-ventures"],
      ["#work", ".tb_layer-work"],
      ["#clients", ".tb_layer-clients"],
      ["#kind-words", ".tb_layer-kind"],
      ["#contact", ".tb_layer-contact"],
    ];
    layers.forEach(([section, layer]) =>
      scrub(section, ["top 95%", "top 50%"], "skip-to-end", (tl) => {
        tl.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 1 }, 0);
      }),
    );

    // ---------- Load: intro entrance (t-07511cb2) + sparkles (t-9d23514a) ----------
    mm.add(MOTION, () => {
      const rise = { y: 0, duration: 0.9, ease: EASE.out };
      gsap
        .timeline()
        .fromTo(".tb_kicker", { y: 26 }, rise, 0)
        .fromTo(".tb_inspect", { y: 26 }, rise, 0.08)
        .fromTo(".tb_intro-split", { y: 26 }, rise, 0.18)
        .fromTo(".tb_portrait-img", { yPercent: 14 }, { yPercent: 0, duration: 1.2, ease: EASE.out }, 0.2)
        .fromTo(".tb_tee-role", { y: 26 }, rise, 0.45)
        .fromTo(".tb_tee-line", { y: 26 }, rise, 0.5);

      const spark = { scale: 0.6, rotation: 45, opacity: 0.5, duration: 1.5, repeat: -1, yoyo: true, ease: EASE.sineInOut };
      gsap
        .timeline()
        .to(".tb_spark-1", spark, 0)
        .to(".tb_spark-2", spark, 0.5)
        .to(".tb_spark-3", spark, 1)
        .to(".tb_spark-4", spark, 0.25);
    });

    // ---------- Intro scroll-out (t-09bcd458) ----------
    scrub(
      "#intro",
      ["top top", "bottom bottom"],
      "dont-animate",
      (tl) => {
        tl.to(".tb_intro-title", { y: "-28vh", opacity: 0, duration: 0.62 }, 0)
          .to(".tb_portrait", { scale: 1.12, duration: 1 }, 0)
          .to(".tb_tee", { opacity: 0, duration: 0.45 }, 0)
          .to(".tb_hint", { opacity: 0, duration: 0.33 }, 0);
      },
    );

    // ---------- Hello (t-a9b60f9d) ----------
    scrub("#hello", ["top top", "bottom bottom"], "skip-to-end", (tl) => {
      tl.fromTo(".tb_hello-word", { scale: 0.6 }, { scale: 1.15, duration: 1 }, 0).fromTo(
        ".tb_hello-copy",
        { opacity: 0 },
        { opacity: 1, duration: 0.25 },
        0.3,
      );
    });

    // ---------- Products deck (t-d1fe2b7e) ----------
    scrub("#products", ["top top", "bottom bottom"], "skip-to-end", (tl) => {
      tl.fromTo(".tb_prod-big", { scale: 0.75 }, { scale: 1.1, duration: 1 }, 0)
        .to(".tb_prod-big", { opacity: 0.28, duration: 0.25 }, 0.18)
        .fromTo(".tb_cards", { y: "75vh" }, { y: "0vh", duration: 0.25 }, 0.18)
        .fromTo(".tb_tcard-back", { rotation: 0, x: 0 }, { rotation: -7, x: -26, duration: 0.25 }, 0.18)
        .fromTo(".tb_tcard-back2", { rotation: 0, x: 0 }, { rotation: 6, x: 28, duration: 0.25 }, 0.18)
        .fromTo(".tb_prod-copy", { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.33);

      const flyOff: [string, number, number, number][] = [
        [".tb_deck-fieldnote", -1, 0.45, 0.5146],
        [".tb_deck-kiln", 1, 0.5675, 0.6321],
        [".tb_deck-mapleworks", -1, 0.685, 0.7496],
        [".tb_deck-parallel", 1, 0.8025, 0.8671],
      ];
      flyOff.forEach(([card, dir, at, fadeAt]) => {
        tl.to(card, { x: 70 * dir, y: "-70vh", rotation: 12 * dir, duration: 0.1175 }, at).to(
          card,
          { opacity: 0, duration: 0.053 },
          fadeAt,
        );
      });
    });

    // ---------- 10+ years odometers (t-626ebede) ----------
    scrub("#years", ["top top", "bottom bottom"], "skip-to-end", (tl) => {
      tl.fromTo(".tb_strip-10", { yPercent: -50 }, { yPercent: 0, duration: 0.55 }, 0)
        .fromTo(".tb_strip-40", { yPercent: -80 }, { yPercent: 0, duration: 0.55 }, 0.3)
        .fromTo(".tb_strip-4", { yPercent: -80 }, { yPercent: 0, duration: 0.55 }, 0.3)
        .fromTo(".tb_strip-60", { yPercent: -85.7143 }, { yPercent: 0, duration: 0.55 }, 0.3)
        .fromTo(".tb_strip-20", { yPercent: -66.6667 }, { yPercent: 0, duration: 0.55 }, 0.3)
        .fromTo(".tb_years-sub", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.2)
        .fromTo(".tb_stats", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25 }, 0.35);
    });

    // ---------- Beliefs (t-658ffcc5): word-by-word reveal, one card at a time ----------
    scrub("#beliefs", ["top top", "bottom bottom"], "skip-to-end", (tl) => {
      const words = (sel: string) => SplitText.create(sel, { type: "words" }).words;
      const reveal = (sel: string, at: number, amount: number) =>
        tl.fromTo(words(sel), { opacity: 0.14 }, { opacity: 1, duration: 0.02, stagger: { amount } }, at);

      reveal(".tb_belief-1 .tb_belief-title", 0, 0.09);
      reveal(".tb_belief-1 .tb_belief-copy", 0.03, 0.09);
      tl.to(".tb_belief-1", { opacity: 0, duration: 0.033 }, 0.167);

      [2, 3, 4].forEach((n) => {
        const at = (n - 1) * 0.2;
        tl.to(`.tb_belief-${n}`, { opacity: 1, duration: 0.033 }, at);
        reveal(`.tb_belief-${n} .tb_belief-title`, at, 0.08);
        reveal(`.tb_belief-${n} .tb_belief-copy`, at + 0.03, 0.09);
        tl.to(`.tb_belief-${n}`, { opacity: 0, duration: 0.033 }, at + 0.167);
      });

      tl.to(".tb_belief-5", { opacity: 1, duration: 0.033 }, 0.8)
        .fromTo(".tb_strike-line", { xPercent: -100 }, { xPercent: 0, duration: 0.08 }, 0.84);
      reveal(".tb_belief-5 .tb_belief-copy", 0.86, 0.1);
    });

    // ---------- Lisbon (t-47f27e67): sun rises, rider crosses ----------
    scrub("#lisbon", ["top top", "bottom bottom"], "skip-to-end", (tl) => {
      tl.fromTo(".tb_sun", { y: "42vh" }, { y: "0vh", duration: 1 }, 0)
        .fromTo(".tb_rider", { x: "-14vw" }, { x: "106vw", duration: 1 }, 0)
        .fromTo(".tb_wheel-back", { rotation: 0 }, { rotation: 2400, duration: 1 }, 0)
        .fromTo(".tb_wheel-front", { rotation: 0 }, { rotation: 2400, duration: 1 }, 0);
    });

    // ---------- Ventures horizontal track (t-0628ff2a) — desktop/tablet only ----------
    scrub(
      "#ventures",
      ["top top", "bottom bottom"],
      "dont-animate",
      (tl) => {
        tl.to(".tb_track", { x: "-98.3vw", duration: 1 }, 0)
          .fromTo(".tb_strip-ven", { yPercent: -75 }, { yPercent: 0, duration: 1, ease: "steps(3)" }, 0)
          .fromTo(".tb_bar-fill", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
      },
      { media: "(min-width: 768px)" },
    );

    // ---------- Client logos (t-e2e3ce0d) ----------
    mm.add(MOTION, () => {
      gsap.fromTo(
        ".tb_client-logo",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: EASE.p1out,
          stagger: { each: 0.06 },
          scrollTrigger: { trigger: ".tb_logos", start: "top 85%", end: "bottom top", toggleActions: "play none none none" },
        },
      );
    });

    // ---------- Testimonial marquee (t-276a844e): one timeline, hovering either row pauses it ----------
    mm.add(MOTION, () => {
      const tl = gsap
        .timeline()
        .to(".tb_mq-row-a", { xPercent: -50, duration: 60, repeat: -1, ease: EASE.none }, 0)
        .fromTo(".tb_mq-row-b", { xPercent: -50 }, { xPercent: 0, duration: 70, repeat: -1, ease: EASE.none }, 0);
      const rows = document.querySelectorAll(".tb_mq-row-a, .tb_mq-row-b");
      const pause = () => tl.pause();
      const play = () => tl.play();
      rows.forEach((r) => {
        r.addEventListener("mouseenter", pause);
        r.addEventListener("mouseleave", play);
      });
      return () =>
        rows.forEach((r) => {
          r.removeEventListener("mouseenter", pause);
          r.removeEventListener("mouseleave", play);
        });
    });

    // ---------- Chapter rail progress (t-960b3695) — always on ----------
    gsap
      .timeline({
        defaults: { ease: EASE.none },
        scrollTrigger: { trigger: ".tb_main", start: "clamp(top top)", end: "clamp(bottom bottom)", scrub: 0.1 },
      })
      .fromTo(".tb_rail-fill", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
      .fromTo(".tb_rail-move", { xPercent: -100 }, { xPercent: 0, duration: 1 }, 0);

    // ---------- Rail hides when the footer arrives (t-e62e3057) ----------
    gsap
      .timeline({
        paused: true,
        scrollTrigger: { trigger: ".tb_footer", start: "top 92%", end: "bottom top", toggleActions: "play none none reverse" },
      })
      .to(".tb_rail", { opacity: 0, y: 20, duration: 0.3, ease: EASE.p1out }, 0)
      .set(".tb_rail", { pointerEvents: "none" }, 0.3);

    markReady();

    // Fonts and lazy images change section heights; re-measure once they settle.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  });

  return null;
}
