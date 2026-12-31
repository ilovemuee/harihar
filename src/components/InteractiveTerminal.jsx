import React, { useEffect, useRef, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'tcs',
  'projects',
  'skills',
  'education',
  'contact',
  'theme light',
  'theme dark',
];

export function InteractiveTerminal({
  isOpen,
  onClose,
  onSetTheme,
  onOpenProject,
  onOpenAtsModal,
}) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'HARI_DEV_OS Interactive Shell v3.0 — Type "help" or click a command below.',
    },
  ]);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const execute = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    const next = [...history, { type: 'cmd', text: `hari@tcs-sys:~$ ${cmd}` }];

    if (lower === 'clear') {
      setHistory([{ type: 'system', text: 'Console cleared. Type "help" for commands.' }]);
      return;
    }

    if (lower === 'help') {
      next.push({
        type: 'out',
        text: [
          'Available commands:',
          '  whoami        — Profile summary & current role',
          '  tcs           — Current TCS Systems Engineer details',
          '  projects      — List flagship projects (Muso Bot, Health Tracker, Face Rec)',
          '  musobot       — Open Muso Bot AI Ticket Booking interactive demo',
          '  healthtracker — Open Health Tracker checkup analyzer demo',
          '  facerec       — Open Face Detection & Recognition pipeline demo',
          '  skills        — Technical stack & certifications',
          '  education     — B.Tech (LNCT), Diploma (LPU), CBSE',
          '  contact       — Email, phone, location',
          '  resume        — Open printable ATS Resume modal',
          '  theme light   — Switch to White / Daylight Mode',
          '  theme dark    — Switch to Dark / Midnight Mode',
          '  clear         — Clear terminal history',
        ].join('\n'),
      });
    } else if (lower === 'whoami') {
      next.push({
        type: 'out',
        text: `${resumeData.personal.name}\n${resumeData.personal.role} @ ${resumeData.personal.company}\nLocation: ${resumeData.personal.location}\n${resumeData.personal.summary}`,
      });
    } else if (lower === 'tcs') {
      const tcs = resumeData.experience[0];
      next.push({
        type: 'out',
        text: `[${tcs.badge}] ${tcs.role} @ ${tcs.company} (${tcs.period})\n` +
          tcs.achievements.map((a) => `  • ${a}`).join('\n'),
      });
    } else if (lower === 'projects') {
      next.push({
        type: 'out',
        text: resumeData.projects
          .map((p, i) => `${i + 1}. ${p.title} [${p.category}]\n   ${p.summary}`)
          .join('\n\n'),
      });
    } else if (lower === 'musobot') {
      next.push({ type: 'success', text: 'Launching Muso Bot AI Ticket Booking Demo...' });
      setTimeout(() => {
        onClose();
        onOpenProject(resumeData.projects[0], 'demo');
      }, 250);
    } else if (lower === 'healthtracker') {
      next.push({ type: 'success', text: 'Launching Health Tracker Checkup Analyzer...' });
      setTimeout(() => {
        onClose();
        onOpenProject(resumeData.projects[1], 'demo');
      }, 250);
    } else if (lower === 'facerec') {
      next.push({ type: 'success', text: 'Launching OpenCV Face Recognition Simulator...' });
      setTimeout(() => {
        onClose();
        onOpenProject(resumeData.projects[2], 'demo');
      }, 250);
    } else if (lower === 'skills') {
      next.push({
        type: 'out',
        text: resumeData.skillCategories
          .map(
            (cat) =>
              `${cat.label}: ${cat.skills.map((s) => `${s.name} (${s.tag})`).join(', ')}`
          )
          .join('\n'),
      });
    } else if (lower === 'education') {
      next.push({
        type: 'out',
        text: resumeData.education
          .map((e) => `• ${e.degree} — ${e.institution} (${e.period}) | ${e.score}`)
          .join('\n'),
      });
    } else if (lower === 'contact') {
      next.push({
        type: 'out',
        text: `Email: ${resumeData.personal.email}\nPhone: ${resumeData.personal.phone}\nLocation: ${resumeData.personal.location}`,
      });
    } else if (lower === 'resume' || lower === 'cv') {
      next.push({ type: 'success', text: 'Opening Executive ATS Resume Preview...' });
      setTimeout(() => {
        onClose();
        onOpenAtsModal();
      }, 220);
    } else if (lower === 'theme light' || lower === 'theme white') {
      onSetTheme('light');
      next.push({ type: 'success', text: 'Switched to White / Daylight Studio Mode.' });
    } else if (lower === 'theme dark') {
      onSetTheme('dark');
      next.push({ type: 'success', text: 'Switched to Dark / Midnight Pixel Mode.' });
    } else {
      next.push({
        type: 'error',
        text: `Command not found: "${cmd}". Type "help" to see available commands.`,
      });
    }

    setHistory(next);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Developer Terminal"
    >
      <div
        className="flex h-[520px] w-full max-w-2xl flex-col overflow-hidden border-2 border-[#38bdf8] bg-[#070b14] text-[#e2e8f0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-[#1e2d4a] bg-[#0f172a] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono-code text-xs text-[#7dd3fc]">
            <Terminal className="h-4 w-4 text-[#38bdf8]" />
            <span>hari@tcs-sys:~ — interactive_shell</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#94a3b8] hover:text-white"
            aria-label="Close terminal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap gap-1.5 border-b border-[#1e2d4a] bg-[#0b1120] px-4 py-2">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => execute(cmd)}
              className="border border-[#253654] bg-[#111827] px-2 py-0.5 font-mono-code text-[11px] text-[#7dd3fc] hover:border-[#38bdf8] hover:bg-[#0c4a6e]/40"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Log */}
        <div className="flex-1 overflow-y-auto p-4 font-mono-code text-xs leading-relaxed">
          {history.map((item, idx) => (
            <pre
              key={idx}
              className={`mb-2.5 whitespace-pre-wrap break-words ${
                item.type === 'cmd'
                  ? 'text-[#38bdf8] font-semibold'
                  : item.type === 'success'
                    ? 'text-[#34d399]'
                    : item.type === 'error'
                      ? 'text-[#f87171]'
                      : item.type === 'system'
                        ? 'text-[#fbbf24]'
                        : 'text-[#cbd5e1]'
              }`}
            >
              {item.text}
            </pre>
          ))}
          <div ref={endRef} />
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            execute(input);
            setInput('');
          }}
          className="flex items-center gap-2 border-t border-[#1e2d4a] bg-[#0b1120] px-4 py-3 font-mono-code text-xs"
        >
          <span className="shrink-0 text-[#34d399]">hari@tcs-sys:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type help, tcs, musobot, healthtracker, theme light..."
            className="w-full bg-transparent text-white outline-none"
          />
        </form>
      </div>
    </div>
  );
}
