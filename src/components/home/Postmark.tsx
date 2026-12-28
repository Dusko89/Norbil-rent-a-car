import type { SceneId } from '@/data/scenes'

// The cancelled stamp in the corner of the postcard: rings, wavy lines and the mark from the logo.
// The id makes the text path unique, because all three postcards are on the page.
export function Postmark({ id, className }: { id: SceneId; className?: string }) {
  const ring = `postmark-${id}`

  return (
    <svg className={className} viewBox="0 0 152 102" aria-hidden="true">
      <defs>
        <path id={ring} d="M69 50a32 32 0 1 1 64 0a32 32 0 1 1-64 0" />
      </defs>
      <g stroke="currentColor" fill="none" strokeWidth="1.8">
        <circle cx="101" cy="50" r="46" />
        <circle cx="101" cy="50" r="41" />
        <circle cx="101" cy="50" r="26" />
        {[36, 44, 52, 60].map((y) => (
          <path key={y} d={`M2 ${y}c28-13 33 13 62 2`} />
        ))}
      </g>
      <text fill="currentColor" fontSize="9.5" fontWeight="800" letterSpacing="2.4">
        <textPath href={`#${ring}`} startOffset="3%">
          MONTENEGRO • NORBIL •
        </textPath>
      </text>
      <svg x="80" y="32" width="42" height="33" viewBox="0 0 60 48" fill="currentColor">
        <circle cx="43" cy="8" r="6.5" />
        <path d="M2 34 20 6l10 15L36.3 12 58 34H46.7L36 19l-5.9 9L19.7 13 6 34Z" />
        <path d="M15 34 25 20l2.8 4.4-6 9.6z" />
        <path d="M36 24c6 7-11 7-9.8 12.4.9 3.9 10.3 4.3 10.5 10.2H50c-2-9.4-17.3-8.2-17.6-11.4C32 32 45 30 36 24Z" />
      </svg>
    </svg>
  )
}
