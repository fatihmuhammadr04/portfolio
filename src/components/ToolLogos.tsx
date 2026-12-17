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
    <div className="flex flex-wrap items-center gap-3.5">
      {tools.map((tool) => {
        const logo = TOOL_LOGOS[tool];
        if (!logo) return null;

        return (
          <div
            key={tool}
            title={tool}
            className={`group flex h-16 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-500/15 ${
              logo.wide ? "w-28 px-3.5" : "w-16"
            }`}
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-full w-full object-contain transition group-hover:scale-105"
            />
          </div>
        );
      })}
    </div>
  );
}
