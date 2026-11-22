"use client";

import React from "react";
import { ArrowDown, Terminal, GraduationCap, MapPin, Activity, Award } from "lucide-react";
import { SYSTEM_METRICS, USER_PROFILE } from "@/data/projects";

export function Hero() {
  return (
    <section className="relative pt-16 pb-20 border-b border-white/[0.08] overflow-hidden">
      {/* Background Architectural Grid Accent */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(to right, #faf7f3 1px, transparent 1px), linear-gradient(to bottom, #faf7f3 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Pre-title Academic Status Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-8 font-mono text-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#c8965a]/30 bg-[#181614]">
            <GraduationCap className="w-3.5 h-3.5 text-[#c8965a]" />
            <span className="text-[#c8c2bb]">
              {USER_PROFILE.degree} &middot; {USER_PROFILE.institution}, {USER_PROFILE.affiliation} (Class of {USER_PROFILE.graduationYear})
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/[0.08] bg-[#121110] text-[#8d8780]">
            <MapPin className="w-3 h-3 text-[#5a8f6e]" />
            <span>{USER_PROFILE.location}</span>
          </div>
        </div>

        {/* Primary Monolithic Title */}
        <div className="mb-4">
          <div className="text-xs font-mono uppercase tracking-widest text-[#8d8780] mb-1">
            {USER_PROFILE.fullName}
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#faf7f3] uppercase font-mono">
            {USER_PROFILE.displayName} <span className="text-[#c8965a]">({USER_PROFILE.moniker})</span>
          </h1>
          <p className="mt-3 text-xl sm:text-2xl font-light text-[#c8965a] font-mono tracking-wide">
            {USER_PROFILE.headline}
          </p>
        </div>

        {/* Narrative Bio */}
        <p className="max-w-3xl text-base sm:text-lg text-[#c8c2bb] leading-relaxed mb-10 font-sans">
          Undergraduate engineer at PSVPEC, Anna University driven by systems engineering and practical building. 
          Rather than relying solely on classroom theory, I construct real-world systems: full-stack platforms 
          like the <strong className="text-[#faf7f3]">Smart India Hackathon Sanitation Tracker</strong>, autonomous agent 
          operating systems (<strong className="text-[#faf7f3]">GravityClaw</strong>), token compression proxies (<strong className="text-[#faf7f3]">free-ai-gateway</strong>), 
          and multi-model desktop harnesses (<strong className="text-[#faf7f3]">Proxima</strong>) with over 2,700 automated tests passing 100%.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <a
            href="#projects"
            className="px-6 py-3 rounded border border-[#c8965a] bg-[#c8965a] text-[#0a0906] font-mono font-medium text-xs tracking-wider uppercase hover:bg-[#d8a66a] transition-all flex items-center gap-2"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href="#terminal"
            className="px-6 py-3 rounded border border-white/[0.12] bg-[#121110] text-[#faf7f3] font-mono text-xs tracking-wider uppercase hover:border-[#c8965a]/50 hover:bg-[#181614] transition-all flex items-center gap-2"
          >
            <Terminal className="w-4 h-4 text-[#c8965a]" />
            <span>IPC Systems Terminal</span>
          </a>
          <a
            href={USER_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded border border-white/[0.08] text-[#c8c2bb] font-mono text-xs tracking-wider uppercase hover:text-[#faf7f3] hover:border-white/20 transition-all"
          >
            LinkedIn Profile
          </a>
        </div>

        {/* Live Systems Telemetry Grid */}
        <div className="pt-8 border-t border-white/[0.08]">
          <div className="flex items-center gap-2 mb-4 font-mono text-xs text-[#8d8780] uppercase tracking-widest">
            <Activity className="w-3.5 h-3.5 text-[#5a8f6e]" />
            <span>Profile & Engineering Baseline</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SYSTEM_METRICS.map((metric, idx) => (
              <div
                key={idx}
                className="p-4 rounded border border-white/[0.06] bg-[#121110] hover:border-[#c8965a]/30 transition-colors"
              >
                <div className="text-xl sm:text-2xl font-mono font-bold text-[#faf7f3]">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-mono text-[#8d8780] uppercase tracking-wider">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
