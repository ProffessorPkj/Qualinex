"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  layer: number;
  radius: number;
  color: string;
  glow: string;
  label?: string;
}

interface Pulse {
  fromNode: number;
  toNode: number;
  t: number;      // 0–1 progress along the edge
  speed: number;
  color: string;
}

const LAYER_COLORS = [
  { color: "#67e8f9", glow: "rgba(103,232,249,0.9)" },   // Data Ingestion – cyan
  { color: "#818cf8", glow: "rgba(129,140,248,0.9)" },   // Model Layer   – indigo
  { color: "#34d399", glow: "rgba(52,211,153,0.9)" },    // API Layer     – emerald
  { color: "#f472b6", glow: "rgba(244,114,182,0.9)" },   // UI Layer      – pink
  { color: "#fbbf24", glow: "rgba(251,191,36,0.9)" },    // Output        – amber
];

const LAYER_LABELS = ["Ingestion", "Model", "API", "UI", "Output"];

function buildGraph(w: number, h: number): { nodes: Node[]; edges: [number, number][] } {
  const layerCounts = [3, 5, 5, 4, 2];
  const nodes: Node[] = [];
  const edges: [number, number][] = [];

  const xStep = w / (layerCounts.length + 1);

  layerCounts.forEach((count, li) => {
    const xBase = xStep * (li + 1);
    const yStep = h / (count + 1);
    const prevLayerStart = li > 0
      ? nodes.findIndex((n) => n.layer === li - 1)
      : -1;
    const prevCount = li > 0 ? layerCounts[li - 1] : 0;

    for (let ni = 0; ni < count; ni++) {
      const y = yStep * (ni + 1);
      nodes.push({
        x: xBase,
        y,
        layer: li,
        radius: li === 1 || li === 2 ? 7 : 6,
        color: LAYER_COLORS[li].color,
        glow: LAYER_COLORS[li].glow,
        label: ni === Math.floor(count / 2) ? LAYER_LABELS[li] : undefined,
      });

      // Connect to every node in previous layer
      if (li > 0) {
        for (let pi = 0; pi < prevCount; pi++) {
          edges.push([prevLayerStart + pi, nodes.length - 1]);
        }
      }
    }
  });

  return { nodes, edges };
}

export default function HeroNeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let pulses: Pulse[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    // Seed initial pulses
    function spawnPulse(nodes: Node[], edges: [number, number][]) {
      if (edges.length === 0) return;
      const [from, to] = edges[Math.floor(Math.random() * edges.length)];
      const fromNode = nodes[from];
      const toNode = nodes[to];
      if (!fromNode || !toNode) return;
      pulses.push({
        fromNode: from,
        toNode: to,
        t: 0,
        speed: 0.004 + Math.random() * 0.006,
        color: LAYER_COLORS[fromNode.layer].color,
      });
    }

    let frame = 0;
    let graph = buildGraph(W(), H());

    // Pre-seed pulses
    for (let i = 0; i < 12; i++) {
      spawnPulse(graph.nodes, graph.edges);
      pulses[pulses.length - 1].t = Math.random(); // stagger
    }

    const draw = () => {
      frame++;
      const w = W();
      const h = H();

      // Rebuild graph on resize
      graph = buildGraph(w, h);
      const { nodes, edges } = graph;

      ctx.clearRect(0, 0, w, h);

      // ─── Draw edges ───────────────────────────────────────────
      edges.forEach(([fi, ti]) => {
        const a = nodes[fi];
        const b = nodes[ti];
        if (!a || !b) return;

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `${a.color}22`);
        grad.addColorStop(1, `${b.color}22`);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      // ─── Draw layer label connectors ──────────────────────────
      nodes.forEach((n) => {
        if (!n.label) return;
        ctx.fillStyle = `${n.color}55`;
        ctx.font = `bold ${10}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x, n.y - n.radius - 8);
      });

      // ─── Update & draw pulses ──────────────────────────────────
      pulses = pulses.filter((p) => {
        p.t += p.speed;
        if (p.t >= 1) return false; // expire

        const a = nodes[p.fromNode];
        const b = nodes[p.toNode];
        if (!a || !b) return false;

        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;

        // Trail
        const grad = ctx.createRadialGradient(px, py, 0, px, py, 6);
        grad.addColorStop(0, `${p.color}cc`);
        grad.addColorStop(1, `${p.color}00`);
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        return true;
      });

      // Spawn new pulses occasionally
      if (frame % 18 === 0 && pulses.length < 24) {
        spawnPulse(nodes, edges);
      }

      // ─── Draw nodes ───────────────────────────────────────────
      nodes.forEach((n) => {
        // Outer glow
        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.radius * 3);
        glow.addColorStop(0, `${n.color}55`);
        glow.addColorStop(1, `${n.color}00`);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Node body
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${n.color}33`;
        ctx.fill();
        ctx.strokeStyle = `${n.color}cc`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Center dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      style={{ display: "block" }}
    />
  );
}
