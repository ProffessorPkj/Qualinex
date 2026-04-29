"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
};

type Pulse = {
  from: number;
  to: number;
  t: number;
  speed: number;
  color: string;
};

const COLORS = ["#2563EB", "#60A5FA", "#FFFFFF"];
const HUB_LAYOUT = [
  { x: 0.22, y: 0.2 },
  { x: 0.34, y: 0.16 },
  { x: 0.5, y: 0.15 },
  { x: 0.66, y: 0.16 },
  { x: 0.78, y: 0.2 },
  { x: 0.28, y: 0.3 },
  { x: 0.5, y: 0.28 },
  { x: 0.72, y: 0.3 },
  { x: 0.38, y: 0.42 },
  { x: 0.62, y: 0.42 },
];

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let densityBoost = 0;
    let lastPulseAt = 0;
    let pulses: Pulse[] = [];

    const baseCount = 64;

    const createParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      size: Math.random() * 1.7 + 0.7,
      alpha: Math.random() * 0.2 + 0.1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? "#60A5FA",
    });

    let particles: Particle[] = [];

    const hubPoints = () =>
      HUB_LAYOUT.map((hub, idx) => ({
        x: hub.x * width,
        y: hub.y * height + Math.sin(performance.now() * 0.0005 + idx) * 7,
      }));

    const hubEdges = (hubs: { x: number; y: number }[]) => {
      const edges: Array<{ from: number; to: number }> = [];
      for (let i = 0; i < hubs.length; i += 1) {
        for (let j = i + 1; j < hubs.length; j += 1) {
          const a = hubs[i];
          const b = hubs[j];
          if (!a || !b) {
            continue;
          }
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 52000) {
            edges.push({ from: i, to: j });
          }
        }
      }
      return edges;
    };

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rebuildParticles = () => {
      const extra = Math.round(densityBoost * 18);
      const target = Math.max(46, Math.min(84, baseCount + extra));

      if (particles.length < target) {
        while (particles.length < target) {
          particles.push(createParticle());
        }
      } else if (particles.length > target) {
        particles = particles.slice(0, target);
      }
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const hubs = hubPoints();
      const edges = hubEdges(hubs);

      if (now - lastPulseAt > 320 && edges.length > 0) {
        const edge = edges[Math.floor(Math.random() * edges.length)];
        if (edge) {
          pulses.push({
            from: edge.from,
            to: edge.to,
            t: 0,
            speed: 0.015 + Math.random() * 0.02,
            color: Math.random() > 0.5 ? "#60A5FA" : "#22D3EE",
          });
        }
        lastPulseAt = now;
      }

      for (let i = 0; i < edges.length; i += 1) {
        const edge = edges[i];
        if (!edge) {
          continue;
        }
        const from = hubs[edge.from];
        const to = hubs[edge.to];
        if (!from || !to) {
          continue;
        }

        ctx.save();
        ctx.globalAlpha = 0.16;
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.restore();
      }

      pulses = pulses.filter((pulse) => pulse.t < 1);
      for (let i = 0; i < pulses.length; i += 1) {
        const pulse = pulses[i];
        if (!pulse) {
          continue;
        }
        pulse.t += pulse.speed;
        const from = hubs[pulse.from];
        const to = hubs[pulse.to];
        if (!from || !to) {
          continue;
        }
        const x = from.x + (to.x - from.x) * pulse.t;
        const y = from.y + (to.y - from.y) * pulse.t;

        ctx.save();
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = pulse.color;
        ctx.shadowBlur = 18;
        ctx.shadowColor = pulse.color;
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!p) {
          continue;
        }

        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 22000) {
            const pull = 0.000018;
            p.vx += dx * pull;
            p.vy += dy * pull;
          }
        }

        p.vx *= 0.996;
        p.vy *= 0.996;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -40) p.x = width + 40;
        if (p.x > width + 40) p.x = -40;
        if (p.y < -40) p.y = height + 40;
        if (p.y > height + 40) p.y = -40;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        let nearestHubDistSq = Infinity;
        let nearestHubIdx = -1;
        for (let h = 0; h < hubs.length; h += 1) {
          const hub = hubs[h];
          if (!hub) {
            continue;
          }
          const hdx = hub.x - p.x;
          const hdy = hub.y - p.y;
          const hDistSq = hdx * hdx + hdy * hdy;
          if (hDistSq < nearestHubDistSq) {
            nearestHubDistSq = hDistSq;
            nearestHubIdx = h;
          }
        }

        if (nearestHubIdx >= 0 && nearestHubDistSq < 26000) {
          const hub = hubs[nearestHubIdx];
          if (hub) {
            ctx.save();
            ctx.globalAlpha = (1 - nearestHubDistSq / 26000) * 0.16;
            ctx.strokeStyle = "#7DD3FC";
            ctx.lineWidth = 0.55;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(hub.x, hub.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      const lineThresholdSq = 130 * 130;
      for (let i = 0; i < particles.length; i += 1) {
        const p1 = particles[i];
        if (!p1) {
          continue;
        }
        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          if (!p2) {
            continue;
          }
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < lineThresholdSq) {
            const distRatio = 1 - distSq / lineThresholdSq;
            const alpha = distRatio * 0.09;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = "#60A5FA";
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      for (let i = 0; i < hubs.length; i += 1) {
        const hub = hubs[i];
        if (!hub) {
          continue;
        }

        ctx.save();
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = i % 2 === 0 ? "#60A5FA" : "#22D3EE";
        ctx.shadowBlur = 24;
        ctx.shadowColor = i % 2 === 0 ? "#60A5FA" : "#22D3EE";
        ctx.beginPath();
        ctx.arc(hub.x, hub.y, 2.2 + Math.sin(now * 0.004 + i) * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const onMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, window.scrollY / maxScroll);
      densityBoost = ratio;
      rebuildParticles();
    };

    const onResize = () => {
      setCanvasSize();
      rebuildParticles();
    };

    setCanvasSize();
    particles = Array.from({ length: baseCount }, createParticle);
    rebuildParticles();
    animationId = window.requestAnimationFrame(draw);

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseout", onMouseLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseout", onMouseLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[12] opacity-45 mix-blend-screen"
      aria-hidden="true"
    />
  );
}
