
import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Memory } from '../lib/memories';

interface Props {
  memory: Memory;
  onClose: () => void;
}

export function MemoryPopup({ memory, onClose }: Props) {

  // Close popup using Escape key
  useEffect(() => {

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
    };

  }, [onClose]);

  return (

    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/90 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >

      <div
        className="relative max-h-[88dvh] w-full max-w-lg overflow-hidden rounded-3xl border border-blush-300/25 bg-gradient-to-b from-midnight-800 to-midnight-900 shadow-2xl shadow-blush-500/20"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close button */}

        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 rounded-full bg-midnight-950/80 p-2 text-blush-100 backdrop-blur transition-colors hover:bg-blush-500 hover:text-white"
          aria-label="Close"
        >

          <X className="h-5 w-5" />

        </button>

        {/* =================================
            MEDIA SECTION
        ================================= */}

        <div className="flex max-h-[55dvh] items-center justify-center overflow-hidden bg-midnight-950">

          {memory.kind === 'photo' ? (

            <img
              src={memory.url}
              alt={memory.title}
              className="block max-h-[55dvh] w-full object-contain"
            />

          ) : (

            <video
              key={memory.id}
              src={memory.url}
              controls
              playsInline
              preload="metadata"
              controlsList="nofullscreen"
              disablePictureInPicture
              className="block max-h-[55dvh] w-full object-contain bg-black"
            />

          )}

        </div>

        {/* =================================
            MEMORY DESCRIPTION
        ================================= */}

        <div className="max-h-[35dvh] overflow-y-auto px-5 pb-6 pt-4 sm:px-7">

          <h3 className="font-script text-3xl text-blush-300">

            {memory.title}

          </h3>

          <p className="mt-3 font-body text-[15px] leading-relaxed text-blush-50/90">

            {memory.note}

          </p>

        </div>

      </div>

    </div>

  );

}
