import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Memory } from '../lib/memories';

interface Props {
  memory: Memory;
  onClose: () => void;
}

export function MemoryPopup({ memory, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/90 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-lg overflow-hidden rounded-3xl border border-blush-300/25 bg-gradient-to-b from-midnight-800 to-midnight-900 shadow-2xl shadow-blush-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-midnight-950/70 p-2 text-blush-100 backdrop-blur transition-colors hover:bg-blush-500 hover:text-white"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="max-h-[55vh] overflow-hidden bg-midnight-950">
          {memory.kind === 'photo' ? (
            <img
              src={memory.url}
              alt={memory.title}
              className="max-h-[55vh] w-full object-contain"
            />
          ) : (
            <video
              src={memory.url}
              controls
              autoPlay
              className="max-h-[55vh] w-full"
            />
          )}
        </div>

        <div className="max-h-[35vh] overflow-y-auto px-5 pb-6 pt-4 sm:px-7">
          <h3 className="font-script text-3xl text-blush-300">{memory.title}</h3>
          <p className="mt-3 font-body text-[15px] leading-relaxed text-blush-50/90">
            {memory.note}
          </p>
        </div>
      </div>
    </div>
  );
}
