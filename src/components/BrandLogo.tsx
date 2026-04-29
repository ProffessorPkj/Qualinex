type BrandLogoProps = {
  compact?: boolean;
  className?: string;
};

export default function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()}>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-sky-300/40 bg-[linear-gradient(145deg,rgba(7,20,44,0.96),rgba(10,31,66,0.86))] shadow-[0_8px_28px_rgba(14,165,233,0.25)]">
        <svg
          viewBox="0 0 48 48"
          className="h-6 w-6"
          role="img"
          aria-label="Qualinex AI logo"
        >
          <defs>
            <linearGradient id="qnx-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="52%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <path
            d="M12 9h14c7.2 0 13 5.8 13 13s-5.8 13-13 13H12V9zm14 20c3.9 0 7-3.1 7-7s-3.1-7-7-7h-8v14h8z"
            fill="url(#qnx-gradient)"
          />
          <path d="M25.3 27.6l8.8 10.4h-5.1l-6.5-7.7 2.8-2.7z" fill="#7DD3FC" />
          <circle cx="36.5" cy="37.3" r="2.1" fill="#22D3EE" />
        </svg>
      </span>

      {!compact && (
        <div className="leading-tight">
          <p className="bg-gradient-to-r from-sky-200 via-cyan-300 to-violet-300 bg-clip-text text-sm font-semibold uppercase tracking-[0.22em] text-transparent">
            Qualinex
          </p>
          <p className="text-xs font-medium tracking-[0.18em] text-slate-300">AI QUALITY LABS</p>
        </div>
      )}
    </div>
  );
}
