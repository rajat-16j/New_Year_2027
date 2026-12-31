import { useEffect, useRef } from 'react';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
  trail: { x: number; y: number }[];
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

const COLORS = [
  '#ff9fc0',
  '#e3b95c',
  '#f4437e',
  '#ffd7e6',
  '#a5e6ff',
  '#c4f5c9',
  '#ffef9f',
  '#ff7f6b',
];

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export interface FireworksCanvasHandle {
  burst: (x: number, y: number) => void;
  launch: () => void;
}

export function FireworksCanvas({
  active,
  intensity = 'high',
  onTapBurst,
}: {
  active: boolean;
  intensity?: 'low' | 'high';
  onTapBurst?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<{
    sparks: Spark[];
    rockets: Rocket[];
    running: boolean;
    raf: number;
    autoTimer: number | null;
  }>({ sparks: [], rockets: [], running: false, raf: 0, autoTimer: null });

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const state = stateRef.current;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
    };
    resize();
    window.addEventListener('resize', resize);

    const burst = (x: number, y: number, color?: string, scale = 1) => {
      const base = pick(COLORS);
      const c = color ?? base;
      const count = Math.floor(rand(60, 90) * scale);
      const twoTone = Math.random() > 0.5 ? pick(COLORS) : c;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + rand(-0.1, 0.1);
        const speed = rand(1.5, 5.5) * scale;
        state.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: rand(50, 110),
          color: Math.random() > 0.4 ? c : twoTone,
          size: rand(1.2, 2.6),
          gravity: rand(0.02, 0.05),
          trail: [],
        });
      }
    };

    const launch = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      state.rockets.push({
        x: rand(w * 0.1, w * 0.9),
        y: h + 10,
        vx: rand(-0.8, 0.8),
        vy: rand(-11, -8.5),
        targetY: rand(h * 0.12, h * 0.5),
        color: pick(COLORS),
        trail: [],
      });
    };

    state.running = true;

    const tick = () => {
      if (!state.running) return;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';

      // rockets
      for (let i = state.rockets.length - 1; i >= 0; i--) {
        const r = state.rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.06;

        ctx.beginPath();
        ctx.moveTo(r.trail[0].x * dpr, r.trail[0].y * dpr);
        for (const t of r.trail) ctx.lineTo(t.x * dpr, t.y * dpr);
        ctx.strokeStyle = '#ffe9b0';
        ctx.lineWidth = 2 * dpr;
        ctx.stroke();

        if (r.y <= r.targetY || r.vy >= -1) {
          burst(r.x, r.y, r.color);
          state.rockets.splice(i, 1);
        }
      }

      // sparks
      for (let i = state.sparks.length - 1; i >= 0; i--) {
        const s = state.sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 5) s.trail.shift();
        s.x += s.vx;
        s.y += s.vy;
        s.vy += s.gravity;
        s.vx *= 0.985;
        s.life++;

        const alpha = 1 - s.life / s.maxLife;
        if (alpha <= 0) {
          state.sparks.splice(i, 1);
          continue;
        }

        // trail
        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x * dpr, s.trail[0].y * dpr);
          for (const t of s.trail) ctx.lineTo(t.x * dpr, t.y * dpr);
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = alpha * 0.4;
          ctx.lineWidth = s.size * 0.8 * dpr;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.beginPath();
        ctx.arc(s.x * dpr, s.y * dpr, s.size * alpha * dpr, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      state.raf = requestAnimationFrame(tick);
    };

    state.raf = requestAnimationFrame(tick);

    const interval = intensity === 'high' ? 700 : 1600;
    state.autoTimer = window.setInterval(() => {
      launch();
      if (Math.random() > 0.6) launch();
    }, interval);
    launch();
    launch();

    return () => {
      state.running = false;
      cancelAnimationFrame(state.raf);
      if (state.autoTimer) clearInterval(state.autoTimer);
      window.removeEventListener('resize', resize);
    };
  }, [active, intensity]);

  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    // burst at tap point
    const state = stateRef.current;
    const COLORS_LOCAL = COLORS;
    const count = Math.floor(rand(70, 100));
    const c = pick(COLORS_LOCAL);
    const twoTone = pick(COLORS_LOCAL);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + rand(-0.1, 0.1);
      const speed = rand(1.5, 6);
      state.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: rand(50, 110),
        color: Math.random() > 0.4 ? c : twoTone,
        size: rand(1.2, 2.8),
        gravity: rand(0.02, 0.05),
        trail: [],
      });
    }
    onTapBurst?.();
  };

  return (
    <div
      className="fixed inset-0 z-20 cursor-crosshair"
      onClick={handleTap}
      aria-hidden
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
