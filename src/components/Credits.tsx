"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { creditPhoto } from "@/lib/assets";

interface Person {
  photo: string;
  user: string;
}

const SECTIONS: { title: string; featured?: boolean; people: Person[] }[] = [
  {
    title: "Organizadora",
    featured: true,
    people: [{ photo: "condesa", user: "CondesaVR" }]
  },
  {
    title: "Moderadores",
    people: [
      { photo: "jack", user: "JackSeggs" },
      { photo: "jago", user: "Jago921" },
      { photo: "viperz", user: "Brutal_viperz" },
      { photo: "will", user: "Will_ryonyx" }
    ]
  },
  {
    title: "Cliperos",
    people: [
      { photo: "jack", user: "JackSeggs" },
      { photo: "jago", user: "Jago921" },
      { photo: "metaru", user: "Metarumansion" },
      { photo: "uriel", user: "uriel12artist" },
      { photo: "nanakrauser", user: "nanakrauser_gj" }
    ]
  },
  {
    title: "Desarrollador",
    people: [{ photo: "bloodkiller", user: "BloodKiller616" }]
  }
];

/** Créditos del evento: se ven tras votar y al final de los ganadores. */
export default function Credits({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  // La cascada arranca cuando los créditos entran en pantalla.
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tween = gsap.from(root.querySelectorAll(".credit-item"), {
        opacity: 0,
        y: 22,
        duration: 0.5,
        stagger: 0.07,
        ease: "power3.out",
        paused: true,
        clearProps: "opacity,transform"
      });

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          tween.play();
          observer.disconnect();
        },
        { threshold: 0.15 }
      );
      observer.observe(root);
      return () => observer.disconnect();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className={`panel px-4 py-10 text-center sm:px-10 ${className}`}>
      <h2 className="font-display text-4xl font-medium tracking-[0.12em] text-cream sm:text-5xl">
        CRÉDITOS
      </h2>

      {SECTIONS.map((section) => (
        <section key={section.title} className="mt-10">
          <div className="credit-item mb-6 flex items-center gap-4">
            <span className="h-px flex-1 bg-line" />
            <h3 className="eyebrow eyebrow--plain text-pink-400">{section.title}</h3>
            <span className="h-px flex-1 bg-line" />
          </div>

          <ul
            className={`flex flex-wrap justify-center gap-x-3 gap-y-7 sm:gap-x-4 ${
              // En móvil, cuatro personas se ordenan 2 x 2 (nunca 3 + 1).
              section.people.length === 4 ? "mx-auto max-w-[14rem] sm:max-w-none" : ""
            }`}
          >
            {section.people.map((person) => (
              <li
                key={person.user}
                className={`credit-item group flex flex-col items-center ${
                  section.featured ? "w-44" : "w-[5.5rem] sm:w-28"
                }`}
              >
                <div
                  className={`relative aspect-square overflow-hidden rounded-full bg-ink-3 ring-2 ring-offset-4 ring-offset-ink-2 transition-transform duration-200 group-hover:-translate-y-1 ${
                    section.featured
                      ? "w-36 ring-gold shadow-gold-glow"
                      : "w-20 ring-pink/60 group-hover:ring-pink sm:w-24"
                  }`}
                >
                  <Image
                    src={creditPhoto(person.photo)}
                    alt=""
                    fill
                    sizes={section.featured ? "144px" : "96px"}
                    // El ligero zoom recorta el borde blanco de algunas fotos.
                    className="scale-[1.04] object-cover"
                  />
                </div>
                <p
                  className={`mt-4 whitespace-nowrap font-mono ${
                    section.featured ? "text-base text-gold" : "text-[11px] text-cream sm:text-sm"
                  }`}
                >
                  {person.user}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
