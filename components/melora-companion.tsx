export function MeloraCompanion() {
 return <svg className="melora-robot" viewBox="0 0 420 360" role="img" aria-label="Friendly pearl-white MELORA robot companion with neon lime eyes and royal gold details">
  <defs>
   <linearGradient id="m-shell" x1="0" y1="0" x2=".85" y2="1"><stop stopColor="#fff"/><stop offset=".34" stopColor="#f8f7f1"/><stop offset=".7" stopColor="#d8d9d1"/><stop offset="1" stopColor="#aeb3a7"/></linearGradient>
   <linearGradient id="m-shell-side" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fdfcf8"/><stop offset=".55" stopColor="#c6cbc0"/><stop offset="1" stopColor="#969f91"/></linearGradient>
   <linearGradient id="m-face" x1="0" y1="0" x2=".2" y2="1"><stop stopColor="#303a32"/><stop offset=".48" stopColor="#111811"/><stop offset="1" stopColor="#050805"/></linearGradient>
   <linearGradient id="m-lime" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#efffa1"/><stop offset=".42" stopColor="#c8ff00"/><stop offset="1" stopColor="#8db800"/></linearGradient>
   <linearGradient id="m-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff2a6"/><stop offset=".45" stopColor="#d4af37"/><stop offset="1" stopColor="#9c7610"/></linearGradient>
   <radialGradient id="m-glow"><stop stopColor="#d8ff38" stopOpacity=".45"/><stop offset="1" stopColor="#d8ff38" stopOpacity="0"/></radialGradient>
   <filter id="m-shadow" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="13"/><feOffset dy="13"/><feComponentTransfer><feFuncA type="linear" slope=".19"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="m-eye-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <ellipse cx="211" cy="329" rx="126" ry="19" fill="#7e8d40" opacity=".16"/>
  <ellipse cx="210" cy="322" rx="112" ry="13" fill="url(#m-glow)"/>
  <g filter="url(#m-shadow)">
   <path d="M139 222c-31-8-60 3-73 27-10 18-5 37 10 43 16 7 30-4 42-19l34-30" fill="url(#m-shell-side)" stroke="#aeb5a8" strokeWidth="3"/>
   <path d="M265 223c29-12 58-4 74 18 12 17 10 36-4 45-15 10-31 1-45-12l-38-26" fill="url(#m-shell)" stroke="#b7bcb0" strokeWidth="3"/>
   <path d="M145 208c-15 24-22 53-18 84 2 17 15 28 33 28h102c18 0 31-11 33-28 4-31-3-60-18-84z" fill="url(#m-shell)" stroke="#aeb5a8" strokeWidth="3"/>
   <path d="M152 229c16-13 91-16 126 0" fill="none" stroke="#fff" strokeWidth="5" opacity=".8" strokeLinecap="round"/>
   <rect x="161" y="249" width="99" height="55" rx="25" fill="#202920" stroke="#aab3a4" strokeWidth="3"/>
   <path d="M185 274l10 9 16-19" fill="none" stroke="url(#m-lime)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
   <path d="M220 278h20" stroke="#d4af37" strokeWidth="4" strokeLinecap="round"/>
   <path d="M109 151c-33 1-54 19-57 43-2 15 8 26 21 25 15-1 26-17 37-34l17-15" fill="url(#m-shell)" stroke="#aeb5a8" strokeWidth="4"/>
   <path d="M59 193c-16-7-25-20-19-28 6-8 17-3 24 5-4-14 4-22 13-17 6 4 6 15 3 24l18 4" fill="url(#m-shell)" stroke="#aeb5a8" strokeWidth="3" strokeLinejoin="round"/>
   <path d="M292 159c22 9 35 28 31 45-3 12-15 16-25 8-11-9-15-25-16-42" fill="url(#m-shell)" stroke="#aeb5a8" strokeWidth="4"/>
   <path d="M299 202c11 2 21 10 20 18-1 7-10 10-18 6" fill="none" stroke="#aeb5a8" strokeWidth="4" strokeLinecap="round"/>
   <path d="M209 78V55" stroke="#aeb5a8" strokeWidth="9" strokeLinecap="round"/>
   <circle cx="209" cy="47" r="15" fill="url(#m-gold)" stroke="#b28c20" strokeWidth="3"/>
   <circle cx="209" cy="47" r="6" fill="#c8ff00"/>
   <path d="M209 67c-68 0-112 38-112 102v25c0 57 46 90 112 90s112-33 112-90v-25c0-64-44-102-112-102z" fill="url(#m-shell)" stroke="#aab2a5" strokeWidth="4"/>
   <path d="M111 155c0-49 37-77 98-77s98 28 98 77v32c0 45-38 72-98 72s-98-27-98-72z" fill="url(#m-face)" stroke="#c8cec2" strokeWidth="4"/>
   <path d="M130 115c19-20 46-29 79-29" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".75"/>
   <path d="M287 116c-10-13-22-21-39-26" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".35"/>
   <path d="M148 161c9-17 24-25 42-23" fill="none" stroke="#64705b" strokeWidth="3" opacity=".45"/>
   <path d="M228 138c18-2 33 6 43 23" fill="none" stroke="#64705b" strokeWidth="3" opacity=".45"/>
   <path d="M149 166c8-18 23-24 38-20" fill="none" stroke="url(#m-lime)" strokeWidth="11" strokeLinecap="round" filter="url(#m-eye-glow)"/>
   <path d="M231 146c15-4 30 2 39 20" fill="none" stroke="url(#m-lime)" strokeWidth="11" strokeLinecap="round" filter="url(#m-eye-glow)"/>
   <path d="M181 202c15 13 39 13 55 0" fill="none" stroke="#d4af37" strokeWidth="5" strokeLinecap="round"/>
   <path d="M100 163h-17m252 0h-17" stroke="#c8ff00" strokeWidth="5" strokeLinecap="round"/>
   <circle cx="75" cy="163" r="16" fill="url(#m-shell)" stroke="url(#m-gold)" strokeWidth="5"/>
   <circle cx="343" cy="163" r="16" fill="url(#m-shell)" stroke="url(#m-gold)" strokeWidth="5"/>
   <circle cx="343" cy="163" r="8" fill="#1c2516" stroke="#c8ff00" strokeWidth="2"/>
   <path d="M337 168l6-11 6 11" fill="none" stroke="#c8ff00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </g>
  <g fill="#c8ff00"><path d="M355 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/><circle cx="54" cy="102" r="4"/><circle cx="373" cy="246" r="5"/></g>
  <path d="M50 264l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#d4af37"/>
 </svg>;
}
