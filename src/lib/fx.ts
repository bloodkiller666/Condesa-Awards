"use client";

import { gsap } from "@/lib/gsap";

/** true si el usuario pidió reducir el movimiento. */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

let fxSuspended = 0;
/** Animaciones GSAP decorativas e infinitas (rayos, trofeo flotante, etc.). */
const decorTweens = new Set<gsap.core.Animation>();

/**
 * Registra una animación decorativa infinita para que se pause mientras haya
 * un overlay a pantalla completa tapándola (ver suspendBackgroundFx).
 */
export function decor<T extends gsap.core.Animation>(tween: T): T {
  decorTweens.add(tween);
  if (fxSuspended > 0) tween.pause();
  return tween;
}

function setDecorPaused(paused: boolean) {
  decorTweens.forEach((tw) => {
    if (!tw.parent) {
      decorTweens.delete(tw); // ya fue destruida (revert de useGSAP)
      return;
    }
    tw.paused(paused);
  });
}

/**
 * Suspende grano, scanlines y animaciones de fondo (clase `clip-open` en
 * globals.css) mientras haya un overlay a pantalla completa: la revelación de
 * ganadores o un clip. Lleva cuenta, así que pueden solaparse. Devuelve la
 * función que lo libera.
 */
export function suspendBackgroundFx(): () => void {
  if (typeof document === "undefined") return () => {};
  fxSuspended++;
  document.documentElement.classList.add("clip-open");
  if (fxSuspended === 1) setDecorPaused(true);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    fxSuspended = Math.max(0, fxSuspended - 1);
    if (fxSuspended === 0) {
      document.documentElement.classList.remove("clip-open");
      setDecorPaused(false);
    }
  };
}

const GLYPHS = "▚▞▛▜▙▟█▓▒░01@#$%&*+=<>/\\|";
const randGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/** Revela `finalText` carácter por carácter con "estática" (efecto decoder). */
export function scrambleText(el: HTMLElement, finalText: string, duration = 0.8) {
  if (prefersReducedMotion()) {
    el.textContent = finalText;
    return gsap.to({}, { duration: 0 });
  }
  const proxy = { p: 0 };
  return gsap.to(proxy, {
    p: 1,
    duration,
    ease: "power2.inOut",
    onUpdate: () => {
      const reveal = Math.floor(proxy.p * finalText.length);
      let out = finalText.slice(0, reveal);
      for (let i = reveal; i < finalText.length; i++) {
        out += finalText[i] === " " ? " " : randGlyph();
      }
      el.textContent = out;
    },
    onComplete: () => {
      el.textContent = finalText;
    }
  });
}

/**
 * Pequeño "tic" de aberración cromática + salto horizontal sobre un elemento
 * que use la clase `.rgb-split`. Devuelve el timeline para poder matarlo.
 */
export function glitchBurst(el: HTMLElement) {
  const tl = gsap.timeline();
  tl.to(el, { "--rgb-split": "7px", x: -3, duration: 0.05, ease: "steps(1)" })
    .to(el, { "--rgb-split": "-5px", x: 3, skewX: -6, duration: 0.05, ease: "steps(1)" })
    .to(el, { "--rgb-split": "9px", x: -2, skewX: 4, duration: 0.04, ease: "steps(1)" })
    .to(el, {
      "--rgb-split": "1.5px",
      x: 0,
      skewX: 0,
      duration: 0.18,
      ease: "power2.out"
    });
  return tl;
}

/**
 * Efecto "magnético": el elemento sigue ligeramente al puntero. Devuelve la
 * función de limpieza.
 */
export function magnetic(el: HTMLElement, strength = 0.25) {
  if (prefersReducedMotion()) return () => {};
  const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * strength);
    yTo((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    xTo(0);
    yTo(0);
  };

  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  return () => {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", leave);
  };
}
