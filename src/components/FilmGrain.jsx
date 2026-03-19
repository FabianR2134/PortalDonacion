/**
 * Film grain overlay — CSS-only SVG turbulence filter
 * Gives the cinematic GTA-style texture without any JS overhead.
 */
export default function FilmGrain() {
  return (
    <>
      <svg className="hidden">
        <filter id="grain" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix type="saturate" values="0" in="noise" result="greyNoise" />
          <feBlend in="SourceGraphic" in2="greyNoise" mode="overlay" result="blended" />
          <feComposite in="blended" in2="SourceGraphic" operator="in" />
        </filter>
      </svg>

      <div
        aria-hidden="true"
        className="fixed inset-0 z-[9990] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
          opacity: 0.035,
          mixBlendMode: 'overlay',
          animation: 'grain 0.2s steps(1) infinite',
        }}
      />

      <style>{`
        @keyframes grain {
          0%  { background-position:   0%   0%; }
          10% { background-position: -5%  -10%; }
          20% { background-position: -15%  5%; }
          30% { background-position:  7% -25%; }
          40% { background-position: -5%  25%; }
          50% { background-position: -15%  10%; }
          60% { background-position:  15% -5%; }
          70% { background-position:  0%  15%; }
          80% { background-position:  3%  35%; }
          90% { background-position: -10%  10%; }
          100%{ background-position:   0%   0%; }
        }
      `}</style>
    </>
  )
}
