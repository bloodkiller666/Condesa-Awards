"use client";

import { useState } from "react";
import ClipModal from "@/components/ClipModal";
import WinnerReveal from "@/components/WinnerReveal";
import { highlightAsNominee } from "@/components/HighlightStrip";
import { PixelTrophy, PlayIcon } from "@/components/ui/Icons";
import type { CategoryResult, Highlight } from "@/types";

/**
 * Cierre de la gala: el clip del año. No se vota; llega sellado y se revela con
 * la misma secuencia cinematográfica que los ganadores (sin votos ni %).
 */
export default function ClipOfTheYear({
  highlight,
  pool
}: {
  highlight: Highlight;
  /** Nombres que pasan por la ruleta antes de caer en el clip del año. */
  pool: CategoryResult[];
}) {
  const [revealing, setRevealing] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [playing, setPlaying] = useState(false);

  const asWinner: CategoryResult = {
    nominee_id: "clip-of-year",
    name: highlight.title,
    vote_count: 0,
    percentage: 0,
    clip_url: highlight.clip_url
  };

  return (
    <div className="panel panel--gold relative mt-12 overflow-hidden px-6 py-10 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,200,87,0.16),transparent_65%)]" />
      <div className="relative">
        <PixelTrophy size={44} className="mx-auto mb-4 text-gold" />
        <p className="eyebrow eyebrow--plain mb-3 text-gold">— Gran final —</p>
        <h3 className="phosphor-gold font-display text-4xl font-medium tracking-wide text-gold sm:text-5xl">
          CLIP DEL AÑO
        </h3>

        {revealed ? (
          <>
            <p className="mx-auto mt-4 max-w-2xl break-words text-xl font-semibold text-cream">
              {highlight.title}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button onClick={() => setPlaying(true)} className="btn btn-gold">
                <PlayIcon size={12} />
                VER CLIP DEL AÑO
              </button>
              <button onClick={() => setRevealing(true)} className="btn btn-ghost btn-sm">
                REVER REVELACIÓN
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="label mt-4">El mejor momento de la edición, sellado hasta ahora</p>
            <button onClick={() => setRevealing(true)} className="btn btn-gold btn-lg mt-7">
              REVELAR CLIP DEL AÑO
            </button>
          </>
        )}
      </div>

      {revealing && (
        <WinnerReveal
          categoryName="Clip del año"
          index={0}
          results={pool}
          winner={asWinner}
          eyebrow="Gran final"
          winnerLabel="— Clip del año —"
          watchLabel="VER CLIP DEL AÑO"
          statsText="El mejor momento de la edición"
          onWatchClip={() => setPlaying(true)}
          onClose={() => {
            setRevealed(true);
            setRevealing(false);
          }}
        />
      )}

      <ClipModal
        mode="winner"
        nominee={playing ? highlightAsNominee(highlight) : null}
        categoryName="Clip del año"
        onClose={() => setPlaying(false)}
      />
    </div>
  );
}
