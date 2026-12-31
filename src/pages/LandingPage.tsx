
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Heart,
  Sparkles,
  Moon,
  Flower2,
  Film,
  Star,
  PartyPopper,
} from 'lucide-react';

import {
  FloatingHearts,
  TwinkleStars,
} from '../components/Ambience';

import { FireworksCanvas } from '../components/FireworksCanvas';
import { PAGES } from '../lib/memories';

// =============================================
// MANUAL DATE & TIME CONFIGURATION
// =============================================

const TARGET_DATE = '2026-12-31';
const TARGET_TIME = '24:00:00';

// Indian Standard Time
const TARGET_TIMESTAMP = new Date(
  `${TARGET_DATE}T${TARGET_TIME}+05:30`
).getTime();

// =============================================

const pageIcons = [Moon, Flower2, Film, Star];

// =============================================
// COUNTDOWN UNIT
// =============================================

function TimeUnit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center">

      <div className="flex h-20 min-w-[4.5rem] items-center justify-center rounded-2xl border border-blush-300/30 bg-midnight-800/80 shadow-lg shadow-blush-500/10 backdrop-blur sm:h-24 sm:w-24">

        <span className="font-display text-4xl tabular-nums text-blush-200 sm:text-5xl">
          {String(value).padStart(2, '0')}
        </span>

      </div>

      <span className="mt-2 text-xs uppercase tracking-[0.2em] text-blush-100/70">
        {label}
      </span>

    </div>
  );
}

// =============================================
// LANDING PAGE
// =============================================

export function LandingPage() {

  const [now, setNow] = useState(() => Date.now());

  // Controls memory card visibility
  const [showMemoryOptions, setShowMemoryOptions] = useState(false);

  // Countdown updates
  useEffect(() => {

    const timer = setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => clearInterval(timer);

  }, []);

  // =============================================
  // COUNTDOWN CALCULATION
  // =============================================

  const target = TARGET_TIMESTAMP;

  const diff = target - now;

  const celebrated = diff <= 0;

  const timeLeft = {

    days: Math.max(
      0,
      Math.floor(diff / 86400000)
    ),

    hours: Math.max(
      0,
      Math.floor(diff / 3600000) % 24
    ),

    minutes: Math.max(
      0,
      Math.floor(diff / 60000) % 60
    ),

    seconds: Math.max(
      0,
      Math.floor(diff / 1000) % 60
    ),

  };

  // =============================================
  // TARGET DATE LABEL
  // =============================================

  const targetLabel = useMemo(

    () => new Intl.DateTimeFormat('en-IN', {

      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',

    }).format(target),

    [target]

  );

  // =============================================
  // MAIN UI
  // =============================================

  return (

    <div className="relative isolate min-h-screen overflow-hidden bg-midnight-950">

      {/* Background stars */}

      <TwinkleStars />

      {/* Floating hearts */}

      {celebrated && (
        <FloatingHearts count={18} />
      )}

      {/* Fireworks */}

      {celebrated && (
        <FireworksCanvas active={celebrated} />
      )}

      {/* Main content stays above background effects */}

      <main className="relative z-[60] pointer-events-auto mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">

        {/* =====================================
            BEFORE COUNTDOWN
        ===================================== */}

        {!celebrated ? (

          <>

            <p className="animate-fade-in font-script text-4xl text-blush-300 sm:text-5xl">

              Something magical happens in...

            </p>

            <h1 className="mt-3 animate-fade-in font-display text-2xl text-blush-100/90 sm:text-3xl">

              {targetLabel}

              <span className="ml-2 text-xs text-blush-300/60">
                IST
              </span>

            </h1>

            {/* Countdown */}

            <div className="mt-10 flex animate-fade-in items-start gap-3 sm:gap-5">

              <TimeUnit
                value={timeLeft.days}
                label="days"
              />

              <TimeUnit
                value={timeLeft.hours}
                label="hours"
              />

              <TimeUnit
                value={timeLeft.minutes}
                label="minutes"
              />

              <TimeUnit
                value={timeLeft.seconds}
                label="seconds"
              />

            </div>

            <p className="mt-10 max-w-md animate-fade-in font-body text-blush-100/70">

              When the clock strikes midnight, this page turns into fireworks and your New Year wish. Stay right here, love.

            </p>

            {/* Memory cards */}

            <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-3 animate-fade-in sm:grid-cols-2">

              {PAGES.map((p, idx) => {

                const Icon = pageIcons[
                  idx % pageIcons.length
                ];

                return (

                  <Link
                    key={p.id}
                    to={`/${p.id}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-blush-300/25 bg-midnight-800/60 px-5 py-4 text-left backdrop-blur transition-all hover:scale-[1.02] hover:border-blush-300/60"
                  >

                    <span className="flex items-center gap-3">

                      <Icon className="h-5 w-5 text-blush-300" />

                      <span>

                        <span className="block font-body font-semibold text-blush-100">
                          {p.heading}
                        </span>

                        <span className="block text-xs text-blush-100/60">
                          {p.subtitle}
                        </span>

                      </span>

                    </span>

                    <span className="text-2xl">
                      {p.emoji}
                    </span>

                  </Link>

                );

              })}

            </div>

          </>

        ) : (

          /* =====================================
             AFTER COUNTDOWN
          ===================================== */

          <div className="relative z-[60] w-full pointer-events-auto animate-fade-in">

            {/* Midnight heading */}

            <p className="mb-3 flex items-center justify-center gap-2 font-script text-4xl text-champagne-300 sm:text-5xl">

              <PartyPopper className="h-8 w-8 text-champagne-300" />

              It's midnight!

              <PartyPopper className="h-8 w-8 text-champagne-300" />

            </p>

            {/* New Year greeting */}

            <h1 className="font-display text-5xl leading-tight text-blush-200 drop-shadow-[0_0_25px_rgba(244,67,126,0.35)] sm:text-7xl">

              Happy New Year,

              <br />

              <span className="animate-soft-pulse bg-gradient-to-r from-blush-300 via-blush-400 to-champagne-300 bg-clip-text text-transparent">

                Bacchi

              </span>

              <Heart className="ml-3 inline h-10 w-10 animate-soft-pulse fill-blush-400 text-blush-400 sm:h-14 sm:w-14" />

            </h1>

            {/* Romantic message */}

            <p className="mx-auto mt-6 max-w-md font-body text-blush-100/90 sm:text-lg">

              The sky is all yours tonight, sweetheart —

              <span className="text-champagne-300">
                tap anywhere
              </span>

              {' '}to light up a firework for us.

            </p>

            {/* Relive our memories button */}

            {!showMemoryOptions && (

              <div className="relative z-[70] mt-8 flex justify-center pointer-events-auto">

                <button
                  type="button"
                  onClick={() => {
                    setShowMemoryOptions(true);
                  }}
                  className="relative z-[70] flex cursor-pointer items-center gap-2 rounded-full bg-blush-500 px-6 py-3 font-medium text-white shadow-lg shadow-blush-500/30 transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-95 pointer-events-auto"
                >

                  <Sparkles className="h-5 w-5" />

                  Relive our memories

                </button>

              </div>

            )}

            {/* =================================
                MEMORY CARDS
            ================================= */}

            {showMemoryOptions && (

              <div className="relative z-[70] mt-12 grid w-full max-w-2xl grid-cols-1 gap-3 animate-fade-in pointer-events-auto sm:grid-cols-2">

                {PAGES.map((p, idx) => {

                  const Icon = pageIcons[
                    idx % pageIcons.length
                  ];

                  return (

                    <Link
                      key={p.id}
                      to={`/${p.id}`}
                      className="group relative z-[70] flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-blush-300/25 bg-midnight-800/80 px-5 py-5 text-left backdrop-blur transition-all duration-300 hover:scale-[1.02] hover:border-blush-300/60 hover:bg-midnight-700/70"
                    >

                      <span className="flex items-center gap-3">

                        <Icon className="h-6 w-6 shrink-0 text-blush-300 transition-transform group-hover:scale-110" />

                        <span>

                          <span className="block font-body font-semibold text-blush-100">

                            {p.heading}

                          </span>

                          <span className="block text-xs text-blush-100/60">

                            {p.subtitle}

                          </span>

                        </span>

                      </span>

                      <span className="text-2xl">
                        {p.emoji}
                      </span>

                    </Link>

                  );

                })}

              </div>

            )}

          </div>

        )}

      </main>

    </div>

  );
}
