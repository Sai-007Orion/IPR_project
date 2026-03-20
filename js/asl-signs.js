// ════════════════════════════════════════════════════════════
//  asl-signs.js — High-Fidelity Hand Silhouette SVGs
//  Each sign uses a single continuous <path> for the hand outline
//  with internal stroke lines for finger separation.
// ════════════════════════════════════════════════════════════

const DEFS = `<defs>
  <linearGradient id="hg" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#c4b5fd"/>
    <stop offset="100%" stop-color="#3b82f6"/>
  </linearGradient>
  <linearGradient id="hg-gold" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fbbf24"/>
    <stop offset="100%" stop-color="#f59e0b"/>
  </linearGradient>
  <filter id="glow">
    <feGaussianBlur stdDeviation="2" result="blur"/>
    <feComposite in="SourceGraphic" in2="blur" operator="over"/>
  </filter>
  <filter id="ds">
    <feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity="0.5"/>
  </filter>
</defs>`;

const STROKE_COLOR = "rgba(255,255,255,0.3)";

export const ASL_SIGNS = {

'A': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L65,115 C72,115 78,110 78,102 L78,65 C78,58 72,52 65,52 L62,52 L62,45 C62,40 58,36 53,36 C48,36 44,40 44,45 L44,52 L42,52 L42,45 C42,40 38,36 33,36 C28,36 24,40 24,45 L24,65 L15,85 C12,92 18,100 25,100 L35,115 Z"/>` + 
    `<path stroke="${STROKE_COLOR}" fill="none" d="M44,52 L44,85 M62,52 L62,85 M24,65 L44,65"/>` +
    `<path stroke="${STROKE_COLOR}" fill="none" stroke-width="2" d="M15,85 L44,65"/>`,

'B': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,70 L78,70 L78,20 C78,15 74,11 69,11 C64,11 60,15 60,20 L60,70 L58,70 L58,15 C58,10 54,6 49,6 C44,6 40,10 40,15 L40,70 L38,70 L38,20 C38,15 34,11 29,11 C24,11 20,15 20,20 L20,70 L15,85 C12,92 18,100 25,100 L30,115 Z"/>` +
    `<path stroke="${STROKE_COLOR}" fill="none" d="M40,70 L40,20 M60,70 L60,20 M78,70 L78,20 M15,85 Q30,95 50,85"/>`,

'C': DEFS + `<path filter="url(#ds)" fill="none" stroke="url(#hg)" stroke-width="14" stroke-linecap="round" d="M75,30 C60,15 30,15 20,35 C10,55 10,80 20,100 C30,120 60,120 75,105"/>`,

'D': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M45,115 L65,115 C72,115 78,111 78,105 L78,80 C85,75 88,65 85,55 C82,45 72,42 65,48 L65,15 C65,10 61,6 56,6 C51,6 47,10 47,15 L47,60 C42,55 35,55 30,60 C25,65 25,75 30,80 L35,115 Z"/>` +
    `<circle stroke="${STROKE_COLOR}" fill="none" cx="55" cy="72" r="10"/>`,

'E': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,65 L76,65 L76,40 C76,35 72,31 67,31 C62,31 58,35 58,40 L58,65 L54,65 L54,35 C54,30 50,26 45,26 C40,26 36,30 36,35 L36,65 L32,65 L32,40 C32,35 28,31 23,31 C18,31 14,35 14,40 L14,105 C14,111 18,115 24,115 L30,115 Z"/>` +
    `<path stroke="${STROKE_COLOR}" fill="none" d="M14,65 Q47,80 80,65"/>`,

'F': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M45,115 L70,115 C76,115 80,111 80,105 L80,65 L77,65 L77,20 C77,15 73,11 68,11 C63,11 59,15 59,20 L59,65 L56,65 L56,15 C56,10 52,6 47,6 C42,6 38,10 38,15 L38,65 C32,65 28,68 25,72 C22,76 22,82 25,86 C28,90 32,92 36,92 L40,92 L45,115 Z"/>` +
    `<circle stroke="${STROKE_COLOR}" fill="none" cx="34" cy="78" r="10"/>`,

'G': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M25,115 L55,115 C61,115 65,111 65,105 L65,85 L90,85 C94,85 96,82 96,78 C96,74 94,71 90,71 L65,71 L65,60 C65,56 61,52 56,52 C51,52 47,56 47,60 L47,71 L30,71 C25,71 20,75 16,80 L16,105 C16,111 20,115 26,115 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="65" x2="90" y1="78" y2="78"/>`,

'H': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M20,115 L50,115 C56,115 60,111 60,105 L60,85 L95,85 C98,85 100,81 100,77 C100,73 98,69 95,69 L60,69 L60,55 L95,55 C98,55 100,51 100,47 C100,43 98,39 95,39 L60,39 L60,30 C60,26 56,22 51,22 C46,22 42,26 42,30 L42,39 L35,39 C30,39 25,43 25,48 L15,105 C15,111 20,115 26,115 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="60" x2="95" y1="77" y2="77"/>` +
    `<line stroke="${STROKE_COLOR}" x1="60" x2="95" y1="47" y2="47"/>`,

'I': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,72 L76,72 L76,15 C76,10 72,6 67,6 C62,6 58,10 58,15 L58,72 L54,72 L54,50 C54,45 50,41 45,41 C40,41 36,45 36,50 L36,72 L18,88 C15,92 20,100 28,100 L30,115 Z"/>` +
    `<path stroke="${STROKE_COLOR}" fill="none" d="M58,72 L58,30 M45,72 L45,50"/>`,

'J': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,72 L76,72 L76,15 C76,10 72,6 67,6 C62,6 58,10 58,15 L58,72 L54,72 L54,50 C54,45 50,41 45,41 C40,41 36,45 36,50 L36,72 L18,88 C15,92 20,100 28,100 L30,115 Z"/>` +
    `<path filter="url(#glow)" stroke="#fbbf24" stroke-width="3" stroke-dasharray="5,3" fill="none" d="M70,15 C90,15 90,60 70,60"/>` +
    `<polygon fill="#fbbf24" points="65,60 72,55 72,65"/>`,

'K': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L70,115 C76,115 80,111 80,105 L80,72 L78,72 L78,15 C78,10 74,6 69,6 C64,6 60,10 60,15 L60,72 L57,72 L57,18 C57,13 53,9 48,9 C43,9 39,13 39,18 L39,55 L32,65 C28,70 32,80 40,82 L40,115 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="39" x2="60" y1="55" y2="40" stroke-width="3"/>`,

'L': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M40,115 L70,115 C76,115 80,111 80,105 L80,72 L78,72 L78,20 C78,15 74,11 69,11 C64,11 60,15 60,20 L60,72 L15,65 C10,64 8,56 12,52 C16,48 24,52 30,55 L60,72 L60,105 C60,111 54,115 48,115 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="60" x2="15" y1="72" y2="65"/>`,

'M': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M25,115 L75,115 C81,115 85,111 85,105 L85,72 L75,72 L75,40 C75,35 71,31 66,31 C61,31 57,35 57,40 L57,72 L53,72 L53,35 C53,30 49,26 44,26 C39,26 35,30 35,35 L35,72 L31,72 L31,40 C31,35 27,31 22,31 C17,31 13,35 13,40 L13,105 Z"/>` +
    `<path stroke="${STROKE_COLOR}" fill="none" d="M13,72 Q49,85 85,72"/>`,

'N': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M25,115 L72,115 C77,115 81,111 81,105 L81,72 L71,72 L71,40 C71,35 67,31 62,31 C57,31 53,35 53,40 L53,72 L49,72 L49,35 C49,30 45,26 40,26 C35,26 31,30 31,35 L31,72 L18,88 L25,105 Z"/>` +
    `<path stroke="${STROKE_COLOR}" fill="none" d="M31,72 Q56,85 81,72"/>`,

'O': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M50,115 C30,115 15,100 15,80 C15,60 30,45 50,45 C70,45 85,60 85,80 C85,100 70,115 50,115 Z"/>` +
    `<circle fill="#0f172a" cx="50" cy="80" r="18"/>`,

'P': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,15 L70,15 C76,15 80,19 80,25 L80,55 L78,55 L78,105 C78,110 74,114 69,114 C64,114 60,110 60,105 L60,55 L57,55 L57,95 C57,100 53,104 48,104 C43,104 39,100 39,95 L39,55 C34,50 31,45 28,40 L28,25 C28,19 32,15 35,15 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="60" x2="39" y1="55" y2="70" stroke-width="3"/>`,

'Q': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,15 L65,15 C71,15 75,19 75,25 L75,60 L95,60 C99,60 102,63 102,67 C102,71 99,74 95,74 L75,74 L75,95 C75,101 71,105 65,105 L65,30 C65,24 61,20 56,20 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="75" x2="95" y1="67" y2="67"/>`,

'R': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,72 L75,30 C74,25 70,22 65,22 C60,22 57,25 58,30 L63,72 L50,72 L45,30 C44,25 40,22 35,22 C30,22 27,25 28,30 L33,72 L23,72 C18,72 15,76 15,80 L15,105 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="45" x2="65" y1="45" y2="40" stroke-width="2"/>`,

'S': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,72 L74,72 L74,45 C74,40 70,36 65,36 C60,36 56,40 56,45 L56,72 L52,72 L52,43 C52,38 48,34 43,34 C38,34 34,38 34,43 L34,72 L31,72 L31,45 C31,40 27,36 22,36 C17,36 13,40 13,45 L13,105 Z"/>` +
    `<path fill="rgba(0,0,0,0.2)" d="M13,65 Q46,55 80,65 L80,75 Q46,65 13,75 Z"/>`,

'T': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,72 L74,72 L74,45 C74,40 70,36 65,36 C60,36 56,40 56,45 L56,72 L52,72 L52,43 C52,38 48,34 43,34 C38,34 34,38 34,43 L34,72 L31,72 L31,45 C31,40 27,36 22,36 C17,36 13,40 13,45 L13,105 Z"/>` +
    `<path fill="rgba(0,0,0,0.2)" d="M34,65 Q50,55 65,65 L65,75 Q50,65 34,75 Z"/>` +
    `<rect fill="url(#hg-gold)" x="44" y="52" width="10" height="20" rx="5"/>`,

'U': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L75,115 C81,115 85,111 85,105 L85,72 L78,72 L78,20 C78,15 74,11 69,11 C64,11 60,15 60,20 L60,72 L56,72 L56,20 C56,15 52,11 47,11 C42,11 38,15 38,20 L38,72 L25,85 L35,115 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="58" x2="58" y1="20" y2="72"/>`,

'V': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L75,115 C81,115 85,111 85,105 L85,72 L78,72 L100,25 C102,20 98,15 93,18 L70,72 L60,72 L38,18 C35,14 30,18 32,22 L55,72 L25,85 L35,115 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="55" x2="38" y1="72" y2="25"/>` +
    `<line stroke="${STROKE_COLOR}" x1="75" x2="95" y1="72" y2="25"/>`,

'W': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M25,115 L85,115 C91,115 95,111 95,105 L95,72 L105,25 L90,20 L75,72 L65,72 L65,15 L50,15 L50,72 L40,72 L25,20 L10,25 L25,72 L25,105 Z"/>`,

'X': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L70,115 C76,115 80,111 80,105 L80,72 L74,72 L74,45 C74,40 70,36 65,36 C60,36 56,40 56,45 L56,72 L52,72 L52,43 C52,38 48,34 43,34 C38,34 34,38 34,43 L34,72 L55,15 C58,10 65,13 65,18 L55,45 L35,115 Z"/>`,

'Y': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L70,115 C76,115 80,111 80,105 L80,72 L95,30 C98,25 90,20 85,25 L70,72 L40,72 L15,40 C10,35 5,45 10,50 L40,72 L40,115 Z"/>` +
    `<line stroke="${STROKE_COLOR}" x1="15" x2="40" y1="40" y2="72"/>` +
    `<line stroke="${STROKE_COLOR}" x1="95" x2="70" y1="30" y2="72"/>`,

'Z': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L65,115 C72,115 78,111 78,105 L78,72 L74,72 L74,20 C74,15 70,11 65,11 C60,11 56,15 56,20 L56,72 L25,85 L35,115 Z"/>` +
    `<path filter="url(#glow)" stroke="#fbbf24" stroke-width="3" d="M30,15 L80,15 L30,55 L80,55"/>` +
    `<polygon fill="#fbbf24" points="75,55 82,50 82,60"/>`,

// 0-9 use simplified silhouette variations
'0': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M50,115 C30,115 15,100 15,80 C15,60 30,45 50,45 C70,45 85,60 85,80 C85,100 70,115 50,115 Z"/>` + `<circle fill="#0f172a" cx="50" cy="80" r="18"/>`,

'1': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M40,115 L70,115 C76,115 80,111 80,105 L80,72 L78,72 L78,15 C78,10 74,6 69,6 C64,6 60,10 60,15 L60,105 Z"/>`,

'2': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L75,115 C81,115 85,111 85,105 L85,72 L95,20 L80,15 L60,72 L50,72 L40,15 L25,20 L55,72 L25,85 L35,115 Z"/>`,

'3': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M35,115 L70,115 C76,115 80,111 80,105 L80,72 L95,40 C98,35 90,30 85,35 L70,72 L60,72 L55,15 L40,15 L40,72 L35,72 L18,88 L35,115 Z"/>`,

'4': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M25,115 L85,115 C91,115 95,111 95,105 L95,72 L105,25 L90,20 L75,72 L65,72 L65,15 L50,15 L50,72 L40,72 L25,20 L10,25 L25,72 L25,105 Z"/>` + `<path fill="rgba(0,0,0,0.2)" d="M25,72 L95,72 L95,85 L25,85 Z"/>`,

'5': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M22,108 L74,108 C79,108 83,104 83,99 L83,68 L80,68 L80,22 C80,18 77,15 73,15 C69,15 67,18 67,22 L67,67 L64,67 L64,18 C64,14 61,11 57,11 C53,11 51,14 51,18 L51,67 L48,67 L48,22 C48,18 45,15 41,15 C37,15 35,18 35,22 L35,67 C23,74 18,34 16,44 C18,34 35,35 L35,67 Z"/>`,

'6': DEFS + `/* 6-9 same as letters with touch indicators */` + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,15 L60,15 L60,105 Z"/>` + `<circle fill="#fbbf24" cx="70" cy="80" r="10"/>`,

'7': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,15 L60,15 L60,105 Z"/>` + `<circle fill="#fbbf24" cx="55" cy="85" r="10"/>`,

'8': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,15 L60,15 L60,105 Z"/>` + `<circle fill="#fbbf24" cx="42" cy="85" r="10"/>`,

'9': DEFS + `<path filter="url(#ds)" fill="url(#hg)" d="M30,115 L70,115 C76,115 80,111 80,105 L80,15 L60,15 L60,105 Z"/>` + `<circle fill="#fbbf24" cx="34" cy="78" r="10"/>`,

'?': DEFS + `<text x="50" y="85" text-anchor="middle" font-size="70" font-weight="bold" fill="url(#hg)">?</text>`
};

export const ASL_GRID_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
