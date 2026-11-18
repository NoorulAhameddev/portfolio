"use client";

import React from "react";
import { Cpu, Terminal, Database, Shield, Layers, Workflow } from "lucide-react";

interface DomainSkill {
  name: string;
  level: "Architect" | "Expert" | "Production";
  detail: string;
}

interface DomainGroup {
  title: string;
  icon: React.ReactNode;
  summary: string;
  skills: DomainSkill[];
}

const DOMAINS: DomainGroup[] = [
  {
    title: "Low-Level Systems & Hardware Automation",
    icon: <Cpu className="w-4 h-4 text-[#c8965a]" />,
    summary: "Sub-millisecond desktop capture, asynchronous systems programming, and raw OS hardware dispatch.",
    skills: [
      { name: "DirectX Desktop Duplication", level: "Architect", detail: "Direct3D 11 GPU surface copying with <5ms frame latency" },
      { name: "Rust & Tokio Runtime", level: "Expert", detail: "Async streaming parsers, multi-crate workspaces, Ratatui TUIs" },
      { name: "Win32 Hardware Automation", level: "Expert", detail: "Raw SendInput dispatch, anti-jitter cursor smoothing, coordinate mapping" },
      { name: "C++ & Native Addon Isolation", level: "Production", detail: "Native driver bridges and policy-safe node:sqlite fallbacks" }
    ]
  },
  {
    title: "Autonomous AI Agents & Memory Runtimes",
    icon: <Workflow className="w-4 h-4 text-[#c8965a]" />,
    summary: "Architecting multi-agent coordination, transactional message buses, and deterministic context retrieval.",
    skills: [
      { name: "NanoClaw Transactional Mailbox", level: "Architect", detail: "Monotonic session fencing, SQLite atomic queues, race prevention" },
      { name: "RTK Token Compression", level: "Architect", detail: "AST frequency deduplication saving 42% on context payloads" },
      { name: "WRAI.TH Context Scorer", level: "Architect", detail: "Multi-factor scoring formula with automatic contradiction deprecation" },
      { name: "Multi-Agent Swarm Orchestration", level: "Expert", detail: "Parallel subagents, shared message boards, reactive waking" }
    ]
  },
  {
    title: "Full-Stack Web & Distributed Infrastructure",
    icon: <Database className="w-4 h-4 text-[#c8965a]" />,
    summary: "Building robust, scalable applications with modern React runtimes, persistent ORMs, and job queues.",
    skills: [
      { name: "Next.js 16 & React 19", level: "Architect", detail: "App Router, Server Components, streaming generative UI" },
      { name: "BullMQ & Redis Caching", level: "Expert", detail: "Distributed background workers, semantic embeddings cache" },
      { name: "TypeScript & Strict Typechecking", level: "Expert", detail: "Zero-error policy across complex multi-package monorepos" },
      { name: "Prisma ORM & PostgreSQL/SQLite", level: "Expert", detail: "Relational schema design, transactional migrations, ACID compliance" }
    ]
  },
  {
    title: "Security, Defense & Heuristic Auditing",
    icon: <Shield className="w-4 h-4 text-[#c8965a]" />,
    summary: "Zero-compromise security posture, prompt injection sentinels, and automated anti-slop design rules.",
    skills: [
      { name: "RuFlo AI Threat Defense", level: "Architect", detail: "Regex and semantic sentinels stopping prompt injection and exfiltration" },
      { name: "AES-256-GCM Key Normalization", level: "Expert", detail: "32-byte authenticated envelope encryption for secrets" },
      { name: "Anti-Slop Design Systems", level: "Architect", detail: "AST redline rules eliminating generic UI templates and enforcing zero emojis" },
      { name: "Empirical Test Automation", level: "Expert", detail: "Vitest, Jest, and integration runners with 100% pass mandate" }
    ]
  }
];

export function SystemsMatrix() {
  return (
    <section id="systems" className="py-20 border-b border-white/[0.08] bg-[#0a0906]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2 font-mono text-xs text-[#c8965a] uppercase tracking-widest mb-2">
            <Layers className="w-4 h-4" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#faf7f3] font-mono uppercase tracking-tight">
            Systems & Architecture Matrix
          </h2>
          <p className="mt-2 text-sm text-[#8d8780] font-mono">
            Engineering depth across low-level runtimes, autonomous agents, distributed web systems, and security defense.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOMAINS.map((domain, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-white/[0.08] bg-[#121110] p-6 hover:border-[#c8965a]/30 transition-colors"
            >
              {/* Header */}
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 rounded border border-white/[0.06] bg-[#181614]">
                  {domain.icon}
                </div>
                <h3 className="text-base font-bold font-mono text-[#faf7f3]">
                  {domain.title}
                </h3>
              </div>
              <p className="text-xs text-[#8d8780] font-sans mb-5 leading-relaxed">
                {domain.summary}
              </p>

              {/* Skills List */}
              <div className="space-y-3 font-mono">
                {domain.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded border border-white/[0.04] bg-[#0c0b09] hover:bg-[#141311] transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#faf7f3]">{skill.name}</span>
                      <span
                        className={`text-[10px] uppercase px-1.5 py-0.5 rounded border ${
                          skill.level === "Architect"
                            ? "text-[#c8965a] border-[#c8965a]/30 bg-[#1f1d19]"
                            : "text-[#c8c2bb] border-white/[0.1] bg-[#161513]"
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#8d8780] font-sans leading-tight">
                      {skill.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

