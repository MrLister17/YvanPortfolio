"use client";

import { useEffect } from "react";

/** Everything that should show a pressed state on click or tap. */
const PRESSABLE = [
  ".button", ".icon-button", ".command-trigger", ".filter-tabs button", ".project-card", ".architecture-step button",
  ".rag-steps button", ".back-to-top", ".text-link", ".desktop-nav a", ".mobile-nav a", ".wordmark", "summary",
  ".stack-dot", ".stack-plate", ".gallery-grid button", ".footer-links a", ".hero-social a", ".home-contact-actions a",
  ".contact-panel a", ".project-pagination a", ".command-results button", ".command-footer button", ".back-link", ".scroll-cue",
].join(", ");
/** Quick taps on phones end before :active paints, so the pressed state is held this long. */
const MIN_PRESS_MS = 120;

/**
 * Quiet, site-wide press feedback: adds `.is-pressed` while a control is held (at least
 * MIN_PRESS_MS, so taps on phones are visible). No sparks, tilt or bounce: the site keeps
 * its motion small on purpose.
 */
export function Feedback() {
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const origin = event.target instanceof Element ? event.target : null;
      const target = origin?.closest<HTMLElement>(PRESSABLE);
      if (!target) return;

      const startedAt = performance.now();
      target.classList.add("is-pressed");

      const release = () => {
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        window.setTimeout(() => target.classList.remove("is-pressed"), Math.max(0, MIN_PRESS_MS - (performance.now() - startedAt)));
      };
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
