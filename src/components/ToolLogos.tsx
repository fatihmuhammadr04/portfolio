import React from "react";

const TOOL_LOGOS: Record<string, { src: string; alt: string; wide?: boolean }> = {
  "Meta Ads": { src: "/logos/meta.png", alt: "Meta Ads logo", wide: true },
  Antigravity: { src: "/logos/antigravity.png", alt: "Antigravity logo" },
  "Claude Code": { src: "/logos/claude.png", alt: "Claude Code logo" },
  Canva: { src: "/logos/canva.png", alt: "Canva logo" },
  CapCut: { src: "/logos/capcut.png", alt: "CapCut logo" },
  "Next.js": { src: "/logos/nextjs.png", alt: "Next.js logo" },
};

export function ToolLogoGrid({ tools }: { tools: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {tools.map((tool) => {
        const logo = TOOL_LOGOS[tool];
        if (!logo) return null;

        return (
          <div
            key={tool}
            title={tool}
            className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition hover:border-cyan-400/35 hover:bg-white/[0.06]"
          >
            <div
              className={`flex h-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 shadow-sm transition group-hover:scale-105 ${
                logo.wide ? "w-14" : "w-9"
              }`}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-full w-full object-contain"
              />
            </div>
            <span className="truncate font-mono text-xs font-medium text-slate-200 group-hover:text-white">
              {tool}
            </span>
          </div>
        );
      })}
    </div>
  );
}
