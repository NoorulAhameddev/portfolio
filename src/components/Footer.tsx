"use client";

import React from "react";
import { Terminal, Shield, ArrowUp } from "lucide-react";
import { USER_PROFILE } from "@/data/projects";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-white/[0.08] bg-[#080705] text-[#8d8780] font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          {/* Identity & Colophon */}
          <div>
            <div className="flex items-center gap-2 text-[#faf7f3] font-bold text-sm tracking-wider uppercase mb-1">
              <span>{USER_PROFILE.displayName} ({USER_PROFILE.moniker})</span>
              <span className="text-[#c8965a]">&middot;</span>
              <span className="text-xs font-normal text-[#8d8780]">{USER_PROFILE.headline}</span>
            </div>
            <p className="text-[11px] text-[#6b6560] max-w-lg">
              {USER_PROFILE.fullName} &middot; {USER_PROFILE.institution}, {USER_PROFILE.affiliation} &middot; {USER_PROFILE.location}.
              Constructed strictly according to Anti-Slop Studio design principles with zero emojis.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-wider text-[#c8c2bb]">
            <a href="#about" className="hover:text-[#faf7f3] transition-colors">
              Education
            </a>
            <a href="#projects" className="hover:text-[#faf7f3] transition-colors">
              Projects
            </a>
            <a href="#terminal" className="hover:text-[#faf7f3] transition-colors">
              IPC Terminal
            </a>
            <a href="#systems" className="hover:text-[#faf7f3] transition-colors">
              Skills Matrix
            </a>
            <a
              href={USER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#c8965a] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={USER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#faf7f3] transition-colors"
            >
              GitHub
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded border border-white/[0.08] hover:border-white/20 text-[#8d8780] hover:text-[#faf7f3] transition-colors"
              title="Return to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Sub-footer colophon */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6b6560]">
          <div>
            &copy; 2026 {USER_PROFILE.fullName}. All rights reserved. Hub: D:\Projects.
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5a8f6e]"></span>
            <span>Next.js 16 &middot; React 19 &middot; Tailwind CSS &middot; 2,700+ Verified Tests</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
