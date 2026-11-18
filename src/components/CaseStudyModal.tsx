"use client";

import React, { useEffect } from "react";
import { Project } from "@/data/projects";
import { X, CheckCircle, ExternalLink, Cpu, ShieldCheck } from "lucide-react";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg border border-white/[0.15] bg-[#100f0d] shadow-2xl p-6 sm:p-8 text-[#faf7f3]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[11px] text-[#c8965a] uppercase tracking-wider px-2 py-0.5 rounded border border-[#c8965a]/30 bg-[#1a1816]">
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-[#5a8f6e] flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <span>{project.status}</span>
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded border border-white/[0.1] text-[#8d8780] hover:text-[#faf7f3] hover:border-white/20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Narrative Description */}
        <div className="mb-6">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#8d8780] mb-2">
            System Overview & Engineering Focus
          </h3>
          <p className="text-sm sm:text-base text-[#c8c2bb] leading-relaxed font-sans">
            {project.description}
          </p>
        </div>

        {/* Metrics Table */}
        <div className="mb-6 p-4 rounded border border-white/[0.08] bg-[#0a0906]">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#8d8780] mb-3">
            Empirical Performance & Verification Metrics
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="p-2.5 rounded bg-[#121110] border border-white/[0.04]">
                <div className="text-[10px] font-mono text-[#8d8780] uppercase">{m.label}</div>
                <div className="text-sm font-mono font-bold text-[#faf7f3] mt-0.5">{m.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Architectural Flow / ASCII Diagram */}
        {project.architectureSnippet && (
          <div className="mb-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#8d8780] mb-2">
              Architecture Pipeline & IPC Flow
            </h3>
            <pre className="p-4 rounded border border-white/[0.08] bg-[#060504] font-mono text-xs text-[#c8965a] overflow-x-auto leading-relaxed">
              {project.architectureSnippet}
            </pre>
          </div>
        )}

        {/* Key Architectural Innovations */}
        <div className="mb-6">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#8d8780] mb-3">
            Key Architectural Innovations
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-[#c8c2bb] font-sans">
            {project.keyFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c8965a] mt-2 shrink-0"></span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mb-8">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#8d8780] mb-2">
            Technology Stack & Libraries
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((item, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded text-xs font-mono text-[#faf7f3] border border-white/[0.1] bg-[#141311]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
          <div className="text-xs font-mono text-[#8d8780]">
            Verified in D:\Projects hub
          </div>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded border border-[#c8965a]/50 bg-[#1f1d19] text-[#c8965a] hover:bg-[#c8965a] hover:text-[#0a0906] font-mono text-xs tracking-wider uppercase transition-all flex items-center gap-1.5"
            >
              <span>GitHub Specification</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

