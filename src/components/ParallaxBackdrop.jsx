import React from 'react';
import { PixelSkyline } from './PixelArtAssets';

const STARS = [
  { x: 5, y: 10, s: 2, d: '0s' },
  { x: 13, y: 22, s: 3, d: '0.7s' },
  { x: 22, y: 13, s: 2, d: '1.3s' },
  { x: 33, y: 26, s: 2, d: '0.3s' },
  { x: 44, y: 11, s: 3, d: '1.8s' },
  { x: 55, y: 19, s: 2, d: '0.9s' },
  { x: 66, y: 9, s: 3, d: '2.1s' },
  { x: 77, y: 21, s: 2, d: '0.5s' },
  { x: 87, y: 14, s: 3, d: '1.5s' },
  { x: 94, y: 28, s: 2, d: '1.1s' },
  { x: 18, y: 38, s: 2, d: '2.0s' },
  { x: 61, y: 34, s: 2, d: '1.6s' },
];

/**
 * Dedicated Hero Parallax Stage (Firewatch-style layered depth).
 * All pixel-art sky, celestial body, clouds, and multi-layer city buildings live
 * clearly inside the Hero horizon — so as you scroll down, the solid resume canvas
 * glides smoothly OVER the skyline and buildings NEVER clash behind your content.
 */
export function HeroParallaxScene({ scrollY, mouseX, mouseY, theme }) {
  const isLight = theme === 'light';
  // Clamp hero parallax so transforms stay lightweight once scrolled past hero
  const y = Math.min(scrollY, 900);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden no-print">
      {/* Sky Backdrop Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 82% 16%, rgba(56, 189, 248, 0.25), transparent 46%), linear-gradient(180deg, #e0f2fe 0%, #f0f9ff 52%, #dbeafe 100%)'
            : 'radial-gradient(circle at 80% 18%, rgba(37, 99, 235, 0.28), transparent 46%), linear-gradient(180deg, #050811 0%, #0b1224 55%, #111c36 100%)',
        }}
      />

      {/* Subtle Pixel Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          transform: `translate3d(${mouseX * -5}px, ${y * 0.08}px, 0)`,
        }}
      />

      {/* LAYER 1: Stars & Moon (Dark) OR Sun (Light) — slowest depth */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translate3d(${mouseX * -10}px, ${y * 0.16}px, 0)`,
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
          <svg
            viewBox="0 0 28 28"
            shapeRendering="crispEdges"
            className="pixel-art absolute right-[8%] top-[8%] h-20 w-20 opacity-95 sm:h-24 sm:w-24"
          >
            <rect x="13" y="1" width="2" height="3" fill="#f59e0b" opacity="0.65" />
            <rect x="13" y="24" width="2" height="3" fill="#f59e0b" opacity="0.65" />
            <rect x="1" y="13" width="3" height="2" fill="#f59e0b" opacity="0.65" />
            <rect x="24" y="13" width="3" height="2" fill="#f59e0b" opacity="0.65" />
            <rect x="9" y="6" width="10" height="16" fill="#fde047" />
            <rect x="7" y="8" width="14" height="12" fill="#fde047" />
            <rect x="6" y="9" width="16" height="10" fill="#facc15" />
            <rect x="9" y="9" width="10" height="10" fill="#fef08a" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            shapeRendering="crispEdges"
            className="pixel-art absolute right-[8%] top-[8%] h-16 w-16 opacity-90 sm:h-20 sm:w-20"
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

      {/* LAYER 2: Drifting Pixel Clouds */}
      <div
        className={`absolute inset-x-0 top-[12%] ${isLight ? 'opacity-85' : 'opacity-25'}`}
        style={{
          transform: `translate3d(${mouseX * -16}px, ${y * 0.24}px, 0)`,
        }}
      >
        <div className="animate-cloud flex justify-around">
          <svg viewBox="0 0 40 16" shapeRendering="crispEdges" className="pixel-art h-10 w-32">
            <rect x="8" y="6" width="24" height="6" fill={isLight ? '#ffffff' : '#94a3b8'} />
            <rect x="12" y="3" width="14" height="4" fill={isLight ? '#ffffff' : '#cbd5e1'} />
            <rect x="4" y="9" width="32" height="4" fill={isLight ? '#cbd5e1' : '#64748b'} />
          </svg>
          <svg viewBox="0 0 40 16" shapeRendering="crispEdges" className="pixel-art mt-8 h-8 w-28">
            <rect x="8" y="6" width="24" height="6" fill={isLight ? '#ffffff' : '#94a3b8'} />
            <rect x="14" y="3" width="12" height="4" fill={isLight ? '#ffffff' : '#cbd5e1'} />
            <rect x="4" y="9" width="32" height="4" fill={isLight ? '#cbd5e1' : '#64748b'} />
          </svg>
        </div>
      </div>

      {/* Soft horizon twilight glow behind skyscrapers so building silhouettes pop clearly */}
      <div
        className="absolute inset-x-0 bottom-0 h-56"
        style={{
          background: isLight
            ? 'linear-gradient(to top, rgba(56, 189, 248, 0.25), transparent)'
            : 'linear-gradient(to top, rgba(56, 189, 248, 0.22), rgba(37, 99, 235, 0.08) 55%, transparent)',
        }}
      />

      {/* LAYER 3: Far Skyscrapers — crisp, visible, slower vertical parallax */}
      <div
        className="absolute -inset-x-10 bottom-0 h-48 sm:h-60"
        style={{
          transform: `translate3d(${mouseX * -14}px, ${y * 0.35}px, 0)`,
          opacity: isLight ? 0.88 : 0.92,
        }}
      >
        <PixelSkyline variant="far" theme={theme} />
      </div>

      {/* LAYER 4: Near Corporate Tech-Campus Buildings — crisp foreground parallax */}
      <div
        className="absolute -inset-x-14 bottom-0 h-36 sm:h-44"
        style={{
          transform: `translate3d(${mouseX * -26}px, ${y * 0.18}px, 0)`,
          opacity: 1,
        }}
      >
        <PixelSkyline variant="near" theme={theme} />
      </div>
    </div>
  );
}

/**
 * Clean, subtle CRT overlay (only when user enables CRT mode).
 */
export function CrtOverlay({ enabled, theme }) {
  if (!enabled) return null;
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-50 crt-overlay no-print ${
        theme === 'light' ? 'opacity-15' : 'opacity-35'
      }`}
    />
  );
}
