import { useEffect, useMemo, useRef, useState } from 'react';

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

interface Piece {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  emoji: string;
}

export function FloatingHearts({ count = 14 }: { count?: number }) {
  const pieces = useMemo<Piece[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${rand(2, 96)}%`,
        size: rand(14, 30),
        delay: `${rand(0, 8)}s`,
        duration: `${rand(6, 11)}s`,
        emoji: ['💕', '💖', '✨', '🌸', '💗'][Math.floor(rand(0, 5))],
      })),
    [count],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-[-40px] animate-float-up select-none"
          style={{
            left: p.left,
            fontSize: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}

export function TwinkleStars({ count = 40 }: { count?: number }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${rand(0, 100)}%`,
        top: `${rand(0, 100)}%`,
        size: rand(1.5, 3.5),
        delay: `${rand(0, 3)}s`,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-champagne-200 animate-twinkle"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}

interface Burst {
  id: number;
  left: string;
  top: string;
  hue: string;
  particles: { x: number; y: number }[];
}

const BURST_COLORS = ['#ff9fc0', '#e3b95c', '#f4437e', '#ffd7e6', '#a5e6ff'];

export function Fireworks({ active }: { active: boolean }) {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (!active) return;
    const spawn = () => {
      const id = idRef.current++;
      setBursts((b) => [
        ...b.slice(-14),
        {
          id,
          left: `${rand(8, 92)}%`,
          top: `${rand(8, 60)}%`,
          hue: BURST_COLORS[Math.floor(rand(0, BURST_COLORS.length))],
          particles: Array.from({ length: 14 }, () => ({
            x: rand(-70, 70),
            y: rand(-70, 70),
          })),
        },
      ]);
    };
    spawn();
    const timer = setInterval(spawn, 900);
    return () => clearInterval(timer);
  }, [active]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden>
      {bursts.map((b) => (
        <div key={b.id} className="absolute" style={{ left: b.left, top: b.top }}>
          {b.particles.map((p, i) => (
            <span
              key={i}
              className="absolute block h-1.5 w-1.5 rounded-full animate-firework-burst"
              style={{
                background: b.hue,
                boxShadow: `0 0 8px ${b.hue}`,
                transform: `translate(${p.x}px, ${p.y}px)`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

