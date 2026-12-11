export function MeloraCompanion() {
 return <svg className="melora-robot" viewBox="0 0 460 470" role="img" aria-label="MELORA's friendly pearl-white robot with a glossy dark face and neon-lime eyes">
 <defs>
  <linearGradient id="bot-shell" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#FFFFFF"/><stop offset=".28" stopColor="#F7F8F1"/><stop offset=".62" stopColor="#DDE1D5"/><stop offset="1" stopColor="#AAB3A5"/></linearGradient>
  <linearGradient id="bot-side" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFFFFF"/><stop offset=".55" stopColor="#D3D9CC"/><stop offset="1" stopColor="#929D8D"/></linearGradient>
  <linearGradient id="bot-screen" x1="0" y1="0" x2=".3" y2="1"><stop stopColor="#29332B"/><stop offset=".45" stopColor="#0D140F"/><stop offset="1" stopColor="#020503"/></linearGradient>
  <linearGradient id="bot-lime" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F0FFB0"/><stop offset=".35" stopColor="#C8FF00"/><stop offset="1" stopColor="#8BB900"/></linearGradient>
  <linearGradient id="bot-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFF0A1"/><stop offset=".48" stopColor="#D4AF37"/><stop offset="1" stopColor="#9A7513"/></linearGradient>
  <radialGradient id="bot-aura"><stop stopColor="#C8FF00" stopOpacity=".34"/><stop offset="1" stopColor="#C8FF00" stopOpacity="0"/></radialGradient>
  <filter id="bot-shadow" x="-35%" y="-35%" width="170%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="12"/><feOffset dy="13"/><feComponentTransfer><feFuncA type="linear" slope=".2"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="bot-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>
 <ellipse cx="228" cy="438" rx="150" ry="20" fill="#879C28" opacity=".16"/><ellipse cx="228" cy="426" rx="158" ry="38" fill="url(#bot-aura)"/>
 <g filter="url(#bot-shadow)">
  <path d="M144 270c-39-5-64 15-68 45-3 21 11 35 29 32 17-3 28-21 39-38l22-16M311 270c39-5 64 15 68 45 3 21-11 35-29 32-17-3-28-21-39-38l-22-16" fill="url(#bot-side)" stroke="#AEB8A9" strokeWidth="3"/>
  <path d="M174 344c-9 14-16 34-16 53v27c0 12 9 21 21 21h31c13 0 22-9 22-21v-44c0-18-10-32-25-39z" fill="url(#bot-shell)" stroke="#AAB4A6" strokeWidth="4"/>
  <path d="M238 380c0-18 10-32 25-39l33 3c9 14 16 34 16 53v27c0 12-9 21-21 21h-31c-13 0-22-9-22-21z" fill="url(#bot-shell)" stroke="#AAB4A6" strokeWidth="4"/>
  <path d="M177 424h47l-3 20c-2 11-10 18-22 18h-28c-12 0-20-8-18-20zM252 424h47l24 18c2 12-6 20-18 20h-28c-12 0-20-7-22-18z" fill="url(#bot-side)" stroke="#AAB4A6" strokeWidth="4"/>
  <path d="M166 451h56l-4 9c-3 7-10 10-19 10h-30c-10 0-16-6-16-14zM252 451h69c0 8-6 14-16 14h-30c-9 0-16-3-19-10z" fill="url(#bot-gold)" stroke="#9A7513" strokeWidth="2"/>
  <path d="M184 396v18M276 396v18" stroke="#C8FF00" strokeWidth="8" strokeLinecap="round" filter="url(#bot-glow)"/>
  <path d="M155 262c-16 25-21 55-13 83 5 17 20 26 39 26h94c19 0 34-9 39-26 8-28 3-58-13-83z" fill="url(#bot-shell)" stroke="#AAB4A6" strokeWidth="3"/>
  <path d="M169 280c24-16 99-17 126 0" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity=".82"/>
  <path d="M184 320c0-13 11-23 24-23h40c13 0 24 10 24 23v24h-88z" fill="#202A21" stroke="#C7CEC0" strokeWidth="4"/><path d="M207 329h42" stroke="url(#bot-lime)" strokeWidth="5" strokeLinecap="round"/><path d="M214 340h28" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round"/>
  <path d="M133 278c-27 5-48-7-55-28-7-21 4-39 20-39 17 0 25 18 34 34l20 19" fill="url(#bot-shell)" stroke="#AAB4A6" strokeWidth="4"/>
  <path d="M95 220c-17-3-28-14-25-25 3-10 15-12 24-3-3-15 5-23 15-18 8 4 8 17 4 26 14-8 24-2 21 8-2 9-13 15-25 16" fill="url(#bot-shell)" stroke="#AAB4A6" strokeWidth="3.5" strokeLinejoin="round"/>
  <path d="M319 277c25 4 40 20 38 39-2 15-15 22-27 14-10-7-16-21-20-37" fill="url(#bot-shell)" stroke="#AAB4A6" strokeWidth="4"/>
  <path d="M229 75V51" stroke="#AAB4A6" strokeWidth="10" strokeLinecap="round"/><circle cx="229" cy="43" r="17" fill="url(#bot-gold)" stroke="#B58D1C" strokeWidth="3"/><circle cx="229" cy="43" r="7" fill="#C8FF00"/>
  <path d="M229 68c-76 0-125 46-125 121v38c0 65 50 105 125 105s125-40 125-105v-38c0-75-49-121-125-121z" fill="url(#bot-shell)" stroke="#AAB4A6" strokeWidth="4"/>
  <path d="M122 183c0-60 41-94 107-94s107 34 107 94v39c0 54-42 86-107 86s-107-32-107-86z" fill="url(#bot-screen)" stroke="#CBD2C4" strokeWidth="5"/>
  <path d="M143 147c21-27 48-39 86-41" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity=".75"/><path d="M322 146c-11-18-25-29-43-35" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity=".28"/>
  <path d="M158 202c10-22 28-31 49-28M251 174c21-3 39 6 50 28" fill="none" stroke="#61732B" strokeWidth="15" strokeLinecap="round" opacity=".3"/>
  <path d="M158 202c10-22 28-31 49-28M251 174c21-3 39 6 50 28" fill="none" stroke="url(#bot-lime)" strokeWidth="12" strokeLinecap="round" filter="url(#bot-glow)"/>
  <path d="M199 246c17 15 43 15 60 0" fill="none" stroke="url(#bot-gold)" strokeWidth="5" strokeLinecap="round"/>
  <rect x="91" y="185" width="35" height="57" rx="17" fill="url(#bot-side)" stroke="#AAB4A6" strokeWidth="3"/><circle cx="108.5" cy="213" r="11" fill="#1B241B" stroke="url(#bot-gold)" strokeWidth="4"/>
  <rect x="332" y="185" width="35" height="57" rx="17" fill="url(#bot-side)" stroke="#AAB4A6" strokeWidth="3"/><circle cx="349.5" cy="213" r="11" fill="#1B241B" stroke="#C8FF00" strokeWidth="3"/><path d="M343 218l6-11 6 11" fill="none" stroke="#C8FF00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
 </g>
 <g fill="#C8FF00"><path d="M377 91l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/><circle cx="62" cy="135" r="4"/><circle cx="394" cy="286" r="5"/></g><path d="M67 303l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#D4AF37"/>
 </svg>;
}
