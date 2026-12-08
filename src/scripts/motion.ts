/**
 * Global motion layer: Lenis smooth scroll + GSAP ScrollTrigger reveals,
 * counters, parallax, custom cursor, magnetic buttons and card tilt.
 * Component-specific behaviour lives in each component's own <script>.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
export { gsap, ScrollTrigger };

/**
 * Run non-urgent setup when the browser is idle (each call is its own short task),
 * so page-wide animation wiring never blocks first paint or the splash screen.
 */
export const whenIdle = (fn: () => void) =>
  "requestIdleCallback" in window ? requestIdleCallback(() => fn(), { timeout: 1500 }) : setTimeout(fn, 120);

/* ── Smooth scroll ─────────────────────────────────────────── */
export const lenis: Lenis | null = reduced ? null : new Lenis({ lerp: 0.1, anchors: false });
if (lenis) {
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/** Scroll to an in-page target, through Lenis when active. */
export function scrollToTarget(hash: string) {
  const el = hash === "#top" ? document.body : document.querySelector<HTMLElement>(hash);
  if (!el) return;
  const offset = hash === "#top" ? 0 : -72;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.2, force: true });
  else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  // move focus for keyboard + screen-reader users without a second jump
  if (hash !== "#top") {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
  history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
}

document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a || a.getAttribute("href") === "#" || a.hasAttribute("data-skip-scroll")) return;
  const hash = a.getAttribute("href")!;
  if (hash !== "#top" && !document.querySelector(hash)) return;
  e.preventDefault();
  // close overlays (mobile menu) first so scrolling is unlocked, then scroll
  document.dispatchEvent(new CustomEvent("nav:navigate"));
  requestAnimationFrame(() => scrollToTarget(hash));
});

whenIdle(() => {
/* ── Scroll reveals (fade + 24px slide, staggered by group) ───── */
if (!reduced) {
  const groups = new Map<Element, HTMLElement[]>();
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    const parent = el.closest("[data-reveal-group]") ?? el;
    groups.set(parent, [...(groups.get(parent) ?? []), el]);
  });
  groups.forEach((els, trigger) => {
    gsap.to(els, {
      opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08,
      scrollTrigger: { trigger, start: "top 85%", once: true },
    });
  });

  document.querySelectorAll<HTMLElement>("[data-reveal-img]").forEach((el) => {
    gsap.to(el, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
  });

  // Section label lines draw in
  document.querySelectorAll<HTMLElement>(".label-line").forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });

  // Subtle parallax (≤ 15%)
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = Math.min(15, Number(el.dataset.parallax) || 10);
    gsap.to(el, { yPercent: amount, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top top", end: "bottom top", scrub: true } });
  });
}

/* ── Counters ──────────────────────────────────────────────── */
document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
  const end = Number(el.dataset.count);
  if (reduced) { el.textContent = end.toLocaleString("en-US"); return; }
  const obj = { v: 0 };
  ScrollTrigger.create({
    trigger: el, start: "top 90%", once: true,
    onEnter: () => gsap.to(obj, { v: end, duration: 1.8, ease: "power3.out", onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString("en-US"); } }),
  });
});

/* ── Pointer effects (desktop only) ────────────────────────── */
if (finePointer && !reduced) {
  // Custom cursor: dot + trailing ring that grows over interactive elements
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "pointer-events-none fixed top-0 left-0 z-[90] size-2 -translate-1/2 rounded-full bg-white mix-blend-difference";
  ring.className = "pointer-events-none fixed top-0 left-0 z-[90] size-9 -translate-1/2 rounded-full border border-white mix-blend-difference";
  dot.setAttribute("aria-hidden", "true"); ring.setAttribute("aria-hidden", "true");
  document.body.append(dot, ring);
  document.documentElement.classList.add("has-cursor");
  const dx = gsap.quickTo(dot, "x", { duration: 0.1 }), dy = gsap.quickTo(dot, "y", { duration: 0.1 });
  const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
  gsap.set([dot, ring], { opacity: 0 });
  let seen = false;
  addEventListener("pointermove", (e) => {
    if (!seen) { seen = true; gsap.set([dot, ring], { x: e.clientX, y: e.clientY }); gsap.to([dot, ring], { opacity: 1, duration: 0.3 }); }
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  }, { passive: true });
  const grow = (on: boolean) => gsap.to(ring, { scale: on ? 1.9 : 1, duration: 0.4, ease: "power3.out" });
  document.addEventListener("pointerover", (e) => { if ((e.target as HTMLElement).closest("a, button, summary, input, textarea, label, [data-cursor]")) grow(true); });
  document.addEventListener("pointerout", (e) => { if ((e.target as HTMLElement).closest("a, button, summary, input, textarea, label, [data-cursor]")) grow(false); });
  document.addEventListener("pointerleave", () => gsap.to([dot, ring], { opacity: 0, duration: 0.2 }));
  document.addEventListener("pointerenter", () => gsap.to([dot, ring], { opacity: 1, duration: 0.2 }));

  // Magnetic buttons
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const inner = el.querySelector<HTMLElement>("[data-magnetic-inner]") ?? el;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" }), yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const ixTo = gsap.quickTo(inner, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" }), iyTo = gsap.quickTo(inner, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width / 2), my = e.clientY - (r.top + r.height / 2);
      xTo(mx * 0.3); yTo(my * 0.4); ixTo(mx * 0.12); iyTo(my * 0.16);
    });
    el.addEventListener("pointerleave", () => { xTo(0); yTo(0); ixTo(0); iyTo(0); });
  });

  // 3D tilt + cursor-following spotlight
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    const rX = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" }), rY = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
    gsap.set(el, { transformPerspective: 900 });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      rY((px - 0.5) * 8); rX((0.5 - py) * 8);
      el.style.setProperty("--mx", `${px * 100}%`); el.style.setProperty("--my", `${py * 100}%`);
    });
    el.addEventListener("pointerleave", () => { rX(0); rY(0); });
  });
}

// Recalculate trigger positions once fonts/images settle
});

addEventListener("load", () => ScrollTrigger.refresh());
