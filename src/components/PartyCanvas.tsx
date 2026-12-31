import { useEffect, useRef } from 'react';

type PartyMode = 'ambient' | 'espana' | 'fireworks';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rotation: number;
  rotSpeed: number;
  color: string;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  radius: number;
  color: string;
}

interface PartyCanvasProps {
  mode: PartyMode;
  reducedMotion: boolean;
  onFireworkBurst?: () => void;
}

const SCRAPBOOK_COLORS = ['#FF4D8D', '#FFD166', '#34D399', '#38BDF8', '#A78BFA'];
const ESPANA_COLORS = ['#EF233C', '#FFD166', '#FF4D4D', '#FACC15'];
const FIREWORK_COLORS = ['#A78BFA', '#FF4D8D', '#FFD166', '#34D399', '#38BDF8'];

export function PartyCanvas({
  mode,
  reducedMotion,
  onFireworkBurst,
}: PartyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<PartyMode>(mode);
  const reducedRef = useRef(reducedMotion);
  const burstCbRef = useRef(onFireworkBurst);
  const refreshRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    modeRef.current = mode;
    if (reducedRef.current) {
      refreshRef.current?.();
    }
  }, [mode]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
    refreshRef.current?.();
  }, [reducedMotion]);

  useEffect(() => {
    burstCbRef.current = onFireworkBurst;
  }, [onFireworkBurst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const confetti: ConfettiPiece[] = [];
    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];
    let animId = 0;
    let lastRocketAt = 0;

    const pickColor = () => {
      const palette = modeRef.current === 'espana' ? ESPANA_COLORS : SCRAPBOOK_COLORS;
      return palette[Math.floor(Math.random() * palette.length)];
    };

    const initConfetti = () => {
      confetti.length = 0;
      const count = modeRef.current === 'espana' ? 75 : 28;
      for (let i = 0; i < count; i++) {
        confetti.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (modeRef.current === 'espana' ? 1.8 : 0.7) + Math.random() * 1.8,
          w: 7 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.09,
          color: pickColor(),
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initConfetti();
    };

    const spawnBurst = (cx: number, cy: number, mainColor: string) => {
      const altColor = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const count = width < 640 ? 42 : 60;
      for (let i = 0; i < count; i++) {
        if (sparks.length >= 340) sparks.shift();
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.9 + Math.random() * 4.5;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          radius: 1.8 + Math.random() * 2.2,
          color: i % 3 === 0 ? altColor : mainColor,
        });
      }
      burstCbRef.current?.();
    };

    const launchRocket = () => {
      rockets.push({
        x: width * (0.14 + Math.random() * 0.72),
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -(8.4 + Math.random() * 3.5),
        targetY: height * (0.14 + Math.random() * 0.32),
        color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
      });
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      initConfetti();
      for (const c of confetti) {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.globalAlpha = modeRef.current === 'espana' ? 0.85 : 0.45;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
      if (modeRef.current === 'fireworks') {
        const bursts = [
          { x: width * 0.22, y: height * 0.24, c: '#A78BFA' },
          { x: width * 0.78, y: height * 0.22, c: '#FF4D8D' },
          { x: width * 0.5, y: height * 0.16, c: '#FFD166' },
        ];
        for (const b of bursts) {
          for (let i = 0; i < 16; i++) {
            const a = (Math.PI * 2 * i) / 16;
            const r = 24 + (i % 2) * 14;
            ctx.globalAlpha = 0.8;
            ctx.fillStyle = b.c;
            ctx.beginPath();
            ctx.arc(b.x + Math.cos(a) * r, b.y + Math.sin(a) * r, 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const animate = (now: number) => {
      if (reducedRef.current) {
        renderStatic();
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Desired confetti count depending on current slide mode
      const targetConfetti = modeRef.current === 'espana' ? 75 : 28;
      while (confetti.length < targetConfetti) {
        confetti.push({
          x: Math.random() * width,
          y: -12,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (modeRef.current === 'espana' ? 1.8 : 0.7) + Math.random() * 1.8,
          w: 7 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.09,
          color: pickColor(),
        });
      }
      if (confetti.length > targetConfetti) {
        confetti.length = targetConfetti;
      }

      for (const c of confetti) {
        c.x += c.vx;
        c.y += c.vy;
        c.rotation += c.rotSpeed;
        if (c.y > height + 16) {
          c.y = -12;
          c.x = Math.random() * width;
          c.color = pickColor();
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.globalAlpha = modeRef.current === 'espana' ? 0.88 : 0.48;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      if (modeRef.current === 'fireworks') {
        if (now - lastRocketAt > 650) {
          launchRocket();
          if (Math.random() > 0.5) launchRocket();
          lastRocketAt = now;
        }
      }

      if (rockets.length > 0 || sparks.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.11;

          ctx.globalAlpha = 0.92;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= -1.2) {
            spawnBurst(r.x, r.y, r.color);
            rockets.splice(i, 1);
          }
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.vx *= 0.965;
          s.vy *= 0.965;
          s.vy += 0.055;
          s.x += s.vx;
          s.y += s.vy;
          s.alpha -= s.decay;
          if (s.alpha <= 0.02) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      ctx.globalAlpha = 1;
      animId = window.requestAnimationFrame(animate);
    };

    const syncMode = () => {
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      }
      if (reducedRef.current) {
        renderStatic();
      } else {
        animId = window.requestAnimationFrame(animate);
      }
    };

    refreshRef.current = syncMode;
    resize();
    window.addEventListener('resize', resize);
    syncMode();

    return () => {
      refreshRef.current = null;
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none"
    />
  );
}
