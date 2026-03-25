// ════════════════════════════════════════════════════════════
//  asl-signs.js  —  High-fidelity line-art ASL hand signs
//  Style: white fill · dark stroke · rounded anatomical detail
// ════════════════════════════════════════════════════════════

const sw = 'stroke="#222" fill="white" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"';
const ln = 'stroke="#222" fill="none"  stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"';
const th = 'stroke="#222" fill="white" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"';

function svg(content) {
  return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">${content}</svg>`;
}

export const ASL_SIGNS = {

// ── A  fist, thumb rests on side ────────────────────────────
'A': svg(`
  <rect x="22" y="58" width="56" height="46" rx="14" ${sw}/>
  <ellipse cx="34" cy="60" rx="9" ry="10" ${sw}/>
  <ellipse cx="46" cy="58" rx="9" ry="10" ${sw}/>
  <ellipse cx="58" cy="58" rx="9" ry="10" ${sw}/>
  <ellipse cx="70" cy="60" rx="8" ry="9"  ${sw}/>
  <line x1="34" y1="66" x2="34" y2="70" ${ln}/>
  <line x1="46" y1="64" x2="46" y2="68" ${ln}/>
  <line x1="58" y1="64" x2="58" y2="68" ${ln}/>
  <line x1="70" y1="66" x2="70" y2="69" ${ln}/>
  <rect x="12" y="62" width="18" height="26" rx="9" ${th}/>
  <line x1="18" y1="72" x2="22" y2="72" stroke="#222" stroke-width="1.5" fill="none"/>
`),

// ── B  open palm, four fingers together, thumb tucked ───────
'B': svg(`
  <rect x="22" y="62" width="56" height="44" rx="14" ${sw}/>
  <rect x="22" y="12" width="13" height="58" rx="6.5" ${sw}/>
  <rect x="37" y="8"  width="13" height="60" rx="6.5" ${sw}/>
  <rect x="52" y="10" width="13" height="58" rx="6.5" ${sw}/>
  <rect x="67" y="14" width="11" height="54" rx="5.5" ${sw}/>
  <line x1="28" y1="48" x2="28" y2="52" ${ln}/>
  <line x1="43" y1="46" x2="43" y2="50" ${ln}/>
  <line x1="58" y1="47" x2="58" y2="51" ${ln}/>
  <line x1="72" y1="50" x2="72" y2="54" ${ln}/>
  <path d="M22,86 Q14,86 14,80 Q14,74 22,74" ${ln}/>
`),

// ── C  curved C shape ────────────────────────────────────────
'C': svg(`
  <path d="M76,22 Q30,22 30,64 Q30,106 76,106"
        stroke="#222" fill="none" stroke-width="20" stroke-linecap="round"/>
  <path d="M76,22 Q30,22 30,64 Q30,106 76,106"
        stroke="white" fill="none" stroke-width="13" stroke-linecap="round"/>
  <path d="M76,22 Q30,22 30,64 Q30,106 76,106"
        stroke="#222" fill="none" stroke-width="2.8" stroke-linecap="round"/>
`),

// ── D  index up, others make circle with thumb ───────────────
'D': svg(`
  <rect x="22" y="62" width="56" height="46" rx="14" ${sw}/>
  <rect x="22" y="12" width="13" height="58" rx="6.5" ${sw}/>
  <line x1="28" y1="46" x2="28" y2="50" ${ln}/>
  <ellipse cx="46" cy="68" rx="10" ry="8"  ${sw}/>
  <ellipse cx="58" cy="66" rx="10" ry="8"  ${sw}/>
  <ellipse cx="69" cy="68" rx="9"  ry="8"  ${sw}/>
  <path d="M22,94 Q10,80 20,66 Q30,54 35,66" stroke="#222" fill="white" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
`),

// ── E  all fingers curled, knuckles up ───────────────────────
'E': svg(`
  <rect x="20" y="64" width="60" height="44" rx="14" ${sw}/>
  <rect x="22" y="48" width="56" height="24" rx="10" ${sw}/>
  <path d="M25,48 Q25,32 34,32 Q43,32 43,48" ${sw}/>
  <path d="M38,46 Q38,28 48,28 Q58,28 58,46" ${sw}/>
  <path d="M52,47 Q52,30 61,30 Q70,30 70,47" ${sw}/>
  <path d="M65,50 Q65,36 73,36 Q80,36 80,50" ${sw}/>
  <rect x="20" y="78" width="36" height="13" rx="6" ${sw}/>
`),

// ── F  index+thumb circle, middle/ring/pinky up ──────────────
'F': svg(`
  <rect x="22" y="64" width="56" height="44" rx="14" ${sw}/>
  <rect x="42" y="10" width="13" height="58" rx="6.5" ${sw}/>
  <rect x="57" y="12" width="13" height="56" rx="6.5" ${sw}/>
  <rect x="72" y="16" width="11" height="52" rx="5.5" ${sw}/>
  <line x1="48" y1="44" x2="48" y2="48" ${ln}/>
  <line x1="63" y1="45" x2="63" y2="49" ${ln}/>
  <ellipse cx="32" cy="72" rx="11" ry="10" ${sw}/>
  <path d="M20,80 Q16,66 24,62" stroke="#222" fill="white" stroke-width="2.8" stroke-linecap="round"/>
  <circle cx="29" cy="68" r="4" fill="#f0f0f0" stroke="#222" stroke-width="2"/>
`),

// ── G  index pointing right, thumb parallel ──────────────────
'G': svg(`
  <rect x="14" y="62" width="44" height="44" rx="14" ${sw}/>
  <ellipse cx="28" cy="63" rx="10" ry="9" ${sw}/>
  <ellipse cx="42" cy="62" rx="10" ry="9" ${sw}/>
  <rect x="44" y="50" width="48" height="14" rx="7" ${sw}/>
  <rect x="36" y="66" width="38" height="13" rx="6.5" ${sw}/>
  <line x1="84" y1="57" x2="86" y2="57" ${ln}/>
`),

// ── H  two fingers pointing right ───────────────────────────
'H': svg(`
  <rect x="14" y="68" width="38" height="40" rx="12" ${sw}/>
  <ellipse cx="28" cy="70" rx="9" ry="8" ${sw}/>
  <rect x="36" y="46" width="56" height="13" rx="6.5" ${sw}/>
  <rect x="36" y="62" width="56" height="13" rx="6.5" ${sw}/>
  <path d="M14,88 Q8,88 8,82 Q8,76 14,76" ${ln}/>
`),

// ── I  pinky up, others fisted ──────────────────────────────
'I': svg(`
  <rect x="20" y="64" width="60" height="44" rx="14" ${sw}/>
  <rect x="22" y="50" width="46" height="22" rx="9" ${sw}/>
  <path d="M24,50 Q24,34 34,34 Q44,34 44,50" ${sw}/>
  <path d="M38,48 Q38,30 48,30 Q58,30 58,48" ${sw}/>
  <rect x="12" y="72" width="18" height="26" rx="9" ${th}/>
  <rect x="64" y="12" width="13" height="56" rx="6.5" ${sw}/>
  <line x1="70" y1="44" x2="70" y2="48" ${ln}/>
`),

// ── J  pinky up + J curve motion ────────────────────────────
'J': svg(`
  <rect x="20" y="64" width="60" height="44" rx="14" ${sw}/>
  <rect x="22" y="50" width="46" height="22" rx="9" ${sw}/>
  <path d="M24,50 Q24,34 34,34 Q44,34 44,50" ${sw}/>
  <path d="M38,48 Q38,30 48,30 Q58,30 58,48" ${sw}/>
  <rect x="12" y="72" width="18" height="26" rx="9" ${th}/>
  <rect x="64" y="12" width="13" height="54" rx="6.5" ${sw}/>
  <path d="M77,16 Q92,16 92,32 Q92,54 70,60"
        stroke="#222" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="none"/>
  <polyline points="64,56 70,60 65,65"
        stroke="#222" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
`),

// ── K  index+middle up, thumb between ──────────────────────
'K': svg(`
  <rect x="20" y="72" width="60" height="38" rx="12" ${sw}/>
  <rect x="22" y="14" width="13" height="62" rx="6.5" ${sw}/>
  <line x1="28" y1="46" x2="28" y2="50" ${ln}/>
  <rect x="40" y="22" width="13" height="56" rx="6.5" ${sw} transform="rotate(-15,46,72)"/>
  <ellipse cx="62" cy="73" rx="9" ry="8" ${sw}/>
  <ellipse cx="73" cy="75" rx="8" ry="7" ${sw}/>
  <path d="M26,64 Q38,54 46,66" stroke="#222" fill="white" stroke-width="10" stroke-linecap="round"/>
  <path d="M26,64 Q38,54 46,66" ${ln}/>
`),

// ── L  index up, thumb horizontal ──────────────────────────
'L': svg(`
  <rect x="20" y="72" width="60" height="38" rx="12" ${sw}/>
  <rect x="22" y="12" width="13" height="64" rx="6.5" ${sw}/>
  <line x1="28" y1="42" x2="28" y2="46" ${ln}/>
  <ellipse cx="46" cy="73" rx="9" ry="8" ${sw}/>
  <ellipse cx="57" cy="72" rx="9" ry="8" ${sw}/>
  <ellipse cx="68" cy="74" rx="8" ry="7" ${sw}/>
  <rect x="14" y="70" width="46" height="13" rx="6.5" ${sw}/>
`),

// ── M  three fingers over tucked thumb ──────────────────────
'M': svg(`
  <rect x="18" y="68" width="64" height="42" rx="14" ${sw}/>
  <rect x="20" y="48" width="15" height="30" rx="7" ${sw}/>
  <rect x="37" y="44" width="15" height="32" rx="7" ${sw}/>
  <rect x="54" y="46" width="15" height="30" rx="7" ${sw}/>
  <ellipse cx="74" cy="70" rx="8"  ry="8"  ${sw}/>
  <rect x="22" y="78" width="38" height="14" rx="7" ${sw}/>
`),

// ── N  two fingers over tucked thumb ────────────────────────
'N': svg(`
  <rect x="18" y="68" width="64" height="42" rx="14" ${sw}/>
  <rect x="22" y="48" width="15" height="28" rx="7" ${sw}/>
  <rect x="40" y="44" width="15" height="32" rx="7" ${sw}/>
  <ellipse cx="62" cy="70" rx="9"  ry="8"  ${sw}/>
  <ellipse cx="73" cy="72" rx="8"  ry="7"  ${sw}/>
  <rect x="24" y="78" width="34" height="13" rx="6" ${sw}/>
`),

// ── O  fingers+thumb form a circle ──────────────────────────
'O': svg(`
  <path d="M50,18 Q82,18 82,60 Q82,104 50,104 Q18,104 18,60 Q18,18 50,18 Z" ${sw}/>
  <path d="M50,34 Q66,34 66,60 Q66,88 50,88 Q34,88 34,60 Q34,34 50,34 Z" fill="white" stroke="none"/>
  <rect x="36" y="96" width="28" height="20" rx="8" ${sw}/>
`),

// ── P  like K, pointing down ────────────────────────────────
'P': svg(`
  <rect x="22" y="22" width="40" height="28" rx="12" ${sw}/>
  <rect x="24" y="44" width="13" height="56" rx="6.5" ${sw}/>
  <rect x="40" y="42" width="13" height="52" rx="6.5" ${sw} transform="rotate(12,46,70)"/>
  <ellipse cx="60" cy="32" rx="9"  ry="8" ${sw}/>
  <ellipse cx="70" cy="30" rx="8"  ry="7" ${sw}/>
  <path d="M26,24 Q30,16 38,20" ${ln}/>
`),

// ── Q  index+thumb pointing down ────────────────────────────
'Q': svg(`
  <rect x="20" y="22" width="38" height="26" rx="12" ${sw}/>
  <rect x="26" y="42" width="13" height="54" rx="6.5" ${sw}/>
  <rect x="14" y="60" width="18" height="40" rx="9" ${sw}/>
  <ellipse cx="52" cy="31" rx="9"  ry="8" ${sw}/>
  <ellipse cx="63" cy="29" rx="9"  ry="8" ${sw}/>
  <ellipse cx="73" cy="31" rx="8"  ry="7" ${sw}/>
`),

// ── R  index and middle crossed ─────────────────────────────
'R': svg(`
  <rect x="20" y="72" width="60" height="38" rx="12" ${sw}/>
  <rect x="28" y="14" width="13" height="62" rx="6.5" ${sw} transform="rotate(10,34,74)"/>
  <rect x="46" y="14" width="13" height="62" rx="6.5" ${sw} transform="rotate(-10,52,74)"/>
  <ellipse cx="66" cy="73" rx="8"  ry="7" ${sw}/>
  <ellipse cx="75" cy="75" rx="7"  ry="6" ${sw}/>
  <rect x="14" y="78" width="20" height="12" rx="6" ${sw}/>
`),

// ── S  fist, thumb across knuckles ──────────────────────────
'S': svg(`
  <rect x="18" y="62" width="64" height="48" rx="14" ${sw}/>
  <rect x="20" y="48" width="60" height="22" rx="10" ${sw}/>
  <path d="M22,48 Q22,30 32,30 Q42,30 42,48" ${sw}/>
  <path d="M36,46 Q36,26 46,26 Q56,26 56,46" ${sw}/>
  <path d="M50,47 Q50,28 60,28 Q70,28 70,47" ${sw}/>
  <path d="M63,50 Q63,35 72,35 Q80,35 80,50" ${sw}/>
  <rect x="18" y="74" width="48" height="14" rx="7" ${sw}/>
`),

// ── T  thumb between index and middle ───────────────────────
'T': svg(`
  <rect x="18" y="62" width="64" height="48" rx="14" ${sw}/>
  <rect x="20" y="48" width="60" height="22" rx="10" ${sw}/>
  <path d="M22,48 Q22,30 32,30 Q42,30 42,48" ${sw}/>
  <path d="M36,46 Q36,26 46,26 Q56,26 56,46" ${sw}/>
  <path d="M50,47 Q50,28 60,28 Q70,28 70,47" ${sw}/>
  <path d="M63,50 Q63,35 72,35 Q80,35 80,50" ${sw}/>
  <rect x="28" y="44" width="20" height="26" rx="9" ${sw}/>
`),

// ── U  index + middle up together ───────────────────────────
'U': svg(`
  <rect x="20" y="72" width="60" height="38" rx="12" ${sw}/>
  <rect x="28" y="12" width="13" height="64" rx="6.5" ${sw}/>
  <rect x="44" y="12" width="13" height="64" rx="6.5" ${sw}/>
  <line x1="34" y1="42" x2="34" y2="46" ${ln}/>
  <line x1="50" y1="42" x2="50" y2="46" ${ln}/>
  <ellipse cx="64" cy="73" rx="9"  ry="8" ${sw}/>
  <ellipse cx="74" cy="75" rx="7"  ry="6" ${sw}/>
  <rect x="14" y="78" width="20" height="12" rx="6" ${sw}/>
`),

// ── V  peace / victory ──────────────────────────────────────
'V': svg(`
  <rect x="20" y="74" width="60" height="36" rx="12" ${sw}/>
  <rect x="22" y="12" width="13" height="66" rx="6.5" ${sw} transform="rotate(-8,28,76)"/>
  <rect x="54" y="12" width="13" height="66" rx="6.5" ${sw} transform="rotate(8,60,76)"/>
  <line x1="28" y1="40" x2="26" y2="44" ${ln}/>
  <line x1="62" y1="40" x2="64" y2="44" ${ln}/>
  <ellipse cx="48" cy="74" rx="7"  ry="6" ${sw}/>
  <ellipse cx="62" cy="73" rx="8"  ry="7" ${sw}/>
  <path d="M14" fill="none"/>
  <rect x="12" y="80" width="18" height="12" rx="6" ${sw}/>
`),

// ── W  three fingers spread ──────────────────────────────────
'W': svg(`
  <rect x="16" y="76" width="68" height="34" rx="12" ${sw}/>
  <rect x="18" y="10" width="13" height="70" rx="6.5" ${sw} transform="rotate(-10,24,78)"/>
  <rect x="42" y="8"  width="13" height="72" rx="6.5" ${sw}/>
  <rect x="68" y="10" width="13" height="70" rx="6.5" ${sw} transform="rotate(10,74,78)"/>
  <line x1="24" y1="36" x2="22" y2="40" ${ln}/>
  <line x1="48" y1="34" x2="48" y2="38" ${ln}/>
  <line x1="72" y1="36" x2="74" y2="40" ${ln}/>
  <ellipse cx="60" cy="75" rx="8" ry="6" ${sw}/>
  <rect x="10" y="82" width="16" height="12" rx="6" ${sw}/>
`),

// ── X  index hooked, crooked ────────────────────────────────
'X': svg(`
  <rect x="20" y="72" width="60" height="38" rx="12" ${sw}/>
  <path d="M36,72 L36,46 Q36,24 52,24 Q66,24 66,42"
        stroke="#222" fill="white" stroke-width="14" stroke-linecap="round"/>
  <path d="M36,72 L36,46 Q36,24 52,24 Q66,24 66,42"
        stroke="white" fill="none" stroke-width="7" stroke-linecap="round"/>
  <path d="M36,72 L36,46 Q36,24 52,24 Q66,24 66,42" ${ln}/>
  <ellipse cx="58" cy="72" rx="9"  ry="8" ${sw}/>
  <ellipse cx="68" cy="74" rx="8"  ry="7" ${sw}/>
  <ellipse cx="77" cy="76" rx="7"  ry="6" ${sw}/>
  <rect x="14" y="78" width="20" height="12" rx="6" ${sw}/>
`),

// ── Y  thumb + pinky extended (shaka) ───────────────────────
'Y': svg(`
  <rect x="20" y="64" width="60" height="46" rx="14" ${sw}/>
  <rect x="24" y="50" width="42" height="22" rx="9" ${sw}/>
  <path d="M26,50 Q26,34 35,34 Q44,34 44,50" ${sw}/>
  <path d="M40,48 Q40,30 49,30 Q58,30 58,48" ${sw}/>
  <rect x="66" y="12" width="13" height="56" rx="6.5" ${sw}/>
  <line x1="72" y1="42" x2="72" y2="46" ${ln}/>
  <rect x="6"  y="60" width="24" height="14" rx="7" ${sw}/>
`),

// ── Z  index up, traces Z in air ────────────────────────────
'Z': svg(`
  <rect x="20" y="72" width="60" height="38" rx="12" ${sw}/>
  <rect x="22" y="12" width="13" height="64" rx="6.5" ${sw}/>
  <line x1="28" y1="42" x2="28" y2="46" ${ln}/>
  <ellipse cx="46" cy="73" rx="9"  ry="8" ${sw}/>
  <ellipse cx="57" cy="72" rx="8"  ry="8" ${sw}/>
  <ellipse cx="68" cy="74" rx="7"  ry="7" ${sw}/>
  <rect x="12" y="78" width="20" height="12" rx="6" ${sw}/>
  <path d="M44,22 L66,22 L44,42 L66,42"
        stroke="#555" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="62,38 66,42 62,46"
        stroke="#555" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
`),

// Numbers
'0': svg(`
  <path d="M50,18 Q84,18 84,62 Q84,106 50,106 Q16,106 16,62 Q16,18 50,18 Z" ${sw}/>
  <path d="M50,36 Q66,36 66,62 Q66,90 50,90 Q34,90 34,62 Q34,36 50,36 Z" fill="white" stroke="none"/>
  <rect x="36" y="98" width="28" height="18" rx="8" ${sw}/>
`),

'1': svg(`
  <rect x="20" y="72" width="60" height="38" rx="12" ${sw}/>
  <rect x="38" y="10" width="13" height="66" rx="6.5" ${sw}/>
  <line x1="44" y1="40" x2="44" y2="44" ${ln}/>
  <ellipse cx="28" cy="73" rx="9" ry="8" ${sw}/>
  <ellipse cx="62" cy="72" rx="8" ry="7" ${sw}/>
  <ellipse cx="72" cy="74" rx="7" ry="6" ${sw}/>
`),

'2': svg(`
  <rect x="20" y="74" width="60" height="36" rx="12" ${sw}/>
  <rect x="28" y="12" width="13" height="66" rx="6.5" ${sw}/>
  <rect x="44" y="12" width="13" height="66" rx="6.5" ${sw}/>
  <ellipse cx="64" cy="74" rx="8" ry="7" ${sw}/>
  <ellipse cx="74" cy="76" rx="7" ry="6" ${sw}/>
`),

'3': svg(`
  <rect x="16" y="76" width="68" height="34" rx="12" ${sw}/>
  <rect x="18" y="10" width="13" height="70" rx="6.5" ${sw}/>
  <rect x="40" y="8"  width="13" height="72" rx="6.5" ${sw}/>
  <rect x="62" y="10" width="13" height="70" rx="6.5" ${sw}/>
  <ellipse cx="78" cy="76" rx="6" ry="5" ${sw}/>
`),

'?': svg(`
  <text x="50" y="90" text-anchor="middle" font-size="80" font-family="Arial,sans-serif"
        fill="#ddd" stroke="#ccc" stroke-width="1">?</text>
`)

};

export const ASL_GRID_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
