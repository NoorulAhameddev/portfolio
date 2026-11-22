"use client";

import React from "react";
import { GraduationCap, Award, Code2, Rocket, MapPin, Compass } from "lucide-react";
import { USER_PROFILE } from "@/data/projects";

export function AboutSection() {
  return (
    <section id="about" className="py-20 border-b border-white/[0.08] bg-[#0c0b09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2 font-mono text-xs text-[#c8965a] uppercase tracking-widest mb-2">
            <Compass className="w-4 h-4" />
            <span>Background & Trajectory</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#faf7f3] font-mono uppercase tracking-tight">
            Education & Profile Overview
          </h2>
          <p className="mt-2 text-sm text-[#8d8780] font-mono">
            A self-directed undergraduate engineer building production-grade software from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Education Card */}
          <div className="rounded-lg border border-white/[0.08] bg-[#121110] p-6 flex flex-col justify-between hover:border-[#c8965a]/30 transition-colors">
            <div>
              <div className="p-2.5 rounded border border-white/[0.06] bg-[#181614] text-[#c8965a] inline-block mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-mono text-[#faf7f3] mb-1">
                Formal Education
              </h3>
              <div className="text-xs font-mono text-[#c8965a] mb-3">
                {USER_PROFILE.degree}
              </div>
              <p className="text-xs text-[#c8c2bb] font-sans leading-relaxed mb-4">
                Studying at <strong className="text-[#faf7f3]">{USER_PROFILE.institution}</strong>, affiliated with <strong className="text-[#faf7f3]">{USER_PROFILE.affiliation}</strong>.
                Deeply focused on core computer science foundations: data structures, computer organization, operating systems, and discrete mathematics.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-[#8d8780] flex items-center justify-between">
              <span>Expected Graduation: {USER_PROFILE.graduationYear}</span>
              <span className="text-[#5a8f6e]">Undergraduate</span>
            </div>
          </div>

          {/* Hackathons & Key Initiatives */}
          <div className="rounded-lg border border-white/[0.08] bg-[#121110] p-6 flex flex-col justify-between hover:border-[#c8965a]/30 transition-colors">
            <div>
              <div className="p-2.5 rounded border border-white/[0.06] bg-[#181614] text-[#c8965a] inline-block mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-mono text-[#faf7f3] mb-1">
                Hackathons & Practical Building
              </h3>
              <div className="text-xs font-mono text-[#c8965a] mb-3">
                Smart India Hackathon (SIH)
              </div>
              <p className="text-xs text-[#c8c2bb] font-sans leading-relaxed mb-4">
                Developed the <strong className="text-[#faf7f3]">Sanitation Tracker</strong> project, engineering a civic municipal waste management platform.
                Implemented zero-native-compilation built-in <code className="text-[#c8965a]">node:sqlite</code> adapters to guarantee deterministic execution across constrained server environments.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-[#8d8780] flex items-center justify-between">
              <span>Track: Civic Infrastructure</span>
              <span className="text-[#c8965a]">Full-Stack Prototype</span>
            </div>
          </div>

          {/* Philosophy & Work Ethic */}
          <div className="rounded-lg border border-white/[0.08] bg-[#121110] p-6 flex flex-col justify-between hover:border-[#c8965a]/30 transition-colors">
            <div>
              <div className="p-2.5 rounded border border-white/[0.06] bg-[#181614] text-[#c8965a] inline-block mb-4">
                <Rocket className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-mono text-[#faf7f3] mb-1">
                Engineering Philosophy
              </h3>
              <div className="text-xs font-mono text-[#c8965a] mb-3">
                Verifiable Code & Zero Slop
              </div>
              <p className="text-xs text-[#c8c2bb] font-sans leading-relaxed mb-4">
                Committed to empirical verification over blind confidence. Every codebase is tested end-to-end 
                (over 2,700 passing tests maintained across 15 projects). Rejects generic AI templates and unprincipled designs 
                in favor of high-contrast, intentional, and high-performance software.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-[#8d8780] flex items-center justify-between">
              <span>Discipline: 100% Test Pass</span>
              <span className="text-[#5a8f6e]">Active Builder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
