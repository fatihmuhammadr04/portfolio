"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Lang, PortfolioCopy, PROFILE } from "@/data/portfolio";

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  copy: PortfolioCopy["nav"];
}

export function Navbar({ lang, setLang, copy }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: copy.about },
    { href: "#metrics", label: copy.metrics },
    { href: "#projects", label: copy.projects },
    { href: "#experience", label: copy.experience },
    { href: "#services", label: copy.services },
    { href: "#contact", label: copy.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#07090E]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand & Status */}
        <div className="flex items-center gap-3">
          <a
            href="#about"
            className="font-mono text-lg font-bold tracking-tight text-white transition hover:text-cyan-300"
          >
            {PROFILE.initials}
          </a>
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300 sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            {copy.status}
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Language Toggle + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition ${
                lang === "id"
                  ? "bg-cyan-500/20 text-cyan-300 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition ${
                lang === "en"
                  ? "bg-cyan-500/20 text-cyan-300 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 transition hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#07090E]/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.05] hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
