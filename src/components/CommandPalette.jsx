import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Terminal,
  Sun,
  Moon,
  FileText,
  Copy,
  Monitor,
  ArrowRight,
  Cpu,
  Briefcase,
  FolderGit2,
  Award,
  Mail,
  User,
  Sparkles,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  crtEnabled,
  onToggleCrt,
  onOpenTerminal,
  onOpenAtsModal,
  onOpenProject,
  onNotify,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'Go to About & System Profile',
        icon: User,
        run: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Go to Experience (TCS Systems Engineer & Milestone OS)',
        icon: Briefcase,
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Go to Technical Skills Matrix',
        icon: Cpu,
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Go to Projects & Interactive Demos',
        icon: FolderGit2,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-credentials',
        group: 'Navigation',
        label: 'Go to Education & Achievements',
        icon: Award,
        run: () => {
          document.getElementById('credentials')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Go to Contact & Direct Channels',
        icon: Mail,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'demo-musobot',
        group: 'Interactive Demos',
        label: 'Launch Muso Bot — AI Museum Ticket Booking Demo',
        icon: Sparkles,
        run: () => onOpenProject(resumeData.projects[0], 'demo'),
      },
      {
        id: 'demo-healthtracker',
        group: 'Interactive Demos',
        label: 'Launch Health Tracker — Live Checkup Analyzer',
        icon: Sparkles,
        run: () => onOpenProject(resumeData.projects[1], 'demo'),
      },
      {
        id: 'demo-facerec',
        group: 'Interactive Demos',
        label: 'Launch Face Detection & Recognition Pipeline Demo',
        icon: Sparkles,
        run: () => onOpenProject(resumeData.projects[2], 'demo'),
      },
      {
        id: 'act-theme',
        group: 'System Controls',
        label: `Switch to ${theme === 'dark' ? 'White / Daylight' : 'Dark / Midnight'} Mode`,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => onToggleTheme(),
      },
      {
        id: 'act-terminal',
        group: 'System Controls',
        label: 'Open Interactive Developer Terminal',
        icon: Terminal,
        run: () => onOpenTerminal(),
      },
      {
        id: 'act-ats',
        group: 'System Controls',
        label: 'Open Executive ATS Resume Preview & Print PDF',
        icon: FileText,
        run: () => onOpenAtsModal(),
      },
      {
        id: 'act-crt',
        group: 'System Controls',
        label: `Toggle CRT Scanlines (Currently ${crtEnabled ? 'ON' : 'OFF'})`,
        icon: Monitor,
        run: () => onToggleCrt(),
      },
      {
        id: 'act-copy-email',
        group: 'Quick Contact',
        label: `Copy Email (${resumeData.personal.email})`,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(resumeData.personal.email);
            onNotify('Email copied to clipboard');
          } catch {
            onNotify(resumeData.personal.email);
          }
        },
      },
      {
        id: 'act-copy-phone',
        group: 'Quick Contact',
        label: `Copy Phone (${resumeData.personal.phone})`,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(resumeData.personal.phone);
            onNotify('Phone number copied to clipboard');
          } catch {
            onNotify(resumeData.personal.phone);
          }
        },
      },
    ],
    [theme, crtEnabled, onToggleTheme, onToggleCrt, onOpenTerminal, onOpenAtsModal, onOpenProject, onNotify]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(
          (prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length)
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="pro-card w-full max-w-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project demo, or section..."
            className="w-full bg-transparent font-mono-code text-sm outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <kbd
            className="border px-1.5 py-0.5 font-mono-code text-[10px]"
            style={{
              borderColor: 'var(--border-main)',
              color: 'var(--text-faint)',
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p
              className="py-8 text-center font-mono-code text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              No commands match "{query}"
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-tcs-soft)' : 'transparent',
                    color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate text-sm font-medium">{item.label}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono-code text-[10px] opacity-75">
                    <span>{item.group}</span>
                    {active && <ArrowRight className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div
          className="flex items-center justify-between border-t px-4 py-2 font-mono-code text-[10px]"
          style={{
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-faint)',
          }}
        >
          <span>↑↓ Navigate • ↵ Execute</span>
          <span>HARI_DEV_OS // CMD_PALETTE</span>
        </div>
      </div>
    </div>
  );
}
