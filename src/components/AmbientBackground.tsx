/**
 * Fondo ambiental retro, hecho solo con CSS (0 KB de descarga):
 * dos luces de color que derivan muy despacio, una rejilla de "horizonte"
 * tipo synthwave y una viñeta. Solo anima `transform`, así que no cuesta CPU.
 * El grano y las líneas de TV ya son globales (layout.tsx).
 */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="ambient pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <div className="ambient-glow ambient-glow--pink" />
      <div className="ambient-glow ambient-glow--cyan" />
      <div className="ambient-grid" />
      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_40%,rgba(7,5,11,0.9)_100%)]" />
    </div>
  );
}
