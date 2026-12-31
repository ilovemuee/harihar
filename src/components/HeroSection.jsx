import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  Terminal,
  FileText,
  MapPin,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { PixelWorkstation } from './PixelArtAssets';
import { HeroParallaxScene } from './ParallaxBackdrop';

export function HeroSection({
  scrollY,
  mouseX,
  mouseY,
  theme,
  onOpenTerminal,
  onOpenAtsModal,
  onOpenMusoDemo,
}) {
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= resumeData.terminalBootLines.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 360);
    return () => clearInterval(interval);
  }, []);

  const { personal, heroMetrics } = resumeData;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2"
      style={{ borderColor: 'var(--border-main)' }}
    >
      {/* Dedicated multi-layer parallax pixel skyline stage */}
      <HeroParallaxScene
        scrollY={scrollY}
        mouseX={mouseX}
        mouseY={mouseY}
        theme={theme}
      />

      {/* Foreground Hero Content with generous bottom clearance so the city skyline shines clearly below */}
      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-4 pt-12 pb-44 sm:px-6 sm:pb-52 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left Column */}
        <div
          className="space-y-6 lg:col-span-7"
          style={{
            transform: `translate3d(0, ${Math.min(55, scrollY * 0.07)}px, 0)`,
          }}
        >
          {/* Role & Status Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-2 border-2 px-3 py-1 font-pixel-ui text-xs font-bold"
              style={{
                borderColor: 'var(--accent-tcs)',
                backgroundColor: 'var(--accent-tcs-soft)',
                color: 'var(--accent-primary)',
              }}
            >
              <Briefcase className="h-3.5 w-3.5" />
              {personal.role} @ {personal.companyShort}
            </span>
            <span
              className="inline-flex items-center gap-2 border-2 px-3 py-1 font-mono-code text-xs"
              style={{
                borderColor: 'var(--accent-emerald)',
                backgroundColor: 'var(--accent-emerald-soft)',
                color: 'var(--accent-emerald)',
              }}
            >
              <span className="h-2 w-2 bg-current animate-blink-led" />
              {personal.location}
            </span>
          </div>

          {/* Executive Display Heading + Pixel Accent */}
          <div>
            <p
              className="font-mono-code text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              SYSTEM_ENGINEER // PORTFOLIO_v3.0
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {personal.name}
            </h1>
            <h2
              className="mt-2.5 font-display text-lg font-semibold sm:text-2xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {personal.role} at{' '}
              <span style={{ color: 'var(--accent-primary)' }}>
                {personal.company}
              </span>
            </h2>
          </div>

          <p
            className="max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            {personal.headline}
          </p>

          {/* Animated Boot Terminal (always crisp dark console contrast) */}
          <div className="overflow-hidden border-2 border-[#253654] bg-[#080d18] p-4 font-mono-code text-xs text-[#cbd5e1] shadow-xl sm:text-[13px]">
            <div className="mb-2.5 flex items-center justify-between border-b border-[#1e2d4a] pb-2 text-[11px] text-[#64748b]">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 bg-[#f43f5e]" />
                <span className="inline-block h-2.5 w-2.5 bg-[#fbbf24]" />
                <span className="inline-block h-2.5 w-2.5 bg-[#34d399]" />
                <span className="ml-2 text-[#94a3b8]">hari_dev_os.sh — bash</span>
              </span>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="text-[#38bdf8] hover:underline no-print"
              >
                Open Interactive Shell ↗
              </button>
            </div>
            <div className="space-y-1.5">
              {resumeData.terminalBootLines.slice(0, visibleLines).map((line, i) => (
                <p
                  key={i}
                  className={
                    i === resumeData.terminalBootLines.length - 1
                      ? 'text-[#34d399]'
                      : 'text-[#e2e8f0]'
                  }
                >
                  {line}
                  {i === visibleLines - 1 && (
                    <span className="ml-1 inline-block h-3.5 w-2 bg-[#38bdf8] align-middle animate-cursor" />
                  )}
                </p>
              ))}
            </div>
          </div>

          {/* Primary & Pro Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
            <a
              href="#projects"
              className="pixel-btn-primary inline-flex items-center gap-2 px-5 py-3 font-pixel-ui text-xs font-bold"
            >
              EXPLORE PROJECTS
              <ArrowDown className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenMusoDemo}
              className="pixel-btn-secondary inline-flex items-center gap-2 px-4 py-3 font-pixel-ui text-xs"
            >
              <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-amber)' }} />
              TRY MUSO BOT DEMO
            </button>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="pixel-btn-secondary inline-flex items-center gap-2 px-4 py-3 font-pixel-ui text-xs"
            >
              <Terminal className="h-4 w-4" />
              SHELL
            </button>
            <button
              type="button"
              onClick={onOpenAtsModal}
              className="pixel-btn-secondary inline-flex items-center gap-2 px-4 py-3 font-pixel-ui text-xs"
            >
              <FileText className="h-4 w-4" />
              ATS RESUME
            </button>
          </div>
        </div>

        {/* Right Column: Parallax Animated Pixel Workstation Card */}
        <div
          className="relative flex flex-col items-center lg:col-span-5"
          style={{
            transform: `translate3d(${mouseX * 14}px, ${mouseY * 10 - scrollY * 0.05}px, 0)`,
          }}
        >
          <div className="pro-card relative w-full max-w-md p-5">
            <div
              className="mb-3 flex items-center justify-between font-mono-code text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                WORKSTATION // TCS_NODE_01
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" style={{ color: 'var(--accent-rose)' }} />
                Bhopal, IN
              </span>
            </div>

            <div className="animate-float-pixel py-2">
              <PixelWorkstation className="mx-auto w-full max-w-[340px] drop-shadow-[0_14px_26px_rgba(0,118,206,0.2)]" />
            </div>

            {/* 4 Key Executive Metrics */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {heroMetrics.map((m) => (
                <div key={m.label} className="pro-subtle px-3 py-2.5">
                  <div
                    className="font-mono-code text-[10px]"
                    style={{ color: 'var(--text-faint)' }}
                  >
                    {m.label}
                  </div>
                  <div className="mt-0.5 font-display text-xs font-bold sm:text-sm">
                    {m.value}
                  </div>
                  <div
                    className="font-mono-code text-[10px]"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {m.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
