"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  glareClassName?: string;
};

export default function TiltCard({ children, className = "", glareClassName = "" }: TiltCardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 170, damping: 22, mass: 0.55 });
  const springY = useSpring(rotateY, { stiffness: 170, damping: 22, mass: 0.55 });

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    event.currentTarget.style.setProperty("--x", `${(px * 100).toFixed(2)}%`);
    event.currentTarget.style.setProperty("--y", `${(py * 100).toFixed(2)}%`);

    rotateY.set((px - 0.5) * 7);
    rotateX.set(-(py - 0.5) * 7);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      style={{ transformPerspective: 1100, rotateX: springX, rotateY: springY }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${glareClassName}`}
      />
      {children}
    </motion.div>
  );
}