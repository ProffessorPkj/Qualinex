"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

type MouseSpotlightLayerProps = {
  children: ReactNode;
  className?: string;
};

export default function MouseSpotlightLayer({ children, className = "" }: MouseSpotlightLayerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty("--sx", `${px.toFixed(2)}%`);
    event.currentTarget.style.setProperty("--sy", `${py.toFixed(2)}%`);
  };

  return (
    <div
      ref={rootRef}
      className={`relative ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        if (rootRef.current) {
          rootRef.current.style.setProperty("--sx", "50%");
          rootRef.current.style.setProperty("--sy", "50%");
        }
      }}
      style={{
        // CSS vars avoid React rerenders on every mouse event.
        ["--sx" as string]: "50%",
        ["--sy" as string]: "50%",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-2xl opacity-80 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(460px circle at var(--sx) var(--sy), rgba(96,165,250,0.15), rgba(6,182,212,0.07) 30%, transparent 65%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}