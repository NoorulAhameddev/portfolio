"use client";

import React from "react";
import { ArrowDown, Terminal, Cpu, ShieldCheck, Activity, Layers } from "lucide-react";
import { SYSTEM_METRICS } from "@/data/projects";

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
        {/* Pre-title status badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#c8965a]/30 bg-[#181614] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#5a8f6e]"></span>
          <span className="font-mono text-xs text-[#c8c2bb] uppercase tracking-wider">
            Autonomous Generalist &middot; Systems Architecture &middot; AI Runtimes
          </span>
        </div>

        {/* Primary Monolithic Title */}
        <div className="mb-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#faf7f3] uppercase font-mono">
            Noorul Ahamed
          </h1>
          <p className="mt-3 text-xl sm:text-2xl font-light text-[#c8965a] font-mono tracking-wide">
            Senior AI Systems & Autonomous Agent Architect
          </p>
        </div>

        {/* Core Mission Bio */}
        <p className="max-w-3xl text-base sm:text-lg text-[#c8c2bb] leading-relaxed mb-10">
          Architecting low-level execution runtimes, transactional multi-agent operating systems,
          AST token compression proxies, and high-concurrency web platforms. Experienced in bridging
          hard systems constraints (Rust, DirectX GPU duplication, Win32 raw inputs) with modern distributed
          AI agent networks (Next.js 16, BullMQ, Redis, SQLite monotonic session fencing).
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <a
            href="#projects"
            className="px-6 py-3 rounded border border-[#c8965a] bg-[#c8965a] text-[#0a0906] font-mono font-medium text-xs tracking-wider uppercase hover:bg-[#d8a66a] transition-all flex items-center gap-2"
          >
            <span>Explore Case Studies</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href="#terminal"
            className="px-6 py-3 rounded border border-white/[0.12] bg-[#121110] text-[#faf7f3] font-mono text-xs tracking-wider uppercase hover:border-[#c8965a]/50 hover:bg-[#181614] transition-all flex items-center gap-2"
          >
            <Terminal className="w-4 h-4 text-[#c8965a]" />
            <span>Interactive IPC Terminal</span>
          </a>
          <a
            href="https://www.linkedin.com/in/noorulahamedm/"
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
            <span>Portfolio Verified Metrics</span>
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

