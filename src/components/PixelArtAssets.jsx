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
 * Theme-aware Pixel-Art Tech City & Data Center Skyline.
 */
export function PixelSkyline({ variant = 'far', theme = 'dark', className = '' }) {
  const isLight = theme === 'light';
  const fillMain = isLight
    ? variant === 'far'
      ? '#cbd5e1'
      : '#94a3b8'
    : variant === 'far'
      ? '#0f172a'
      : '#131d35';

  const windowColor = isLight
    ? variant === 'far'
      ? '#ffffff'
      : '#e0f2fe'
    : variant === 'far'
      ? '#38bdf8'
      : '#fbbf24';

  const windowAlt = isLight ? '#bae6fd' : variant === 'far' ? '#818cf8' : '#38bdf8';

  return (
    <svg
      viewBox="0 0 320 72"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={`pixel-art w-full h-full ${className}`}
      aria-hidden="true"
    >
      <rect x="0" y="38" width="26" height="34" fill={fillMain} />
      <rect x="24" y="22" width="22" height="50" fill={fillMain} />
      <rect x="33" y="14" width="2" height="8" fill={fillMain} />
      <rect x="33" y="13" width="2" height="2" fill="#f43f5e" className="animate-blink-led" />

      <rect x="52" y="32" width="34" height="40" fill={fillMain} />
      <rect x="90" y="18" width="28" height="54" fill={fillMain} />
      <rect x="122" y="40" width="24" height="32" fill={fillMain} />
      <rect x="150" y="26" width="38" height="46" fill={fillMain} />
      <rect x="167" y="16" width="2" height="10" fill={fillMain} />
      <rect x="167" y="15" width="2" height="2" fill="#10b981" className="animate-blink-led" />

      <rect x="194" y="34" width="26" height="38" fill={fillMain} />
      <rect x="224" y="16" width="32" height="56" fill={fillMain} />
      <rect x="260" y="30" width="28" height="42" fill={fillMain} />
      <rect x="292" y="24" width="28" height="48" fill={fillMain} />

      {[
        [28, 26], [34, 26], [40, 26], [28, 34], [40, 34],
        [58, 38], [66, 38], [74, 38], [58, 46], [74, 46],
        [96, 24], [104, 24], [110, 24], [96, 32], [104, 40], [110, 48],
        [156, 32], [164, 32], [176, 32], [156, 40], [170, 40], [180, 48],
        [230, 22], [238, 22], [246, 22], [230, 30], [246, 38], [238, 46],
        [266, 36], [276, 36], [298, 30], [306, 30], [298, 40],
      ].map(([x, y], i) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="3"
          height="3"
          fill={i % 3 === 0 ? windowColor : windowAlt}
          opacity={isLight ? 0.85 : i % 2 === 0 ? 0.65 : 0.35}
        />
      ))}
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
