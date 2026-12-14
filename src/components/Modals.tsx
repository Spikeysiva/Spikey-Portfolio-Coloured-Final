import React, { useEffect, useState } from "react";
import { X, ArrowRight, Check, Copy, Mail, Pause, Play } from "lucide-react";
import { PortfolioProject, SERVICE_CATEGORIES } from "../data/portfolioData";
import { ArtworkSvg } from "./ArtworkSvg";

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  maxWidthClass?: string;
  titleId?: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  open,
  onClose,
  maxWidthClass = "max-w-2xl",
  titleId,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#111215]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-[#111215] dark:border-white/25 bg-[#FAF8F4] dark:bg-[#171A23] text-[#111215] dark:text-[#FAF8F4] p-6 sm:p-8 shadow-[10px_10px_0_#111215] dark:shadow-[10px_10px_0_var(--accent-highlight)]`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white dark:bg-[#222634] hover:bg-[var(--accent-highlight)] dark:hover:bg-[var(--accent-highlight)] text-[#111215] dark:text-[#FAF8F4] dark:hover:text-[#111215] border border-[#111215] dark:border-white/25 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
};

/* ---------------- CASE STUDY MODAL ---------------- */
interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartSimilar: (category: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onStartSimilar,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  return (
    <ModalShell
      open={project !== null}
      onClose={onClose}
      maxWidthClass="max-w-2xl"
      titleId="case-study-title"
    >
      {project && (
        <div>
          <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden mb-6 border-2 border-[#111215] bg-[#111215]">
            {project.image && !imgError ? (
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <ArtworkSvg type={project.artType} accent={project.accent} />
            )}

            <div className="absolute top-3.5 left-3.5 rounded-full bg-[#111215]/90 px-3.5 py-1 font-mono-ui text-[11px] text-[#FAF8F4] flex items-center gap-2">
              <span className="text-[var(--accent-highlight)]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
          </div>

          <h2
            id="case-study-title"
            className="font-display text-2xl sm:text-3xl text-[#111215] dark:text-[#FAF8F4] tracking-tight"
          >
            {project.title}
          </h2>
          <p className="text-sm font-semibold text-[var(--accent-primary)] mt-1">{project.subtitle}</p>

          {(project.client || project.duration) && (
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E6767] dark:text-[#A4A8B4] font-mono-ui mt-3">
              {project.client && <span>Client: {project.client}</span>}
              {project.client && project.duration && <span aria-hidden="true">·</span>}
              {project.duration && <span>Timeline: {project.duration}</span>}
            </div>
          )}

          <p className="text-sm sm:text-[15px] text-[#6E6767] dark:text-[#B4B9C6] leading-relaxed mt-4">
            {project.description}
          </p>

          <div className="text-xs font-mono-ui text-[#827C78] dark:text-[#A4A8B4] mt-4">
            {project.tags.join(" · ")}
          </div>

          <div className="mt-6 pt-5 border-t border-[#111215]/12 dark:border-white/12">
            <h3 className="text-xs font-mono-ui uppercase tracking-widest text-[#111215] dark:text-[#FAF8F4] font-bold mb-3">
              Key Deliverables
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.deliverables.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#111215]/15 dark:border-white/15 bg-white dark:bg-[#1E222E] px-3.5 py-2.5 text-xs font-medium text-[#111215] dark:text-[#FAF8F4] flex items-center gap-2"
                >
                  <span className="text-[var(--accent-primary)]" aria-hidden="true">
                    ✦
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <button
              type="button"
              onClick={() => {
                const cat = project.category;
                onClose();
                onStartSimilar(cat);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-highlight)] hover:bg-[#111215] dark:hover:bg-[#FFFDF7] text-[#111215] hover:text-[#FAF8F4] dark:hover:text-[#111215] border border-[#111215] font-bold text-sm px-6 py-3 transition-colors cursor-pointer"
            >
              Start a Similar Project
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#111215]/20 dark:border-white/20 hover:border-[#111215] dark:hover:border-white/50 text-sm text-[#111215] dark:text-[#FAF8F4] px-5 py-3 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
};

/* ---------------- COLLABORATE MODAL ---------------- */
interface CollaborateModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

const STUDIO_EMAIL = "hello@spikey.design";

export const CollaborateModal: React.FC<CollaborateModalProps> = ({
  open,
  initialService = "Brand Identity",
  onClose,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(initialService);
  const [brief, setBrief] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setService(initialService || "Brand Identity");
      setErrorMsg("");
      setSubmitted(false);
    }
  }, [open, initialService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      setErrorMsg("Please fill in your name, email, and a short project brief.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${service} — ${name || "New Client"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nDiscipline: ${service}\n\nProject Brief:\n${brief}`
  )}`;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      titleId="collaborate-title"
    >
      <div>
        <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
          ✳ Project Enquiry
        </p>
        <h2
          id="collaborate-title"
          className="font-display text-2xl sm:text-3xl text-[#111215] dark:text-[#FAF8F4] mt-1 tracking-tight"
        >
          Let&apos;s make it happen.
        </h2>
        <p className="text-xs sm:text-sm text-[#6E6767] dark:text-[#A4A8B4] mt-1.5">
          Share what you&apos;re building and I&apos;ll reply within 24 hours.
        </p>

        {submitted ? (
          <div className="mt-6 rounded-2xl border-2 border-[#111215] bg-[#FFFDF7] p-6 text-center text-[#111215]" style={{ backgroundColor: "color-mix(in srgb, var(--accent-soft) 88%, #FFFDF7)" }}>
            <div className="w-12 h-12 rounded-full bg-[var(--accent-highlight)] border border-[#111215] text-[#111215] flex items-center justify-center mx-auto mb-3">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg text-[#111215]">Brief Ready to Send</h3>
            <p className="text-xs sm:text-sm text-[#6E6767] mt-2 leading-relaxed">
              Thanks, {name.split(" ")[0]}! Open your email client below to dispatch this brief
              directly to <span className="font-semibold text-[#111215]">{STUDIO_EMAIL}</span>, or
              copy the studio address.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#111215] hover:bg-[var(--accent-highlight)] text-[#FAF8F4] hover:text-[#111215] border border-[#111215] font-bold text-xs sm:text-sm px-6 py-2.5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Open in Mail App
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setBrief("");
                  onClose();
                }}
                className="rounded-full border border-[#111215]/20 px-5 py-2.5 text-xs text-[#111215] hover:border-[#111215] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#111215] dark:text-[#FAF8F4] mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Arjun Kumar"
                  className="w-full rounded-xl bg-white dark:bg-[#1E222E] border border-[#111215]/20 dark:border-white/20 focus:border-[#111215] dark:focus:border-[var(--accent-highlight)] px-3.5 py-2.5 text-sm text-[#111215] dark:text-[#FAF8F4] placeholder:text-[#827C78]/60 dark:placeholder:text-[#A4A8B4]/50 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111215] dark:text-[#FAF8F4] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl bg-white dark:bg-[#1E222E] border border-[#111215]/20 dark:border-white/20 focus:border-[#111215] dark:focus:border-[var(--accent-highlight)] px-3.5 py-2.5 text-sm text-[#111215] dark:text-[#FAF8F4] placeholder:text-[#827C78]/60 dark:placeholder:text-[#A4A8B4]/50 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111215] dark:text-[#FAF8F4] mb-1.5">
                Discipline
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl bg-white dark:bg-[#1E222E] border border-[#111215]/20 dark:border-white/20 focus:border-[#111215] dark:focus:border-[var(--accent-highlight)] px-3.5 py-2.5 text-sm text-[#111215] dark:text-[#FAF8F4] outline-none transition-colors"
              >
                {SERVICE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111215] dark:text-[#FAF8F4] mb-1.5">
                Project Brief *
              </label>
              <textarea
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Goals, timeline, deliverables, or links..."
                className="w-full rounded-xl bg-white dark:bg-[#1E222E] border border-[#111215]/20 dark:border-white/20 focus:border-[#111215] dark:focus:border-[var(--accent-highlight)] px-3.5 py-2.5 text-sm text-[#111215] dark:text-[#FAF8F4] placeholder:text-[#827C78]/60 dark:placeholder:text-[#A4A8B4]/50 outline-none transition-colors resize-y"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-[var(--accent-primary)]">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-highlight)] hover:bg-[#111215] dark:hover:bg-[#FFFDF7] text-[#111215] hover:text-[#FAF8F4] dark:hover:text-[#111215] border border-[#111215] font-bold text-sm py-3 px-6 transition-colors cursor-pointer"
            >
              Prepare Project Brief
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-[#111215]/12 dark:border-white/12 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#6E6767] dark:text-[#A4A8B4]">
            Direct email:{" "}
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="text-[#111215] dark:text-[#FAF8F4] font-medium hover:text-[var(--accent-primary)] underline underline-offset-2"
            >
              {STUDIO_EMAIL}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#111215]/20 dark:border-white/20 bg-white dark:bg-[#1E222E] hover:border-[#111215] dark:hover:border-[var(--accent-highlight)] px-3 py-1.5 text-xs text-[#111215] dark:text-[#FAF8F4] cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

/* ---------------- SHOWREEL MODAL ---------------- */
interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
  onHire: () => void;
}

const REEL_CHAPTERS = [
  { id: "01", title: "Brand Systems & Marks", time: "00:00", art: "statue" as const, accent: "#FF4820" },
  { id: "02", title: "Kinetic Typography", time: "00:22", art: "waves" as const, accent: "#C8F542" },
  { id: "03", title: "Commercial Video & VFX", time: "00:48", art: "astronaut" as const, accent: "#A9E6FF" },
  { id: "04", title: "Interactive Web & UI", time: "01:12", art: "collage" as const, accent: "#1D4ED8" },
];

export const ShowreelModal: React.FC<ShowreelModalProps> = ({ open, onClose, onHire }) => {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % REEL_CHAPTERS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [open, playing]);

  const current = REEL_CHAPTERS[chapterIdx];

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      titleId="showreel-title"
    >
      <div>
        <p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
          Studio Showreel · 2024–2026
        </p>
        <h2
          id="showreel-title"
          className="font-display text-2xl sm:text-3xl text-[#111215] dark:text-[#FAF8F4] mt-1 tracking-tight"
        >
          Motion &amp; Visual Storytelling
        </h2>

        <div className="relative mt-5 aspect-video rounded-2xl overflow-hidden border-2 border-[#111215] dark:border-white/25 bg-[#111215]">
          <ArtworkSvg type={current.art} accent={current.accent} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35 flex flex-col justify-between p-5">
            <div className="flex items-center justify-between font-mono-ui text-xs text-white/85">
              <span>
                Chapter {current.id} · {current.title}
              </span>
              <span className="tabular-nums">{current.time} / 01:32</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-highlight)] hover:bg-white text-[#111215] font-bold text-xs px-4 py-2 transition-colors cursor-pointer"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {playing ? "Pause Reel" : "Play Reel"}
              </button>

              <div className="flex items-center gap-1.5">
                {REEL_CHAPTERS.map((chap, idx) => (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => setChapterIdx(idx)}
                    className={`px-2.5 py-1 rounded-full font-mono-ui text-[11px] transition-colors cursor-pointer ${
                      idx === chapterIdx
                        ? "bg-[var(--accent-highlight)] text-[#111215] font-bold"
                        : "bg-white/15 text-white/80 hover:bg-white/25"
                    }`}
                  >
                    {chap.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
          <div className="text-xs font-mono-ui text-[#6E6767] dark:text-[#A4A8B4]">
            Premiere Pro · After Effects · DaVinci Resolve · React
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onHire();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#111215] dark:bg-[#FFFDF7] hover:bg-[var(--accent-highlight)] dark:hover:bg-[var(--accent-highlight)] text-[#FAF8F4] dark:text-[#111215] hover:text-[#111215] border border-[#111215] font-bold text-xs sm:text-sm px-6 py-2.5 transition-colors cursor-pointer"
          >
            Hire for Motion &amp; Video
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </ModalShell>
  );
};
