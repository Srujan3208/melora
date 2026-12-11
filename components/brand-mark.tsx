import { Sparkles } from "lucide-react";

type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <div className="brand-lockup" aria-label="MELORA">
      <span className="brand-symbol" aria-hidden="true">
        <span className="brand-orbit brand-orbit-one" />
        <span className="brand-orbit brand-orbit-two" />
        <Sparkles size={17} strokeWidth={1.8} />
      </span>
      {!compact && (
        <span className="brand-word">
          melora<span className="brand-period">.</span>
          <small>YOUR DAY, THOUGHTFULLY HANDLED</small>
        </span>
      )}
    </div>
  );
}