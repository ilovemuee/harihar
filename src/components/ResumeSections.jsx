import React, { useState } from 'react';
import {
  Check,
  Copy,
  Award,
  GraduationCap,
  Cpu,
  Send,
  Layers,
  Server,
  Sparkles,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Bot,
  Activity,
  ScanFace,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { PixelServerRack } from './PixelArtAssets';
import hariPhoto from '../assets/hari-photo.jpg';
import { useInView } from '../hooks/useParallax';

function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="mb-10">
      <div
        className="pro-subtle inline-flex items-center gap-2 px-3 py-1 font-mono-code text-xs font-semibold"
        style={{ color: 'var(--accent-primary)' }}
      >
        <span className="h-1.5 w-1.5 bg-current" />
        {tag}
      </div>
      <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* =========================== 1. ABOUT & ENGINEERING PILLARS =========================== */
export function AboutSection() {
  const { about, personal } = resumeData;
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SectionHeader
        tag="01 // ENGINEERING_PROFILE"
        title="About Me"
        subtitle={about.title}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Developer Profile Card */}
        <div className="pro-card flex flex-col items-center justify-between p-6 text-center lg:col-span-4">
          <div
            className="overflow-hidden border-2 p-1.5"
            style={{
              borderColor: 'var(--border-accent)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            <img
              src={hariPhoto}
              alt={`${personal.name} — ${personal.role} at ${personal.company}`}
              className="h-40 w-40 object-cover object-top"
            />
          </div>

          <div className="mt-4">
            <h3 className="font-display text-lg font-bold">{personal.name}</h3>
            <p
              className="mt-0.5 font-mono-code text-xs font-semibold"
              style={{ color: 'var(--accent-primary)' }}
            >
              {personal.role} @ {personal.companyShort}
            </p>
          </div>

          <div
            className="mt-5 w-full space-y-2.5 border-t pt-4 text-left font-mono-code text-xs"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-faint)' }}>COMPANY</span>
              <span className="font-semibold">TCS</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-faint)' }}>LOCATION</span>
              <span>{personal.location}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-faint)' }}>DEGREE</span>
              <span>B.Tech CS (LNCT)</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-faint)' }}>AMCAT</span>
              <span style={{ color: 'var(--accent-emerald)' }}>99th Percentile</span>
            </div>
          </div>
        </div>

        {/* Narrative + 4 Engineering Pillars */}
        <div className="pro-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
          <div
            className="space-y-4 text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            {about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div
            className="mt-6 border-t pt-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <h4
              className="mb-3.5 flex items-center gap-2 font-pixel-ui text-xs"
              style={{ color: 'var(--accent-primary)' }}
            >
              <Cpu className="h-4 w-4" />
              CORE ENGINEERING PILLARS
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {about.pillars.map((pillar) => (
                <div key={pillar.title} className="pro-subtle p-3.5">
                  <div className="font-display text-sm font-bold">{pillar.title}</div>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================== 2. EXPERIENCE (TCS + MILESTONE OS) =========================== */
export function ExperienceSection({ scrollY }) {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SectionHeader
        tag="02 // CAREER_TIMELINE"
        title="Professional Experience"
        subtitle="Systems engineering at Tata Consultancy Services (TCS) and production Python & SQL automation."
      />

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="relative space-y-6 lg:col-span-9">
          {/* Vertical pixel circuit rail */}
          <div
            className="absolute top-5 bottom-5 left-[15px] hidden w-[2px] sm:block no-print"
            style={{
              background:
                'linear-gradient(180deg, var(--accent-primary), var(--accent-tcs), var(--border-subtle))',
            }}
            aria-hidden="true"
          />

          {resumeData.experience.map((job, idx) => (
            <article
              key={job.id}
              className="pro-card pro-card-hover relative p-6 sm:ml-10"
            >
              <span
                className="absolute top-7 -left-[33px] hidden h-4 w-4 border-2 sm:block no-print"
                style={{
                  borderColor: 'var(--bg-page)',
                  backgroundColor:
                    idx === 0 ? 'var(--accent-emerald)' : 'var(--accent-primary)',
                }}
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-2.5 py-0.5 font-pixel-ui text-[10px] font-bold"
                      style={
                        idx === 0
                          ? { backgroundColor: 'var(--accent-tcs)', color: '#ffffff' }
                          : {
                              backgroundColor: 'var(--accent-tcs-soft)',
                              color: 'var(--accent-primary)',
                            }
                      }
                    >
                      {job.badge}
                    </span>
                    <span
                      className="font-mono-code text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {job.period} • {job.type}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold">{job.role}</h3>
                  <p
                    className="font-mono-code text-sm font-medium"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {job.company}{' '}
                    <span style={{ color: 'var(--text-faint)' }}>• {job.location}</span>
                  </p>
                </div>
              </div>

              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {job.summary}
              </p>

              <ul
                className="mt-4 space-y-2 text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                {job.achievements.map((ach, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.tech.map((t) => (
                  <span
                    key={t}
                    className="pro-subtle px-2.5 py-1 font-mono-code text-[11px]"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Sticky Parallax Pixel Server Rack */}
        <aside
          className="hidden lg:sticky lg:top-24 lg:col-span-3 lg:block no-print"
          style={{
            transform: `translate3d(0, ${Math.sin(scrollY * 0.004) * 8}px, 0)`,
          }}
        >
          <div className="pro-card flex flex-col items-center p-5 text-center">
            <div
              className="mb-3 flex items-center gap-2 font-mono-code text-[11px] font-semibold"
              style={{ color: 'var(--accent-emerald)' }}
            >
              <Server className="h-3.5 w-3.5" />
              TCS_SYS_CLUSTER
            </div>
            <PixelServerRack className="h-56 w-40" />
            <div
              className="mt-4 w-full space-y-1.5 border-t pt-3 font-mono-code text-[11px]"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              <div className="flex justify-between">
                <span>STATUS</span>
                <span style={{ color: 'var(--accent-emerald)' }}>OPERATIONAL</span>
              </div>
              <div className="flex justify-between">
                <span>ROLE</span>
                <span style={{ color: 'var(--accent-primary)' }}>SYS ENG</span>
              </div>
              <div className="flex justify-between">
                <span>AUTOMATION</span>
                <span style={{ color: 'var(--accent-amber)' }}>ACTIVE</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* =========================== 3. SKILLS MATRIX WITH FILTER TABS =========================== */
export function SkillsSection() {
  const [ref, inView] = useInView(0.12);
  const [activeTab, setActiveTab] = useState('all');

  const visibleCategories =
    activeTab === 'all'
      ? resumeData.skillCategories
      : resumeData.skillCategories.filter((c) => c.id === activeTab);

  const barColors = {
    blue: 'var(--accent-primary)',
    emerald: 'var(--accent-emerald)',
    amber: 'var(--accent-amber)',
  };

  return (
    <section id="skills" ref={ref} className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          tag="03 // TECHNICAL_SKILLS"
          title="Skills & Capabilities"
          subtitle="Core programming languages, CS fundamentals, databases, computer vision, and AI engineering."
        />

        <div className="mb-10 flex flex-wrap gap-2 no-print">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 font-pixel-ui text-[11px] ${
              activeTab === 'all' ? 'pixel-btn-primary' : 'pixel-btn-secondary'
            }`}
          >
            ALL
          </button>
          {resumeData.skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`px-3 py-1.5 font-pixel-ui text-[11px] ${
                activeTab === cat.id ? 'pixel-btn-primary' : 'pixel-btn-secondary'
              }`}
            >
              {cat.label.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {visibleCategories.map((group) => {
          const fill = barColors[group.accent] || 'var(--accent-primary)';
          return (
            <div key={group.id} className="pro-card p-6">
              <div
                className="mb-5 flex items-center justify-between border-b pb-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <h3 className="font-display text-base font-bold">{group.label}</h3>
                <span
                  className="pro-subtle px-2 py-0.5 font-mono-code text-[10px]"
                  style={{ color: fill }}
                >
                  {group.code}
                </span>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill) => {
                  const blocks = Math.round(skill.level / 10);
                  return (
                    <div key={skill.name}>
                      <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold">{skill.name}</span>
                        <span
                          className="font-mono-code text-[10px] font-semibold"
                          style={{ color: fill }}
                        >
                          {skill.tag}
                        </span>
                      </div>
                      <p
                        className="mb-2 text-[11px]"
                        style={{ color: 'var(--text-faint)' }}
                      >
                        {skill.note}
                      </p>
                      {/* Segmented 8-bit mastery bar */}
                      <div
                        className="grid grid-cols-10 gap-1 border p-1"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-subtle)',
                        }}
                      >
                        {Array.from({ length: 10 }).map((_, i) => (
                          <div
                            key={i}
                            className="h-2 transition-all duration-500"
                            style={{
                              transitionDelay: `${i * 40}ms`,
                              backgroundColor:
                                inView && i < blocks ? fill : 'var(--border-subtle)',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================== 4. PROJECTS + INTERACTIVE DEMOS =========================== */
const PROJECT_ICONS = {
  musobot: Bot,
  healthtracker: Activity,
  facerec: ScanFace,
};

export function ProjectsSection({ onOpenProject }) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SectionHeader
        tag="04 // FLAGSHIP_BUILDS"
        title="Featured Projects"
        subtitle="Click any project to inspect its engineering case study or launch the built-in interactive live demo."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {resumeData.projects.map((project) => {
          const Icon = PROJECT_ICONS[project.demoType] || Layers;
          return (
            <article
              key={project.id}
              className="pro-card pro-card-hover flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="flex h-10 w-10 items-center justify-center border-2"
                    style={{
                      borderColor: 'var(--border-accent)',
                      backgroundColor: 'var(--accent-tcs-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className="font-mono-code text-[11px]"
                    style={{ color: 'var(--text-faint)' }}
                  >
                    {project.period}
                  </span>
                </div>

                <div
                  className="mt-4 font-mono-code text-[11px] font-semibold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {project.category}
                </div>

                <h3 className="mt-1 font-display text-lg font-bold leading-snug">
                  {project.title}
                </h3>

                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.summary}
                </p>

                {/* Metrics Strip */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="pro-subtle p-2 text-center">
                      <div
                        className="font-mono-code text-[9px]"
                        style={{ color: 'var(--text-faint)' }}
                      >
                        {m.label}
                      </div>
                      <div className="mt-0.5 font-mono-code text-[11px] font-bold">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-5 border-t pt-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="pro-subtle px-2 py-0.5 font-mono-code text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2 no-print">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project, 'demo')}
                    className="pixel-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 px-3 py-2 font-pixel-ui text-[11px] font-bold"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    LIVE DEMO
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project, 'overview')}
                    className="pixel-btn-secondary inline-flex items-center justify-center gap-1 px-3 py-2 font-pixel-ui text-[11px]"
                  >
                    DETAILS
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* =========================== 5. ACHIEVEMENTS & EDUCATION =========================== */
export function CredentialsSection() {
  const { achievements, education } = resumeData;

  return (
    <section id="credentials" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SectionHeader
        tag="05 // CREDENTIALS_&_ACADEMICS"
        title="Achievements & Education"
        subtitle="Verified certifications, national aptitude rankings, and Computer Science academic foundation."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Achievements */}
        <div className="space-y-4 lg:col-span-6">
          {achievements.map((item) => (
            <div key={item.title} className="pro-card pro-card-hover p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border"
                    style={{
                      borderColor: 'var(--accent-amber)',
                      backgroundColor: 'var(--accent-amber-soft)',
                      color: 'var(--accent-amber)',
                    }}
                  >
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold">{item.title}</h3>
                    <p
                      className="font-mono-code text-xs"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {item.issuer}
                    </p>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
                <span
                  className="shrink-0 border px-2 py-0.5 font-mono-code text-[10px] font-bold"
                  style={{
                    borderColor: 'var(--accent-emerald)',
                    color: 'var(--accent-emerald)',
                  }}
                >
                  {item.badge}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Education Timeline */}
        <div className="pro-card p-6 lg:col-span-6">
          <div
            className="mb-5 flex items-center gap-2 font-pixel-ui text-xs"
            style={{ color: 'var(--accent-emerald)' }}
          >
            <GraduationCap className="h-4 w-4" />
            ACADEMIC TIMELINE
          </div>

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="pro-subtle flex flex-wrap items-center justify-between gap-2 p-4"
              >
                <div>
                  <h3 className="font-display text-sm font-bold sm:text-base">
                    {edu.degree}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {edu.institution}
                  </p>
                </div>
                <div className="text-right font-mono-code text-xs">
                  <div
                    className="font-bold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {edu.score}
                  </div>
                  <div style={{ color: 'var(--text-faint)' }}>{edu.period}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================== 6. CONTACT =========================== */
export function ContactSection({ onNotify }) {
  const [copiedField, setCopiedField] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyValue = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      onNotify(`${label} copied to clipboard`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    onNotify('Message packet prepared!');
  };

  const { personal } = resumeData;

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6">
      <SectionHeader
        tag="06 // CONNECT"
        title="Get In Touch"
        subtitle="Reach out for systems engineering discussions, software collaborations, or professional opportunities."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct Info */}
        <div className="pro-card flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <h3 className="font-display text-lg font-bold">Direct Contact</h3>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
              Based in {personal.location}. Available via email or phone for engineering
              inquiries and technical collaborations.
            </p>

            <div className="mt-6 space-y-3 font-mono-code text-xs">
              <div className="pro-subtle flex items-center justify-between gap-2 p-3">
                <span className="flex items-center gap-2 truncate">
                  <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                  <span className="truncate">{personal.email}</span>
                </span>
                <button
                  type="button"
                  onClick={() => copyValue('Email', personal.email)}
                  className="pixel-btn-secondary inline-flex shrink-0 items-center gap-1 px-2.5 py-1 text-[11px]"
                >
                  {copiedField === 'Email' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedField === 'Email' ? 'COPIED' : 'COPY'}
                </button>
              </div>

              <div className="pro-subtle flex items-center justify-between gap-2 p-3">
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
                  <span>{personal.phone}</span>
                </span>
                <button
                  type="button"
                  onClick={() => copyValue('Phone', personal.phone)}
                  className="pixel-btn-secondary inline-flex shrink-0 items-center gap-1 px-2.5 py-1 text-[11px]"
                >
                  {copiedField === 'Phone' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedField === 'Phone' ? 'COPIED' : 'COPY'}
                </button>
              </div>

              <div className="pro-subtle flex items-center gap-2 p-3">
                <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-rose)' }} />
                <span>{personal.location}</span>
              </div>
            </div>
          </div>

          <p className="mt-6 font-mono-code text-[11px]" style={{ color: 'var(--text-faint)' }}>
            PRO TIP: Press <kbd className="border px-1" style={{ borderColor: 'var(--border-main)' }}>Ctrl+K</kbd> anytime to open the Command Palette.
          </p>
        </div>

        {/* Message Form */}
        <div className="pro-card p-6 lg:col-span-7 no-print">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div
                className="mb-3 flex h-12 w-12 items-center justify-center border-2"
                style={{
                  borderColor: 'var(--accent-emerald)',
                  backgroundColor: 'var(--accent-emerald-soft)',
                  color: 'var(--accent-emerald)',
                }}
              >
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold">Message Ready!</h3>
              <p className="mt-2 max-w-md text-sm" style={{ color: 'var(--text-muted)' }}>
                Thank you for reaching out to {personal.name}. Connect Formspree or EmailJS
                when deploying live to receive submissions straight to {personal.email}.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="pixel-btn-secondary mt-5 px-4 py-2 font-pixel-ui text-xs"
              >
                SEND ANOTHER
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono-code text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    &gt; YOUR_NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Recruiter or Engineer Name"
                    className="w-full border-2 px-3 py-2.5 font-mono-code text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-main)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono-code text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    &gt; YOUR_EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full border-2 px-3 py-2.5 font-mono-code text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-main)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono-code text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  &gt; MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about a role, project, or collaboration..."
                  className="w-full resize-none border-2 px-3 py-2.5 font-mono-code text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-main)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              <button
                type="submit"
                className="pixel-btn-primary inline-flex items-center gap-2 px-5 py-2.5 font-pixel-ui text-xs font-bold"
              >
                <Send className="h-3.5 w-3.5" />
                SEND MESSAGE
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
