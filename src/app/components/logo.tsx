export default function Logo(){
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#grad)" stroke-linecap="round" stroke-linejoin="round">
      {/* Gradient definition */}
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#f97316"/>   {/* from-orange-400 */}
          <stop offset="50%" stop-color="#f8715f"/>  {/* via-orange-500 */}
          <stop offset="100%" stop-color="#ec4899"/> {/* to-pink-500 */}
        </linearGradient>
      </defs>

      {/* Outer envelope */}
      <g transform="scale(1)">
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/>
        <rect x="2" y="4" width="20" height="16" rx="2" stroke-width="2"/>
      </g>

      {/*  Inner robot face */}
      <g transform="translate(6,4) scale(0.5)">
        <path d="M12 8V4H8" stroke-width="2"/>
        <rect width="16" height="12" x="4" y="8" rx="2" stroke-width="3"/>
        <path d="M2 14h2M20 14h2M15 13v2M9 13v2" stroke-width="3"/>
      </g>
    </svg>
  )
}