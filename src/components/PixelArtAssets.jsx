import React from 'react';

/**
 * Animated Pixel-Art Computer System Workstation (CRT Monitor, PC Tower,
 * Mechanical Keyboard, Mouse, Steaming TCS Coffee Mug).
 */
export function PixelWorkstation({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 84"
      shapeRendering="crispEdges"
      className={`pixel-art select-none ${className}`}
      role="img"
      aria-label="Animated pixel art computer system workstation"
    >
      {/* Desk surface */}
      <rect x="4" y="68" width="112" height="5" fill="#1e293b" />
      <rect x="4" y="68" width="112" height="1" fill="#38bdf8" opacity="0.55" />
      <rect x="8" y="73" width="6" height="10" fill="#0f172a" />
      <rect x="106" y="73" width="6" height="10" fill="#0f172a" />
      <rect x="14" y="73" width="92" height="3" fill="#0b1120" />

      {/* ===== PC TOWER (Left) ===== */}
      <rect x="10" y="26" width="22" height="42" fill="#1e293b" />
      <rect x="11" y="27" width="20" height="40" fill="#0f172a" />
      <rect x="10" y="26" width="22" height="1" fill="#475569" />
      <rect x="13" y="30" width="16" height="4" fill="#1e293b" />
      <rect x="13" y="36" width="16" height="4" fill="#1e293b" />
      <rect x="15" y="31" width="10" height="1" fill="#38bdf8" opacity="0.8" />
      {/* Power & HDD blinking LEDs */}
      <rect x="14" y="43" width="3" height="3" fill="#34d399" className="animate-blink-led" />
      <rect x="19" y="43" width="2" height="2" fill="#fbbf24" className="animate-blink-led" style={{ animationDelay: '0.4s' }} />
      <rect x="23" y="43" width="2" height="2" fill="#38bdf8" className="animate-blink-led" style={{ animationDelay: '0.8s' }} />
      {/* Fan Grille */}
      <rect x="13" y="50" width="16" height="13" fill="#172554" />
      <rect x="15" y="52" width="12" height="9" fill="#0ea5e9" opacity="0.25" />
      <rect x="14" y="52" width="14" height="1" fill="#0f172a" />
      <rect x="14" y="55" width="14" height="1" fill="#0f172a" />
      <rect x="14" y="58" width="14" height="1" fill="#0f172a" />
      <rect x="14" y="61" width="14" height="1" fill="#0f172a" />
      <rect x="30" y="29" width="1" height="36" fill="#38bdf8" opacity="0.85" />

      {/* ===== MAIN MONITOR (Center) ===== */}
      <rect x="36" y="10" width="54" height="40" fill="#38bdf8" opacity="0.1" />
      <rect x="38" y="12" width="50" height="36" fill="#334155" />
      <rect x="39" y="13" width="48" height="34" fill="#1e293b" />
      <rect x="41" y="15" width="44" height="28" fill="#07111f" />
      <rect x="41" y="15" width="44" height="3" fill="#0f2942" />
      <rect x="43" y="16" width="1" height="1" fill="#f43f5e" />
      <rect x="45" y="16" width="1" height="1" fill="#fbbf24" />
      <rect x="47" y="16" width="1" height="1" fill="#34d399" />
      <rect x="74" y="16" width="9" height="1" fill="#38bdf8" opacity="0.7" />

      {/* Code lines inside monitor */}
      <rect x="43" y="20" width="10" height="1.5" fill="#34d399" />
      <rect x="55" y="20" width="16" height="1.5" fill="#7dd3fc" />
      <rect x="45" y="23" width="14" height="1.5" fill="#f472b6" />
      <rect x="61" y="23" width="12" height="1.5" fill="#e2e8f0" opacity="0.8" />
      <rect x="45" y="26" width="8" height="1.5" fill="#fbbf24" />
      <rect x="55" y="26" width="20" height="1.5" fill="#38bdf8" />
      <rect x="43" y="29" width="18" height="1.5" fill="#34d399" />
      <rect x="63" y="29" width="9" height="1.5" fill="#94a3b8" />
      <rect x="45" y="32" width="12" height="1.5" fill="#38bdf8" />
      <rect x="59" y="32" width="15" height="1.5" fill="#c084fc" />

      {/* Terminal prompt + blinking cursor */}
      <rect x="43" y="37" width="4" height="2" fill="#34d399" />
      <rect x="49" y="37" width="14" height="2" fill="#e2e8f0" opacity="0.85" />
      <rect x="65" y="37" width="3" height="2" fill="#38bdf8" className="animate-cursor" />
      <rect x="83" y="45" width="2" height="1" fill="#34d399" className="animate-blink-led" />

      {/* Monitor Stand */}
      <rect x="58" y="48" width="10" height="7" fill="#334155" />
      <rect x="60" y="48" width="6" height="7" fill="#1e293b" />
      <rect x="50" y="55" width="26" height="3" fill="#475569" />
      <rect x="50" y="57" width="26" height="1" fill="#1e293b" />

      {/* Keyboard */}
      <rect x="41" y="61" width="38" height="6" fill="#334155" />
      <rect x="42" y="62" width="36" height="4" fill="#0f172a" />
      <rect x="43" y="62" width="3" height="1" fill="#64748b" />
      <rect x="47" y="62" width="3" height="1" fill="#64748b" />
      <rect x="51" y="62" width="3" height="1" fill="#64748b" />
      <rect x="55" y="62" width="3" height="1" fill="#64748b" />
      <rect x="59" y="62" width="3" height="1" fill="#64748b" />
      <rect x="63" y="62" width="3" height="1" fill="#64748b" />
      <rect x="67" y="62" width="3" height="1" fill="#64748b" />
      <rect x="71" y="62" width="6" height="1" fill="#38bdf8" />
      <rect x="44" y="64" width="5" height="1" fill="#64748b" />
      <rect x="50" y="64" width="14" height="1" fill="#94a3b8" />
      <rect x="65" y="64" width="5" height="1" fill="#64748b" />
      <rect x="71" y="64" width="5" height="1" fill="#34d399" />

      {/* Mouse */}
      <rect x="83" y="62" width="7" height="5" fill="#334155" />
      <rect x="84" y="63" width="5" height="3" fill="#1e293b" />
      <rect x="86" y="63" width="1" height="2" fill="#38bdf8" />

      {/* Coffee Mug with Steam */}
      <g className="animate-steam">
        <rect x="100" y="48" width="1" height="3" fill="#94a3b8" opacity="0.8" />
        <rect x="103" y="46" width="1" height="4" fill="#94a3b8" opacity="0.9" />
        <rect x="106" y="49" width="1" height="2" fill="#94a3b8" opacity="0.7" />
      </g>
      <rect x="98" y="57" width="10" height="11" fill="#f8fafc" />
      <rect x="99" y="58" width="8" height="9" fill="#e2e8f0" />
      <rect x="100" y="58" width="6" height="2" fill="#78350f" />
      <rect x="98" y="61" width="10" height="3" fill="#0076ce" />
      <rect x="108" y="59" width="3" height="1" fill="#cbd5e1" />
      <rect x="110" y="60" width="1" height="5" fill="#cbd5e1" />
      <rect x="108" y="65" width="3" height="1" fill="#cbd5e1" />
    </svg>
  );
}

/**
 * Animated Pixel-Art Enterprise Server Rack.
 */
export function PixelServerRack({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 96"
      shapeRendering="crispEdges"
      className={`pixel-art select-none ${className}`}
      role="img"
      aria-label="Animated pixel art enterprise server rack"
    >
      <rect x="8" y="4" width="48" height="88" fill="#1e293b" />
      <rect x="10" y="6" width="44" height="84" fill="#090d18" />
      <rect x="8" y="4" width="48" height="2" fill="#475569" />
      <rect x="12" y="92" width="6" height="3" fill="#334155" />
      <rect x="46" y="92" width="6" height="3" fill="#334155" />

      {[10, 25, 40, 55, 70].map((y, idx) => (
        <g key={y}>
          <rect x="13" y={y} width="38" height="12" fill="#162033" />
          <rect x="13" y={y} width="38" height="1" fill="#2d4063" />
          <rect x="16" y={y + 3} width="14" height="2" fill="#0f172a" />
          <rect x="16" y={y + 7} width="14" height="2" fill="#0f172a" />
          <rect
            x="35"
            y={y + 4}
            width="2"
            height="2"
            fill="#34d399"
            className="animate-blink-led"
            style={{ animationDelay: `${idx * 0.25}s` }}
          />
          <rect
            x="39"
            y={y + 4}
            width="2"
            height="2"
            fill={idx % 2 === 0 ? '#38bdf8' : '#fbbf24'}
            className="animate-blink-led"
            style={{ animationDelay: `${idx * 0.4 + 0.2}s` }}
          />
          <rect x="43" y={y + 4} width="2" height="2" fill="#38bdf8" opacity="0.7" />
          <rect x="35" y={y + 8} width="12" height="1" fill="#1e3a5f" />
          <rect x="35" y={y + 8} width={4 + ((idx * 3) % 8)} height="1" fill="#38bdf8" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Pixel-Art Developer Character Avatar.
 */
export function PixelDevAvatar({ className = '' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      className={`pixel-art select-none ${className}`}
      role="img"
      aria-label="Pixel art developer avatar for Hari Lalchandani"
    >
      <rect width="32" height="32" fill="#0f172a" />
      <rect x="1" y="1" width="30" height="30" fill="#131e36" />
      <rect x="9" y="4" width="14" height="2" fill="#38bdf8" />
      <rect x="7" y="6" width="2" height="8" fill="#38bdf8" />
      <rect x="23" y="6" width="2" height="8" fill="#38bdf8" />
      <rect x="6" y="10" width="3" height="5" fill="#0284c7" />
      <rect x="23" y="10" width="3" height="5" fill="#0284c7" />
      <rect x="10" y="6" width="12" height="4" fill="#1e293b" />
      <rect x="9" y="8" width="2" height="4" fill="#1e293b" />
      <rect x="21" y="8" width="2" height="4" fill="#1e293b" />
      <rect x="10" y="10" width="12" height="9" fill="#f1c27d" />
      <rect x="11" y="12" width="4" height="3" fill="#0f172a" />
      <rect x="17" y="12" width="4" height="3" fill="#0f172a" />
      <rect x="15" y="13" width="2" height="1" fill="#0f172a" />
      <rect x="12" y="13" width="2" height="1" fill="#38bdf8" />
      <rect x="18" y="13" width="2" height="1" fill="#38bdf8" />
      <rect x="14" y="17" width="4" height="1" fill="#8d5524" />
      <rect x="7" y="20" width="18" height="11" fill="#1e3a8a" />
      <rect x="10" y="20" width="12" height="11" fill="#0076ce" />
      <rect x="13" y="20" width="6" height="3" fill="#f1c27d" />
      <rect x="19" y="24" width="3" height="2" fill="#34d399" />
    </svg>
  );
}

/**
 * Realistic, proportional, theme-aware Pixel-Art City & Tech Campus Skyline.
 * Uses preserveAspectRatio="xMidYMax slice" so buildings & windows never stretch
 * or distort across screen widths, with a solid grounded base skirt.
 */
export function PixelSkyline({ variant = 'far', theme = 'dark', className = '' }) {
  const isLight = theme === 'light';
  const isFar = variant === 'far';

  const bodyPrimary = isLight
    ? isFar
      ? '#cbd5e1'
      : '#94a3b8'
    : isFar
      ? '#0d1526'
      : '#111c33';

  const bodySecondary = isLight
    ? isFar
      ? '#dbe4ee'
      : '#a8b8cc'
    : isFar
      ? '#131f38'
      : '#182745';

  const roofTrim = isLight
    ? isFar
      ? '#94a3b8'
      : '#64748b'
    : isFar
      ? '#1e2f52'
      : '#263b63';

  const winLit = isLight
    ? isFar
      ? '#f8fafc'
      : '#e0f2fe'
    : isFar
      ? '#38bdf8'
      : '#fbbf24';

  const winCool = isLight
    ? '#bae6fd'
    : isFar
      ? '#60a5fa'
      : '#38bdf8';

  const winDim = isLight
    ? '#e2e8f0'
    : '#1e293b';

  if (isFar) {
    // Far layer: tall distant metropolitan skyscrapers & spires
    const farBuildings = [
      { x: 0, y: 68, w: 44, h: 92, step: true },
      { x: 42, y: 42, w: 36, h: 118, spire: true },
      { x: 76, y: 58, w: 50, h: 102, step: false },
      { x: 124, y: 30, w: 42, h: 130, spire: true },
      { x: 164, y: 74, w: 38, h: 86, step: false },
      { x: 200, y: 46, w: 54, h: 114, step: true },
      { x: 252, y: 24, w: 40, h: 136, spire: true },
      { x: 290, y: 62, w: 48, h: 98, step: false },
      { x: 336, y: 38, w: 44, h: 122, step: true },
      { x: 378, y: 54, w: 52, h: 106, step: false },
      { x: 428, y: 28, w: 38, h: 132, spire: true },
      { x: 464, y: 64, w: 46, h: 96, step: false },
      { x: 508, y: 40, w: 48, h: 120, step: true },
      { x: 554, y: 52, w: 44, h: 108, spire: true },
      { x: 596, y: 66, w: 44, h: 94, step: false },
    ];

    return (
      <svg
        viewBox="0 0 640 160"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
        className={`pixel-art w-full h-full ${className}`}
        aria-hidden="true"
      >
        {farBuildings.map((b, idx) => {
          const cols = Math.floor((b.w - 10) / 7);
          const rows = Math.floor((b.h - 36) / 8);
          return (
            <g key={b.x}>
              {/* Rooftop spire */}
              {b.spire && (
                <>
                  <rect x={b.x + Math.floor(b.w / 2) - 4} y={b.y - 6} width="8" height="6" fill={roofTrim} />
                  <rect x={b.x + Math.floor(b.w / 2) - 1} y={b.y - 18} width="2" height="12" fill={roofTrim} />
                  <rect
                    x={b.x + Math.floor(b.w / 2) - 1}
                    y={b.y - 20}
                    width="2"
                    height="2"
                    fill={idx % 2 === 0 ? '#f43f5e' : '#34d399'}
                    className="animate-blink-led"
                    style={{ animationDelay: `${idx * 0.35}s` }}
                  />
                </>
              )}
              {/* Stepped architectural crown */}
              {b.step && (
                <rect x={b.x + 6} y={b.y - 8} width={b.w - 12} height="8" fill={bodySecondary} />
              )}
              {/* Main skyscraper body */}
              <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={idx % 2 === 0 ? bodyPrimary : bodySecondary} />
              {/* Side shadow edge for 3D depth */}
              <rect x={b.x + b.w - 4} y={b.y} width="4" height={b.h} fill={roofTrim} opacity="0.45" />
              {/* Roof parapet line */}
              <rect x={b.x} y={b.y} width={b.w} height="2" fill={roofTrim} />
              {/* Proportional pixel window grid */}
              {Array.from({ length: Math.min(rows, 9) }).map((_, r) =>
                Array.from({ length: Math.min(cols, 5) }).map((__, c) => {
                  const seed = (idx * 13 + r * 7 + c * 5) % 11;
                  if (seed < 4) return null;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={b.x + 5 + c * 7}
                      y={b.y + 7 + r * 8}
                      width="3"
                      height="4"
                      fill={seed > 8 ? winLit : seed > 6 ? winCool : winDim}
                      opacity={isLight ? 0.75 : seed > 6 ? 0.5 : 0.35}
                    />
                  );
                })
              )}
            </g>
          );
        })}
        {/* Solid grounded horizon skirt */}
        <rect x="0" y="138" width="640" height="22" fill={bodyPrimary} />
      </svg>
    );
  }

  // Near layer: detailed modern IT campus & corporate glass towers
  const nearBuildings = [
    { x: 0, y: 78, w: 58, h: 82, style: 'glass' },
    { x: 64, y: 60, w: 54, h: 100, style: 'tower' },
    { x: 124, y: 86, w: 66, h: 74, style: 'campus' },
    { x: 196, y: 52, w: 56, h: 108, style: 'tower' },
    { x: 258, y: 76, w: 64, h: 84, style: 'glass' },
    { x: 328, y: 64, w: 52, h: 96, style: 'tower' },
    { x: 386, y: 84, w: 68, h: 76, style: 'campus' },
    { x: 460, y: 56, w: 58, h: 104, style: 'glass' },
    { x: 524, y: 74, w: 56, h: 86, style: 'tower' },
    { x: 584, y: 82, w: 56, h: 78, style: 'glass' },
  ];

  return (
    <svg
      viewBox="0 0 640 160"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      className={`pixel-art w-full h-full ${className}`}
      aria-hidden="true"
    >
      {nearBuildings.map((b, idx) => {
        const floors = Math.floor((b.h - 26) / 10);
        return (
          <g key={b.x}>
            {/* Rooftop HVAC / mechanical penthouse */}
            <rect x={b.x + 8} y={b.y - 5} width="14" height="5" fill={roofTrim} />
            {b.style === 'tower' && (
              <rect x={b.x + b.w - 16} y={b.y - 9} width="6" height="9" fill={roofTrim} />
            )}

            {/* Main building facade */}
            <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={bodyPrimary} />
            {/* Side depth bevel */}
            <rect x={b.x + b.w - 6} y={b.y} width="6" height={b.h} fill={roofTrim} opacity="0.5" />
            {/* Top cornice highlight */}
            <rect x={b.x} y={b.y} width={b.w} height="2" fill={winCool} opacity={isLight ? 0.65 : 0.35} />

            {/* Floor-by-floor architectural windows */}
            {b.style === 'glass'
              ? Array.from({ length: Math.min(floors, 7) }).map((_, f) => (
                  <g key={f}>
                    {/* Continuous horizontal glass curtain-wall band */}
                    <rect
                      x={b.x + 5}
                      y={b.y + 7 + f * 10}
                      width={b.w - 15}
                      height="4"
                      fill={winDim}
                      opacity={isLight ? 0.85 : 0.7}
                    />
                    {/* Lit office segments inside the glass band */}
                    {((idx + f) % 3 !== 0) && (
                      <rect
                        x={b.x + 7 + ((f * 9) % 14)}
                        y={b.y + 7 + f * 10}
                        width="12"
                        height="4"
                        fill={(idx + f) % 2 === 0 ? winCool : winLit}
                        opacity={isLight ? 0.85 : 0.65}
                      />
                    )}
                  </g>
                ))
              : Array.from({ length: Math.min(floors, 8) }).map((_, f) =>
                  Array.from({ length: Math.floor((b.w - 14) / 9) }).map((__, c) => {
                    const seed = (idx * 11 + f * 5 + c * 3) % 7;
                    return (
                      <rect
                        key={`${f}-${c}`}
                        x={b.x + 6 + c * 9}
                        y={b.y + 7 + f * 10}
                        width="5"
                        height="5"
                        fill={seed === 0 ? winLit : seed < 3 ? winCool : winDim}
                        opacity={isLight ? 0.82 : seed < 3 ? 0.65 : 0.45}
                      />
                    );
                  })
                )}

            {/* Illuminated ground-floor lobby */}
            <rect x={b.x + 6} y="138" width={b.w - 16} height="8" fill={winCool} opacity={isLight ? 0.45 : 0.22} />
          </g>
        );
      })}

      {/* Solid grounded street / horizon base */}
      <rect x="0" y="146" width="640" height="14" fill={isLight ? '#64748b' : '#070b14'} />
      <rect x="0" y="146" width="640" height="1" fill={winCool} opacity="0.3" />
    </svg>
  );
}

/**
 * Circuit Board Divider between sections.
 */
export function PixelCircuitDivider() {
  return (
    <div className="relative my-14 flex items-center justify-center overflow-hidden no-print" aria-hidden="true">
      <div
        className="h-[2px] w-full"
        style={{
          background:
            'linear-gradient(to right, transparent, var(--border-main), var(--accent-primary), var(--border-main), transparent)',
          opacity: 0.6,
        }}
      />
      <div
        className="absolute flex items-center gap-2 px-4"
        style={{ backgroundColor: 'var(--bg-page)' }}
      >
        <span className="h-2 w-2 bg-[#0076ce]" />
        <span className="h-2 w-2 bg-[#10b981]" />
        <span className="h-2 w-2 bg-[#f59e0b]" />
      </div>
      <div className="pointer-events-none absolute top-0 left-0 h-[2px] w-20 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent animate-packet" />
    </div>
  );
}
