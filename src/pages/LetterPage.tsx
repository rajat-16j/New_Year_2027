import { useState } from 'react';
import { Heart, PenLine, Save } from 'lucide-react';
import { FloatingHearts, TwinkleStars } from '../components/Ambience';

const DEFAULT_LETTER = `My Bacchii,
Happy Naya Saal
Another year ends, and somehow you did very well this year , haan hum bhi kiye boht kuch lekin tum zda ki khud ke liye ghar ke liye family ke liye sabke liye.

Ab to tum humse senior ho gye hai senior trainer madammmm

is saal bhagwan sab accha krenge sab milega , jldi thik ho jao fir unlimited momo bhi milega kabhi kabhi kha skti ho waise
Happy New Year, beautiful.

Proud of uhhhh, ab bye party krne chle hehehehehehehe

Forever Baccchi,

,`;

export function LetterPage() {
  const [letter, setLetter] = useState(DEFAULT_LETTER);
  const [editing, setEditing] = useState(false);

  return (
    <div className="relative min-h-screen bg-midnight-950 pb-28">
      <TwinkleStars count={30} />
      <FloatingHearts count={10} />

      <main className="relative z-10 mx-auto max-w-2xl px-4 pt-28 sm:px-6">
        <div className="mb-6 text-center animate-fade-in">
          <h1 className="font-script text-5xl text-blush-300 sm:text-6xl">A Letter For You</h1>
          <p className="mt-2 text-blush-100/70">From my heart to yours.</p>
        </div>

        <div className="relative rounded-3xl border border-blush-300/20 bg-gradient-to-b from-midnight-800 to-midnight-900 p-6 shadow-2xl shadow-blush-500/10 sm:p-10 animate-fade-in">
          <Heart className="absolute -top-4 left-1/2 h-9 w-9 -translate-x-1/2 fill-blush-400 text-blush-400 drop-shadow" />

          {editing ? (
            <div>
              <textarea
                autoFocus
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                rows={14}
                className="w-full resize-none rounded-xl border border-white/10 bg-midnight-900 p-4 font-body leading-relaxed text-blush-50 focus:border-blush-400 focus:outline-none"
              />
              <div className="mt-4 flex justify-end gap-2">
                <button
                  onClick={() => {
                    setLetter(DEFAULT_LETTER);
                    setEditing(false);
                  }}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-blush-100 transition-colors hover:bg-white/5"
                >
                  Reset
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blush-500 to-blush-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110"
                >
                  <Save className="h-4 w-4" /> Done
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="whitespace-pre-line font-body text-lg leading-relaxed text-blush-50">
                {letter}
              </p>
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 rounded-full border border-blush-300/40 px-5 py-2.5 text-sm text-blush-200 transition-all hover:scale-105 hover:bg-white/5"
                >
                  <PenLine className="h-4 w-4" /> Write your own
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
