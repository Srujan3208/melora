export function MeloraCompanion() {
  return (
    <svg className="melora-robot" viewBox="0 0 520 500" role="img" aria-label="MELORA pearl-white companion robot with polished metallic details and a glossy face">
      <defs>
        <linearGradient id="m-shell" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#fff"/><stop offset=".22" stopColor="#fffef9"/><stop offset=".52" stopColor="#e8e9e2"/><stop offset=".78" stopColor="#c4c9c0"/><stop offset="1" stopColor="#8e988d"/></linearGradient>
        <linearGradient id="m-shell-hi" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".42" stopColor="#f7f7ef"/><stop offset=".7" stopColor="#d5d9cf"/><stop offset="1" stopColor="#aab2a6"/></linearGradient>
        <linearGradient id="m-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff2b5"/><stop offset=".24" stopColor="#d4af37"/><stop offset=".52" stopColor="#fff0a1"/><stop offset=".8" stopColor="#a77d13"/><stop offset="1" stopColor="#f3d56a"/></linearGradient>
        <linearGradient id="m-screen" x1=".2" y1="0" x2=".8" y2="1"><stop stopColor="#354139"/><stop offset=".28" stopColor="#101713"/><stop offset=".72" stopColor="#030605"/><stop offset="1" stopColor="#182019"/></linearGradient>
        <linearGradient id="m-lime" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#efffa5"/><stop offset=".4" stopColor="#c8ff00"/><stop offset="1" stopColor="#8db600"/></linearGradient>
        <radialGradient id="m-glow"><stop stopColor="#c8ff00" stopOpacity=".36"/><stop offset="1" stopColor="#c8ff00" stopOpacity="0"/></radialGradient>
        <filter id="m-shadow" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="13"/><feOffset dy="13"/><feComponentTransfer><feFuncA type="linear" slope=".24"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="m-eye" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="260" cy="457" rx="177" ry="24" fill="#8b9b31" opacity=".13"/>
      <ellipse cx="260" cy="448" rx="182" ry="48" fill="url(#m-glow)"/>
      <g filter="url(#m-shadow)">
        <path d="M177 316c-47-16-79 5-82 43-2 25 15 42 38 35 20-6 33-27 48-48l18-17M342 316c47-16 79 5 82 43 2 25-15 42-38 35-20-6-33-27-48-48l-18-17" fill="url(#m-shell)" stroke="#aab3a8" strokeWidth="4"/>
        <path d="M187 365c-17 16-27 42-27 69v24c0 13 10 23 23 23h37c14 0 24-10 24-23v-56c0-22-13-38-33-43zM273 402v56c0 13 10 23 24 23h37c13 0 23-10 23-23v-24c0-27-10-53-27-69l-24-6c-20 5-33 21-33 43z" fill="url(#m-shell-hi)" stroke="#aab3a8" strokeWidth="4"/>
        <path d="M180 454h58l-5 19c-2 7-9 11-18 11h-29c-10 0-16-6-16-15zM282 454h58l10 15c0 9-6 15-16 15h-29c-9 0-16-4-18-11z" fill="url(#m-metal)" stroke="#9e7b1d" strokeWidth="2"/>
        <path d="M202 412v22M318 412v22" stroke="url(#m-lime)" strokeWidth="9" strokeLinecap="round" filter="url(#m-eye)"/>
        <path d="M174 293c-15 26-18 60-8 91 6 19 22 29 43 29h102c21 0 37-10 43-29 10-31 7-65-8-91z" fill="url(#m-shell)" stroke="#aab3a8" strokeWidth="4"/>
        <path d="M188 308c37-19 108-20 145 0" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8"/>
        <path d="M206 349c0-13 11-24 24-24h58c13 0 24 11 24 24v29H206z" fill="#18221a" stroke="#c4cabe" strokeWidth="4"/>
        <path d="M228 355h61" stroke="url(#m-lime)" strokeWidth="7" strokeLinecap="round"/><path d="M238 369h41" stroke="url(#m-metal)" strokeWidth="3" strokeLinecap="round"/>
        <path d="M158 309c-27 7-47-8-52-29-5-19 7-34 22-31 13 2 20 17 28 31l20 16" fill="url(#m-shell-hi)" stroke="#aab3a8" strokeWidth="4"/>
        <path d="M127 267c-14-5-21-17-15-26 6-8 16-7 22 2-1-13 7-20 16-15 7 4 6 15 1 24 12-5 20 2 15 11-5 9-19 13-31 8" fill="url(#m-shell)" stroke="#aab3a8" strokeWidth="3.5" strokeLinejoin="round"/>
        <path d="M363 306c24 4 42 19 40 38-2 15-16 22-28 13-9-7-15-20-19-34" fill="url(#m-shell-hi)" stroke="#aab3a8" strokeWidth="4"/>
        <path d="M260 82V58" stroke="#aeb6aa" strokeWidth="11" strokeLinecap="round"/><circle cx="260" cy="49" r="19" fill="url(#m-metal)" stroke="#a77e18" strokeWidth="3"/><circle cx="260" cy="49" r="8" fill="#c8ff00"/>
        <path d="M260 75c-83 0-137 50-137 133v42c0 72 55 116 137 116s137-44 137-116v-42c0-83-54-133-137-133z" fill="url(#m-shell-hi)" stroke="#aab3a8" strokeWidth="5"/>
        <path d="M143 194c0-66 45-103 117-103s117 37 117 103v43c0 59-46 95-117 95s-117-36-117-95z" fill="url(#m-screen)" stroke="#dce0d5" strokeWidth="6"/>
        <path d="M164 155c25-32 55-46 96-47" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".78"/><path d="M359 154c-13-20-29-33-49-40" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".3"/>
        <path d="M179 218c12-26 31-36 55-32M286 186c24-4 43 6 55 32" fill="none" stroke="#60752c" strokeWidth="18" strokeLinecap="round" opacity=".35"/>
        <path d="M179 218c12-26 31-36 55-32M286 186c24-4 43 6 55 32" fill="none" stroke="url(#m-lime)" strokeWidth="14" strokeLinecap="round" filter="url(#m-eye)"/>
        <path d="M224 270c21 18 51 18 72 0" fill="none" stroke="url(#m-metal)" strokeWidth="6" strokeLinecap="round"/>
        <rect x="106" y="204" width="39" height="65" rx="19" fill="url(#m-metal)" stroke="#aab3a8" strokeWidth="3"/><rect x="112" y="210" width="27" height="53" rx="13" fill="url(#m-shell)"/><circle cx="125.5" cy="236" r="10" fill="#1a241b" stroke="#d4af37" strokeWidth="4"/>
        <rect x="375" y="204" width="39" height="65" rx="19" fill="url(#m-metal)" stroke="#aab3a8" strokeWidth="3"/><rect x="381" y="210" width="27" height="53" rx="13" fill="url(#m-shell)"/><circle cx="394.5" cy="236" r="10" fill="#1a241b" stroke="#c8ff00" strokeWidth="3"/><path d="m389 241 5.5-10 5.5 10" fill="none" stroke="#c8ff00" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M204 116c18-12 37-18 56-18" fill="none" stroke="#fff" strokeWidth="3" opacity=".35"/>
      </g>
      <g fill="#c8ff00"><path d="m431 109 7 16 16 7-16 7-7 16-7-16-16-7 16-7z"/><circle cx="78" cy="164" r="4"/><circle cx="448" cy="323" r="5"/></g>
      <path d="m78 352 5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#d4af37"/>
    </svg>
  );
}
