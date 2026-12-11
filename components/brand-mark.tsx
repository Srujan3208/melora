import type { ReactNode } from "react";
type BrandMarkProps={compact?:boolean};
export function BrandMark({compact=false}:{compact?:boolean}):ReactNode{
 return <div className="brand-lockup" aria-label="MELORA"><span className="brand-symbol" aria-hidden="true"><svg viewBox="0 0 40 30" width="27" height="22"><path d="M3 25 11 5h7l5 12 6-12h8l-9 20h-8l-5-11-5 11z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.2"/></svg></span>{!compact&&<span className="brand-word">MELORA<span className="brand-period">.</span><small>Your AI Life Companion</small></span>}</div>;
}
