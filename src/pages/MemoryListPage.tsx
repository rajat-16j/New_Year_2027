import { useState } from 'react';
import { ChevronRight, Heart } from 'lucide-react';
import { FloatingHearts, TwinkleStars } from '../components/Ambience';
import { MemoryPopup } from '../components/MemoryPopup';
import type { Memory, MemoryPage as MemoryPageType } from '../lib/memories';
import type { Memory as MemoryItem } from '../lib/memories';

interface Props {
  page: MemoryPageType;
}

export function MemoryListPage({ page }: Props) {
  const [open, setOpen] = useState<Memory | null>(null);

  return (
    <div className="relative min-h-screen bg-midnight-950 pb-28">
      <TwinkleStars count={25} />
      <FloatingHearts count={7} />

      <main className="relative z-10 mx-auto max-w-2xl px-4 pt-28 sm:px-6">
        <div className="mb-10 text-center animate-fade-in">
          <span className="text-5xl">{page.emoji}</span>
          <h1 className="mt-2 font-script text-5xl text-blush-300 sm:text-6xl">{page.heading}</h1>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-blush-100/60">
            {page.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {page.memories.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => setOpen(m)}
              className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-blush-300/20 bg-midnight-800/70 px-5 py-4 text-left backdrop-blur transition-all hover:scale-[1.02] hover:border-blush-300/60 hover:bg-midnight-800 animate-fade-in"
              style={{ animationDelay: `${Math.min(idx * 80, 700)}ms` }}
            >
              <span className="flex items-center gap-3">
                <Heart className="h-4 w-4 shrink-0 fill-blush-400/60 text-blush-400/60" />
                <span className="font-body font-medium text-blush-100">{m.title}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-blush-300/60 transition-transform group-hover:translate-x-1 group-hover:text-blush-300" />
            </button>
          ))}
        </div>

        <p className="mt-10 text-center font-script text-2xl text-champagne-300/80">
          Happy Happpy New Year Bacchi
        </p>
      </main>

      {open && <MemoryPopup memory={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

export type { MemoryItem };
