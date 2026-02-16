import React from 'react'

export default function CodeBackground({ children }) {
  const columns = 22
  const columnText = '0\n1\n'.repeat(320).trimEnd()

  return (
    <div className="relative w-full h-[calc(100vh-72px)] min-h-[32rem] overflow-hidden rounded-none md:rounded-2xl">
      {/* Matrix-style background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.18),_rgba(2,6,23,0.92))]" />

      {/* subtle scanlines */}
      <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.06),rgba(255,255,255,0.06)_1px,transparent_2px,transparent_6px)]" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.75)_85%)]" />

      <div className="absolute inset-0 pointer-events-none opacity-70">
        <div className="matrix-rain absolute inset-0 flex gap-4 p-6 md:p-10">
          {Array.from({ length: columns }).map((_, idx) => (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={idx}
              className="matrix-col text-green-400/60 font-mono text-xs leading-4 whitespace-pre"
              style={{
                animationDelay: `${(idx % 11) * 0.28}s`,
                animationDuration: `${6.5 + (idx % 7) * 0.8}s`,
                opacity: 0.18 + ((idx % 7) * 0.1),
              }}
            >
              {columnText}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 h-full">{children}</div>

      <style>{`
        @keyframes matrixFall {
          0% { transform: translateY(-55%); }
          100% { transform: translateY(0%); }
        }
        .matrix-col {
          animation-name: matrixFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          filter: blur(0.1px);
          text-shadow:
            0 0 12px rgba(16,185,129,0.28),
            0 0 30px rgba(16,185,129,0.12);
        }
      `}</style>
    </div>
  )
}
