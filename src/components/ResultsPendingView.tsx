"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import CountdownTimer from "@/components/CountdownTimer";
import Credits from "@/components/Credits";
import { PixelTrophy } from "@/components/ui/Icons";

/**
 * Votación cerrada pero ganadores aún no revelados: se muestra al público
 * mientras el presentador los descubre en directo.
 */
export default function ResultsPendingView() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".rp-card", { opacity: 0, y: 36, scale: 0.97, duration: 0.7 })
        .from(".rp-item", { opacity: 0, y: 18, duration: 0.5, stagger: 0.1 }, "-=0.3");
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="flex w-full min-h-[60vh] flex-col items-center justify-center gap-10 px-4 py-16"
    >
      <div className="rp-card panel panel--accent relative w-full max-w-3xl overflow-hidden px-4 py-12 text-center sm:px-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-gold text-ink shadow-gold-glow">
          <PixelTrophy size={32} className="text-ink" />
        </div>

        <div className="rp-item">
          <p className="eyebrow mb-3">Votación cerrada</p>
          <h1 className="mb-6 font-display text-3xl font-medium tracking-wide text-cream sm:text-5xl">
            LOS GANADORES SE REVELAN <span className="text-pink">EN DIRECTO</span>
          </h1>
        </div>

        <div className="rp-item">
          <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-cream-2 sm:text-lg">
            Gracias por votar en los Condesa Awards 2026. Sintoniza el stream para
            descubrir quién se lleva cada premio.
          </p>
        </div>

        <div className="rp-item mb-6">
          <div className="rule mb-6" />
          <p className="label">Los ganadores se revelarán en:</p>
        </div>

        <div className="rp-item">
          <CountdownTimer />
        </div>
      </div>

      <Credits className="w-full max-w-3xl" />
    </section>
  );
}
