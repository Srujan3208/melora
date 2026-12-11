import type { ReactNode } from "react";

export function BrandMark({ compact = false }: { compact?: boolean }): ReactNode {
  return (
    <div className="brand-lockup" aria-label="MELORA">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 52 42" role="presentation">
          <defs>
            <linearGradient id="melora-mark" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#D9FF38" />
              <stop offset="1" stopColor="#A9D900" />
            </linearGradient>
          </defs>
          <path d="M3 34.5 14.1 7.8c.8-1.9 2.2-2.9 4.1-2.9h3.1c1.5 0 2.7.8 3.4 2.2L31 23.2 37.7 7c.6-1.4 1.8-2.1 3.4-2.1h3.1c1.8 0 3.1 1 3.9 2.8L52 20.2l-5.2 14.3-8-18.2-8 19.3h-7.5L17.6 18l-7 16.5z" fill="url(#melora-mark)" />
        </svg>
      </span>
      {!compact && (
        <span className="brand-word">
          MELORA<span className="brand-period">.</span>
          <small>Your AI Life Companion</small>
        </span>
      )}
    </div>
  );
}
