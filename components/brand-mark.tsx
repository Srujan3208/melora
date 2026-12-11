import type { ReactNode } from "react";

export function BrandMark({ compact = false }: { compact?: boolean }): ReactNode {
  return (
    <div className={`brand-lockup ${compact ? "brand-lockup-compact" : ""}`} aria-label="MELORA">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 60 46" role="presentation" focusable="false">
          <defs>
            <linearGradient id="melora-mark" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#E5FF65" />
              <stop offset=".48" stopColor="#C8FF00" />
              <stop offset="1" stopColor="#91B900" />
            </linearGradient>
          </defs>
          <path d="M4 38 16.4 8.2c.8-2 2.3-3 4.4-3h3.4c1.6 0 2.9.9 3.7 2.4L36 26.1 43.3 7.9c.7-1.7 2-2.6 3.8-2.6h3.3c2 0 3.4 1.1 4.2 3L60 22.8l-5.5 15.1-8.7-19.2-8.6 19.3h-8.1L20.1 17.5 12.4 38z" fill="url(#melora-mark)" />
          <path d="m8 36 10.8-25.7M39 35.5l9.2-22" fill="none" stroke="#F5FFD0" strokeWidth="1.4" strokeLinecap="round" opacity=".58" />
        </svg>
      </span>
      {!compact && (
        <span className="brand-word">
          MELORA
          <small>Your AI Life Companion</small>
        </span>
      )}
    </div>
  );
}
