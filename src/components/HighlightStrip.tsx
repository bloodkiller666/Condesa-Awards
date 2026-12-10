import { PixelStar, PlayIcon } from "@/components/ui/Icons";
import type { Highlight, Nominee } from "@/types";

/** Adapta un destacado a la forma que entiende <ClipModal />. */
export function highlightAsNominee(h: Highlight, categoryId = ""): Nominee {
  return {
    id: `${h.kind}-${h.category_slug ?? "year"}`,
    category_id: categoryId,
    name: h.title,
    description: null,
    image_url: null,
    clip_url: h.clip_url,
    clip_platform: "twitch",
    sort_order: 0
  };
}

/**
 * Franja plateada "fuera de competencia": muestra la mención honorífica de una
 * categoría. Se distingue a propósito de las tarjetas votables (otro color,
 * borde discontinuo, horizontal y sin casilla de selección).
 */
export default function HighlightStrip({
  highlight,
  note,
  onPlay,
  className = ""
}: {
  highlight: Highlight;
  /** Texto corto a la derecha de la etiqueta, p. ej. "No se vota". */
  note?: string;
  onPlay: () => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-3 flex items-center gap-4">
        <span className="h-px flex-1 bg-line" />
        <span className="label text-[10px]">Fuera de competencia</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border border-dashed border-cream/25 bg-cream/[0.04] px-5 py-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-cream-2 text-ink">
            <PixelStar size={22} />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-2">
              Mención honorífica
              {note && <span className="text-dim"> · {note}</span>}
            </p>
            <p className="mt-1 break-words text-base font-semibold leading-snug text-cream">
              {highlight.title}
            </p>
          </div>
        </div>
        <button onClick={onPlay} className="btn btn-ghost btn-sm">
          <PlayIcon size={11} />
          Ver clip
        </button>
      </div>
    </div>
  );
}
