import { Sparkles } from "lucide-react";

export function MeloraCompanion() {
  return (
    <svg className="melora-robot" viewBox="0 0 360 330" role="img" aria-label="MELORA friendly 3D-inspired AI robot companion">
      <defs>
        <linearGradient id="robot-shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffefa"/><stop offset=".55" stopColor="#d9ddd5"/><stop offset="1" stopColor="#aeb7aa"/></linearGradient>
        <linearGradient id="robot-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#202923"/><stop offset="1" stopColor="#080d0a"/></linearGradient>
        <linearGradient id="robot-lime" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e1ff75"/><stop offset="1" stopColor="#a4d900"/></linearGradient>
        <filter id="robot-shadow" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="12"/><feOffset dy="13"/><feComponentTransfer><feFuncA type="linear" slope=".22"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="181" cy="297" rx="105" ry="17" fill="#172017" opacity=".12"/>
      <g filter="url(#robot-shadow)">
        <path d="M118 222c-26 5-43 23-44 48-1 17 8 27 22 27 16 0 27-14 35-31l17-31" fill="url(#robot-shell)" stroke="#aab3a7" strokeWidth="3"/>
        <path d="M242 222c26 5 43 23 44 48 1 17-8 27-22 27-16 0-27-14-35-31l-17-31" fill="url(#robot-shell)" stroke="#aab3a7" strokeWidth="3"/>
        <path d="M125 201c-10 22-13 48-8 76 3 17 15 27 31 27h68c16 0 28-10 31-27 5-28 2-54-8-76z" fill="url(#robot-shell)" stroke="#aab3a7" strokeWidth="3"/>
        <path d="M145 218h72v38h-72z" rx="18" fill="#c4cbc1"/>
        <rect x="146" y="246" width="69" height="37" rx="18" fill="#18211a"/>
        <path d="M163 264h35" stroke="#c8ff00" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="180" cy="265" r="4" fill="#d4af37"/>
        <path d="M180 83v-22" stroke="#aeb7aa" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="180" cy="48" r="16" fill="url(#robot-lime)" stroke="#9bc900" strokeWidth="3"/>
        <path d="M180 76c-53 0-91 31-91 81v16c0 47 38 77 91 77s91-30 91-77v-16c0-50-38-81-91-81z" fill="url(#robot-shell)" stroke="#aab3a7" strokeWidth="3"/>
        <path d="M180 91c-42 0-71 24-71 64v13c0 38 29 63 71 63s71-25 71-63v-13c0-40-29-64-71-64z" fill="url(#robot-face)" stroke="#c8d0c4" strokeWidth="2"/>
        <path d="M129 155c10-13 24-20 39-20m63 20c-10-13-24-20-39-20" fill="none" stroke="#455346" strokeWidth="2" opacity=".65"/>
        <ellipse cx="151" cy="163" rx="9" ry="12" fill="url(#robot-lime)"/>
        <ellipse cx="209" cy="163" rx="9" ry="12" fill="url(#robot-lime)"/>
        <circle cx="154" cy="160" r="3" fill="#fff"/>
        <circle cx="212" cy="160" r="3" fill="#fff"/>
        <path d="M164 187c9 9 23 9 32 0" fill="none" stroke="#d4af37" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M88 149h-13m210 0h-13" stroke="#c8ff00" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="71" cy="149" r="8" fill="#d4af37"/><circle cx="289" cy="149" r="8" fill="#d4af37"/>
        <path d="M111 118c-8 7-13 17-15 28" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7"/>
        <path d="M248 116c8 7 13 17 15 28" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7"/>
      </g>
      <g fill="#c8ff00"><path d="M303 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/><circle cx="56" cy="220" r="4"/><circle cx="304" cy="230" r="5"/></g>
      <path d="M42 112l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#d4af37"/>
    </svg>
  );
}