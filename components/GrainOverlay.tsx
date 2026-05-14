'use client';

/**
 * Subtle grain/noise texture overlay over the entire page.
 * Creates an organic, premium "printed" feel.
 * Rendered as an SVG fractalNoise filter — zero external dependencies.
 */
export default function GrainOverlay() {
  return (
    <>
      {/* Static grain */}
      <div
        className="fixed inset-0 pointer-events-none z-[9994] opacity-[0.028]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n' x='0' y='0'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '180px 180px',
        }}
      />

      {/* Vignette corners */}
      <div
        className="fixed inset-0 pointer-events-none z-[9993]"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 55%, rgba(5,5,5,0.18) 100%)',
        }}
      />
    </>
  );
}
