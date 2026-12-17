import React from "react";

interface ToolLogoProps {
  name: string;
}

function ToolSvg({ name }: ToolLogoProps) {
  switch (name) {
    case "Meta Ads":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="metaGrad" x1="2" y1="8" x2="30" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0082FB" />
              <stop offset="1" stopColor="#0064E0" />
            </linearGradient>
          </defs>
          <path
            d="M4.5 21.5C3.5 19.8 3 17.8 3 15.8C3 11.1 6.2 7.5 10.2 7.5C12.7 7.5 14.5 9.1 16 11.4C17.5 9.1 19.3 7.5 21.8 7.5C25.8 7.5 29 11.1 29 15.8C29 19.9 26.7 23.5 23.3 23.5C20.9 23.5 19.1 21.8 17.3 18.6L16 16.3L14.7 18.6C12.9 21.8 11.1 23.5 8.7 23.5C6.8 23.5 5.3 22.8 4.5 21.5Z"
            stroke="url(#metaGrad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Antigravity":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="agyGrad" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22D3EE" />
              <stop offset="1" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <path
            d="M16 4L25.5 26H21.2L19 20.6H13L10.8 26H6.5L16 4Z"
            stroke="url(#agyGrad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M13.8 16.5H18.2L16 10.8L13.8 16.5Z" fill="url(#agyGrad)" />
          <circle cx="24" cy="8" r="2.2" fill="#22D3EE" />
        </svg>
      );

    case "Claude Code":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="5" fill="#D97757" fillOpacity="0.16" stroke="#D97757" strokeWidth="1.8" />
          <path d="M9.5 12.5L13.5 16L9.5 19.5" stroke="#F4A27E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.5 19.5H22.5" stroke="#F4A27E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "Canva":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="3" y1="3" x2="29" y2="29" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00C4CC" />
              <stop offset="1" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="12.5" fill="url(#canvaGrad)" />
          <path
            d="M20.2 12.3C19.2 11.4 17.9 10.9 16.4 10.9C13.2 10.9 10.9 13.3 10.9 16.2C10.9 19.1 13.1 21.3 16.2 21.3C17.8 21.3 19.3 20.6 20.3 19.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "CapCut":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="4.5" stroke="#FFFFFF" strokeWidth="1.9" />
          <path d="M9 11L23 21M23 11L9 21" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "SEO":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="8" stroke="#34D399" strokeWidth="2.2" />
          <path d="M20 20L27 27" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M10.5 15.5L13 13L15 14.8L18 11.5" stroke="#A7F3D0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "Next.js":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.6" />
          <path d="M11.5 21V11L22.5 24.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 11V17.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case "MS Office":
      return (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="10.5" height="10.5" rx="2" fill="#F25022" />
          <rect x="17.5" y="4" width="10.5" height="10.5" rx="2" fill="#7FBA00" />
          <rect x="4" y="17.5" width="10.5" height="10.5" rx="2" fill="#00A4EF" />
          <rect x="17.5" y="17.5" width="10.5" height="10.5" rx="2" fill="#FFB900" />
        </svg>
      );

    default:
      return (
        <div className="flex h-6 w-6 items-center justify-center rounded bg-white/10 font-mono text-xs text-cyan-300">
          {name.slice(0, 2)}
        </div>
      );
  }
}

export function ToolLogoGrid({ tools }: { tools: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {tools.map((tool) => (
        <div
          key={tool}
          title={tool}
          className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition hover:border-cyan-400/35 hover:bg-white/[0.06]"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] transition group-hover:scale-105">
            <ToolSvg name={tool} />
          </div>
          <span className="truncate font-mono text-xs font-medium text-slate-200 group-hover:text-white">
            {tool}
          </span>
        </div>
      ))}
    </div>
  );
}
