import React, { useState } from 'react';
import {
  Monitor,
  FileText,
  Menu,
  X,
  Terminal,
  Sun,
  Moon,
  Search,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';
import hariPhoto from '../assets/hari-photo.jpg';

const NAV_LINKS = [
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'credentials', label: 'EDUCATION', href: '#credentials' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export function Navbar({
  scrollProgress,
  activeSection,
  theme,
  onToggleTheme,
  crtEnabled,
  onToggleCrt,
  onOpenPalette,
  onOpenTerminal,
  onOpenAtsModal,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b-2 backdrop-blur-md no-print transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-nav)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Top pixel scroll progress bar */}
      <div className="h-1 w-full" style={{ backgroundColor: 'var(--border-subtle)' }}>
        <div
          className="h-full bg-gradient-to-r from-[#0076ce] via-[#38bdf8] to-[#10b981] transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 overflow-hidden border-2 transition-colors"
            style={{
              borderColor: 'var(--border-accent)',
              backgroundColor: 'var(--accent-tcs-soft)',
            }}
          >
            <img
              src={hariPhoto}
              alt={resumeData.personal.name}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight">
              {resumeData.personal.name}
            </span>
            <span
              className="mt-1 flex items-center gap-1.5 font-mono-code text-[10px]"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="inline-block h-1.5 w-1.5 bg-[#10b981] animate-blink-led" />
              SYSTEMS ENGINEER @ TCS
            </span>
          </div>
        </a>

        {/* Desktop Nav with Scroll-Spy */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className="px-2.5 py-1.5 font-pixel-ui text-[11px] tracking-wider transition-colors"
                style={{
                  color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
                  backgroundColor: isActive ? 'var(--accent-tcs-soft)' : 'transparent',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Pro Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            title="Command Palette (Ctrl+K)"
            className="pixel-btn-secondary hidden items-center gap-1.5 px-2.5 py-1.5 font-mono-code text-[11px] md:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="border px-1 text-[9px] opacity-75" style={{ borderColor: 'var(--border-main)' }}>
              Ctrl K
            </kbd>
          </button>

          {/* Interactive Terminal Trigger */}
          <button
            type="button"
            onClick={onOpenTerminal}
            title="Open Interactive Terminal"
            className="pixel-btn-secondary hidden h-9 w-9 items-center justify-center sm:inline-flex"
            aria-label="Open interactive terminal"
          >
            <Terminal className="h-4 w-4" />
          </button>

          {/* Dark / White Mode Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'dark' ? 'White / Daylight' : 'Dark / Midnight'} mode`}
            className="pixel-btn-secondary inline-flex items-center gap-1.5 px-2.5 py-1.5 font-pixel-ui text-[11px]"
            aria-label="Toggle dark and white mode"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#fbbf24]" />
                <span className="hidden sm:inline">WHITE</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#0066cc]" />
                <span className="hidden sm:inline">DARK</span>
              </>
            )}
          </button>

          {/* CRT Toggle */}
          <button
            type="button"
            onClick={onToggleCrt}
            title="Toggle retro CRT scanlines"
            className="pixel-btn-secondary hidden h-9 w-9 items-center justify-center xl:inline-flex"
            style={
              crtEnabled
                ? {
                    borderColor: 'var(--accent-emerald)',
                    color: 'var(--accent-emerald)',
                  }
                : undefined
            }
            aria-label="Toggle CRT scanlines"
          >
            <Monitor className="h-4 w-4" />
          </button>

          {/* ATS Resume Button */}
          <button
            type="button"
            onClick={onOpenAtsModal}
            className="pixel-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-pixel-ui text-[11px] font-bold"
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">ATS CV</span>
            <span className="sm:hidden">CV</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="pixel-btn-secondary inline-flex h-9 w-9 items-center justify-center lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-3 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-surface-solid)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 font-pixel-ui text-xs"
                style={{
                  color:
                    activeSection === item.id
                      ? 'var(--accent-primary)'
                      : 'var(--text-secondary)',
                }}
              >
                &gt; {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-wrap gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="pixel-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-code text-xs"
              >
                <Search className="h-3.5 w-3.5" /> Command Palette
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTerminal();
                }}
                className="pixel-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-code text-xs"
              >
                <Terminal className="h-3.5 w-3.5" /> Shell
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleCrt();
                  setMobileOpen(false);
                }}
                className="pixel-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-code text-xs"
              >
                <Monitor className="h-3.5 w-3.5" /> CRT {crtEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
