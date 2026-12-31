import React from 'react';
import { Printer, X, Mail, Phone, MapPin } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export function AtsResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { personal, experience, projects, skillCategories, achievements, education } =
    resumeData;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Executive ATS Resume Preview"
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border-2 border-[#38bdf8] bg-white text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Toolbar (hidden on print) */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-5 py-3 text-white no-print">
          <div className="font-mono-code text-xs text-sky-300">
            ATS_RESUME_PREVIEW // {personal.name.toUpperCase()}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-[#0076ce] px-3.5 py-1.5 font-mono-code text-xs font-semibold text-white hover:bg-[#0284c7]"
            >
              <Printer className="h-3.5 w-3.5" />
              PRINT / SAVE PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white"
              aria-label="Close resume preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable ATS Resume Body */}
        <div className="overflow-y-auto p-6 sm:p-10 text-[13px] leading-relaxed">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {personal.name.toUpperCase()}
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#0066cc]">
              {personal.role} — {personal.company}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {personal.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5" /> {personal.phone}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" /> {personal.email}
              </span>
            </div>
          </div>

          {/* Summary */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Profile Summary
            </h2>
            <p className="mt-2 text-slate-700">{personal.summary}</p>
          </section>

          {/* Experience */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Professional Experience
            </h2>
            <div className="mt-2.5 space-y-4">
              {experience.map((job) => (
                <div key={job.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-900">
                      {job.role} — <span className="text-[#0066cc]">{job.company}</span>
                    </h3>
                    <span className="text-xs text-slate-500">
                      {job.period} | {job.location}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                    {job.achievements.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Key Projects
            </h2>
            <div className="mt-2.5 space-y-3.5">
              {projects.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-900">{p.title}</h3>
                    <span className="text-xs text-slate-500">{p.period}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">
                    {p.highlights.slice(0, 3).map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Technical Skills
            </h2>
            <div className="mt-2 space-y-1 text-slate-700">
              {skillCategories.map((cat) => (
                <p key={cat.id}>
                  <strong className="text-slate-900">{cat.label}:</strong>{' '}
                  {cat.skills.map((s) => `${s.name} (${s.tag})`).join(', ')}
                </p>
              ))}
            </div>
          </section>

          {/* Achievements & Education */}
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <section>
              <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                Key Achievements &amp; Certifications
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
                {achievements.map((a) => (
                  <li key={a.title}>{a.title}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-900 uppercase">
                Education
              </h2>
              <div className="mt-2 space-y-1.5 text-slate-700">
                {education.map((edu) => (
                  <div key={edu.degree}>
                    <span className="font-semibold text-slate-900">{edu.degree}</span> —{' '}
                    {edu.institution} ({edu.period} | {edu.score})
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
