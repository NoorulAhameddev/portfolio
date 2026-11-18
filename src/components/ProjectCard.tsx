"use client";

import React from "react";
import { Project } from "@/data/projects";
import { CheckCircle2, ChevronRight, Layers, Cpu, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  return (
    <div className="rounded-lg border border-white/[0.08] bg-[#121110] hover:border-[#c8965a]/40 hover:bg-[#161513] transition-all p-6 flex flex-col justify-between group">
      <div>
        {/* Category & Status */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-mono text-[11px] text-[#c8965a] uppercase tracking-wider px-2 py-0.5 rounded border border-[#c8965a]/20 bg-[#1a1816]">
            {project.category}
          </span>
          <span className="flex items-center gap-1 font-mono text-[11px] text-[#5a8f6e]">
            <CheckCircle2 className="w-3 h-3" />
            <span>{project.status}</span>
          </span>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-xl font-bold font-mono text-[#faf7f3] group-hover:text-[#c8965a] transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-[#c8c2bb] leading-relaxed mb-6 font-sans">
          {project.tagline}
        </p>

        {/* Primary Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 mb-6 font-mono text-xs">
          {project.metrics.slice(0, 4).map((m, idx) => (
            <div key={idx} className="p-2.5 rounded border border-white/[0.04] bg-[#0c0b09]">
              <div className="text-[#8d8780] text-[10px] uppercase tracking-wider">{m.label}</div>
              <div className="text-[#faf7f3] font-semibold mt-0.5">{m.value}</div>
            </div>
          ))}
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.stack.map((item, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded text-[11px] font-mono text-[#8d8780] border border-white/[0.06] bg-[#0c0b09]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
        <button
          onClick={() => onOpenCaseStudy(project)}
          className="text-xs font-mono text-[#faf7f3] hover:text-[#c8965a] flex items-center gap-1.5 transition-colors"
        >
          <span>Architecture Blueprint</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#c8965a] group-hover:translate-x-1 transition-transform" />
        </button>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8d8780] hover:text-[#faf7f3] transition-colors p-1"
            title="Repository Specification"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

