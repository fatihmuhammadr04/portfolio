"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Check,
  Code2,
  Copy,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Sparkles,
  Video,
} from "lucide-react";
import { Lang, PORTFOLIO_COPY, PROFILE, ServiceItem } from "@/data/portfolio";
import { Navbar } from "./Navbar";

const ACCENT_STYLES = {
  cyan: {
    border: "border-cyan-500/25",
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
    value: "text-cyan-300",
  },
  indigo: {
    border: "border-indigo-500/25",
    badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
    value: "text-indigo-300",
  },
  violet: {
    border: "border-violet-500/25",
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/25",
    value: "text-violet-300",
  },
  emerald: {
    border: "border-emerald-500/25",
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
    value: "text-emerald-300",
  },
} as const;

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "h-5 w-5 text-cyan-300";
  switch (icon) {
    case "megaphone":
      return <Megaphone className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "video":
      return <Video className={cls} />;
    case "chart":
      return <BarChart3 className={cls} />;
  }
}

export function PortfolioClient() {
  const [lang, setLang] = useState<Lang>("id");
  const [activeTab, setActiveTab] = useState<"work" | "education">("work");
  const [copied, setCopied] = useState(false);

  const copy = PORTFOLIO_COPY[lang];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07090E] text-slate-100">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[520px] rounded-full bg-indigo-600/10 blur-[130px]" />
      </div>

      <Navbar lang={lang} setLang={setLang} copy={copy.nav} />

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* HERO SECTION */}
        <section id="about" className="pb-16 pt-16 sm:pb-24 sm:pt-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="font-mono tracking-wide">{copy.hero.eyebrow}</span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              {copy.hero.headlinePrefix}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                {copy.hero.headlineHighlight}
              </span>
              {copy.hero.headlineSuffix}
            </h1>

            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              {copy.hero.summary}
            </p>

            {/* Dual CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                {copy.hero.ctaPrimary}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
              >
                {copy.hero.ctaSecondary}
              </a>
            </div>

            {/* Tools Strip */}
            <div className="mt-12 border-t border-white/[0.08] pt-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
                {copy.hero.toolsLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* METRICS BENTO GRID */}
        <section id="metrics" className="py-12 sm:py-16">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              {copy.metrics.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {copy.metrics.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              {copy.metrics.subtitle}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.metrics.items.map((metric) => {
              const style = ACCENT_STYLES[metric.accent];
              return (
                <div
                  key={metric.label}
                  className={`glass-card glass-card-hover rounded-2xl p-5 ${style.border}`}
                >
                  <span
                    className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${style.badge}`}
                  >
                    {metric.badge}
                  </span>
                  <div className={`mt-4 font-mono text-3xl font-bold sm:text-4xl ${style.value}`}>
                    {metric.value}
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-white">
                    {metric.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {metric.sublabel}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section id="projects" className="py-12 sm:py-20">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              {copy.projects.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {copy.projects.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              {copy.projects.subtitle}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {copy.projects.items.map((project) => (
              <article
                key={project.id}
                className={`glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 ${
                  project.featured ? "border-cyan-500/30 ring-1 ring-cyan-500/10" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-cyan-300">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      {project.impact}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-400 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/25"
                    >
                      {copy.projects.visitLive}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="py-12 sm:py-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                {copy.experience.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {copy.experience.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
                {copy.experience.subtitle}
              </p>
            </div>

            {/* Tabs */}
            <div className="inline-flex self-start rounded-xl border border-white/10 bg-white/[0.03] p-1">
              <button
                type="button"
                onClick={() => setActiveTab("work")}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  activeTab === "work"
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Briefcase className="h-4 w-4" />
                {copy.experience.tabWork}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("education")}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  activeTab === "education"
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <GraduationCap className="h-4 w-4" />
                {copy.experience.tabEducation}
              </button>
            </div>
          </div>

          {activeTab === "work" ? (
            <div className="space-y-4">
              {copy.experience.workItems.map((job) => (
                <div
                  key={`${job.company}-${job.period}`}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-bold text-white">{job.role}</h3>
                      <p className="text-sm font-medium text-cyan-300">
                        {job.company} · <span className="text-slate-400">{job.location}</span>
                      </p>
                    </div>
                    <span className="self-start rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300 sm:self-auto">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {job.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {/* Education Card */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Academic
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">
                  {copy.experience.education.degree}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {copy.experience.education.school}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-300">
                    {copy.experience.education.period}
                  </span>
                  <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300">
                    {copy.experience.education.gpa}
                  </span>
                </div>
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs text-emerald-300">
                  <Award className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{copy.experience.education.scholarship}</span>
                </div>

                <div className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                  {copy.experience.education.earlier.map((item) => (
                    <div
                      key={item.school}
                      className="flex items-center justify-between text-xs text-slate-400"
                    >
                      <span>{item.school}</span>
                      <span className="font-mono">{item.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Organizations Card */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-indigo-300">
                  <Award className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Leadership
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-white">
                  {copy.experience.organizations.title}
                </h3>
                <div className="mt-4 space-y-3">
                  {copy.experience.organizations.items.map((org) => (
                    <div
                      key={org.role}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-white">
                          {org.role}
                        </p>
                        <span className="shrink-0 font-mono text-xs text-slate-400">
                          {org.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{org.org}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* SERVICES & CAPABILITIES */}
        <section id="services" className="py-12 sm:py-20">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              {copy.services.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {copy.services.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              {copy.services.subtitle}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {copy.services.items.map((service) => (
              <div
                key={service.title}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="inline-flex rounded-xl border border-cyan-500/25 bg-cyan-500/10 p-2.5">
                  <ServiceIcon icon={service.icon} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="pb-20 pt-12 sm:pb-28 sm:pt-16">
          <div className="glass-card rounded-3xl border-cyan-500/20 p-6 sm:p-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                {copy.contact.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {copy.contact.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {copy.contact.subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Email Card with Copy */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Mail className="h-4 w-4 text-cyan-300" />
                  <span>{copy.contact.emailLabel}</span>
                </div>
                <p className="mt-2 truncate font-mono text-xs font-medium text-white">
                  {PROFILE.email}
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      {copy.contact.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {copy.contact.copyEmail}
                    </>
                  )}
                </button>
              </div>

              {/* WhatsApp */}
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-emerald-400/40"
              >
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>{copy.contact.whatsappLabel}</span>
                </div>
                <p className="mt-2 font-mono text-xs font-medium text-white">
                  {PROFILE.phoneDisplay}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-300 group-hover:underline">
                  {copy.contact.whatsappAction}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/40"
              >
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Linkedin className="h-4 w-4 text-cyan-300" />
                  <span>{copy.contact.linkedinLabel}</span>
                </div>
                <p className="mt-2 truncate font-mono text-xs font-medium text-white">
                  {PROFILE.linkedinDisplay}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan-300 group-hover:underline">
                  {copy.contact.linkedinAction}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              {/* Location */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <MapPin className="h-4 w-4 text-indigo-300" />
                  <span>{copy.contact.locationLabel}</span>
                </div>
                <p className="mt-2 text-xs font-medium leading-relaxed text-white">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.07] pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} {PROFILE.name}.</p>
            <p className="font-mono">{copy.contact.footerNote}</p>
          </footer>
        </section>
      </main>
    </div>
  );
}
