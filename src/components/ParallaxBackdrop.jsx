import React from 'react';
import { PixelSkyline } from './PixelArtAssets';

const STARS = [
  { x: 6, y: 8, s: 2, d: '0s' },
  { x: 14, y: 18, s: 3, d: '0.7s' },
  { x: 23, y: 11, s: 2, d: '1.3s' },
  { x: 34, y: 24, s: 2, d: '0.3s' },
  { x: 45, y: 9, s: 3, d: '1.8s' },
  { x: 56, y: 17, s: 2, d: '0.9s' },
  { x: 67, y: 7, s: 3, d: '2.1s' },
  { x: 78, y: 19, s: 2, d: '0.5s' },
  { x: 88, y: 12, s: 3, d: '1.5s' },
  { x: 94, y: 26, s: 2, d: '1.1s' },
  { x: 11, y: 38, s: 2, d: '2.0s' },
  { x: 29, y: 44, s: 2, d: '0.4s' },
  { x: 62, y: 36, s: 2, d: '1.6s' },
  { x: 83, y: 41, s: 3, d: '0.8s' },
  { x: 49, y: 31, s: 2, d: '2.4s' },
];

/**
 * Dual-mode multi-layer pixel-art parallax world.
 * Adapts sky, celestial body, clouds, grid, and skyline seamlessly between
 * Dark Mode (Midnight DevOS) and White/Light Mode (Daylight Studio).
 */
export function ParallaxBackdrop({ scrollY, mouseX, mouseY, crtEnabled, theme }) {
  const isLight = theme === 'light';

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden no-print">
      {/* Sky gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 82% 14%, rgba(56, 189, 248, 0.22), transparent 44%), radial-gradient(circle at 12% 70%, rgba(16, 185, 129, 0.1), transparent 45%), linear-gradient(180deg, #f0f9ff 0%, #f8fafc 48%, #e2e8f0 100%)'
            : 'radial-gradient(circle at 78% 16%, rgba(37, 99, 235, 0.24), transparent 46%), radial-gradient(circle at 16% 74%, rgba(16, 185, 129, 0.12), transparent 45%), linear-gradient(180deg, #060913 0%, #0b1120 48%, #0f172a 100%)',
        }}
      />

      {/* LAYER 0: Subtle architectural/circuit pixel grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          transform: `translate3d(${mouseX * -6}px, ${-(scrollY * 0.05) + mouseY * -6}px, 0)`,
        }}
      />

      {/* LAYER 1: Stars & Moon (Dark) OR Pixel Sun & Birds (Light) */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translate3d(${mouseX * -12}px, ${-(scrollY * 0.11) + mouseY * -10}px, 0)`,
        }}
      >
        {!isLight &&
          STARS.map((star, idx) => (
            <div
              key={idx}
              className="absolute bg-[#bae6fd] animate-twinkle"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.s * 2}px`,
                height: `${star.s * 2}px`,
                animationDelay: star.d,
              }}
            />
          ))}

        {isLight ? (
          /* Pixel Daylight Sun */
          <svg
            viewBox="0 0 28 28"
            shapeRendering="crispEdges"
            className="pixel-art absolute right-[9%] top-[10%] h-20 w-20 opacity-90 sm:h-24 sm:w-24"
          >
            <rect x="13" y="1" width="2" height="3" fill="#f59e0b" opacity="0.6" />
            <rect x="13" y="24" width="2" height="3" fill="#f59e0b" opacity="0.6" />
            <rect x="1" y="13" width="3" height="2" fill="#f59e0b" opacity="0.6" />
            <rect x="24" y="13" width="3" height="2" fill="#f59e0b" opacity="0.6" />
            <rect x="9" y="6" width="10" height="16" fill="#fde047" />
            <rect x="7" y="8" width="14" height="12" fill="#fde047" />
            <rect x="6" y="9" width="16" height="10" fill="#facc15" />
            <rect x="9" y="9" width="10" height="10" fill="#fef08a" />
          </svg>
        ) : (
          /* Pixel Midnight Moon */
          <svg
            viewBox="0 0 24 24"
            shapeRendering="crispEdges"
            className="pixel-art absolute right-[9%] top-[10%] h-16 w-16 opacity-80 sm:h-20 sm:w-20"
          >
            <rect x="7" y="3" width="10" height="18" fill="#fef08a" />
            <rect x="5" y="5" width="14" height="14" fill="#fef08a" />
            <rect x="3" y="7" width="18" height="10" fill="#fef08a" />
            <rect x="8" y="8" width="3" height="3" fill="#eab308" opacity="0.55" />
            <rect x="14" y="13" width="4" height="3" fill="#eab308" opacity="0.45" />
            <rect x="9" y="15" width="2" height="2" fill="#eab308" opacity="0.4" />
          </svg>
        )}
      </div>

      {/* LAYER 2: Drifting pixel clouds */}
      <div
        className={`absolute inset-x-0 top-[14%] ${isLight ? 'opacity-80' : 'opacity-25'}`}
        style={{
          transform: `translate3d(${mouseX * -18}px, ${-(scrollY * 0.16)}px, 0)`,
        }}
      >
        <div className="animate-cloud flex justify-around">
          <svg viewBox="0 0 40 16" shapeRendering="crispEdges" className="pixel-art h-11 w-32">
            <rect x="8" y="6" width="24" height="6" fill={isLight ? '#ffffff' : '#94a3b8'} />
            <rect x="12" y="3" width="14" height="4" fill={isLight ? '#ffffff' : '#cbd5e1'} />
            <rect x="4" y="9" width="32" height="4" fill={isLight ? '#e2e8f0' : '#64748b'} />
          </svg>
          <svg viewBox="0 0 40 16" shapeRendering="crispEdges" className="pixel-art mt-10 h-9 w-28">
            <rect x="8" y="6" width="24" height="6" fill={isLight ? '#ffffff' : '#94a3b8'} />
            <rect x="14" y="3" width="12" height="4" fill={isLight ? '#ffffff' : '#cbd5e1'} />
            <rect x="4" y="9" width="32" height="4" fill={isLight ? '#e2e8f0' : '#64748b'} />
          </svg>
        </div>
      </div>

      {/* LAYER 3: Far Metropolitan Skyscrapers — grounded at bottom, smooth horizontal parallax */}
      <div
        className={`absolute -inset-x-24 bottom-0 h-44 sm:h-56 ${isLight ? 'opacity-35' : 'opacity-40'}`}
        style={{
          transform: `translate3d(${mouseX * -12 - Math.min(60, scrollY * 0.018)}px, 0, 0)`,
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 65%, transparent 100%)',
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 65%, transparent 100%)',
        }}
      >
        <PixelSkyline variant="far" theme={theme} />
      </div>

      {/* LAYER 4: Near Corporate Tech-Campus Skyline — firmly planted at bottom edge */}
      <div
        className={`absolute -inset-x-32 bottom-0 h-32 sm:h-40 ${isLight ? 'opacity-45' : 'opacity-55'}`}
        style={{
          transform: `translate3d(${mouseX * -24 - Math.min(110, scrollY * 0.035)}px, 0, 0)`,
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 70%, transparent 100%)',
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 70%, transparent 100%)',
        }}
      >
        <PixelSkyline variant="near" theme={theme} />
      </div>

      {/* Optional CRT Scanlines Overlay */}
      {crtEnabled && (
        <div
          className={`crt-overlay absolute inset-0 ${isLight ? 'opacity-20' : 'opacity-45'}`}
        />
      )}
    </div>
  );
}
