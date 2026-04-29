"use client";

export default function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(56,189,248,0.22),transparent_38%),radial-gradient(circle_at_84%_18%,rgba(99,102,241,0.18),transparent_35%),radial-gradient(circle_at_50%_85%,rgba(14,165,233,0.16),transparent_38%)]" />
      <div className="ambient-grid absolute inset-0 opacity-30" />

      <div className="ambient-blob ambient-blob-one" />
      <div className="ambient-blob ambient-blob-two" />
      <div className="ambient-blob ambient-blob-three" />
    </div>
  );
}