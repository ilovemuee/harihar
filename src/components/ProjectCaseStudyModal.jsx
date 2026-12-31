import React, { useMemo, useState } from 'react';
import {
  X,
  Bot,
  Activity,
  ScanFace,
  Send,
  Ticket,
  CheckCircle2,
  Database,
  Cloud,
  ShieldCheck,
  Sparkles,
  Layers,
} from 'lucide-react';

/* ============================================================================
   1. MUSO BOT — INTERACTIVE AI MUSEUM TICKET BOOKING DEMO
   ============================================================================ */
function MusoBotDemo() {
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState({
    gallery: '',
    slot: '',
    visitors: 2,
  });
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hi! I am Muso Bot, your AI Museum Ticket Assistant. Which gallery would you like to visit today?',
    },
  ]);

  const galleries = [
    { name: 'National Heritage Gallery', price: 150 },
    { name: 'Space & Robotics Wing', price: 220 },
    { name: 'Ancient Sculptures Hall', price: 120 },
  ];

  const slots = ['10:30 AM', '01:00 PM', '03:30 PM', '05:00 PM'];

  const pickGallery = (g) => {
    setSelection((prev) => ({ ...prev, gallery: g.name, price: g.price }));
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: `Book tickets for ${g.name}` },
      {
        sender: 'bot',
        text: `Great choice! ${g.name} is ₹${g.price}/visitor. Select an available time slot below:`,
      },
    ]);
    setStep(1);
  };

  const pickSlot = (slot) => {
    setSelection((prev) => ({ ...prev, slot }));
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: `Slot: ${slot}` },
      {
        sender: 'bot',
        text: `Slot ${slot} is open! Confirm how many visitors and I will issue your instant QR e-ticket.`,
      },
    ]);
    setStep(2);
  };

  const confirmBooking = () => {
    const total = (selection.price || 150) * selection.visitors;
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: `Confirm ${selection.visitors} ticket(s)` },
      {
        sender: 'bot',
        text: `Booking confirmed! Total ₹${total}. Your digital pass #MUSO-${Math.floor(1000 + Math.random() * 9000)} is ready below.`,
      },
    ]);
    setStep(3);
  };

  const reset = () => {
    setStep(0);
    setSelection({ gallery: '', slot: '', visitors: 2 });
    setMessages([
      {
        sender: 'bot',
        text: 'Hi! I am Muso Bot, your AI Museum Ticket Assistant. Which gallery would you like to visit today?',
      },
    ]);
  };

  return (
    <div className="grid gap-4 md:grid-cols-12">
      {/* Chat Window */}
      <div className="pro-subtle flex h-80 flex-col overflow-hidden md:col-span-7">
        <div
          className="flex items-center justify-between border-b px-3 py-2 font-mono-code text-xs"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent-primary)' }}>
            <Bot className="h-4 w-4" /> MUSO_BOT_AI v1.4
          </span>
          <button
            type="button"
            onClick={reset}
            className="text-[11px] underline opacity-75 hover:opacity-100"
          >
            Reset Chat
          </button>
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto p-3 text-xs">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className="max-w-[85%] px-3 py-2 leading-relaxed"
                style={{
                  backgroundColor:
                    m.sender === 'user' ? 'var(--accent-tcs)' : 'var(--bg-surface)',
                  color: m.sender === 'user' ? '#ffffff' : 'var(--text-primary)',
                  border: '1px solid var(--border-main)',
                }}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Reply Controls */}
        <div
          className="border-t p-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {step === 0 && (
            <div className="flex flex-wrap gap-1.5">
              {galleries.map((g) => (
                <button
                  key={g.name}
                  type="button"
                  onClick={() => pickGallery(g)}
                  className="pixel-btn-secondary px-2.5 py-1.5 font-mono-code text-[11px]"
                >
                  {g.name} (₹{g.price})
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-wrap gap-1.5">
              {slots.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => pickSlot(s)}
                  className="pixel-btn-secondary px-3 py-1.5 font-mono-code text-[11px]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-code text-xs">
                <span>Visitors:</span>
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSelection((p) => ({ ...p, visitors: n }))}
                    className="h-7 w-7 border font-bold"
                    style={{
                      borderColor:
                        selection.visitors === n
                          ? 'var(--accent-primary)'
                          : 'var(--border-main)',
                      backgroundColor:
                        selection.visitors === n
                          ? 'var(--accent-tcs-soft)'
                          : 'transparent',
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={confirmBooking}
                className="pixel-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-code text-xs font-bold"
              >
                <Send className="h-3 w-3" /> Issue Ticket
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="flex items-center justify-between font-mono-code text-xs">
              <span style={{ color: 'var(--accent-emerald)' }}>
                ✓ E-Ticket issued &amp; synced to database
              </span>
              <button
                type="button"
                onClick={reset}
                className="pixel-btn-secondary px-2.5 py-1 text-[11px]"
              >
                Book Another
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Live Digital E-Ticket Preview */}
      <div className="pro-subtle flex flex-col justify-between p-4 md:col-span-5">
        <div>
          <div className="flex items-center gap-2 font-pixel-ui text-xs" style={{ color: 'var(--accent-primary)' }}>
            <Ticket className="h-4 w-4" /> LIVE E-TICKET PASS
          </div>
          <div className="mt-4 space-y-2.5 font-mono-code text-xs">
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-faint)' }}>GALLERY</span>
              <span className="text-right font-semibold">
                {selection.gallery || 'Pending...'}
              </span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-faint)' }}>TIME SLOT</span>
              <span>{selection.slot || 'Pending...'}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'var(--text-faint)' }}>VISITORS</span>
              <span>{selection.visitors} Guest(s)</span>
            </div>
            <div className="flex justify-between border-t pt-2" style={{ borderColor: 'var(--border-subtle)' }}>
              <span style={{ color: 'var(--text-faint)' }}>TOTAL FARE</span>
              <span className="font-bold" style={{ color: 'var(--accent-emerald)' }}>
                {selection.price ? `₹${selection.price * selection.visitors}` : '—'}
              </span>
            </div>
          </div>
        </div>

        {/* Pixel QR Code visual */}
        <div className="mt-5 flex items-center gap-3 border p-3" style={{ borderColor: 'var(--border-main)' }}>
          <svg viewBox="0 0 15 15" shapeRendering="crispEdges" className="pixel-art h-14 w-14 shrink-0 bg-white p-1">
            <rect x="0" y="0" width="5" height="5" fill="#0f172a" />
            <rect x="1" y="1" width="3" height="3" fill="#fff" />
            <rect x="2" y="2" width="1" height="1" fill="#0f172a" />
            <rect x="10" y="0" width="5" height="5" fill="#0f172a" />
            <rect x="11" y="1" width="3" height="3" fill="#fff" />
            <rect x="12" y="2" width="1" height="1" fill="#0f172a" />
            <rect x="0" y="10" width="5" height="5" fill="#0f172a" />
            <rect x="1" y="11" width="3" height="3" fill="#fff" />
            <rect x="2" y="12" width="1" height="1" fill="#0f172a" />
            <rect x="6" y="1" width="2" height="2" fill="#0066cc" />
            <rect x="6" y="5" width="3" height="2" fill="#0f172a" />
            <rect x="10" y="7" width="4" height="2" fill="#0f172a" />
            <rect x="7" y="9" width="2" height="4" fill="#0066cc" />
            <rect x="11" y="11" width="3" height="3" fill="#0f172a" />
          </svg>
          <div className="font-mono-code text-[11px]">
            <div className="font-bold">
              {step === 3 ? 'STATUS: CONFIRMED' : 'STATUS: DRAFT'}
            </div>
            <p className="mt-0.5 opacity-75">
              {step === 3
                ? 'Scan at museum gate for zero-queue entry.'
                : 'Complete the AI chat to generate your pass.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. HEALTH TRACKER — LIVE CHECKUP & VITALS ANALYZER DEMO
   ============================================================================ */
function HealthTrackerDemo() {
  const [heightCm, setHeightCm] = useState(174);
  const [weightKg, setWeightKg] = useState(70);
  const [systolic, setSystolic] = useState(118);
  const [heartRate, setHeartRate] = useState(72);
  const [glucose, setGlucose] = useState(92);

  const report = useMemo(() => {
    const hM = heightCm / 100;
    const bmi = hM > 0 ? +(weightKg / (hM * hM)).toFixed(1) : 0;
    const bmiStatus =
      bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Optimal' : bmi < 30 ? 'Overweight' : 'High';
    const bpStatus =
      systolic < 120 ? 'Normal' : systolic < 130 ? 'Elevated' : 'High BP';
    const glucoseStatus =
      glucose < 100 ? 'Normal' : glucose < 126 ? 'Prediabetic' : 'High';

    let score = 100;
    if (bmiStatus !== 'Optimal') score -= 12;
    if (bpStatus !== 'Normal') score -= 15;
    if (glucoseStatus !== 'Normal') score -= 15;
    if (heartRate < 55 || heartRate > 100) score -= 10;

    return { bmi, bmiStatus, bpStatus, glucoseStatus, score: Math.max(45, score) };
  }, [heightCm, weightKg, systolic, heartRate, glucose]);

  return (
    <div className="grid gap-4 md:grid-cols-12">
      {/* Checkup Input Form */}
      <div className="pro-subtle space-y-3 p-4 md:col-span-6">
        <div className="flex items-center gap-2 font-pixel-ui text-xs" style={{ color: 'var(--accent-emerald)' }}>
          <Activity className="h-4 w-4" /> ENTER CHECKUP DETAILS
        </div>

        {[
          { label: 'Height (cm)', val: heightCm, set: setHeightCm, min: 130, max: 210 },
          { label: 'Weight (kg)', val: weightKg, set: setWeightKg, min: 35, max: 140 },
          { label: 'Systolic BP (mmHg)', val: systolic, set: setSystolic, min: 90, max: 170 },
          { label: 'Heart Rate (bpm)', val: heartRate, set: setHeartRate, min: 48, max: 125 },
          { label: 'Fasting Glucose (mg/dL)', val: glucose, set: setGlucose, min: 65, max: 180 },
        ].map((field) => (
          <div key={field.label}>
            <div className="mb-1 flex justify-between font-mono-code text-xs">
              <span style={{ color: 'var(--text-secondary)' }}>{field.label}</span>
              <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                {field.val}
              </span>
            </div>
            <input
              type="range"
              min={field.min}
              max={field.max}
              value={field.val}
              onChange={(e) => field.set(Number(e.target.value))}
              className="w-full accent-[#0076ce]"
            />
          </div>
        ))}
      </div>

      {/* Live Checkup Evaluation */}
      <div className="pro-subtle flex flex-col justify-between p-4 md:col-span-6">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-pixel-ui text-xs" style={{ color: 'var(--accent-primary)' }}>
              LIVE HEALTH REPORT
            </span>
            <span
              className="border px-2 py-0.5 font-mono-code text-xs font-bold"
              style={{
                borderColor: 'var(--accent-emerald)',
                color: 'var(--accent-emerald)',
              }}
            >
              SCORE: {report.score}/100
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono-code text-xs">
            <div className="border p-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-[10px] opacity-65">BMI INDEX</div>
              <div className="mt-0.5 text-base font-bold">{report.bmi}</div>
              <div className="text-[11px]" style={{ color: 'var(--accent-emerald)' }}>
                {report.bmiStatus}
              </div>
            </div>
            <div className="border p-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-[10px] opacity-65">BLOOD PRESSURE</div>
              <div className="mt-0.5 text-base font-bold">{systolic} mmHg</div>
              <div className="text-[11px]" style={{ color: 'var(--accent-primary)' }}>
                {report.bpStatus}
              </div>
            </div>
            <div className="border p-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-[10px] opacity-65">FASTING GLUCOSE</div>
              <div className="mt-0.5 text-base font-bold">{glucose} mg/dL</div>
              <div className="text-[11px]" style={{ color: 'var(--accent-amber)' }}>
                {report.glucoseStatus}
              </div>
            </div>
            <div className="border p-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-[10px] opacity-65">RESTING PULSE</div>
              <div className="mt-0.5 text-base font-bold">{heartRate} bpm</div>
              <div className="text-[11px]" style={{ color: 'var(--accent-emerald)' }}>
                {heartRate >= 60 && heartRate <= 100 ? 'Healthy Range' : 'Review'}
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-4 border-l-2 p-2.5 font-mono-code text-[11px]"
          style={{
            borderColor: 'var(--accent-emerald)',
            backgroundColor: 'var(--accent-emerald-soft)',
          }}
        >
          {report.score >= 85
            ? 'All primary checkup vitals are well-balanced. Keep logging monthly checkups to maintain your baseline.'
            : 'One or more checkup metrics are outside optimal ranges. Health Tracker flags this entry for follow-up review.'}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. FACE DETECTION & RECOGNITION — OPENCV HAAR CASCADE PIPELINE SIMULATOR
   ============================================================================ */
function FaceRecDemo() {
  const [workflow, setWorkflow] = useState('attendance');

  const workflows = {
    login: { label: 'Secure Login', result: 'IDENTITY VERIFIED — SESSION TOKEN ISSUED', latency: '42ms' },
    attendance: { label: 'Attendance Auto', result: 'CHECK-IN LOGGED (09:02 AM) — SYNCED', latency: '38ms' },
    payment: { label: 'Payment Auth', result: '2FA BIOMETRIC APPROVED — TXN CLEARED', latency: '51ms' },
  };

  const current = workflows[workflow];

  return (
    <div className="grid gap-4 md:grid-cols-12">
      {/* Simulated OpenCV Viewport */}
      <div className="relative overflow-hidden border-2 border-[#38bdf8] bg-[#070b14] p-4 text-white md:col-span-6">
        <div className="flex items-center justify-between font-mono-code text-[10px] text-[#38bdf8]">
          <span>OPENCV // HAAR_CASCADE_FRONTALFACE</span>
          <span className="text-[#34d399]">90.4% CONF</span>
        </div>

        <div className="relative mx-auto my-5 flex h-44 w-44 items-center justify-center border border-[#1e2d4a] bg-[#0b1120]">
          {/* Animated scan beam */}
          <div className="animate-scan-beam absolute inset-x-2 h-[2px] bg-[#34d399] shadow-[0_0_12px_#34d399]" />
          {/* Bounding box */}
          <div className="relative flex h-28 w-28 items-center justify-center border-2 border-[#34d399]">
            <ScanFace className="h-16 w-16 text-[#38bdf8]" />
            <span className="absolute -top-5 left-0 bg-[#34d399] px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-[#070b14]">
              FACE_ID: HARI_01
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono-code text-[11px] text-[#94a3b8]">
          <span>FPS: 30</span>
          <span>LATENCY: {current.latency}</span>
        </div>
      </div>

      {/* Workflow & Dual Sync Inspector */}
      <div className="pro-subtle flex flex-col justify-between p-4 md:col-span-6">
        <div>
          <p className="font-pixel-ui text-xs" style={{ color: 'var(--accent-primary)' }}>
            SELECT AUTH WORKFLOW
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {Object.entries(workflows).map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => setWorkflow(key)}
                className={`px-2.5 py-1.5 font-mono-code text-[11px] border-2 ${
                  workflow === key ? 'pixel-btn-primary' : 'pixel-btn-secondary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-2 font-mono-code text-xs">
            <div className="flex items-center justify-between border p-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="flex items-center gap-2">
                <Database className="h-4 w-4" style={{ color: 'var(--accent-amber)' }} />
                SQLite Local Cache
              </span>
              <span style={{ color: 'var(--accent-emerald)' }}>WRITE OK</span>
            </div>
            <div className="flex items-center justify-between border p-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="flex items-center gap-2">
                <Cloud className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                Firebase Cloud Sync
              </span>
              <span style={{ color: 'var(--accent-emerald)' }}>SYNCED</span>
            </div>
          </div>
        </div>

        <div
          className="mt-4 flex items-start gap-2 border-l-2 p-2.5 font-mono-code text-[11px]"
          style={{
            borderColor: 'var(--accent-emerald)',
            backgroundColor: 'var(--accent-emerald-soft)',
          }}
        >
          <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
          <span>{current.result}</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN PROJECT CASE STUDY MODAL
   ============================================================================ */
export function ProjectCaseStudyModal({ project, initialTab = 'overview', onClose }) {
  const [tab, setTab] = useState(initialTab);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="pro-card flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <div className="flex items-center gap-2 font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>
              <Layers className="h-3.5 w-3.5" />
              <span>{project.category}</span>
              <span className="opacity-50">•</span>
              <span>{project.period}</span>
            </div>
            <h3 className="mt-1 font-display text-lg font-bold sm:text-xl">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 opacity-70 hover:opacity-100"
            aria-label="Close project modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div
          className="flex gap-2 border-b px-5 py-2.5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => setTab('overview')}
            className={`px-3 py-1.5 font-pixel-ui text-xs ${
              tab === 'overview' ? 'pixel-btn-primary' : 'pixel-btn-secondary'
            }`}
          >
            CASE STUDY
          </button>
          {project.hasDemo && (
            <button
              type="button"
              onClick={() => setTab('demo')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-pixel-ui text-xs ${
                tab === 'demo' ? 'pixel-btn-primary' : 'pixel-btn-secondary'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              INTERACTIVE DEMO
            </button>
          )}
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6">
          {tab === 'overview' ? (
            <div className="space-y-5">
              {/* Metrics Row */}
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div key={m.label} className="pro-subtle p-3 text-center">
                    <div className="font-mono-code text-[10px]" style={{ color: 'var(--text-faint)' }}>
                      {m.label}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold sm:text-base" style={{ color: 'var(--accent-primary)' }}>
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="pro-subtle p-4">
                  <h4 className="font-pixel-ui text-xs" style={{ color: 'var(--accent-amber)' }}>
                    THE PROBLEM
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {project.problem}
                  </p>
                </div>
                <div className="pro-subtle p-4">
                  <h4 className="font-pixel-ui text-xs" style={{ color: 'var(--accent-emerald)' }}>
                    ENGINEERED SOLUTION
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-2.5 font-pixel-ui text-xs" style={{ color: 'var(--accent-primary)' }}>
                  KEY IMPLEMENTATION HIGHLIGHTS
                </h4>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent-emerald)' }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="pro-subtle px-2.5 py-1 font-mono-code text-xs"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {project.demoType === 'musobot' && <MusoBotDemo />}
              {project.demoType === 'healthtracker' && <HealthTrackerDemo />}
              {project.demoType === 'facerec' && <FaceRecDemo />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
